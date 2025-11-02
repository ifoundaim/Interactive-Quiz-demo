# Interactive Quiz

A tiny terminal app that teaches fundamental programming concepts: **input**, **output**, **normalization**, **validation**, and **scoring**.

## What This App Teaches

- **INPUT**: What the user types into the terminal
- **OUTPUT**: What the program prints back to the user
- **NORMALIZE**: Trim spaces and convert to lowercase before checking answers
- **VALIDATE**: Ensure only valid answers (A, B, or C) are accepted, or gracefully handle blank inputs
- **SCORING**: Track correct, incorrect, and skipped answers with a friendly summary

## How to Run

Simply run:
```bash
node quiz.js
```

**Requirements**: Node.js 18 or higher (uses built-in `readline` module, no extra packages needed)

## Example Session

### Example 1: One Correct, One Wrong, One Skipped

```
What's your name? Alice

Answers are A, B, or C. Press Enter to submit.

What do we call the text a program prints for the user?
A) Output   B) Storage   C) Template
a
Correct!

Why do we lowercase before comparing answers?
A) Style choice   B) To avoid case mismatches   C) To make it slower
a
Not quite—the correct answer is B.
Lowercasing makes 'A' and 'a' equal—fair comparison.

If you press Enter without typing anything, what should a friendly quiz do?
A) Count it correct   B) Crash and stop   C) Ask again or mark it skipped

Skipped—no problem, moving on!

--- Summary ---
Name: Alice
Score: 1/3
Correct: 1  Incorrect: 1  Skipped: 1
Great practice—slow down, read each prompt, and replay.
```

### Example 2: Perfect Score

```
What's your name? Bob

Answers are A, B, or C. Press Enter to submit.

What do we call the text a program prints for the user?
A) Output   B) Storage   C) Template
A
Correct!

Why do we lowercase before comparing answers?
A) Style choice   B) To avoid case mismatches   C) To make it slower
b
Correct!
Lowercasing makes 'A' and 'a' equal—fair comparison.

If you press Enter without typing anything, what should a friendly quiz do?
A) Count it correct   B) Crash and stop   C) Ask again or mark it skipped
C
Correct!

--- Summary ---
Name: Bob
Score: 3/3
Correct: 3  Incorrect: 0  Skipped: 0
Perfect run—clean inputs and clear answers.
```

### Example 3: Invalid Input with Retry

```
What's your name? 

Answers are A, B, or C. Press Enter to submit.

What do we call the text a program prints for the user?
A) Output   B) Storage   C) Template
x
Please type A, B, or C (Enter to skip).
B
Not quite—the correct answer is A.

Why do we lowercase before comparing answers?
A) Style choice   B) To avoid case mismatches   C) To make it slower
B
Correct!
Lowercasing makes 'A' and 'a' equal—fair comparison.

If you press Enter without typing anything, what should a friendly quiz do?
A) Count it correct   B) Crash and stop   C) Ask again or mark it skipped
A
Not quite—the correct answer is C.

--- Summary ---
Name: Friend
Score: 1/3
Correct: 1  Incorrect: 2  Skipped: 0
Great practice—slow down, read each prompt, and replay.
```

## Features

- ✅ Never crashes on empty input
- ✅ Normalizes input (trims spaces, lowercases) for fair comparison
- ✅ Validates input and gives one retry for invalid answers
- ✅ Gracefully handles skipped questions
- ✅ Friendly, encouraging feedback
- ✅ Clean, readable code with small helper functions

