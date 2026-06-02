import java.util.Scanner;

public class MultiplicationTable {
    public static void main(String[] args) {
        try (Scanner inputReader = new Scanner(System.in)) {
            System.out.print("Enter a number: ");
            int baseNumber = inputReader.nextInt();

            for (int multiplier = 1; multiplier <= 10; multiplier++) {
                int product = baseNumber * multiplier;
                System.out.println(baseNumber + " x " + multiplier + " = " + product);
            }
        }
    }
}
