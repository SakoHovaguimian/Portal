import 'server-only';
import { ValidationError } from '@/errors/domainErrors';
import { readRequestBody } from '@/services/api/readRequestBody';
import { portalMediaStrings as copy } from '@/strings';

import { publicImageMaxBytes } from '../models/publicImage';

// Bound the complete multipart body even when Content-Length is absent.

// **************************************
// MARK: - READ IMAGE UPLOAD FORM
// **************************************

export async function readImageUploadForm(request: Request): Promise<FormData> {

  const bytes = await readRequestBody(
    request,
    publicImageMaxBytes + 65536,
    copy.imageSizeErrorHint,
    copy.imageMissingErrorHint,
  );
  const formDataPromise = new Response(bytes, {
    headers: { 'content-type': request.headers.get('content-type') ?? '' },
  })
    .formData()
    .catch(() => {
      throw new ValidationError(copy.imageMissingErrorHint);
    });

  return formDataPromise;

}
