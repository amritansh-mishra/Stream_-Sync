export enum JobStatus {
  PENDING = 'PENDING',
  DOWNLOADING = 'DOWNLOADING',
  PROCESSING = 'PROCESSING',
  UPLOADING = 'UPLOADING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
}

export enum OutputType {
  TRANSCODE_720P = 'TRANSCODE_720P',
  TRANSCODE_1080P = 'TRANSCODE_1080P',
  TRANSCODE_VERTICAL = 'TRANSCODE_VERTICAL',
  GIF_PREVIEW = 'GIF_PREVIEW',
  WAVEFORM = 'WAVEFORM',
  THUMBNAIL_1 = 'THUMBNAIL_1',
  THUMBNAIL_2 = 'THUMBNAIL_2',
  THUMBNAIL_3 = 'THUMBNAIL_3',
}

export enum ProcessingProfile {
  STANDARD = 'STANDARD',
  PREMIUM = 'PREMIUM',
  SOCIAL = 'SOCIAL',
}

export interface Job {
  id: string
  userId: string
  status: JobStatus
  fileName: string
  fileSizeBytes: number
  mimeType: string
  processingProfile: ProcessingProfile
  errorMessage: string | null
  startedAt: string | null
  completedAt: string | null
  createdAt: string
  outputs: JobOutput[]
  metadata: FileMetadata | null
}

export interface JobOutput {
  id: string
  jobId: string
  type: OutputType
  s3Key: string
  s3Url: string
  fileSizeBytes: number
  createdAt: string
}

export interface FileMetadata {
  durationSecs: number
  width: number
  height: number
  fps: number
  videoBitrate: number
  audioBitrate: number
  videoCodec: string
  audioCodec: string
  colorSpace: string | null
  hasAudio: boolean
}

export interface VideoJobPayload {
  jobId: string
  s3Key: string
  userId: string
  processingProfile: ProcessingProfile
}
