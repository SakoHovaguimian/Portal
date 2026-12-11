import 'server-only';
import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

import { projectConfiguration } from '@/config/projectConfiguration';

import { featureRequests } from './demoFixtures';
import { createDemoUsers } from './demoPresets';
import {
  registerDemoReset,
  registerDemoAccountReset,
} from './demoResetRegistry';
import type { DemoPasswordRecord } from './models/demoPasswordRecord';
import type { DemoState } from './models/demoState';

const derivePassword = promisify<string, string, number, Buffer>(scrypt);

// **************************************
// MARK: - CREATE DEMO PASSWORD RECORD
// **************************************

export async function passwordRecord(password: string): Promise<DemoPasswordRecord> {

  const salt = randomBytes(16).toString('hex');
  const hash = await derivePassword(password, salt, 32);
  return { salt, hash: hash.toString('hex') };

}

// **************************************
// MARK: - VERIFY DEMO PASSWORD
// **************************************

export async function passwordMatches(
  password: string,
  record: DemoPasswordRecord,
) {

  return timingSafeEqual(
    Buffer.from(record.hash, 'hex'),
    await derivePassword(password, record.salt, 32),
  );

}

const globalDemo = globalThis as typeof globalThis & {
  portalDemoState?: DemoState;
};

// **************************************
// MARK: - GET DEMO STATE
// **************************************

export function getDemoState(): DemoState {

  if (!globalDemo.portalDemoState) {

    const users = createDemoUsers();
    globalDemo.portalDemoState = {
      generation: crypto.randomUUID(),
      users,
      featureRequests: projectConfiguration.starterData === 'empty' ? [] : structuredClone(featureRequests),
      // Only seeded accounts may initialize a password on first use.
      credentials: new Map(users.map((user) => [user.external_id, 'preset' as const])),
      refreshTokens: new Map(),
    };

  }
  return globalDemo.portalDemoState;

}

// **************************************
// MARK: - RESET DEMO STATE
// **************************************

export function resetDemoState() {

  globalDemo.portalDemoState = undefined;
  getDemoState();

}
registerDemoReset('core', resetDemoState);

registerDemoAccountReset('core', (userId) => {

  const state = getDemoState();
  state.featureRequests = state.featureRequests.filter(
    (item) => item.user_id !== userId,
  );

});
