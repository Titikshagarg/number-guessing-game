import random

print("Welcome to the Number Guessing Game!")

while True:

    secret_number = random.randint(1, 100)
    attempts = 7

    print("\nI have selected a number between 1 and 100.")
    print("You have 7 attempts to guess it.")

    while attempts > 0:

        try:
            guess = int(input("Enter your guess: "))

        except ValueError:
            print("Invalid input! Please enter a whole number.")
            continue

        if guess < 1 or guess > 100:
            print("Please enter a number between 1 and 100.")
            continue

        attempts -= 1

        if guess == secret_number:
            print("Congratulations! You guessed it correctly!")
            print("Attempts used:", 7 - attempts)
            break

        elif guess < secret_number:
            print("Too low! Try a higher number.")

        else:
            print("Too high! Try a lower number.")

        print("Attempts remaining:", attempts)

    else:
        print("Game Over!")
        print("The correct number was:", secret_number)

    play_again = input("\nPlay again? (yes/no): ").strip().lower()

    while play_again not in ["yes", "no"]:
        print("Invalid choice! Please enter yes or no.")
        play_again = input("Play again? (yes/no): ").strip().lower()

    if play_again == "no":
        print("Thanks for playing! Goodbye!")
        break
    
