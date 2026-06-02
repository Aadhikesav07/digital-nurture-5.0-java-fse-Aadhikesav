import java.util.Scanner;

public class StringReversal {
    private static String reverseText(String originalText) {
        StringBuilder reversedText = new StringBuilder(originalText.length());
        for (int index = originalText.length() - 1; index >= 0; index--) {
            reversedText.append(originalText.charAt(index));
        }
        return reversedText.toString();
    }

    public static void main(String[] args) {
        try (Scanner inputReader = new Scanner(System.in)) {
            System.out.print("Enter a string: ");
            String originalText = inputReader.nextLine();
            System.out.println(reverseText(originalText));
        }
    }
}
