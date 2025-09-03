"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getJob, updateJob } from "@/lib/jobStore";
import ProgressIndicator from "@/components/ProgressIndicator";

const MAX_DURATION_MS = 8000; // 擬似生成時間の上限

export default function ProgressPage() {
  const router = useRouter();
  const search = useSearchParams();
  const jobId = search.get("jobId");
  const [progress, setProgress] = useState<number | null>(null);

  const job = useMemo(() => (jobId ? getJob(jobId) : null), [jobId]);

  useEffect(() => {
    if (!jobId || !job) return;
    setProgress(job.progress ?? 0);
    const start = job.createdAt;

    const iv = setInterval(() => {
      const now = Date.now();
      const elapsed = now - start;
      const next = Math.min(100, Math.round((elapsed / MAX_DURATION_MS) * 100));
      if (next >= 100) {
        updateJob(jobId, {
          status: "completed",
          progress: 100,
          completedAt: now,
          // スタブ: 生成結果は元画像のまま
          resultDataUrl: job.originalDataUrl,
        });
        clearInterval(iv);
        router.replace(`/result?jobId=${jobId}`);
        return;
      }
      setProgress(next);
      updateJob(jobId, { progress: next });
    }, 300);

    return () => clearInterval(iv);
  }, [jobId, job, router]);

  if (!jobId || !job) {
    return (
      <main className="mx-auto max-w-xl p-4">
        <p className="text-sm text-red-600">ジョブが見つかりません。アップロードからやり直してください。</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-xl p-4">
      <h1 className="mb-4 text-xl font-semibold">生成中</h1>
      <ProgressIndicator progress={progress} />
      <p className="mt-3 text-sm text-black/60 dark:text-white/60">
        ジョブID: {jobId} / 種別: {job.variationType}
      </p>
    </main>
  );
}

