import java.util.Scanner;

public class EvenOdd {
    public static void main(String[] args) {
        try (Scanner inputReader = new Scanner(System.in)) {
            System.out.print("Enter an integer: ");
            int enteredNumber = inputReader.nextInt();
            boolean evenNumber = enteredNumber % 2 == 0;
            System.out.println(evenNumber ? "Even" : "Odd");
        }
    }
}
