import random

print("Welcome to the Number Guessing Game!")
print("I have selected a number between 1 and 100.")
print("You have 7 attempts to guess it.")

secret_number = random.randint(1, 100)
attempts = 7

while attempts > 0:
    guess = int(input("Enter your guess: "))
    attempts -= 1

    if guess == secret_number:
        print("Congratulations! You guessed it correctly!")
        print("Attempts used:", 7 - attempts)
        break

    elif guess < secret_number:
        print("Too low!")

    else:
        print("Too high!")

    print("Attempts remaining:", attempts)

else:
    print("Game Over!")
    print("The correct number was:", secret_number)
