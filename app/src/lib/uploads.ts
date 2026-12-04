import path from 'path'

/** Uploaded files live outside the app so a redeploy never wipes them. */
export const uploadDir = (folder: string): string =>
  path.resolve(process.env.UPLOADS_DIR || path.resolve(process.cwd(), 'uploads'), folder)
