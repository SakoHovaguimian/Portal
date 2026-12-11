import 'server-only';

import { ValidationError } from '@/errors/domainErrors';
import { readRequestBody } from '@/services/api/readRequestBody';
import { portalChatStrings as copy } from '@/strings';

// **************************************
// MARK: - READ BOUNDED CHAT REQUEST INPUT
// **************************************

export async function readChatInput(request: Request): Promise<unknown> {

  try {

    const body = await readRequestBody(
      request,
      29 * 1024 * 1024,
      copy.validation.attachment,
      copy.validation.invalid,
    );
    return JSON.parse(body.toString('utf8')) as unknown;

  } catch (error) {

    if (error instanceof ValidationError) {
      throw error;
    }
    throw new ValidationError(copy.validation.invalid);

  }

}
