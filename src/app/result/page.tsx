"use client";
import { useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { getJob } from "@/lib/jobStore";
import ImagePreview from "@/components/ImagePreview";
import DownloadButton from "@/components/DownloadButton";

export default function ResultPage() {
  const router = useRouter();
  const search = useSearchParams();
  const jobId = search.get("jobId");
  const job = useMemo(() => (jobId ? getJob(jobId) : null), [jobId]);

  if (!job || job.status !== "completed" || !job.resultDataUrl) {
    return (
      <main className="mx-auto max-w-xl p-4">
        <p className="text-sm text-red-600">結果が見つかりません。もう一度アップロードからお試しください。</p>
      </main>
    );
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-4 p-4">
      <h1 className="text-xl font-semibold">生成結果</h1>
      <ImagePreview src={job.resultDataUrl} />
      <div className="flex items-center gap-3">
        <DownloadButton href={job.resultDataUrl} />
        <button className="btn-outline" onClick={() => router.push("/upload")}>別の画像で試す</button>
      </div>
      <p className="text-xs text-black/60 dark:text-white/60">ジョブID: {job.jobId}</p>
    </main>
  );
}

