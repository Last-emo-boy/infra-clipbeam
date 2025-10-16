import { describe, expect, it } from "vitest";

import { formatRelativeTime } from "./time";

describe("formatRelativeTime", () => {
  const reference = new Date("2025-10-16T10:00:00.000Z");

  it("returns '刚刚' for invalid input", () => {
    expect(formatRelativeTime("invalid", reference)).toBe("刚刚");
  });

  it("handles seconds", () => {
    expect(formatRelativeTime("2025-10-16T09:59:40.000Z", reference)).toBe(
      "20 秒前"
    );
  });

  it("handles minutes", () => {
    expect(formatRelativeTime("2025-10-16T09:50:00.000Z", reference)).toBe(
      "10 分钟前"
    );
  });

  it("handles hours", () => {
    expect(formatRelativeTime("2025-10-16T08:00:00.000Z", reference)).toBe(
      "2 小时前"
    );
  });

  it("handles days", () => {
    expect(formatRelativeTime("2025-10-14T10:00:00.000Z", reference)).toBe(
      "2 天前"
    );
  });
});
