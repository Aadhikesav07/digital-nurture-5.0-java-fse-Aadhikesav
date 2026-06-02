import java.util.Scanner;

public class LeapYear {
    private static boolean isLeapYear(int yearValue) {
        return (yearValue % 400 == 0) || (yearValue % 4 == 0 && yearValue % 100 != 0);
    }

    public static void main(String[] args) {
        try (Scanner inputReader = new Scanner(System.in)) {
            System.out.print("Enter a year: ");
            int yearValue = inputReader.nextInt();
            System.out.println(isLeapYear(yearValue) ? "Leap year" : "Not a leap year");
        }
    }
}
