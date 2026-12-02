import * as z from 'zod';

export function parseRoomName(input: unknown): string {
  const name = z.string().trim().min(3).max(40).parse(input);
  return name;
}
