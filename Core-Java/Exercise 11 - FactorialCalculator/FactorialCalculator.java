import java.util.Scanner;

public class FactorialCalculator {
    private static long factorialOf(int numberValue) {
        long factorialValue = 1;
        int currentValue = 2;

        while (currentValue <= numberValue) {
            factorialValue *= currentValue;
            currentValue++;
        }

        return factorialValue;
    }

    public static void main(String[] args) {
        try (Scanner inputReader = new Scanner(System.in)) {
            System.out.print("Enter a non-negative integer: ");
            int numberValue = inputReader.nextInt();
            System.out.println(factorialOf(numberValue));
        }
    }
}
