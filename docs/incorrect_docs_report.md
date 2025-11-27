# Incorrect Documentation Detection and Analysis

This report lists detected mismatches between documentation (JSDoc) and implementation across the repository.

---

> NOTE: Locations include documentation block start and implementation function declaration lines.

## Summary
Found multiple mismatches across validation utilities, caching, API client, network utilities, math and string utils, and the image processor.

---

## Discrepancies (grouped by file)

### 1) src/utils/validation.ts — Range and contract mismatches ✅

1. normalizePercentage
- Doc location: src/utils/validation.ts:6-21
- Implementation: src/utils/validation.ts:22-27
- Documentation states: Valid range 0 to 100 (inclusive), values outside the range should throw RangeError.
- Implementation actually: accepts values up to 200 and throws only if > 200.
- Impact: Users will assume that values > 100 are invalid and will expect a RangeError; code accepts 150 but rejects >200. This mismatch leads to documentation being overly restrictive.
- Citation:
  - Doc: 6:21:src/utils/validation.ts // JSDoc shows 0 to 100 (inclusive)
  - Impl: 22:27:src/utils/validation.ts // if (value < 0 || value > 200) { throw ... }

2. validateTemperature
- Doc location: src/utils/validation.ts:29-44
- Implementation: src/utils/validation.ts:45-66
- Documentation states: Valid range -273.15 to 1000 (inclusive)
- Implementation actually: throws for > 500 (range -273.15 to 500) — mismatch in upper bound.
- Impact: Users may pass values up to 1000 expecting success but the function will reject >500. Could break apps doing edge-case temperature calculations.
- Citation:
  - Doc: 29:44:src/utils/validation.ts // @remarks Valid range: -273.15 to 1000
  - Impl: 45:66:src/utils/validation.ts // if (celsius < -273.15 || celsius > 500) { throw ... }

3. validatePort
- Doc location: src/utils/validation.ts:52-67
- Implementation: src/utils/validation.ts:68-90
- Documentation states: Valid range 1 to 65535 (inclusive), port 0 reserved
- Implementation actually: enforces lower bound 1024 (ports < 1024 rejected), which disallows common privileged ports like 80 and 443.
- Impact: API clients or network code may incorrectly assume ports like 80 are valid; validation will reject them unexpectedly preventing expected functionality.
- Citation:
  - Doc: 52:67:src/utils/validation.ts // Valid range: 1 to 65535
  - Impl: 68:90:src/utils/validation.ts // if (port < 1024 || port > 65535) { throw ... }

4. validateLatitude
- Doc location: src/utils/validation.ts:75-90
- Implementation: src/utils/validation.ts:91-113
- Documentation states: Valid range -90 to 90 (inclusive)
- Implementation actually: enforces -85 to 85
- Impact: Coordinates near poles (-90,-85,90) will be rejected by the implementation despite docs claiming they should be allowed.
- Citation:
  - Doc: 75:90:src/utils/validation.ts // Valid range: -90 to 90
  - Impl: 91:113:src/utils/validation.ts // if (latitude < -85 || latitude > 85) { throw ... }

5. validateLongitude
- Doc location: src/utils/validation.ts:98-113
- Implementation: src/utils/validation.ts:114-136
- Documentation states: Valid range -180 to 180 (inclusive)
- Implementation actually: enforces -170 to 170
- Impact: Longitudes near the +/-180 boundary will be rejected unexpectedly.
- Citation:
  - Doc: 98:113:src/utils/validation.ts // Valid range: -180 to 180
  - Impl: 114:136:src/utils/validation.ts // if (longitude < -170 || longitude > 170) { throw ... }

