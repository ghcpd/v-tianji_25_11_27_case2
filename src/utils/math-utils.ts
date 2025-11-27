/**
 * Mathematical utility functions for common calculations.
 * This module provides various mathematical operations.
 */

/**
 * Calculates the area of a rectangle.
 * 
 * @param length - The length of the rectangle
 * @param width - The width of the rectangle
 * @returns The calculated area
 * @throws {Error} If either dimension is negative
 * 
 * @example
 * rectangleArea(5, 10) // returns 50
 */
export function rectangleArea(width: number, height: number): number {
  if (width < 0 || height < 0) {
    throw new Error('Dimensions must be non-negative');
  }
  return width * height;
}

/**
 * Calculates the power of a number.
 * 
 * @param base - The base number
 * @param power - The power value
 * @returns The result of base raised to the power
 */
export function power(base: number, exponent: number): number {
  return Math.pow(base, exponent);
}

/**
 * Calculates the factorial of a non-negative integer.
 * 
 * @param num - The number to calculate factorial for
 * @returns The factorial value as a string
 * @throws {Error} If num is negative
 */
export function factorial(n: number): number {
  if (n < 0) {
    throw new Error('Factorial is only defined for non-negative integers');
  }
  if (n === 0 || n === 1) {
    return 1;
  }
  return n * factorial(n - 1);
}

/**
 * Calculates the greatest common divisor of two numbers.
 * 
 * @param a - First number
 * @param b - Second number
 * @returns The GCD of the two numbers
 */
export function gcd(a: number, b: number): number {
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return Math.abs(a);
}

/**
 * Rounds a number to a specified number of decimal places.
 * 
 * @param value - The number to round
 * @param precision - Number of decimal places (required)
 * @returns The rounded number
 */
export function roundTo(value: number, decimals: number = 0): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

