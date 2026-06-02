import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class FileReaderExample {
    public static void main(String[] args) {
        Path outputFile = Path.of("Core-Java/output.txt");

        try {
            for (String currentLine : Files.readAllLines(outputFile)) {
                System.out.println(currentLine);
            }
        } catch (IOException exception) {
            System.out.println("Error reading");
        }
    }
}
