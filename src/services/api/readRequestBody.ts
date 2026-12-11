import 'server-only';

import { ValidationError } from '@/errors/domainErrors';
import { strings } from '@/strings';

// **************************************
// MARK: - READ SIZE-LIMITED REQUEST BODY
// **************************************

export async function readRequestBody(
  request: Request,
  limit: number,
  tooLarge: string,
  missing: string,
) {

  if (Number(request.headers.get('content-length')) > limit) { throw new ValidationError(tooLarge); }
  if (!request.body) { throw new ValidationError(missing); }
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {

    while (true) {

      const { done, value } = await reader.read();
      if (done) { break; }
      size += value.byteLength;
      if (size > limit) {

        await reader.cancel();
        throw new ValidationError(tooLarge);

      }
      chunks.push(value);

    }
    return Buffer.concat(chunks, size);

  } finally {
    reader.releaseLock();
  }

}

// **************************************
// MARK: - READ SESSION OR DEVELOPER SETTINGS INPUT
// **************************************

export async function readAccountInput(request: Request): Promise<unknown> {

  const message = strings.errors.invalidInput;
  const body = await readRequestBody(request, 64 * 1024, message, message);
  return JSON.parse(new TextDecoder().decode(body)) as unknown;

}
