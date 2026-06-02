public class TypeCastingExample {
    public static void main(String[] args) {
        double decimalNumber = 9.78;
        int narrowedNumber = (int) decimalNumber;

        int wholeNumber = 5;
        double widenedNumber = wholeNumber;

        System.out.println(narrowedNumber);
        System.out.println(widenedNumber);
    }
}
