import java.io.FileWriter;
import java.io.IOException;
import java.util.Scanner;

public class FileWriterExample {
    private static final String OUTPUT_PATH = "Core-Java/output.txt";

    public static void main(String[] args) {
        try (Scanner inputReader = new Scanner(System.in)) {
            System.out.print("Enter a string: ");
            String textToWrite = inputReader.nextLine();

            try (FileWriter writer = new FileWriter(OUTPUT_PATH)) {
                writer.write(textToWrite);
                writer.write(System.lineSeparator());
                System.out.println("Written");
            } catch (IOException exception) {
                System.out.println("Error");
            }
        }
    }
}
