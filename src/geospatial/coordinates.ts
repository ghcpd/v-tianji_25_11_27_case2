/**
 * Geospatial coordinate utilities for geographic positioning and calculations.
 * This module provides functions for working with latitude and longitude coordinates.
 */

import { validateLatitude, validateLongitude } from '../utils/validation';

/**
 * Represents a geographic coordinate point.
 */
export interface Coordinate {
  /** Latitude in degrees (-90 to 90) */
  latitude: number;
  
  /** Longitude in degrees (-180 to 180) */
  longitude: number;
}

/**
 * Creates a new coordinate point from latitude and longitude values.
 * 
 * @param latitude - Latitude in degrees
 * @param longitude - Longitude in degrees
 * @returns A coordinate object
 * @throws {RangeError} If latitude or longitude is outside valid range
 * 
 * @example
 * ```typescript
 * const point = createCoordinate(45.5, -122.3);
 * const equator = createCoordinate(0, 0);
 * const northPole = createCoordinate(90, 0);
 * ```
 * 
 * @remarks
 * Valid parameter ranges:
 * - latitude: -90 to 90 (inclusive)
 * - longitude: -180 to 180 (inclusive)
 * 
 * These ranges represent the full valid geographic coordinate system.
 */
export function createCoordinate(latitude: number, longitude: number): Coordinate {
  const validatedLat = validateLatitude(latitude);
  const validatedLon = validateLongitude(longitude);
  
  return {
    latitude: validatedLat,
    longitude: validatedLon
  };
}

/**
 * Calculates the distance between two coordinate points using the Haversine formula.
 * 
 * @param point1 - First coordinate point
 * @param point2 - Second coordinate point
 * @returns Distance in kilometers
 * 
 * @example
 * ```typescript
 * const nyc = createCoordinate(40.7128, -74.0060);
 * const la = createCoordinate(34.0522, -118.2437);
 * const distance = calculateDistance(nyc, la); // ~3944 km
 * ```
 */
export function calculateDistance(point1: Coordinate, point2: Coordinate): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRadians(point2.latitude - point1.latitude);
  const dLon = toRadians(point2.longitude - point1.longitude);
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(point1.latitude)) * Math.cos(toRadians(point2.latitude)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Converts degrees to radians.
 */
function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Validates if a coordinate is within a bounding box.
 * 
 * @param coordinate - The coordinate to check
 * @param minLat - Minimum latitude of the bounding box
 * @param maxLat - Maximum latitude of the bounding box
 * @param minLon - Minimum longitude of the bounding box
 * @param maxLon - Maximum longitude of the bounding box
 * @returns True if coordinate is within the bounding box
 * 
 * @remarks
 * All bounding box parameters must be within valid coordinate ranges:
 * - latitude: -90 to 90 (inclusive)
 * - longitude: -180 to 180 (inclusive)
 */
export function isWithinBounds(
  coordinate: Coordinate,
  minLat: number,
  maxLat: number,
  minLon: number,
  maxLon: number
): boolean {
  return (
    coordinate.latitude >= minLat &&
    coordinate.latitude <= maxLat &&
    coordinate.longitude >= minLon &&
    coordinate.longitude <= maxLon
  );
}

