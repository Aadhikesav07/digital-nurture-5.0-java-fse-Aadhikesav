import java.util.Scanner;

public class PalindromeChecker {
    private static String normalizeText(String inputText) {
        return inputText.replaceAll("[^A-Za-z0-9]", "").toLowerCase();
    }

    private static boolean isPalindromeText(String inputText) {
        String cleanedText = normalizeText(inputText);
        int leftIndex = 0;
        int rightIndex = cleanedText.length() - 1;

        while (leftIndex < rightIndex) {
            if (cleanedText.charAt(leftIndex) != cleanedText.charAt(rightIndex)) {
                return false;
            }
            leftIndex++;
            rightIndex--;
        }

        return true;
    }

    public static void main(String[] args) {
        try (Scanner inputReader = new Scanner(System.in)) {
            System.out.print("Enter a string: ");
            String inputText = inputReader.nextLine();
            System.out.println(isPalindromeText(inputText) ? "Palindrome" : "Not a palindrome");
        }
    }
}
