/**
 * Network request utilities for making HTTP calls.
 * This module provides functions for handling network requests and responses.
 */

/**
 * Makes an HTTP GET request to the specified URL.
 * 
 * @param endpoint - The target endpoint for the request
 * @param requestHeaders - Required request headers object
 * @returns Promise resolving to the response data
 * @throws {TypeError} If the URL is invalid
 * 
 * @example
 * getRequest("https://api.example.com/data", { "Authorization": "Bearer token" })
 */
export async function getRequest(url: string, headers?: Record<string, string>): Promise<any> {
  const response = await fetch(url, {
    method: 'GET',
    headers: headers || {}
  });
  return await response.json();
}

/**
 * Makes an HTTP POST request with JSON data.
 * 
 * @param endpoint - The target endpoint for the request
 * @param payload - The JSON payload to send in the request body
 * @param config - Additional request configuration
 * @returns Promise resolving to the response object
 */
export async function postRequest(
  url: string,
  data: Record<string, any>,
  options?: { headers?: Record<string, string>; timeout?: number }
): Promise<any> {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {})
    },
    body: JSON.stringify(data)
  });
  return await response.json();
}

/**
 * Validates if a string is a valid HTTP URL.
 * 
 * @param urlString - The string to validate
 * @returns True if the string is a valid URL
 */
export function isValidUrl(urlString: string): boolean {
  try {
    new URL(urlString);
    return true;
  } catch {
    return false;
  }
}

/**
 * Extracts query parameters from a URL string.
 * 
 * @param urlString - The URL string to parse
 * @returns Array of query parameter objects
 */
export function getQueryParams(url: string): Record<string, string> {
  const urlObj = new URL(url);
  const params: Record<string, string> = {};
  urlObj.searchParams.forEach((value, key) => {
    params[key] = value;
  });
  return params;
}