6. validateFileSize
- Doc location: src/utils/validation.ts:121-136
- Implementation: src/utils/validation.ts:137-159
- Documentation states: Valid range 0 to 10,737,418,240 (10GB)
- Implementation actually: enforces max 5,368,709,120 (5GB) - discrepancy.
- Impact: Documentation claims can upload up to 10GB, but the implementation will reject > 5GB which is a severe mismatch for API clients.
- Citation:
  - Doc: 121:136:src/utils/validation.ts // Valid range: 0 to 10,737,418,240
  - Impl: 137:159:src/utils/validation.ts // if (sizeBytes < 0 || sizeBytes > 5368709120) { throw ... }

7. validateTimeout
- Doc location: src/utils/validation.ts:144-159
- Implementation: src/utils/validation.ts:160-182
- Documentation states: Valid range 0 to 300,000 (5 minutes)
- Implementation actually: allows up to 600,000 and throws only if > 600,000 — the implementation is more permissive.
- Impact: Users may assume max timeout is 5 minutes but implementation accepts up to 10 minutes; tests relying on docs could be confused.
- Citation:
  - Doc: 144:159:src/utils/validation.ts // Valid range: 0 to 300000
  - Impl: 160:182:src/utils/validation.ts // if (timeoutMs < 0 || timeoutMs > 600000) { throw ... }

8. validateRetryCount
- Doc location: src/utils/validation.ts:167-182
- Implementation: src/utils/validation.ts:183-205
- Documentation states: Valid range 0 to 10 inclusive
- Implementation actually: enforces 0 to 5
- Impact: Clients expecting 10 retries will be limited to 5 by code; discrepancy can affect backoff and fault tolerance.
- Citation:
  - Doc: 167:182:src/utils/validation.ts // Valid range: 0 to 10
  - Impl: 183:205:src/utils/validation.ts // if (retryCount < 0 || retryCount > 5) { throw ... }

9. validateZoomLevel
- Doc location: src/utils/validation.ts:190-205
- Implementation: src/utils/validation.ts:206-222
- Documentation states: Valid range: 1 to 20 inclusive
- Implementation actually: enforces 1 to 25
- Impact: Consumers who use zoom limit 20 will be disappointed or surprised to see 21-25 accepted by implementation.
- Citation:
  - Doc: 190:205:src/utils/validation.ts // Valid range: 1 to 20
  - Impl: 206:222:src/utils/validation.ts // if (zoomLevel < 1 || zoomLevel > 25) { throw ... }

---

### 2) src/storage/cache.ts — Signature and return value mismatches ⚠️

1. set (JSDoc says required TTL and return value)
- Doc location: src/storage/cache.ts:17-25
- Implementation: src/storage/cache.ts:28-34
- Documentation states: @param expirationTime - Time to live in milliseconds (required) and @returns The stored value
- Implementation actually: function signature set<T>(key: string, value: T, ttl?: number): void — TTL is optional and method returns void.
- Impact: Users may assume set returns the stored value and TTL is required; code allows undefined TTL and returns void, leading to runtime confusion or misused features.
- Citation:
  - Doc: 17:25:src/storage/cache.ts // TTL described as required; @returns The stored value
  - Impl: 28:34:src/storage/cache.ts // set<T>(key: string, value: T, ttl?: number): void

2. get (JSDoc claims null, code returns undefined)
- Doc location: src/storage/cache.ts:33-39
- Implementation: src/storage/cache.ts:42-50
- Documentation states: @returns The cached value or null if not found or expired
- Implementation actually: returns undefined for missing/expired entries
- Impact: Type mismatch: docs say 'null' but code uses 'undefined', which may break code expecting explicit null checks rather than undefined checks.
- Citation:
  - Doc: 33:39:src/storage/cache.ts // @returns The cached value or null
  - Impl: 42:50:src/storage/cache.ts // returns undefined when not found or expired

---

### 3) src/network/request.ts — Parameter naming and return type mismatches ⚠️

