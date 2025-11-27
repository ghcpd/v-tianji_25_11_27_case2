# Validation Utilities Library

A comprehensive TypeScript library providing validation functions for various data types and parameter ranges. This library is designed for use in API clients, geospatial applications, and media processing tools.

## Overview

This library provides robust validation utilities that ensure data integrity across different domains including network configuration, geographic coordinates, file operations, and image processing.

## Structure

### Core Validation Module (`src/utils/validation.ts`)

Contains validation functions for common data types:

1. **normalizePercentage** - Validates and normalizes percentage values
2. **validateTemperature** - Validates temperature values in Celsius
3. **validatePort** - Validates network port numbers
4. **validateLatitude** - Validates geographic latitude coordinates
5. **validateLongitude** - Validates geographic longitude coordinates
6. **validateFileSize** - Validates file sizes in bytes
7. **validateTimeout** - Validates timeout durations in milliseconds
8. **validateRetryCount** - Validates retry attempt counts
9. **validateZoomLevel** - Validates zoom levels for maps and images

### API Client Module (`src/api/client.ts`)

Provides a configurable HTTP client for making API requests with built-in validation for network-related parameters.

### Geospatial Module (`src/geospatial/coordinates.ts`)

Utilities for working with geographic coordinates, including distance calculations and bounding box validation.

### Image Processor Module (`src/media/image-processor.ts`)

Image processing utilities with support for zoom transformations and percentage-based adjustments.

### Test Suite (`src/test.ts`)

Comprehensive test cases demonstrating the usage of all validation functions.

## Usage

### Installation

```bash
npm install
```

### Build

```bash
npm run build
```

### Run Tests

```bash
npm test
```

## Example Usage

```typescript
import { validatePort, normalizePercentage } from './utils/validation';
import { createApiClient } from './api/client';

// Validate a port number
const port = validatePort(8080);

// Normalize a percentage value
const brightness = normalizePercentage(75);

// Create an API client
const client = createApiClient({
  baseUrl: 'https://api.example.com',
  port: 443,
  timeout: 5000,
  maxRetries: 3,
  maxUploadSize: 1048576
});
```

## Documentation

All functions include comprehensive JSDoc documentation with:
- Parameter descriptions and types
- Return value specifications
- Valid range information
- Usage examples
- Error conditions

## Notes

- All documentation comments use JSDoc format
- Functions throw `RangeError` for values outside valid ranges
- The library is designed for use in TypeScript projects with strict type checking enabled
