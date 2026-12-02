import { describe, it, expect } from 'vitest';
import { parseRoomName } from './room.js';

describe('parseRoomName', () => {
  it('accepts a valid room name', () => {
    const result = parseRoomName('Friday Battle');

    expect(result).toBe('Friday Battle');
  });

  it('trim surrounding spaces', () => {
    const result = parseRoomName('    abc    ');

    expect(result).toBe('abc');
  });

  it('test min character to be 3', () => {
    expect(() => parseRoomName('ab')).toThrow();
  });

  it('test max character to be 40', () => {
    const name = 'a'.repeat(41);
    expect(() => parseRoomName(name)).toThrow();
  });

  it('name should not be blank', () => {
    const name = '    ';
    expect(() => parseRoomName(name)).toThrow();
  });

  it('name should be a string', () => {
    const name = 123;
    expect(() => parseRoomName(name)).toThrow();
  });
});
