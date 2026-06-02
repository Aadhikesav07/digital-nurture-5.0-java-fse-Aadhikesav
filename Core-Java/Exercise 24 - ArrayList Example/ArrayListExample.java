import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class ArrayListExample {
    public static void main(String[] args) {
        List<String> nameEntries = new ArrayList<>();

        try (Scanner inputReader = new Scanner(System.in)) {
            System.out.print("How many names do you want to add? ");
            int totalNames = inputReader.nextInt();
            inputReader.nextLine();

            for (int count = 0; count < totalNames; count++) {
                System.out.print("Enter name: ");
                nameEntries.add(inputReader.nextLine());
            }
        }

        System.out.println("Names entered:");
        nameEntries.forEach(System.out::println);
    }
}
