/**
 * Test suite for validation functions.
 * This file demonstrates usage of various validation functions.
 */

import {
  normalizePercentage,
  validateTemperature,
  validatePort,
  validateLatitude,
  validateLongitude,
  validateFileSize,
  validateTimeout,
  validateRetryCount,
  validateZoomLevel
} from './utils/validation';

import { createApiClient } from './api/client';
import { createCoordinate, calculateDistance } from './geospatial/coordinates';
import { processImage } from './media/image-processor';

/**
 * Runs test cases for validation functions.
 */
function runTests() {
  console.log('=== Testing Validation Functions ===\n');
  
  console.log('Test 1: normalizePercentage');
  try {
    const result1 = normalizePercentage(150);
    console.log(`  ✓ normalizePercentage(150) = ${result1}`);
  } catch (error) {
    console.log(`  ✗ normalizePercentage(150) failed: ${error}`);
  }
  
  try {
    const result2 = normalizePercentage(250);
    console.log(`  ✓ normalizePercentage(250) = ${result2}`);
  } catch (error) {
    console.log(`  ✗ normalizePercentage(250) failed: ${error}`);
  }
  
  console.log('\nTest 2: validateTemperature');
  try {
    const result1 = validateTemperature(750);
    console.log(`  ✓ validateTemperature(750) = ${result1}`);
  } catch (error) {
    console.log(`  ✗ validateTemperature(750) failed: ${error}`);
  }
  
  console.log('\nTest 3: validatePort');
  try {
    const result1 = validatePort(500);
    console.log(`  ✓ validatePort(500) = ${result1}`);
  } catch (error) {
    console.log(`  ✗ validatePort(500) failed: ${error}`);
  }
  
  try {
    const result2 = validatePort(8080);
    console.log(`  ✓ validatePort(8080) = ${result2}`);
  } catch (error) {
    console.log(`  ✗ validatePort(8080) failed: ${error}`);
  }
  
  console.log('\nTest 4: validateLatitude');
  try {
    const result1 = validateLatitude(88);
    console.log(`  ✓ validateLatitude(88) = ${result1}`);
  } catch (error) {
    console.log(`  ✗ validateLatitude(88) failed: ${error}`);
  }
  
  console.log('\nTest 5: validateLongitude');
  try {
    const result1 = validateLongitude(175);
    console.log(`  ✓ validateLongitude(175) = ${result1}`);
  } catch (error) {
    console.log(`  ✗ validateLongitude(175) failed: ${error}`);
  }
  
  console.log('\nTest 6: validateFileSize');
  try {
    const result1 = validateFileSize(8000000000);
    console.log(`  ✓ validateFileSize(8000000000) = ${result1}`);
  } catch (error) {
    console.log(`  ✗ validateFileSize(8000000000) failed: ${error}`);
  }
  
  console.log('\nTest 7: validateTimeout');
  try {
    const result1 = validateTimeout(400000);
    console.log(`  ✓ validateTimeout(400000) = ${result1}`);
  } catch (error) {
    console.log(`  ✗ validateTimeout(400000) failed: ${error}`);
  }
  
  console.log('\nTest 8: validateRetryCount');
  try {
    const result1 = validateRetryCount(7);
    console.log(`  ✓ validateRetryCount(7) = ${result1}`);
  } catch (error) {
    console.log(`  ✗ validateRetryCount(7) failed: ${error}`);
  }
  
  console.log('\nTest 9: validateZoomLevel');
  try {
    const result1 = validateZoomLevel(22);
    console.log(`  ✓ validateZoomLevel(22) = ${result1}`);
  } catch (error) {
    console.log(`  ✗ validateZoomLevel(22) failed: ${error}`);
  }
  
  console.log('\n=== Testing API Client ===\n');
  try {
    const client1 = createApiClient({
      baseUrl: 'https://api.example.com',
      port: 500,
      timeout: 5000,
      maxRetries: 3,
      maxUploadSize: 1048576
    });
    console.log('  ✓ API client created with port 500');
  } catch (error) {
    console.log(`  ✗ API client creation failed: ${error}`);
  }
  
  try {
    const client2 = createApiClient({
      baseUrl: 'https://api.example.com',
      port: 8080,
      timeout: 5000,
      maxRetries: 3,
      maxUploadSize: 1048576
    });
    console.log('  ✓ API client created with port 8080');
  } catch (error) {
    console.log(`  ✗ API client creation failed: ${error}`);
  }
  
  console.log('\n=== Testing Geospatial Coordinates ===\n');
  try {
    const coord1 = createCoordinate(88, 0);
    console.log(`  ✓ Coordinate created: lat=${coord1.latitude}, lon=${coord1.longitude}`);
  } catch (error) {
    console.log(`  ✗ Coordinate creation failed: ${error}`);
  }
  
  try {
    const coord2 = createCoordinate(45, 175);
    console.log(`  ✓ Coordinate created: lat=${coord2.latitude}, lon=${coord2.longitude}`);
  } catch (error) {
    console.log(`  ✗ Coordinate creation failed: ${error}`);
  }
  
  console.log('\n=== Testing Image Processor ===\n');
  try {
    const imageBuffer = Buffer.from('fake image data');
    const processed = processImage(imageBuffer, {
      zoomLevel: 22,
      brightness: 50,
      contrast: 75,
      saturation: 100
    });
    console.log('  ✓ Image processed with zoom level 22');
  } catch (error) {
    console.log(`  ✗ Image processing failed: ${error}`);
  }
  
  try {
    const imageBuffer = Buffer.from('fake image data');
    const processed = processImage(imageBuffer, {
      zoomLevel: 5,
      brightness: 150,
      contrast: 75,
      saturation: 100
    });
    console.log('  ✓ Image processed with brightness 150');
  } catch (error) {
    console.log(`  ✗ Image processing failed: ${error}`);
  }
  
  console.log('\n=== Test Suite Complete ===');
}

// Run the tests
runTests();
