import type { Metadata } from "next";

import BoardWorkspace from "./board-workspace";

type ParamsPromise = Promise<{ boardId: string }>;

export async function generateMetadata({
  params,
}: {
  params: ParamsPromise;
}): Promise<Metadata> {
  const { boardId } = await params;
  return {
    title: `ClipBeam · Room ${boardId}`,
    description:
      "实时共享剪贴板房间，匿名加入，支持文本秒级同步与即将到来的 E2EE。",
  };
}

export default async function BoardPage({
  params,
}: {
  params: ParamsPromise;
}) {
  const { boardId } = await params;
  return <BoardWorkspace boardId={boardId} />;
}
