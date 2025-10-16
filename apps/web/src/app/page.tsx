"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { nanoid } from "nanoid";

export default function Home() {
  const router = useRouter();
  const [joinCode, setJoinCode] = useState("");
  const [isJoining, setJoining] = useState(false);

  const launchBoard = (code?: string) => {
    const boardId = code?.trim() || nanoid(8);
    router.push(`/board/${boardId.toLowerCase()}`);
  };

  const handleCreate = () => {
    launchBoard();
  };

  const handleJoin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = joinCode
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "");
    if (!normalized) {
      return;
    }
    setJoining(true);
    launchBoard(normalized);
  };

  return (
    <div className="min-h-screen pb-16">
      <header className="border-b border-border/40 bg-surface/80">
        <div className="container flex h-14 items-center justify-between">
          <Link href="/" className="text-base font-semibold">
            ClipBeam
          </Link>
          <span className="text-xs text-muted">文本 | 房间码 | 实时</span>
        </div>
      </header>

      <main className="container py-16">
        <section className="mx-auto flex w-full max-w-3xl flex-col gap-10">
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold">即时共享剪贴板</h1>
            <p className="text-sm text-muted">
              创建或加入一个 8 位房间码即可同步文本。
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <button
              onClick={handleCreate}
              type="button"
              className="rounded-2xl border border-border/60 bg-white/80 px-5 py-8 text-left text-sm font-medium shadow-sm transition hover:border-highlight hover:text-highlight"
            >
              新建房间
              <span className="mt-2 block text-xs text-muted">
                自动生成房间码
              </span>
            </button>

            <form
              onSubmit={handleJoin}
              className="rounded-2xl border border-border/60 bg-white/80 p-5 text-sm shadow-sm"
            >
              <label className="mb-2 block text-xs text-muted" htmlFor="join-code">
                输入房间码
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="join-code"
                  value={joinCode}
                  onChange={(event) => setJoinCode(event.target.value)}
                  placeholder="alpha123"
                  className="flex-1 rounded-xl border border-border/60 bg-white px-3 py-2 text-sm focus:border-highlight focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-foreground px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
                  disabled={isJoining}
                >
                  {isJoining ? "处理中" : "加入"}
                </button>
              </div>
            </form>
          </div>

          <div className="grid gap-3 text-xs text-muted md:grid-cols-3">
            <div className="rounded-xl border border-border/60 bg-white/70 p-4 space-y-1">
              <p className="font-medium text-foreground">匿名可用</p>
              <p>无需账号</p>
            </div>
            <div className="rounded-xl border border-border/60 bg-white/70 p-4 space-y-1">
              <p className="font-medium text-foreground">实时同步</p>
              <p>即时更新</p>
            </div>
            <div className="rounded-xl border border-border/60 bg-white/70 p-4 space-y-1">
              <p className="font-medium text-foreground">加密计划</p>
              <p>E2EE 即将上线</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/40 bg-surface/80 py-6">
        <div className="container flex items-center justify-between text-xs text-muted">
          <span>© {new Date().getFullYear()} ClipBeam</span>
          <Link href="#" className="hover:text-highlight">
            反馈
          </Link>
        </div>
      </footer>
    </div>
  );
}
