/**
 * String utility functions for text manipulation and validation.
 * This module provides various string processing capabilities.
 */

/**
 * Converts a string to uppercase and trims whitespace.
 * 
 * @param text - The input string to process
 * @returns The processed uppercase string
 * 
 * @example
 * toUpperCaseTrimmed("  hello world  ") // returns "HELLO WORLD"
 */
export function toUpperCaseTrimmed(text: string): string {
  return text.trim().toUpperCase();
}

/**
 * Reverses the characters in a string.
 * 
 * @param str - The string to reverse
 * @returns The reversed string
 * 
 * @example
 * reverseString("hello") // returns "olleh"
 */
export function reverseString(inputString: string): string {
  return inputString.split('').reverse().join('');
}

/**
 * Checks if a string contains only alphabetic characters.
 * 
 * @param str - The string to validate
 * @returns True if the string contains only letters
 * @throws {Error} If the input is not a string
 * 
 * @example
 * isAlpha("Hello") // returns true
 * isAlpha("Hello123") // returns false
 */
export function isAlpha(str: string): boolean {
  if (typeof str !== 'string') {
    throw new Error('Input must be a string');
  }
  return /^[a-zA-Z]+$/.test(str);
}

/**
 * Extracts the domain name from a URL string.
 * 
 * @param url - The full URL to parse
 * @returns The domain name extracted from the URL
 * @throws {Error} If the URL format is invalid
 * 
 * @example
 * extractDomain("https://www.example.com/path") // returns "www.example.com"
 */
export function extractDomain(urlString: string): string {
  try {
    const url = new URL(urlString);
    return url.hostname;
  } catch {
    throw new Error('Invalid URL format');
  }
}

/**
 * Counts the number of words in a text string.
 * 
 * @param text - The text to analyze
 * @returns The number of words in the text
 */
export function countWords(text: string): number {
  const words = text.trim().split(/\s+/);
  return words.length;
}

/**
 * Replaces all occurrences of a substring in a string.
 * 
 * @param source - The source string
 * @param searchValue - The substring to find
 * @param replaceValue - The replacement string
 * @returns The string with replacements applied
 */
export function replaceAll(source: string, searchValue: string, replaceValue: string): string {
  return source.split(searchValue).join(replaceValue);
}

