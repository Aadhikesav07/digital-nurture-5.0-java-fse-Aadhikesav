import java.util.Random;
import java.util.Scanner;

public class NumberGuessingGame {
    public static void main(String[] args) {
        Random randomGenerator = new Random();
        int secretNumber = randomGenerator.nextInt(100) + 1;

        try (Scanner inputReader = new Scanner(System.in)) {
            while (true) {
                System.out.print("Guess the number (1-100): ");
                int guessedNumber = inputReader.nextInt();

                if (guessedNumber == secretNumber) {
                    System.out.println("Correct");
                    break;
                }

                System.out.println(guessedNumber < secretNumber ? "Too low" : "Too high");
            }
        }
    }
}
