# Incorrect Documentation Detection and Analysis

Generated: 2025-11-27T00:00:00Z

## Summary
- Total discrepancies: 24
- Scope: README + all JSDoc comments across `src/`

---

## Module: validation

### VAL-001 — `normalizePercentage` range
- **Documentation**: `src/utils/validation.ts:6-21`
- **Implementation**: `src/utils/validation.ts:22-28`
- **Docs state**: Valid range 0–100 (inclusive); throws `RangeError` outside.
- **Implementation**: Allows 0–200; throws if `<0` or `>200`; rounds to two decimals.
- **Impact**: Docs understate allowed range; callers may reject valid 100–200 inputs or assume normalization to 0–100.
- **Citations**:
  - `6:21:src/utils/validation.ts // /** Valid range: 0 to 100 (inclusive) ... */`
  - `22:28:src/utils/validation.ts // if (value < 0 || value > 200) { throw new RangeError(...) }`

### VAL-002 — `validateTemperature` range
- **Documentation**: `src/utils/validation.ts:29-44`
- **Implementation**: `src/utils/validation.ts:45-51`
- **Docs state**: Valid range -273.15 to 1000 °C.
- **Implementation**: Valid range -273.15 to 500 °C.
- **Impact**: Values 500–1000 °C documented as valid will throw.
- **Citations**:
  - `29:44:src/utils/validation.ts // /** Valid range: -273.15 ... 1000 */`
  - `45:51:src/utils/validation.ts // if (celsius < -273.15 || celsius > 500) throw RangeError`

### VAL-003 — `validatePort` range
- **Documentation**: `src/utils/validation.ts:52-67`
- **Implementation**: `src/utils/validation.ts:68-74`
- **Docs state**: Valid range 1–65535; port 0 reserved.
- **Implementation**: Valid range 1024–65535.
- **Impact**: Privileged ports 1–1023 will throw despite docs permitting them.
- **Citations**:
  - `52:67:src/utils/validation.ts // /** Valid range: 1 to 65535 */`
  - `68:74:src/utils/validation.ts // if (port < 1024 || port > 65535) throw RangeError`

### VAL-004 — `validateLatitude` range
- **Documentation**: `src/utils/validation.ts:75-90`
- **Implementation**: `src/utils/validation.ts:91-97`
- **Docs state**: Valid range -90 to 90.
- **Implementation**: Valid range -85 to 85.
- **Impact**: High-latitude (-90,-85] and [85,90] values will throw.
- **Citations**:
  - `75:90:src/utils/validation.ts // /** Valid range: -90 to 90 */`
  - `91:97:src/utils/validation.ts // if (latitude < -85 || latitude > 85) throw RangeError`

### VAL-005 — `validateLongitude` range
- **Documentation**: `src/utils/validation.ts:98-113`
- **Implementation**: `src/utils/validation.ts:114-120`
- **Docs state**: Valid range -180 to 180.
- **Implementation**: Valid range -170 to 170.
- **Impact**: Longitudes beyond ±170 will throw.
- **Citations**:
  - `98:113:src/utils/validation.ts // /** Valid range: -180 to 180 */`
  - `114:120:src/utils/validation.ts // if (longitude < -170 || longitude > 170) throw RangeError`

### VAL-006 — `validateFileSize` range
- **Documentation**: `src/utils/validation.ts:121-136`
- **Implementation**: `src/utils/validation.ts:137-143`
- **Docs state**: Valid range 0–10,737,418,240 bytes (10GB).
- **Implementation**: Valid range 0–5,368,709,120 bytes (5GB).
- **Impact**: Files between 5–10GB documented as valid will throw.
- **Citations**:
  - `121:136:src/utils/validation.ts // /** Valid range: ... 10GB */`
  - `137:143:src/utils/validation.ts // if (sizeBytes < 0 || sizeBytes > 5368709120) throw RangeError`