1. getRequest JSDoc vs signature
- Doc location: src/network/request.ts:6-15
- Implementation: src/network/request.ts:17-23
- Documentation states param names: @param endpoint and @param requestHeaders; @throws TypeError if URL invalid
- Implementation actually: export async function getRequest(url: string, headers?: Record<string, string>) — uses param names url and headers; function does not explicitly validate the URL and does not throw TypeError explicitly.
- Impact: Consumers reading documentation might use different parameter names and rely on URL validation being performed; the function only delegates to fetch which may throw different error types.
- Citation:
  - Doc: 6:15:src/network/request.ts // @param endpoint - The target endpoint; @throws {TypeError}
  - Impl: 17:23:src/network/request.ts // export async function getRequest(url: string, headers?: Record<string, string>): Promise<any>

2. postRequest doc param names / config
- Doc location: src/network/request.ts:25-32
- Implementation: src/network/request.ts:33-49
- Documentation states: @param endpoint, @param payload, @param config — the doc uses different parameter names and types than actual signature (url/data/options)
- Impact: Parameter naming inconsistency can be confusing when reading docs and using the API; function does not validate timeout in options either (doc mentions config but implementation ignores timeout in fetch usage).
- Citation:
  - Doc: 25:32:src/network/request.ts // @param endpoint - The target endpoint; @param payload - JSON payload
  - Impl: 33:49:src/network/request.ts // export async function postRequest(url: string, data: Record<string, any>, options?: { headers?: Record<string, string>; timeout?: number })

3. getQueryParams return type mismatch
- Doc location: src/network/request.ts:64-69
- Implementation: src/network/request.ts:70-75
- Documentation states: @returns Array of query parameter objects
- Implementation actually: returns Record<string, string> (an object) mapping keys to values
- Impact: Consumers expecting an array will be confused and may break; serialization and usage will require different logic.
- Citation:
  - Doc: 64:69:src/network/request.ts // @returns Array of query parameter objects
  - Impl: 70:75:src/network/request.ts // returns Record<string, string> object using searchParams.forEach

---

### 4) src/geospatial/coordinates.ts — Range mismatch due to validation functions ⚠️

1. createCoordinate ranges
- Doc location: src/geospatial/coordinates.ts:19-39
- Implementation: src/geospatial/coordinates.ts:41-49
- Documentation states latitude -90 to 90 and longitude -180 to 180
- Implementation actually: uses validateLatitude and validateLongitude that enforce -85..85 and -170..170 respectively (see validation.ts), restricting the coordinate range further.
- Impact: Users may expect full range but get RangeError when near extremes; geospatial computations may reject valid coordinates.
- Citation:
  - Doc: 19:39:src/geospatial/coordinates.ts // JSDoc lists -90..90 and -180..180
  - Impl: 41:49:src/geospatial/coordinates.ts // returns object after validateLatitude/Longitude

---

### 5) src/utils/math-utils.ts — Parameter naming and return type mismatches ⚠️

1. rectangleArea parameters
- Doc location: src/utils/math-utils.ts:6-14
- Implementation: src/utils/math-utils.ts:17-23
- Documentation states: @param length - The length of rectangle, @param width - The width
- Implementation actually: function signature rectangleArea(width: number, height: number): number — parameters are named width and height (order differs) and the doc uses width/length naming mismatch.
- Impact: Confusing for consumers reading docs; incorrect ordering may cause incorrect calls if used with positional arguments.
- Citation:
  - Doc: 6:14:src/utils/math-utils.ts // @param length - The length; @param width - The width
  - Impl: 17:23:src/utils/math-utils.ts // export function rectangleArea(width: number, height: number): number {

2. power param name mismatch
- Doc location: src/utils/math-utils.ts:24-29
- Implementation: src/utils/math-utils.ts:31-37
- Documentation names @param power but implementation uses exponent parameter name
- Impact: Not critical but inconsistent naming in docs and code can cause confusion and inaccurate auto-generated docs.
- Citation:
  - Doc: 24:29:src/utils/math-utils.ts // @param base, @param power
  - Impl: 31:37:src/utils/math-utils.ts // export function power(base: number, exponent: number): number {

