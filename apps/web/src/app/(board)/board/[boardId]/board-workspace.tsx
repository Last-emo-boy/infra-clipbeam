"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { useRealtimeBoard } from "@/hooks/useRealtimeBoard";
import { formatRelativeTime } from "@/utils/time";

interface BoardWorkspaceProps {
  boardId: string;
}

const connectionCopy: Record<
  "connecting" | "connected" | "error",
  { label: string; tone: string }
> = {
  connecting: { label: "连接中", tone: "text-muted" },
  connected: { label: "在线", tone: "text-highlight" },
  error: { label: "离线", tone: "text-red-500" },
};


export default function BoardWorkspace({ boardId }: BoardWorkspaceProps) {
  const { connectionState, items, lastError, sendText } = useRealtimeBoard(boardId);
  const [draft, setDraft] = useState("");
  const [isSending, setSending] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<"idle" | "copied" | "error">("idle");

  const shareUrl = useMemo(() => {
    if (typeof window === "undefined") return `https://clipbeam.app/board/${boardId}`;
    return `${window.location.origin}/board/${boardId}`;
  }, [boardId]);

  const status = connectionCopy[connectionState] ?? connectionCopy.connecting;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.trim()) return;
    setSending(true);
    await sendText(draft);
    setDraft("");
    setSending(false);
  };

  const handleCopyLink = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setCopyFeedback("copied");
        setTimeout(() => setCopyFeedback("idle"), 2000);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch (error) {
      console.error(error);
      setCopyFeedback("error");
      setTimeout(() => setCopyFeedback("idle"), 2500);
    }
  };

  return (
    <div className="min-h-screen">
      <header className="border-b border-border/40 bg-surface/80 backdrop-blur-sm">
        <div className="container flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
              房间 #{boardId}
            </h1>
            <p className="text-sm text-muted">文本同步，默认 24h</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleCopyLink}
              className="rounded-xl border border-border/60 bg-white/80 px-4 py-2 text-sm font-medium text-foreground shadow-sm transition hover:border-highlight hover:text-highlight"
            >
              {copyFeedback === "copied"
                ? "已复制"
                : copyFeedback === "error"
                ? "复制失败"
                : "复制分享链接"}
            </button>
            <Link
              href="/"
              className="rounded-xl border border-border/60 px-4 py-2 text-sm font-medium text-muted transition hover:text-highlight"
            >
              返回主页
            </Link>
          </div>
        </div>
      </header>

      <main className="container grid gap-8 pb-20 pt-10 lg:grid-cols-[minmax(0,0.58fr)_minmax(0,0.42fr)]">
        <section className="space-y-6">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-3xl border border-border/60 bg-white/80 p-6 shadow-xl shadow-highlight/10"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">发布文本</h2>
                <p className="text-sm text-muted">即时广播</p>
              </div>
              <span className={`text-xs font-semibold uppercase ${status.tone}`}>
                {status.label}
              </span>
            </div>
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="贴入文本、指令或一次性口令…"
              rows={4}
              className="w-full resize-none rounded-2xl border border-border/60 bg-surface px-4 py-3 text-base shadow-inner shadow-highlight/5 focus:border-highlight focus:outline-none focus:ring-2 focus:ring-highlight/20"
            />
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              {lastError ? (
                <p className="text-xs text-red-500">
                  发送失败：{lastError.message ?? "未知错误"}
                </p>
              ) : (
                <p className="text-xs text-muted">纯文本模式</p>
              )}
              <button
                type="submit"
                disabled={!draft.trim() || isSending}
                className="inline-flex items-center justify-center rounded-full bg-highlight px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-highlight/30 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSending ? "发送中" : "发送"}
              </button>
            </div>
          </form>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">最近内容</h2>
              <span className="text-xs text-muted">共 {items.length} 条</span>
            </div>
            <div className="space-y-3">
              {items.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-border/60 bg-white/60 p-8 text-center text-sm text-muted">
                  暂无内容
                </div>
              ) : (
                items.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-3xl border border-border/50 bg-white/80 p-5 shadow-md shadow-highlight/10"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs uppercase tracking-wide">
                        <span className="font-semibold text-highlight">
                          {item.authorLabel}
                        </span>
                        <span className="rounded-full bg-highlight/10 px-2 py-0.5 text-highlight">
                          {item.type}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted">
                        <span>{formatRelativeTime(item.createdAt)}</span>
                        {item.ttlSeconds ? (
                          <span className="rounded-full border border-border/60 px-2 py-0.5">
                            TTL {Math.round(item.ttlSeconds / 60)} 分钟
                          </span>
                        ) : null}
                        {item.status === "pending" && (
                          <span className="text-highlight">同步中…</span>
                        )}
                        {item.status === "error" && (
                          <span className="text-red-500">发送失败</span>
                        )}
                      </div>
                    </div>
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">
                      {item.content}
                    </p>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>

        <aside className="space-y-4 rounded-3xl border border-border/60 bg-white/80 p-6 shadow-md shadow-highlight/10">
          <h2 className="text-lg font-semibold">信息</h2>
          <dl className="grid gap-3 text-sm text-muted">
            <div className="flex items-center justify-between">
              <dt className="font-medium text-foreground/80">房间链接</dt>
              <dd className="truncate text-right text-xs font-mono">{shareUrl}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="font-medium text-foreground/80">连接状态</dt>
              <dd className={`${status.tone} text-xs font-semibold uppercase`}>
                {status.label}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="font-medium text-foreground/80">存留</dt>
              <dd className="text-xs">24 小时</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="font-medium text-foreground/80">E2EE</dt>
              <dd className="text-xs">计划中</dd>
            </div>
          </dl>
          <div className="rounded-2xl border border-dashed border-highlight/40 bg-highlight/10 p-4 text-xs text-highlight">
            小文件与客户端即将上线。
          </div>
        </aside>
      </main>
    </div>
  );
}
