/**
 * Data transformation utilities for converting between different data formats.
 * This module provides functions for data manipulation and conversion.
 */

/**
 * Converts an array of numbers to a comma-separated string.
 * 
 * @param array - Array of numeric values
 * @returns Comma-separated string representation
 * 
 * @example
 * arrayToString([1, 2, 3]) // returns "1,2,3"
 */
export function arrayToString(numbers: number[]): string {
  return numbers.join(',');
}

/**
 * Parses a JSON string and returns the parsed object.
 * 
 * @param json - The JSON string to parse
 * @returns The parsed JavaScript object
 * @throws {Error} If the JSON string is malformed
 * 
 * @example
 * parseJson('{"name":"John","age":30}') // returns {name: "John", age: 30}
 */
export function parseJson(jsonString: string): any {
  try {
    return JSON.parse(jsonString);
  } catch (e) {
    throw new Error('Invalid JSON string');
  }
}

/**
 * Merges two objects into a single object.
 * 
 * @param obj1 - The first object to merge
 * @param obj2 - The second object to merge
 * @returns A new object containing merged properties
 */
export function mergeObjects(target: Record<string, any>, source: Record<string, any>): Record<string, any> {
  return { ...target, ...source };
}

/**
 * Filters an array based on a predicate function.
 * 
 * @param array - The array to filter
 * @param predicate - Function that returns true for elements to keep
 * @returns A new array with filtered elements
 */
export function filterArray<T>(array: T[], predicate: (item: T) => boolean): T[] {
  return array.filter(predicate);
}

/**
 * Maps an array to a new array using a transformation function.
 * 
 * @param array - The source array
 * @param mapper - Function to transform each element
 * @returns A new array with transformed elements
 */
export function mapArray<T, U>(array: T[], mapper: (item: T) => U): U[] {
  return array.map(mapper);
}

/**
 * Sorts an array of numbers in ascending order.
 * 
 * @param numbers - Array of numbers to sort
 * @returns A new sorted array
 */
export function sortNumbers(numbers: number[]): number[] {
  return [...numbers].sort((a, b) => a - b);
}

