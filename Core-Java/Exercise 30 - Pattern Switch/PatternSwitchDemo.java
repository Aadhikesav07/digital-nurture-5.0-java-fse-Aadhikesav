public class PatternSwitchDemo {
    public static void printType(Object value) {
        String description = switch (value) {
            case Integer wholeNumber -> "Integer: " + wholeNumber;
            case String textValue -> "String: " + textValue;
            case Double decimalValue -> "Double: " + decimalValue;
            default -> "Other type";
        };

        System.out.println(description);
    }

    public static void main(String[] args) {
        printType(5);
        printType("hello");
        printType(3.14);
        printType(true);
    }
}
