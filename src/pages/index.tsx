import Link from "next/link";

export default function Index() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-start gap-6 p-8">
      <h1 className="text-3xl font-bold">ゲーム用差分画像作る君</h1>
      <p className="text-black/70 dark:text-white/70">トップページ（Pages ルーター）</p>
      <Link className="btn" href="/upload">アップロードへ進む</Link>
    </main>
  );
}

