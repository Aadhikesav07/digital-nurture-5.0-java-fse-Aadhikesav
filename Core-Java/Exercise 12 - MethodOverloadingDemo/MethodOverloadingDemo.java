public class MethodOverloadingDemo {
    public static int sumValues(int firstValue, int secondValue) {
        return firstValue + secondValue;
    }

    public static double sumValues(double firstValue, double secondValue) {
        return firstValue + secondValue;
    }

    public static int sumValues(int firstValue, int secondValue, int thirdValue) {
        return firstValue + secondValue + thirdValue;
    }

    public static void main(String[] args) {
        System.out.println(sumValues(2, 3));
        System.out.println(sumValues(2.5, 3.5));
        System.out.println(sumValues(1, 2, 3));
    }
}