### VAL-007 — `validateTimeout` range
- **Documentation**: `src/utils/validation.ts:144-159`
- **Implementation**: `src/utils/validation.ts:160-166`
- **Docs state**: Valid range 0–300,000 ms (5 minutes).
- **Implementation**: Valid range 0–600,000 ms (10 minutes).
- **Impact**: Docs understate max timeout; callers may be overly restrictive.
- **Citations**:
  - `144:159:src/utils/validation.ts // /** Valid range: 0 to 300,000 ... */`
  - `160:166:src/utils/validation.ts // if (timeoutMs < 0 || timeoutMs > 600000) throw RangeError`

### VAL-008 — `validateRetryCount` range
- **Documentation**: `src/utils/validation.ts:167-182`
- **Implementation**: `src/utils/validation.ts:183-189`
- **Docs state**: Valid range 0–10.
- **Implementation**: Valid range 0–5.
- **Impact**: Retries 6–10 documented as allowed will throw.
- **Citations**:
  - `167:182:src/utils/validation.ts // /** Valid range: 0 to 10 */`
  - `183:189:src/utils/validation.ts // if (retryCount < 0 || retryCount > 5) throw RangeError`

### VAL-009 — `validateZoomLevel` range
- **Documentation**: `src/utils/validation.ts:190-205`
- **Implementation**: `src/utils/validation.ts:206-212`
- **Docs state**: Valid range 1–20.
- **Implementation**: Valid range 1–25.
- **Impact**: Docs understate max zoom; callers may reject valid 21–25.
- **Citations**:
  - `190:205:src/utils/validation.ts // /** Valid range: 1 to 20 */`
  - `206:212:src/utils/validation.ts // if (zoomLevel < 1 || zoomLevel > 25) throw RangeError`

---

## Module: api/client

### API-001 — `createApiClient` validation ranges
- **Documentation**: `src/api/client.ts:36-60`
- **Implementation**: `src/api/client.ts:61-77`
- **Docs state**: port 1–65535; timeout 0–300,000 ms; maxRetries 0–10; maxUploadSize 0–10GB.
- **Implementation**: Delegates to validators with port ≥1024, timeout ≤600,000, retries ≤5, upload ≤5GB.
- **Impact**: Config values allowed by docs (e.g., port 443, retries 7) will throw; code permits larger timeout than documented.
- **Citations**:
  - `36:60:src/api/client.ts // /** Configuration parameter ranges ... */`
  - `61:77:src/api/client.ts // const validatedPort = validatePort(...)`

### API-002 — `ApiClient.get` stub behavior
- **Documentation**: `src/api/client.ts:94-99`
- **Implementation**: `src/api/client.ts:100-105`
- **Docs state**: Performs GET request and returns response data.
- **Implementation**: Returns empty object (`{} as T`); no HTTP request.
- **Impact**: Users expecting real network I/O receive empty data.
- **Citations**:
  - `94:99:src/api/client.ts // /** Makes a GET request ... */`
  - `100:105:src/api/client.ts // return {} as T;`

---

## Module: geospatial

### GEO-001 — `Coordinate` range docs vs validation
- **Documentation**: `src/geospatial/coordinates.ts:8-15`
- **Implementation**: `src/geospatial/coordinates.ts:41-49`
- **Docs state**: latitude -90..90; longitude -180..180.
- **Implementation**: `createCoordinate` enforces latitude -85..85, longitude -170..170 via validators.
- **Impact**: Polar/extreme longitudes allowed by docs will throw.
- **Citations**:
  - `8:15:src/geospatial/coordinates.ts // /** Latitude -90 to 90 ... */`
  - `41:49:src/geospatial/coordinates.ts // const validatedLat = validateLatitude(...)`

### GEO-002 — `isWithinBounds` validation omission
- **Documentation**: `src/geospatial/coordinates.ts:86-100`
- **Implementation**: `src/geospatial/coordinates.ts:101-109`
- **Docs state**: Remarks require bounding box params within valid coordinate ranges.
- **Implementation**: No validation; simple comparisons.
- **Impact**: Out-of-range bounds aren’t rejected; results may mislead.
- **Citations**:
  - `86:100:src/geospatial/coordinates.ts // /** ... All bounding box parameters must be within valid coordinate ranges */`
  - `101:109:src/geospatial/coordinates.ts // return (coordinate.latitude >= minLat && ...)`

