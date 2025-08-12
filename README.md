# Simple Binary ASCII Tokenizer

A simple command-line tool built with Node.js that demonstrates the concept of tokenization by converting text into its binary ASCII representation and back.

---

## Description

This script takes a string of text as input from the user and performs two main operations:

1.  **Encode**: Converts each character into its decimal ASCII value, and then represents that value as a binary string.
2.  **Decode**: Converts the array of binary strings back into the original text.

---

## How to Run

1.  **Prerequisites**: Ensure you have [Node.js](https://nodejs.org/) installed on your system.

2.  **Run from the terminal**: Open your terminal, navigate to the directory where you saved the file, and execute the following command:
    ```bash
    node tokenizer.js
    ```

---

## Example Usage

Once you run the script, it will prompt you for input.

```bash
$ node tokenizer.js
Please enter the text to process: Hi!

 🚀 ~ runTokenizer ~ encodedOutput:
[ '1001000', '1101001', '100001' ]

🚀 ~ runTokenizer ~ decodedOutput:
Hi!
```
