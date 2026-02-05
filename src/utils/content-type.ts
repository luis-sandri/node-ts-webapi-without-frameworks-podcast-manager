export enum ContentType {
  // JSON
  JSON = "application/json",
  JSON_UTF8 = "application/json; charset=utf-8",

  // Text
  TEXT_PLAIN = "text/plain",
  TEXT_HTML = "text/html",
  TEXT_CSS = "text/css",
  TEXT_CSV = "text/csv",
  TEXT_XML = "text/xml",

  // XML
  XML = "application/xml",

  // Form
  FORM_URLENCODED = "application/x-www-form-urlencoded",
  FORM_DATA = "multipart/form-data",

  // Files / Binary
  OCTET_STREAM = "application/octet-stream",
  PDF = "application/pdf",
  ZIP = "application/zip",
  GZIP = "application/gzip",

  // Images
  IMAGE_PNG = "image/png",
  IMAGE_JPEG = "image/jpeg",
  IMAGE_GIF = "image/gif",
  IMAGE_WEBP = "image/webp",
  IMAGE_SVG = "image/svg+xml",
  IMAGE_ICO = "image/x-icon",

  // Audio
  AUDIO_MPEG = "audio/mpeg",
  AUDIO_OGG = "audio/ogg",
  AUDIO_WAV = "audio/wav",

  // Video
  VIDEO_MP4 = "video/mp4",
  VIDEO_WEBM = "video/webm",
  VIDEO_OGG = "video/ogg",

  // Others
  EVENT_STREAM = "text/event-stream"
}
