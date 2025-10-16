export function formatRelativeTime(dateIso: string, reference: Date = new Date()): string {
  const parsed = new Date(dateIso);
  if (Number.isNaN(parsed.getTime())) {
    return "刚刚";
  }

  const diffSeconds = Math.floor((reference.getTime() - parsed.getTime()) / 1000);

  if (diffSeconds <= 5) {
    return "刚刚";
  }

  if (diffSeconds < 60) {
    return `${diffSeconds} 秒前`;
  }

  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) {
    return `${diffMinutes} 分钟前`;
  }

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) {
    return `${diffHours} 小时前`;
  }

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) {
    return `${diffDays} 天前`;
  }

  const diffWeeks = Math.floor(diffDays / 7);
  if (diffWeeks < 5) {
    return `${diffWeeks} 周前`;
  }

  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths < 12) {
    return `${diffMonths} 个月前`;
  }

  const diffYears = Math.floor(diffDays / 365);
  return `${diffYears} 年前`;
}
