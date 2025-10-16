"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { nanoid } from "nanoid";
import type { PostgrestError, RealtimeChannel } from "@supabase/supabase-js";

import { getSupabaseClient } from "@/lib/supabase/client";
import type { BoardItem } from "@/types/board";

type ConnectionState = "connecting" | "connected" | "error";

interface UseRealtimeBoardResult {
  items: BoardItem[];
  connectionState: ConnectionState;
  lastError?: PostgrestError | Error;
  sendText: (content: string) => Promise<void>;
}

type ItemRow = {
  id: string;
  board_id: string;
  type: "text" | "file";
  content: string;
  author_label?: string | null;
  created_at: string;
  ttl_seconds?: number | null;
};

export function useRealtimeBoard(boardId: string): UseRealtimeBoardResult {
  const [items, setItems] = useState<BoardItem[]>([]);
  const [connectionState, setConnectionState] = useState<ConnectionState>(
    "connecting"
  );
  const [lastError, setLastError] = useState<PostgrestError | Error>();

  useEffect(() => {
    const supabase = getSupabaseClient();

    if (!boardId) {
      setItems([]);
      return;
    }

    setItems([]);
    setLastError(undefined);

    if (!supabase) {
      setConnectionState("error");
      setLastError(new Error("未连接到实时服务"));
      return () => undefined;
    }

    const channel: RealtimeChannel = supabase
      .channel(`public:items:board=${boardId}`)
      .on(
        "broadcast",
        { event: "item:upsert" },
        (payload: { payload: ItemRow }) => {
          const record = payload.payload;
          setItems((current) => {
            const nextItem: BoardItem = {
              id: record.id,
              boardId,
              type: record.type,
              content: record.content,
              authorLabel: record.author_label ?? "Anonymous",
              createdAt: record.created_at,
              ttlSeconds: record.ttl_seconds ?? undefined,
              status: "synced",
            };
            return [
              nextItem,
              ...current.filter((item) => item.id !== nextItem.id),
            ];
          });
        }
      )
      .on(
        "broadcast",
        { event: "item:delete" },
        (payload: { payload: { id: string } }) => {
          const { id } = payload.payload;
          setItems((current) => current.filter((item) => item.id !== id));
        }
      )
      .subscribe((status: string) => {
        if (status === "SUBSCRIBED") {
          setConnectionState("connected");
        }
      });

    supabase
      .from("items")
      .select("*")
      .eq("board_id", boardId)
      .order("created_at", { ascending: false })
      .limit(50)
      .then(
        ({
          data,
          error,
        }: {
          data: ItemRow[] | null;
          error: PostgrestError | null;
        }) => {
        if (error) {
          setLastError(error);
          setConnectionState("error");
          return;
        }
        if (data) {
          setItems(
            data.map((row: ItemRow) => ({
              id: row.id,
              boardId,
              type: row.type,
              content: row.content,
              authorLabel: row.author_label ?? "Anonymous",
              createdAt: row.created_at,
              ttlSeconds: row.ttl_seconds ?? undefined,
              status: "synced",
            }))
          );
        }
        }
      );

    return () => {
      setConnectionState("connecting");
      supabase.removeChannel(channel);
    };
  }, [boardId]);

  const sendText = useCallback(
    async (content: string) => {
      if (!content.trim()) {
        return;
      }

      const supabase = getSupabaseClient();
      if (!supabase) {
        setLastError(new Error("未连接到实时服务"));
        return;
      }

      const optimisticItem: BoardItem = {
        id: `local-${nanoid(6)}`,
        boardId,
        type: "text",
        content: content.trim(),
        authorLabel: "You",
        createdAt: new Date().toISOString(),
        ttlSeconds: 3600,
        status: connectionState === "connected" ? "pending" : "synced",
      };

      setItems((current) => [optimisticItem, ...current]);

      const {
        data,
        error,
      }: {
        data: ItemRow | null;
        error: PostgrestError | null;
      } = await supabase
        .from("items")
        .insert({
          board_id: boardId,
          type: "text",
          content: content.trim(),
        })
        .select("*")
        .single();

      if (error || !data) {
        setLastError(error ?? new Error("Unknown error"));
        setItems((current) =>
          current.map((item) =>
            item.id === optimisticItem.id
              ? { ...item, status: "error" }
              : item
          )
        );
        return;
      }

      const confirmed: BoardItem = {
        id: data.id,
        boardId,
        type: data.type,
        content: data.content,
        authorLabel: optimisticItem.authorLabel,
        createdAt: data.created_at,
        ttlSeconds: data.ttl_seconds ?? undefined,
        status: "synced",
      };

      setItems((current) => [
        confirmed,
        ...current.filter((item) => item.id !== optimisticItem.id),
      ]);
    },
    [boardId, connectionState]
  );

  return useMemo(
    () => ({ items, connectionState, lastError, sendText }),
    [items, connectionState, lastError, sendText]
  );
}
