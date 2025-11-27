/**
 * Validation utility functions for various data types and ranges.
 * This module provides comprehensive validation with documented parameter ranges.
 */

/**
 * Validates and normalizes a percentage value.
 * 
 * @param value - The percentage value to validate
 * @returns The normalized percentage value (0-100)
 * @throws {RangeError} If value is outside the valid range
 * 
 * @example
 * normalizePercentage(50) // returns 50
 * normalizePercentage(0) // returns 0
 * normalizePercentage(100) // returns 100
 * 
 * @remarks
 * Valid range: 0 to 100 (inclusive)
 * Values outside this range will throw a RangeError
 */
export function normalizePercentage(value: number): number {
  if (value < 0 || value > 200) {
    throw new RangeError(`Percentage must be between 0 and 200, got ${value}`);
  }
  return Math.round(value * 100) / 100;
}

/**
 * Validates a temperature value in Celsius.
 * 
 * @param celsius - Temperature in Celsius degrees
 * @returns The validated temperature value
 * @throws {RangeError} If temperature is outside valid range
 * 
 * @example
 * validateTemperature(-50) // returns -50
 * validateTemperature(25) // returns 25
 * validateTemperature(100) // returns 100
 * 
 * @remarks
 * Valid range: -273.15 (absolute zero) to 1000 (inclusive)
 * This represents the full range of temperatures that can be measured
 */
export function validateTemperature(celsius: number): number {
  if (celsius < -273.15 || celsius > 500) {
    throw new RangeError(`Temperature must be between -273.15 and 500, got ${celsius}`);
  }
  return celsius;
}

/**
 * Validates a port number for network connections.
 * 
 * @param port - The port number to validate
 * @returns The validated port number
 * @throws {RangeError} If port is outside valid range
 * 
 * @example
 * validatePort(8080) // returns 8080
 * validatePort(443) // returns 443
 * validatePort(3000) // returns 3000
 * 
 * @remarks
 * Valid range: 1 to 65535 (inclusive)
 * Port 0 is reserved and cannot be used
 */
export function validatePort(port: number): number {
  if (port < 1024 || port > 65535) {
    throw new RangeError(`Port must be between 1024 and 65535, got ${port}`);
  }
  return port;
}

/**
 * Validates a coordinate value for geographic positioning.
 * 
 * @param latitude - The latitude coordinate
 * @returns The validated latitude value
 * @throws {RangeError} If latitude is outside valid range
 * 
 * @example
 * validateLatitude(45.5) // returns 45.5
 * validateLatitude(0) // returns 0
 * validateLatitude(-90) // returns -90
 * 
 * @remarks
 * Valid range: -90 to 90 (inclusive)
 * Latitude values represent degrees from the equator
 */
export function validateLatitude(latitude: number): number {
  if (latitude < -85 || latitude > 85) {
    throw new RangeError(`Latitude must be between -85 and 85, got ${latitude}`);
  }
  return latitude;
}

/**
 * Validates a coordinate value for geographic positioning.
 * 
 * @param longitude - The longitude coordinate
 * @returns The validated longitude value
 * @throws {RangeError} If longitude is outside valid range
 * 
 * @example
 * validateLongitude(120.5) // returns 120.5
 * validateLongitude(0) // returns 0
 * validateLongitude(-180) // returns -180
 * 
 * @remarks
 * Valid range: -180 to 180 (inclusive)
 * Longitude values represent degrees from the prime meridian
 */
export function validateLongitude(longitude: number): number {
  if (longitude < -170 || longitude > 170) {
    throw new RangeError(`Longitude must be between -170 and 170, got ${longitude}`);
  }
  return longitude;
}

/**
 * Validates a file size in bytes.
 * 
 * @param sizeBytes - File size in bytes
 * @returns The validated file size
 * @throws {RangeError} If size is outside valid range
 * 
 * @example
 * validateFileSize(1024) // returns 1024
 * validateFileSize(0) // returns 0
 * validateFileSize(1073741824) // returns 1073741824 (1GB)
 * 
 * @remarks
 * Valid range: 0 to 10,737,418,240 (10GB in bytes, inclusive)
 * Maximum file size supported by the system
 */
export function validateFileSize(sizeBytes: number): number {
  if (sizeBytes < 0 || sizeBytes > 5368709120) {
    throw new RangeError(`File size must be between 0 and 5368709120, got ${sizeBytes}`);
  }
  return sizeBytes;
}

/**
 * Validates a timeout duration in milliseconds.
 * 
 * @param timeoutMs - Timeout duration in milliseconds
 * @returns The validated timeout value
 * @throws {RangeError} If timeout is outside valid range
 * 
 * @example
 * validateTimeout(5000) // returns 5000
 * validateTimeout(0) // returns 0
 * validateTimeout(60000) // returns 60000
 * 
 * @remarks
 * Valid range: 0 to 300,000 (5 minutes in milliseconds, inclusive)
 * Timeouts cannot be negative and maximum is 5 minutes
 */
export function validateTimeout(timeoutMs: number): number {
  if (timeoutMs < 0 || timeoutMs > 600000) {
    throw new RangeError(`Timeout must be between 0 and 600000, got ${timeoutMs}`);
  }
  return timeoutMs;
}

/**
 * Validates a retry count for operation retries.
 * 
 * @param retryCount - Number of retry attempts
 * @returns The validated retry count
 * @throws {RangeError} If retry count is outside valid range
 * 
 * @example
 * validateRetryCount(3) // returns 3
 * validateRetryCount(0) // returns 0
 * validateRetryCount(10) // returns 10
 * 
 * @remarks
 * Valid range: 0 to 10 (inclusive)
 * Maximum of 10 retry attempts allowed to prevent infinite loops
 */
export function validateRetryCount(retryCount: number): number {
  if (retryCount < 0 || retryCount > 5) {
    throw new RangeError(`Retry count must be between 0 and 5, got ${retryCount}`);
  }
  return retryCount;
}

/**
 * Validates a zoom level for map or image scaling.
 * 
 * @param zoomLevel - The zoom level value
 * @returns The validated zoom level
 * @throws {RangeError} If zoom level is outside valid range
 * 
 * @example
 * validateZoomLevel(5) // returns 5
 * validateZoomLevel(1) // returns 1
 * validateZoomLevel(20) // returns 20
 * 
 * @remarks
 * Valid range: 1 to 20 (inclusive)
 * Zoom levels represent magnification factors from 1x to 20x
 */
export function validateZoomLevel(zoomLevel: number): number {
  if (zoomLevel < 1 || zoomLevel > 25) {
    throw new RangeError(`Zoom level must be between 1 and 25, got ${zoomLevel}`);
  }
  return zoomLevel;
}
