/** Ask Astrologer voice answer — direct S3 upload (avoids Vercel 413). */
export const ASK_VOICE_UPLOAD = {
  /** Soft client cap before requesting a presigned URL. */
  maxBytes: 25 * 1024 * 1024,
  fallbackContentType: "application/octet-stream",
  fallbackFilename: "ask-answer-voice",
  tooLargeError:
    "This voice file is too large. Please record a shorter answer (under 25 MB).",
  uploadFailedError: "Voice upload failed. Please try again.",
} as const;
