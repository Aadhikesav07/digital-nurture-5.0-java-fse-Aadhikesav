import java.util.Scanner;

public class TryCatchExample {
    private static int divideValues(int firstValue, int secondValue) {
        return firstValue / secondValue;
    }

    public static void main(String[] args) {
        try (Scanner inputReader = new Scanner(System.in)) {
            System.out.print("Enter first integer: ");
            int firstValue = inputReader.nextInt();

            System.out.print("Enter second integer: ");
            int secondValue = inputReader.nextInt();

            try {
                System.out.println(divideValues(firstValue, secondValue));
            } catch (ArithmeticException exception) {
                System.out.println("Cannot divide by zero");
            }
        }
    }
}
