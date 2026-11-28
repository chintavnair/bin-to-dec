# Binary to Decimal Converter

A simple tool for converting binary numbers (base 2) into decimal
numbers (base 10).

## Overview

The Binary to Decimal Converter takes a binary number as input and
calculates its equivalent decimal value. It is a small utility project
based on the first project idea in the
[`app-ideas`](https://github.com/florinpop17/app-ideas) repository.

## Features

-   Convert binary numbers to their decimal equivalents.
-   Validate input so only binary digits (`0` and `1`) are accepted.
-   Display a clear result for valid input.
-   Handle empty or invalid input with helpful feedback.

## How to Use

1.  Open the converter.
2.  Enter a binary number using only `0` and `1`.
3.  Run the conversion.
4.  Read the equivalent decimal number in the result area.

## How It Works

Each binary digit represents a power of 2. Starting from the rightmost
digit, each position is multiplied by the corresponding power of 2,
beginning with (2\^0). The products are then added together.

For example:

``` text
Binary:  1011

Calculation:
1 × 2³ = 8
0 × 2² = 0
1 × 2¹ = 2
1 × 2⁰ = 1

Decimal: 11
```

## Input Rules

-   A valid binary number contains only `0` and `1`.
-   Spaces and other characters should be rejected or handled with a
    clear validation message.
-   Leading zeros are valid. For example, `00101` is equivalent to `5`.

## Running the Project

Run the project using the instructions for the language or framework
used in this repository.

> Add the exact installation and run commands here once the project
> setup is finalized.

## Built With

Add the languages, frameworks, and tools used in this project here.

## Project Status

This project is part of a collection of small application projects
inspired by the `app-ideas` repository. Features and implementation may
evolve as the project develops.

## License

Add a license to this repository if you intend to distribute or reuse
the project publicly.
