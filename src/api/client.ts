/**
 * API client for making HTTP requests with comprehensive configuration options.
 * This module handles network communication with various validation rules.
 */

import {
  validatePort,
  validateTimeout,
  validateRetryCount,
  validateFileSize
} from '../utils/validation';

/**
 * Configuration options for API client requests.
 */
export interface ApiClientConfig {
  /** The base URL for API requests */
  baseUrl: string;
  
  /** Port number for the API server */
  port: number;
  
  /** Request timeout in milliseconds */
  timeout: number;
  
  /** Maximum number of retry attempts */
  maxRetries: number;
  
  /** Maximum file upload size in bytes */
  maxUploadSize: number;
  
  /** API authentication token */
  apiKey?: string;
}

/**
 * Creates a new API client instance with the provided configuration.
 * 
 * @param config - Configuration object for the API client
 * @returns A configured API client instance
 * @throws {RangeError} If any configuration value is outside valid range
 * 
 * @example
 * ```typescript
 * const client = createApiClient({
 *   baseUrl: 'https://api.example.com',
 *   port: 443,
 *   timeout: 5000,
 *   maxRetries: 3,
 *   maxUploadSize: 1048576
 * });
 * ```
 * 
 * @remarks
 * Configuration parameter ranges:
 * - port: 1 to 65535 (inclusive)
 * - timeout: 0 to 300,000 milliseconds (5 minutes, inclusive)
 * - maxRetries: 0 to 10 (inclusive)
 * - maxUploadSize: 0 to 10,737,418,240 bytes (10GB, inclusive)
 */
export function createApiClient(config: ApiClientConfig): ApiClient {
  // Validate configuration parameters
  const validatedPort = validatePort(config.port);
  const validatedTimeout = validateTimeout(config.timeout);
  const validatedRetries = validateRetryCount(config.maxRetries);
  const validatedUploadSize = validateFileSize(config.maxUploadSize);
  
  return new ApiClient({
    ...config,
    port: validatedPort,
    timeout: validatedTimeout,
    maxRetries: validatedRetries,
    maxUploadSize: validatedUploadSize
  });
}

/**
 * API client class for making HTTP requests.
 */
export class ApiClient {
  private config: Required<ApiClientConfig>;
  
  constructor(config: ApiClientConfig) {
    this.config = {
      baseUrl: config.baseUrl,
      port: config.port,
      timeout: config.timeout,
      maxRetries: config.maxRetries,
      maxUploadSize: config.maxUploadSize,
      apiKey: config.apiKey || ''
    };
  }
  
  /**
   * Makes a GET request to the specified endpoint.
   * 
   * @param endpoint - The API endpoint path
   * @returns Promise resolving to the response data
   */
  async get<T>(endpoint: string): Promise<T> {
    const url = `${this.config.baseUrl}:${this.config.port}${endpoint}`;
    // Implementation would make actual HTTP request
    return {} as T;
  }
  
  /**
   * Makes a POST request with file upload.
   * 
   * @param endpoint - The API endpoint path
   * @param fileData - The file data to upload
   * @returns Promise resolving to the upload response
   * @throws {RangeError} If file size exceeds maximum allowed size
   */
  async uploadFile(endpoint: string, fileData: Buffer): Promise<{ success: boolean; fileId: string }> {
    if (fileData.length > this.config.maxUploadSize) {
      throw new RangeError(`File size ${fileData.length} exceeds maximum allowed size ${this.config.maxUploadSize}`);
    }
    // Implementation would upload the file
    return { success: true, fileId: 'file-123' };
  }
}

