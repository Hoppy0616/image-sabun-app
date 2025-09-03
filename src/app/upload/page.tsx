"use client";
import { useCallback, useMemo, useState } from "react";
import FileUpload from "@/components/FileUpload";
import VariationSelector from "@/components/VariationSelector";
import GenerateButton from "@/components/GenerateButton";
import type { VariationType } from "@/types";
import { createJob } from "@/lib/jobStore";
import { useRouter } from "next/navigation";

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function UploadPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [variation, setVariation] = useState<VariationType | "">("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canGenerate = useMemo(() => !!file && !!variation, [file, variation]);

  const onValidFile = useCallback((f: File) => {
    setFile(f);
    setError(null);
  }, []);

  const onGenerate = useCallback(async () => {
    if (!file || !variation) return;
    try {
      setLoading(true);
      const originalDataUrl = await fileToDataUrl(file);
      const uploadId = crypto.randomUUID();
      const job = createJob({ uploadId, originalDataUrl, variationType: variation });
      router.push(`/progress?jobId=${job.jobId}`);
    } catch (e) {
      console.error(e);
      setError("生成の準備に失敗しました。やり直してください。");
    } finally {
      setLoading(false);
    }
  }, [file, variation, router]);

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-6">
      <h1 className="text-2xl font-bold">画像アップロード</h1>
      <section>
        <FileUpload onValidFile={onValidFile} onError={setError} />
      </section>
      <section>
        <VariationSelector value={variation} onChange={(v) => setVariation(v)} />
      </section>
      <section className="flex items-center gap-3">
        <GenerateButton onClick={onGenerate} disabled={!canGenerate} loading={loading} />
        {error && <p className="text-sm text-red-600">{error}</p>}
      </section>
    </main>
  );
}