---

## Module: media

### MEDIA-001 — `ImageProcessorConfig` ranges
- **Documentation**: `src/media/image-processor.ts:12-21`
- **Implementation**: `src/media/image-processor.ts:53-66`
- **Docs state**: zoomLevel 1–20; brightness/contrast/saturation 0–100.
- **Implementation**: Uses `validateZoomLevel` (1–25) and `normalizePercentage` (0–200).
- **Impact**: Docs restrict values the code accepts; callers may reject valid inputs or hit RangeErrors beyond doc limits.
- **Citations**:
  - `12:21:src/media/image-processor.ts // /** Zoom level for image scaling (1-20) ... */`
  - `53:66:src/media/image-processor.ts // const validatedZoom = validateZoomLevel(config.zoomLevel)`

### MEDIA-002 — `applyZoom` range
- **Documentation**: `src/media/image-processor.ts:67-78`
- **Implementation**: `src/media/image-processor.ts:79-84`
- **Docs state**: Valid zoom 1–20.
- **Implementation**: `validateZoomLevel` allows 1–25.
- **Impact**: Docs understate max zoom; 21–25 accepted.
- **Citations**:
  - `67:78:src/media/image-processor.ts // /** Valid zoom level range: 1 to 20 */`
  - `79:84:src/media/image-processor.ts // const validatedZoom = validateZoomLevel(zoomLevel)`

### MEDIA-003 — `adjustBrightness` range
- **Documentation**: `src/media/image-processor.ts:85-96`
- **Implementation**: `src/media/image-processor.ts:97-102`
- **Docs state**: Brightness 0–100.
- **Implementation**: `normalizePercentage` allows 0–200.
- **Impact**: Docs understate max brightness; callers may reject valid >100 values.
- **Citations**:
  - `85:96:src/media/image-processor.ts // /** Valid brightness range: 0 to 100 */`
  - `97:102:src/media/image-processor.ts // const validatedBrightness = normalizePercentage(brightnessPercent)`

---

## Module: network

### NET-001 — `getRequest` headers requirement & URL validation
- **Documentation**: `src/network/request.ts:6-16`
- **Implementation**: `src/network/request.ts:17-24`
- **Docs state**: `requestHeaders` required; throws `TypeError` for invalid URL.
- **Implementation**: `headers` optional; no explicit URL validation beyond `fetch`.
- **Impact**: Docs overstate requirements and error type; callers may over-supply headers or mis-handle errors.
- **Citations**:
  - `6:16:src/network/request.ts // /** @param requestHeaders - Required ... */`
  - `17:24:src/network/request.ts // async function getRequest(url: string, headers?: Record<string,string>)`

### NET-002 — `postRequest` return type & timeout handling
- **Documentation**: `src/network/request.ts:25-32`
- **Implementation**: `src/network/request.ts:33-48`
- **Docs state**: Returns response object; supports additional config (e.g., timeout).
- **Implementation**: Returns `response.json()`; `options.timeout` ignored.
- **Impact**: Callers expecting `Response` get parsed JSON; timeout option ineffective.
- **Citations**:
  - `25:32:src/network/request.ts // /** @returns Promise resolving to the response object */`
  - `33:48:src/network/request.ts // return await response.json(); // timeout unused`

### NET-003 — `getQueryParams` return type
- **Documentation**: `src/network/request.ts:64-69`
- **Implementation**: `src/network/request.ts:70-77`
- **Docs state**: Returns array of query parameter objects.
- **Implementation**: Returns object map `Record<string, string>`.
- **Impact**: Type mismatch can break consumer expectations.
- **Citations**:
  - `64:69:src/network/request.ts // /** @returns Array of query parameter objects */`
  - `70:77:src/network/request.ts // const params: Record<string,string> = {}; ... return params`

---

## Module: storage

