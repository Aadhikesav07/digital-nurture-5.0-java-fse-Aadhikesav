import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class HashMapExample {
    public static void main(String[] args) {
        Map<Integer, String> studentDirectory = new HashMap<>();

        try (Scanner inputReader = new Scanner(System.in)) {
            System.out.print("How many students to add? ");
            int totalStudents = inputReader.nextInt();
            inputReader.nextLine();

            for (int count = 0; count < totalStudents; count++) {
                System.out.print("Enter student ID: ");
                int studentId = inputReader.nextInt();
                inputReader.nextLine();

                System.out.print("Enter student name: ");
                studentDirectory.put(studentId, inputReader.nextLine());
            }

            System.out.print("Enter ID to search: ");
            int requiredId = inputReader.nextInt();
            String studentName = studentDirectory.get(requiredId);

            if (studentName == null) {
                System.out.println("Student not found");
            } else {
                System.out.println("Name: " + studentName);
            }
        }
    }
}
