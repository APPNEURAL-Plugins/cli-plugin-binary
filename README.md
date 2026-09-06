# APPNEURAL Binary Plugin

## Project Overview

This plugin provides deterministic tools for converting between binary, hex, ASCII, octal, decimal, and Roman numerals for the APPNEURAL platform. It enables users to encode, decode, and transform data efficiently using intelligent commands.

## Benefits

- Convert between multiple numeral systems
- Encode and decode text and numbers
- Automate data transformation for development and analysis
- Integrate with other plugins for advanced workflows

## Installation

```bash
npm install @appneural/cli-plugin-binary
```

## Available Commands (using anx tools)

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

## Example Usage

```sh
# Convert text to binary
appneural tools binary text-to-binary "Hi"

# Convert binary to text
appneural tools binary binary-to-text "01001000 01101001"

# Convert text to hex
appneural tools binary text-to-hex "Data"

# Convert hex to text
appneural tools binary hex-to-text "44 61 74 61"

# ASCII to text
appneural tools binary ascii-to-text "72 101 108 108 111"

# Text to ASCII
appneural tools binary text-to-ascii "World"

# Decimal to binary
appneural tools binary decimal-to-binary 42

# Binary to decimal
appneural tools binary binary-to-decimal 101010

# Decimal to hex
appneural tools binary decimal-to-hex 255

# Hex to decimal
appneural tools binary hex-to-decimal ff

# Octal to decimal
appneural tools binary octal-to-decimal 377

# Decimal to octal
appneural tools binary decimal-to-octal 255

# Hex to octal
appneural tools binary hex-to-octal ff

# Octal to hex
appneural tools binary octal-to-hex 377

# Number to Roman
appneural tools binary number-to-roman 1994

# Roman to number
appneural tools binary roman-to-number MCMXCIV
```

---
For more details, see the documentation or contact the maintainer.