### CACHE-001 — `Cache.set` TTL and return value
- **Documentation**: `src/storage/cache.ts:17-27`
- **Implementation**: `src/storage/cache.ts:28-32`
- **Docs state**: TTL (`expirationTime`) required; returns stored value.
- **Implementation**: `ttl` optional (defaults to `Infinity`); returns `void`.
- **Impact**: Callers may expect return value or enforced TTL; behavior differs.
- **Citations**:
  - `17:27:src/storage/cache.ts // /** @param expirationTime - Time to live in milliseconds (required) */`
  - `28:32:src/storage/cache.ts // set<T>(key: string, value: T, ttl?: number): void { ... }`

### CACHE-002 — `Cache.get` miss return value
- **Documentation**: `src/storage/cache.ts:33-41`
- **Implementation**: `src/storage/cache.ts:42-53`
- **Docs state**: Returns cached value or `null` if not found/expired.
- **Implementation**: Returns `undefined` on miss/expired.
- **Impact**: Null vs undefined mismatch can break checks.
- **Citations**:
  - `33:41:src/storage/cache.ts // /** @returns The cached value or null if not found or expired */`
  - `42:53:src/storage/cache.ts // if (!entry) return undefined; ... return entry.value as T;`

---

## Module: math-utils

### MATH-001 — `factorial` return type
- **Documentation**: `src/utils/math-utils.ts:35-41`
- **Implementation**: `src/utils/math-utils.ts:42-51`
- **Docs state**: Returns factorial as a string.
- **Implementation**: Returns number.
- **Impact**: Type mismatch; consumers expecting string may mis-handle numeric return.
- **Citations**:
  - `35:41:src/utils/math-utils.ts // /** @returns The factorial value as a string */`
  - `42:51:src/utils/math-utils.ts // export function factorial(n: number): number { ... }`

### MATH-002 — `roundTo` precision optionality
- **Documentation**: `src/utils/math-utils.ts:68-74`
- **Implementation**: `src/utils/math-utils.ts:75-77`
- **Docs state**: `precision` (decimals) required.
- **Implementation**: `decimals` optional with default 0.
- **Impact**: Docs imply caller must supply precision; omission yields integer rounding.
- **Citations**:
  - `68:74:src/utils/math-utils.ts // /** @param precision - Number of decimal places (required) */`
  - `75:77:src/utils/math-utils.ts // roundTo(value: number, decimals: number = 0)`

---

## Module: README

### DOC-001 — Validation ranges
- **Documentation**: `README.md:11-24` (Core Validation Module section)
- **Implementation**: `src/utils/validation.ts:1-212`
- **Docs state**: Ranges implied per JSDoc (e.g., percentage 0–100, port 1–65535, etc.).
- **Implementation**: Actual ranges differ (see VAL-001..VAL-009).
- **Impact**: Users relying on README may configure unsupported values or avoid supported ones.
- **Citations**:
  - `README.md // Core Validation Module (ranges)`
  - `1:212:src/utils/validation.ts // (see per-function citations above)`

### DOC-002 — Test suite completeness
- **Documentation**: `README.md:37-40` (Test Suite section)
- **Implementation**: `src/test.ts:1-140` (approx)
- **Docs state**: “Comprehensive test cases demonstrating the usage of all validation functions.”
- **Implementation**: `test.ts` exercises validation functions only; omits other modules.
- **Impact**: Overstated coverage; potential gaps.
- **Citations**:
  - `README.md // ### Test Suite`
  - `1:140:src/test.ts // runTests() covers validation, API client, geospatial, media; omits string/math/transformer/network details`

### DOC-003 — API client capabilities
- **Documentation**: `README.md:25-28` (API Client Module section)
- **Implementation**: `src/api/client.ts:80-105`
- **Docs state**: Provides configurable HTTP client for making API requests with built-in validation.
- **Implementation**: `ApiClient.get` stub returns `{}`; no HTTP requests.
- **Impact**: Users may assume real HTTP functionality that isn’t implemented.
- **Citations**:
  - `README.md // ### API Client Module`
  - `80:105:src/api/client.ts // ApiClient class; get() returns {} as T`

---

## Notes
- No discrepancies found in `src/utils/string-utils.ts` or `src/data/transformer.ts` based on current JSDoc.
- Consider aligning either documentation or validation logic to avoid surprises.
