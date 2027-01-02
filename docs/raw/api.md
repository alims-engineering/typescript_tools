# Template

| Field             | Description |
| :---------------- | :---------- |
| **Header**        |             |
| **Parameters**    |             |
| **Description**   |             |
| **Precondition**  |             |
| **Postcondition** |             |
| **Exceptions**	|			  |
| **Returns**       |             |

------------------------------------------------------------------------
# calculation

## functions

### clamp

| Field | Description |
| :--- | :--- |
| **Header** | `clamp(value: number, min: number, max: number): number` |
| **Parameters** | `value` — The number to constrain. <br> `min` — The inclusive lower bound. <br> `max` — The inclusive upper bound. |
| **Description** | Constrains a number to the specified inclusive range. |
| **Precondition** | 1. All parameters must be finite numbers. <br> 2. The `min` value must not be greater than the `max` value. |
| **Postcondition** | 1. The returned value must be within the inclusive range from `min` to `max`. |
| **Exceptions** | None. |
| **Returns** | The specified number constrained to the inclusive range from `min` to `max`. |

### greatestCommonDivisor

| Field | Description |
| :--- | :--- |
| **Header** | `greatestCommonDivisor(...values: number[]): number` |
| **Parameters** | `values` — Integer values used to calculate the greatest common divisor. |
| **Description** | Calculate the greatest common divisor of the specified values. |
| **Precondition** | 1. All values must be safe integers. |
| **Postcondition** | None. |
| **Exceptions** | None. |
| **Returns** | The greatest common divisor of the specified values, or `0` if no values are provided or all values are zero. |

### simplifyRatio

| Field | Description |
| :--- | :--- |
| **Header** | `simplifyRatio(...values: number[]): number[]` |
| **Parameters** | `values` — Integer values representing the ratio to be simplified. |
| **Description** | Simplify the specified ratio by dividing each value by their greatest common divisor. |
| **Precondition** | 1. At least two values must be provided. <br> 2. All values must be safe integers. <br> 3. At least one value must be non-zero. |
| **Postcondition** | None. |
| **Exceptions** | None. |
| **Returns** | A new array containing the simplified ratio. |


# conversion

## functions

### indexToColumnLetter

| Field | Description |
| :--- | :--- |
| **Header** | `indexToColumnLetter(index: number): string` |
| **Parameters** | `index` — The zero-based column index. |
| **Description** | Converts a zero-based column index into an Excel-style column letter using the Bijective Base-26 numeral system. |
| **Precondition** | 1. The index must be a non-negative integer. |
| **Postcondition** | 1. The corresponding column letter is generated using uppercase letters from A to Z. |
| **Exceptions** | None. |
| **Returns** | The corresponding Excel-style column letter. |

### secondsToFormattedTime

| Field | Description |
| :--- | :--- |
| **Header** | `secondsToFormattedTime(seconds: number, separator: string = ":"): string` |
| **Parameters** | `seconds` — The duration in seconds. <br> `separator` — The string used to separate time units. Defaults to `":"`. |
| **Description** | Converts a duration in seconds into a formatted time string using the specified separator. |
| **Precondition** | None. |
| **Postcondition** | 1. Fractional seconds are discarded. <br> 2. Minutes and seconds are padded with leading zeros to at least two digits. <br> 3. Hours are included only when greater than zero. <br> 4. Negative or non-finite values produce `"00"` followed by the separator and `"00"`. |
| **Exceptions** | None. |
| **Returns** | The formatted time string in `MM{separator}SS` or `H{separator}MM{separator}SS` format. |


# retrieval

## functions

### getFileFormat

| Field | Description |
| :--- | :--- |
| **Header** | `getFileFormat(name: string, mimeType?: string): string` |
| **Parameters** | `name` — The name of the file. <br> `mimeType` — The MIME type of the file. Optional. |
| **Description** | Retrieves the file format by extracting the file extension from its name. If no extension is available, it attempts to retrieve the format from the MIME type. |
| **Precondition** | 1. The `name` parameter must be a string. <br> 2. The `mimeType` parameter, if provided, must be a string. |
| **Postcondition** | None. |
| **Exceptions** | None. |
| **Returns** | A string representing the extracted file format. Returns `"Unknown"` if the format cannot be determined. |


# validation

## functions

### isUrl

| Field | Description |
| :--- | :--- |
| **Header** | `isUrl(value: unknown): value is string` |
| **Parameters** | `value` — The value to be checked. |
| **Description** | Determines whether the given value is a string that matches an HTTP or HTTPS URL pattern using a regular expression. |
| **Precondition** | None. |
| **Postcondition** | None. |
| **Exceptions** | None. |
| **Returns** | `true` if the value is a string that matches the URL pattern; otherwise, `false`. |

### isVideoFile

| Field | Description |
| :--- | :--- |
| **Header** | `isVideoFile(file: File): boolean` |
| **Parameters** | `file` — The File object to be checked. |
| **Description** | Determines whether the given file is a video file by checking its MIME type or file extension. |
| **Precondition** | 1. The `file` parameter must be a valid File object. |
| **Postcondition** | None. |
| **Exceptions** | None. |
| **Returns** | `true` if the file is identified as a video file; otherwise, `false`. |