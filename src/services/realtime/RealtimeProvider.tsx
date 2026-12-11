'use client';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { Socket } from 'socket.io-client';
import { useQueryClient } from '@tanstack/react-query';

import type { ChildrenProps } from '@/models/childrenProps';
import { usePresentationService } from '@/presentation/PresentationProvider';
import { useServiceContainer, useSessionState } from '@/providers/AppProviders';
import { useRuntimeConfig } from '@/providers/RuntimeProvider';
import { DemoNotificationService } from '@/services/notifications/demoNotificationService';
import type { NotificationStatus } from '@/services/notifications/models/notificationStatus';
import { WebNotificationService } from '@/services/notifications/webNotificationService';
import { strings } from '@/strings';

import type { RealtimeContextValue } from './models/realtimeContext';
import { RealtimeEventSchema } from './models/realtimeEvent';
import { RealtimeTicketSchema } from './models/realtimeTicket';

const RealtimeContext = createContext<RealtimeContextValue | null>(null);
export function RealtimeProvider({ children }: ChildrenProps) {

  const config = useRuntimeConfig();
  const container = useServiceContainer();
  const { session } = useSessionState();
  const queryClient = useQueryClient();
  const presentation = usePresentationService();
  const [status, setStatus] = useState<RealtimeContextValue['status']>(
    config.demoMode ? 'demo' : config.socketUrl ? 'connecting' : 'offline',
  );
  const [notificationStatus, setNotificationStatus] =
    useState<NotificationStatus>(
      config.demoMode
        ? 'demo'
        : config.messaging
          ? 'available'
          : 'unconfigured',
    );
  const seen = useRef(new Set<string>());
  const stopNotifications = useRef<(() => void) | null>(null);
  const stopSocket = useRef<(() => void) | null>(null);
  const notifications = useMemo(
    () =>
      config.demoMode && session
        ? new DemoNotificationService(session.user.id)
        : config.messaging && session
          ? new WebNotificationService(
            container.apiClient,
            config.messaging,
            session.user.id,
          )
          : null,
    [config.demoMode, config.messaging, container, session],
  );
  const receive = useCallback(
    (input: unknown) => {

      const parsed = RealtimeEventSchema.safeParse(input);
      if (!parsed.success || seen.current.has(parsed.data.event_id)) { return; }
      const event = parsed.data;
      seen.current.add(event.event_id);
      if (seen.current.size > 200) { seen.current.delete(seen.current.values().next().value!); }
      if (event.event_type === 'notification') {

        void queryClient.invalidateQueries({
          queryKey: ['notification-inbox'],
        });
        void presentation.showToast({
          title: event.data.title,
          description: event.data.body,
          intent: 'info',
          position: 'top-right',
        });

      } else { void queryClient.invalidateQueries({ queryKey: ['chat'] }); }

    },
    [presentation, queryClient],
  );
  const startNotifications = useCallback(async () => {

    stopNotifications.current?.();
    stopNotifications.current =
      (await notifications?.listen((payload) => {

        try {

          if (payload.data?.portal_event) { receive(JSON.parse(payload.data.portal_event)); }

        } catch {
          /* Ignore malformed external events. */
        }

      })) || null;

  }, [notifications, receive]);
  useEffect(() => {

    const socketUrl = config.socketUrl;
    if (config.demoMode || !socketUrl) { return; }
    let stopped = false;
    let activeSocket: Socket | undefined;
    let retry: ReturnType<typeof setTimeout> | undefined;

    const connect = async () => {

      const { io } = await import('socket.io-client');
      if (stopped) { return; }
      const socket = io(socketUrl, {
        autoConnect: false,
        transports: ['websocket'],
        reconnectionDelay: 1000,
        reconnectionDelayMax: 15000,
        auth: async (callback) => {

          try {

            const ticket = RealtimeTicketSchema.parse(
              await container.apiClient.request('/realtime/tickets', {
                method: 'POST',
              }),
            );
            if (!stopped) { callback({ ticket: ticket.ticket }); }

          } catch {

            if (!stopped) { callback({}); }

          }

        },
      });
      socket.on('connect', () => {

        setStatus('connected');
        void queryClient.invalidateQueries({ queryKey: ['chat'] });

      });
      socket.on('disconnect', () => setStatus('offline'));
      socket.on('connect_error', () => {

        setStatus('offline');
        if (!socket.active && !stopped) {

          clearTimeout(retry);
          retry = setTimeout(() => socket.connect(), 10000);

        }

      });
      socket.on('portal.event', receive);
      activeSocket = socket;
      socket.connect();

    };
    const start = () => {

      void connect().catch(() => {

        if (stopped) { return; }
        setStatus('offline');
        retry = setTimeout(start, 10000);

      });

    };
    start();
    const stop = () => {

      stopped = true;
      clearTimeout(retry);
      activeSocket?.removeAllListeners();
      activeSocket?.disconnect();

    };
    stopSocket.current = stop;
    return stop;

  }, [config.demoMode, config.socketUrl, container, queryClient, receive]);
  useEffect(() => {

    if (!notifications) { return; }
    let disposed = false;
    void notifications
      .status()
      .then(async (value) => {

        if (disposed) { return; }
        setNotificationStatus(value);
        await startNotifications();
        if (disposed) { stopNotifications.current?.(); }

      })
      .catch(() => {

        if (!disposed) { setNotificationStatus('available'); }

      });
    const cleanup = () => {

      disposed = true;
      stopNotifications.current?.();

    };

    return cleanup;

  }, [notifications, startNotifications]);
  const value: RealtimeContextValue = {
    status,
    notificationStatus,
    enableNotifications: async () => {

      if (notifications) {

        setNotificationStatus(await notifications.enable());
        await startNotifications();

      }

    },
    disableNotifications: async () => {

      stopNotifications.current?.();
      await notifications?.disable();
      setNotificationStatus(config.demoMode ? 'demo' : 'available');

    },
    prepareForLogout: async () => {

      stopSocket.current?.();
      stopNotifications.current?.();
      await notifications?.prepareForLogout();

    },
    simulateAlert: () => {

      if (config.demoMode) {

        receive({
          event_id: crypto.randomUUID(),
          event_type: 'notification',
          occurred_at: new Date().toISOString(),
          data: {
            title: strings.chat.simulatedTitle,
            body: strings.chat.simulatedBody,
          },
        });

      }

    },
  };
  return (
    <RealtimeContext.Provider value={value}>
      {children}
    </RealtimeContext.Provider>
  );

}

export function useRealtime() {

  const context = useContext(RealtimeContext);
  if (!context) { throw new Error(strings.errors.provider); }
  return context;

}
