import java.util.Scanner;

public class RecursiveFibonacci {
    public static int fibonacciAt(int position) {
        if (position < 2) {
            return position;
        }
        return fibonacciAt(position - 1) + fibonacciAt(position - 2);
    }

    public static void main(String[] args) {
        try (Scanner inputReader = new Scanner(System.in)) {
            System.out.print("Enter a positive integer: ");
            int position = inputReader.nextInt();
            System.out.println(fibonacciAt(position));
        }
    }
}
