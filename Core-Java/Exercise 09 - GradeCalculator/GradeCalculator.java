import java.util.Scanner;

public class GradeCalculator {
    private static String findGrade(int marksValue) {
        if (marksValue >= 90) {
            return "A";
        }
        if (marksValue >= 80) {
            return "B";
        }
        if (marksValue >= 70) {
            return "C";
        }
        if (marksValue >= 60) {
            return "D";
        }
        return "F";
    }

    public static void main(String[] args) {
        try (Scanner inputReader = new Scanner(System.in)) {
            System.out.print("Enter marks out of 100: ");
            int marksValue = inputReader.nextInt();
            System.out.println(findGrade(marksValue));
        }
    }
}
