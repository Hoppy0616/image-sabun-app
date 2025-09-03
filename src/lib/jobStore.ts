"use client";
import type { GenerationJob, VariationType } from "@/types";

const KEY_PREFIX = "job:";

function k(jobId: string) {
  return `${KEY_PREFIX}${jobId}`;
}

export function saveJob(job: GenerationJob) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(k(job.jobId), JSON.stringify(job));
}

export function getJob(jobId: string): GenerationJob | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(k(jobId));
  if (!raw) return null;
  try {
    return JSON.parse(raw) as GenerationJob;
  } catch {
    return null;
  }
}

export function updateJob(jobId: string, patch: Partial<GenerationJob>) {
  const current = getJob(jobId);
  if (!current) return;
  const next = { ...current, ...patch } as GenerationJob;
  saveJob(next);
}

export function createJob(params: {
  uploadId: string;
  originalDataUrl: string;
  variationType: VariationType;
}): GenerationJob {
  const jobId = crypto.randomUUID();
  const job: GenerationJob = {
    jobId,
    uploadId: params.uploadId,
    originalDataUrl: params.originalDataUrl,
    variationType: params.variationType,
    status: "processing",
    progress: 0,
    createdAt: Date.now(),
  };
  saveJob(job);
  return job;
}

