export function getUserId(): number | null {
  const match = document.cookie.match(/(?:^|; )userId=([^;]*)/)
  return match ? Number(match[1]) : null
}