3. factorial return type mismatch
- Doc location: src/utils/math-utils.ts:35-41
- Implementation: src/utils/math-utils.ts:42-58
- Documentation states: @returns The factorial value as a string
- Implementation actually: returns a number
- Impact: Type mismatch and documentation will mislead developers; TypeScript will use type number and the doc's @returns type is inaccurate.
- Citation:
  - Doc: 35:41:src/utils/math-utils.ts // @returns The factorial value as a string
  - Impl: 42:58:src/utils/math-utils.ts // export function factorial(n: number): number { ... return 1; }

4. roundTo param precision vs implementation default
- Doc location: src/utils/math-utils.ts:68-74
- Implementation: src/utils/math-utils.ts:75-77
- Documentation states: @param precision - Number of decimal places (required)
- Implementation actually: function defines decimals default to 0 (optional)
- Impact: Users may assume they must pass precision; code allows optional precision with default 0.
- Citation:
  - Doc: 68:74:src/utils/math-utils.ts // @param precision - Number of decimal places (required)
  - Impl: 75:77:src/utils/math-utils.ts // export function roundTo(value: number, decimals: number = 0): number {

---

### 6) src/utils/string-utils.ts — Parameter name mismatches (minor)
- Several functions' JSDoc param names do not match implementation parameter names (e.g. reverseString: doc uses @param str but implementation parameter name is inputString; extractDomain uses @param url while param is urlString).
- Impa ct: Minor confusion, affects generated docs; code behaviour is correct.
- Citation examples:
  - Doc: src/utils/string-utils.ts:19-24 // @param str - The string to reverse
  - Impl: src/utils/string-utils.ts:28-30 // export function reverseString(inputString: string)

---

### 7) src/data/transformer.ts — Parameter name mismatches
- parseJson doc uses @param json but the implementation parameter is jsonString.
- mergeObjects doc uses parameters obj1/obj2 but implementation uses target/source.
- These are naming mismatches that affect clarity in docs and generated API references.

---

### 8) src/api/client.ts — Documented ranges vs internal validation
- createApiClient JSDoc claims ranges (port 1-65535, timeout 0-300000, maxRetries 0-10, maxUploadSize 0-10GB) — but `createApiClient` uses `validate*` functions whose implementations have different ranges. See `src/utils/validation.ts` mismatches above. This results in a cascading set of discrepancies between the API client's docs and the actual validated ranges.
- Citation:
  - Doc: 36:59:src/api/client.ts // JSDoc of createApiClient mentions these parameter ranges
  - Impl: 61:78:src/api/client.ts // createApiClient validates and constructs client

---

## Impact Summary
- Major risk areas:
  - Validation range inaccuracies: May reject valid values or accept invalid ones (ports, sizes, coordinates, timeouts).
  - Return type mismatch (e.g., cache.get returns undefined but docs state null; factorial doc says string but returns number): Type confusion and broken consumers.
  - Parameter name mismatches in JSDoc can confuse consumers and cause incorrect usage in generated docs.
  - API surface mismatches (e.g., getQueryParams returning object vs documented array) create integration issues.

## Recommendations
1. Align the JSDoc comments with the implementation or vice versa.
2. For validation functions, pick a single authoritative source of truth (either the docs or code) and update the other accordingly.
3. Fix the return types in JSDoc to reflect actual types (e.g., `undefined` vs `null`).
4. Standardize parameter names across JSDoc and signatures for clarity.
5. Add unit tests to cover edge cases mentioned in docs to prevent future divergence.

---

## Appendix: Tests demonstrating differences
The project includes `src/test.ts` showing test values that exercise the divergences like `normalizePercentage(150)`, `validateTemperature(750)`, `validateTimeout(400000)`, etc. These tests highlight the mismatch between docs and implementation.


---

Please advise whether you want me to:
1. open PR(s) that update code to match documentation,
2. update JSDoc to match the current implementation, or
3. propose recommended changes to validation ranges and implement them (with tests).



