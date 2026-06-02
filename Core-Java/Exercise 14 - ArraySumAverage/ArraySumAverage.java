import java.util.Scanner;

public class ArraySumAverage {
    public static void main(String[] args) {
        try (Scanner inputReader = new Scanner(System.in)) {
            System.out.print("Enter number of elements: ");
            int totalCount = inputReader.nextInt();
            int[] values = new int[totalCount];
            int totalSum = 0;

            for (int index = 0; index < values.length; index++) {
                values[index] = inputReader.nextInt();
                totalSum += values[index];
            }

            double averageValue = values.length == 0 ? 0 : (double) totalSum / values.length;
            System.out.println(totalSum);
            System.out.println(averageValue);
        }
    }
}
