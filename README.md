# APPNEURAL Binary Plugin

NPM: @appneural/plugin-binary  
Folder: appneural-plugin-binary

## Overview

Tools for converting between binary, hex, ASCII, octal, decimal, and Roman numerals using deterministic helpers.

## Installation

```bash
npm install @appneural/plugin-binary
```

## Usage Example

```bash
appneural tools binary text-to-hex --text "Hello"
```

## Commands Table

| Command | Description |
| --- | --- |
| binary text-to-binary | Convert text characters into space-separated binary values |
| binary binary-to-text | Decode binary values back into readable text |
| binary text-to-hex | Encode text into hexadecimal stream |
| binary hex-to-text | Decode hexadecimal values back into text |
| binary ascii-to-text | Turn ASCII code points into characters |
| binary text-to-ascii | Split text into ASCII code points |
| binary decimal-to-binary | Convert a decimal number into binary |
| binary binary-to-decimal | Interpret a binary string as decimal |
| binary decimal-to-hex | Format a decimal number as hexadecimal |
| binary hex-to-decimal | Parse hexadecimal into decimal |
| binary octal-to-decimal | Parse octal digits into decimal |
| binary decimal-to-octal | Represent decimal values in octal |
| binary hex-to-octal | Convert hexadecimal into octal via decimal |
| binary octal-to-hex | Convert octal into hexadecimal via decimal |
| binary number-to-roman | Turn integers into Roman numerals |
| binary roman-to-number | Parse Roman numerals into integers |

## Examples

1. `appneural tools binary text-to-binary "Hi"`
2. `appneural tools binary binary-to-text "01001000 01101001"`
3. `appneural tools binary text-to-hex "Data"`
4. `appneural tools binary hex-to-text "44 61 74 61"`
5. `appneural tools binary ascii-to-text "72 101 108 108 111"`
6. `appneural tools binary text-to-ascii "World"`
7. `appneural tools binary decimal-to-binary 42`
8. `appneural tools binary binary-to-decimal 101010`
9. `appneural tools binary decimal-to-hex 255`
10. `appneural tools binary hex-to-decimal ff`
11. `appneural tools binary octal-to-decimal 377`
12. `appneural tools binary decimal-to-octal 255`
13. `appneural tools binary hex-to-octal ff`
14. `appneural tools binary octal-to-hex 377`
15. `appneural tools binary number-to-roman 1994`
16. `appneural tools binary roman-to-number MCMXCIV`
