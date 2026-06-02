public class OperatorPrecedence {
    private static int evaluateWithoutParentheses() {
        return 10 + 5 * 2;
    }

    private static int evaluateWithParentheses() {
        return (10 + 5) * 2;
    }

    public static void main(String[] args) {
        System.out.println(evaluateWithoutParentheses());
        System.out.println(evaluateWithParentheses());
    }
}
