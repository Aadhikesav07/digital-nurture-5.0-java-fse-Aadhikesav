import java.util.Scanner;

public class SimpleCalculator {
    private static Double performCalculation(double firstValue, double secondValue, String operatorSymbol) {
        return switch (operatorSymbol) {
            case "+" -> firstValue + secondValue;
            case "-" -> firstValue - secondValue;
            case "*" -> firstValue * secondValue;
            case "/" -> secondValue == 0 ? null : firstValue / secondValue;
            default -> 0.0;
        };
    }

    public static void main(String[] args) {
        try (Scanner inputReader = new Scanner(System.in)) {
            System.out.print("Enter first number: ");
            double firstValue = inputReader.nextDouble();

            System.out.print("Enter second number: ");
            double secondValue = inputReader.nextDouble();

            System.out.print("Enter operation (+, -, *, /): ");
            String operatorSymbol = inputReader.next();

            Double calculationResult = performCalculation(firstValue, secondValue, operatorSymbol);
            if (calculationResult == null) {
                System.out.println("Cannot divide by zero");
                return;
            }

            System.out.println("Result: " + calculationResult);
        }
    }
}
