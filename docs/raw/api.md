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

# conversion

## functions

### indexToColumnLetter

| Field             | Description |
| :---------------- | :---------- |
| **Header**        | indexToColumnLetter(index: number): string            |
| **Parameters**    | `index` — The zero-based column index. <br>           |
| **Description**   | Converts a zero-based column index into an Excel-style column letter using the Bijective Base-26 numeral system.            |
| **Precondition**  | 1. The index must be a non-negative integer.            |
| **Postcondition** | 1. The corresponding column letter is generated using uppercase letters from A to Z.            |
| **Exceptions**	| None.			  |
| **Returns**       | The corresponding Excel-style column letter.           |


### secondsToFormattedTime

| Field             | Description |
| :---------------- | :---------- |
| **Header**        | secondsToFormattedTime(seconds: number, separator: string = ":"): string |
| **Parameters**    | `seconds` — The duration in seconds. <br> `separator` — The string used to separate time units. Defaults to `":"`. |
| **Description**   | Converts a duration in seconds into a formatted time string using the specified separator. |
| **Precondition**  | None. |
| **Postcondition** | 1. Fractional seconds are discarded. <br> 2. Minutes and seconds are padded with leading zeros to at least two digits. <br> 3. Hours are included only when greater than zero. <br> 4. Negative or non-finite values produce `"00"` followed by the separator and `"00"`. |
| **Exceptions**    | None. |
| **Returns**       | The formatted time string in `MM{separator}SS` or `H{separator}MM{separator}SS` format. |


# string

## functions

### isUrl

| Field             | Description |
| :---------------- | :---------- |
| **Header**        | isUrl(value: unknown): value is string            |
| **Parameters**    |  `value` — The value to be checked.           |
| **Description**   |  Determines whether the given value is a string that matches an HTTP or HTTPS URL pattern using a regular expression.           |
| **Precondition**  |  None.           |
| **Postcondition** |  1. The value is checked against the HTTP or HTTPS URL pattern.           |
| **Exceptions**	|  None.			  |
| **Returns**       |  `true` if the value is a string that matches the URL pattern; otherwise, `false`.           |
