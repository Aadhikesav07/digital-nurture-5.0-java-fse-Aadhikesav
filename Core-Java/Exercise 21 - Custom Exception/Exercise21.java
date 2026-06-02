import java.util.Scanner;

public class Exercise21 {
    private static void ensureAdultAge(int ageValue) throws InvalidAgeException {
        if (ageValue < 18) {
            throw new InvalidAgeException("Age must be at least 18");
        }
    }

    public static void main(String[] args) {
        try (Scanner inputReader = new Scanner(System.in)) {
            System.out.print("Enter age: ");
            int ageValue = inputReader.nextInt();

            try {
                ensureAdultAge(ageValue);
                System.out.println("Age accepted: " + ageValue);
            } catch (InvalidAgeException exception) {
                System.out.println(exception.getMessage());
            }
        }
    }
}
