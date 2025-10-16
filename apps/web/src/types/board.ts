export type BoardItemType = "text" | "file";

export interface BoardItem {
  id: string;
  boardId: string;
  type: BoardItemType;
  content: string;
  authorLabel: string;
  createdAt: string;
  ttlSeconds?: number;
  status?: "synced" | "pending" | "error";
}
