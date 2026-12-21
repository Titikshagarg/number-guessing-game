# Number Guessing Game

A simple number guessing game I built while learning Python's
control flow and conditional statements.

The computer randomly selects a number between 1 and 100,
and the player gets 7 attempts to guess it.

## How it works

- Enter a number between 1 and 100.
- After each guess, the game tells you whether your guess
  is too high or too low.
- Invalid inputs don't count as attempts.
- Once the game ends, you can choose to play again.

## Running the game

Make sure Python 3 is installed and run the following command:

```bash
python main.py
```

## Sample output

```text
Enter your guess: 50
Too low! Try a higher number.
Attempts remaining: 6

Enter your guess: 75
Too high! Try a lower number.
Attempts remaining: 5
```

## What I learned

While working on this project, I learned how to use nested
while loops, handle invalid inputs using try-except and
control the flow of a program using break and continue.

One thing I found interesting was how the game could restart
without explicitly writing a condition for "yes", simply by
using a while True loop and breaking it when the player
chooses "no".

## About

This project is part of my Modern Python Programming
course on ByteXL.
