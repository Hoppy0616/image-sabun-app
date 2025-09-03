export type VariationType = 'jump' | 'dash' | 'walk' | 'run';

export type JobStatus = 'processing' | 'completed' | 'failed';

export interface GenerationJob {
  jobId: string;
  uploadId: string;
  originalDataUrl: string;
  variationType: VariationType;
  status: JobStatus;
  progress: number; // 0-100
  resultDataUrl?: string;
  createdAt: number; // epoch ms
  completedAt?: number; // epoch ms
  error?: string;
}
