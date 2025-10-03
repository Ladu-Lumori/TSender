// calculateTotalAmount.test.ts
import { describe, it, expect } from 'vitest';
import { calculateTotalAmount } from './calculateTotal'; // adjust import path

describe('calculateTotalAmount', () => {
  it('should return 0 for empty string', () => {
    expect(calculateTotalAmount('')).toBe(0);
  });

  it('should return 0 for string with only whitespace', () => {
    expect(calculateTotalAmount('   ')).toBe(0);
    expect(calculateTotalAmount('\n\n')).toBe(0);
    expect(calculateTotalAmount(', , ,')).toBe(0);
  });

  it('should handle whitespaces', () => {
    expect(calculateTotalAmount('   100  \n  200')).toBe(300);
    expect(calculateTotalAmount('  ,150,   ')).toBe(150);
    expect(calculateTotalAmount(',\t123\n\r456 , ,')).toBe(579);
  });

  it('should handle single number', () => {
    expect(calculateTotalAmount('100')).toBe(100);
    expect(calculateTotalAmount('50.5')).toBe(50.5);
  });

  it('should handle comma-separated values', () => {
    expect(calculateTotalAmount('100,200,300')).toBe(600);
    expect(calculateTotalAmount('100, 200, 300')).toBe(600);
    expect(calculateTotalAmount('1.5, 2.5, 3.5')).toBe(7.5);
  });

  it('should handle newline-separated values', () => {
    expect(calculateTotalAmount('100\n200\n300')).toBe(600);
    expect(calculateTotalAmount('100\n 200\n 300')).toBe(600);
  });

  it('should handle mixed delimiters', () => {
    expect(calculateTotalAmount('100,200\n300')).toBe(600);
    expect(calculateTotalAmount('100\n200,300')).toBe(600);
    expect(calculateTotalAmount('100, 200\n300, 400')).toBe(1000);
  });

  it('should handle consecutive delimiters', () => {
    expect(calculateTotalAmount('100,,200')).toBe(300);
    expect(calculateTotalAmount('100\n\n200')).toBe(300);
    expect(calculateTotalAmount('100, ,200')).toBe(300);
  });

  it('should handle leading and trailing delimiters', () => {
    expect(calculateTotalAmount(',100,200')).toBe(300);
    expect(calculateTotalAmount('100,200,')).toBe(300);
    expect(calculateTotalAmount(',100,200,')).toBe(300);
    expect(calculateTotalAmount('\n100\n200\n')).toBe(300);
  });

  it('should ignore invalid numbers', () => {
    expect(calculateTotalAmount('100, abc, 200')).toBe(300);
    expect(calculateTotalAmount('100, 200, invalid, 300')).toBe(600);
    expect(calculateTotalAmount('not a number')).toBe(0);
  });

  it('should handle decimal numbers', () => {
    expect(calculateTotalAmount('10.5, 20.25, 30.75')).toBe(61.5);
    expect(calculateTotalAmount('0.1, 0.2, 0.3')).toBeCloseTo(0.6);
  });

  it('should handle complex mixed input', () => {
    expect(calculateTotalAmount('100, 200\n300, 400\n500')).toBe(1500);
    expect(calculateTotalAmount('1.5, 2.5\n3.5, 4.5')).toBe(12);
  });

  it('should handle large numbers', () => {
    expect(calculateTotalAmount('1000000, 2000000')).toBe(3000000);
  });

  it('should handle negative numbers', () => {
    expect(calculateTotalAmount('100, -50, 25')).toBe(75);
    expect(calculateTotalAmount('-10, -20, -30')).toBe(-60);
  });

  it('should ignore invalid number', () => {
    expect(calculateTotalAmount('12three\n45')).toBe(57)
    expect(calculateTotalAmount('abc,100')).toBe(100)
    expect(calculateTotalAmount('123.45.67')).toBe(123.45)
  })
});