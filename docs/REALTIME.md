# Realtime chat, alerts, and browser notifications

Live chat messages are ordinary authenticated API reads/writes. Socket.IO invalidates the chat query when messages change. Demo chat uses the same HTTP routes with in-memory state and polling. Chat also polls when the live socket is unavailable.

## Socket.IO

Set `PORTAL_SOCKET_URL` to the browser-reachable Socket.IO origin. Each connection/reconnection obtains a fresh single-use ticket through authenticated `POST /api/backend/realtime/tickets`. The handshake sends `auth: { ticket }`; Firebase bearer tokens never enter browser JavaScript. The backend consumes tickets, verifies membership, and delivers only authorized workspace/user events.

The client listens to `portal.event`. Events must pass `RealtimeEventSchema` before use:

```json
{
  "event_id": "UUID",
  "occurred_at": "ISO 8601 timestamp",
  "event_type": "chat.message_created",
  "data": { "message_id": "UUID" }
}
```

Supported chat types: `chat.message_created`, `chat.message_updated`, `chat.message_deleted`. Alert type: `notification`, with `data: { title, body }`. Alerts use the shared toast provider and invalidate inbox records/counts. A bounded event-ID set deduplicates foreground Socket.IO/FCM delivery. Unmount/logout disconnects sockets and foreground listeners. Transport reconnects retry with delay; server handshake rejection also obtains a fresh ticket.

The expanded [chat module](CHAT.md) uses conversation membership, direct messages, groups, private attachments, replies, and message actions. Backend event publication must enforce the same membership boundaries. Existing chat message events invalidate the shared chat query family; demo mode uses HTTP polling and an immediate local outbox without Socket.IO.

## Firebase Messaging

Set all Firebase web configuration values and the public VAPID key from `.env.example`. These are public application identifiers. HTTPS is required outside localhost. The browser asks for notification permission when the user enables notifications in Appearance settings or the notification inbox.

The server serves an empty script at `/firebase-messaging-sw.js` when the request is in demo mode or messaging is unconfigured. A configured live request receives a worker that loads the Firebase scripts matching the installed SDK version. The browser registers an FCM token with `/devices/` and restores notifications for a saved per-user opt-in. Disabling removes the registration, forgets the opt-in and calls Firebase `deleteToken`. Logout attempts token cleanup while preserving the per-user choice. Session clearing proceeds even if cleanup fails. The backend should prune stale registrations after invalid-token delivery responses. Demo notification controls store their simulated preference under a separate per-user key.

The backend contract uses FCM registration tokens. Firebase has deprecated the token APIs in favor of Firebase Installation IDs. A migration must coordinate browser registration, backend storage and delivery targeting, including removal of the previous token for each migrated installation. [Firebase Web Messaging guide](https://firebase.google.com/docs/cloud-messaging/web/get-started)

For unified deduplication, send data-only FCM messages with `data.portal_event` containing a JSON-encoded `notification` event from above. Foreground messages share the Socket.IO validation/dedup path. Background delivery displays the title/body with `event_id` as the notification tag. Clicking the notification opens the same-origin `/chat` screen when chat is enabled and `/` otherwise. Do not send tokens, private credentials, HTML, or arbitrary external destinations in notification payloads.

The browser loads Socket.IO only for a configured live socket. It loads the Firebase Messaging SDK only for configured live messaging in a supported browser environment. Demo mode skips both imports and all socket/push calls, regardless of configured live values. Logout and unmount also cancel pending socket setup. External ticket issuance, multi-browser broadcasts, device delivery, and background push require a configured backend and Firebase project for end-to-end verification.
