public class JavapDemo {
    public int square(int numberValue) {
        return numberValue * numberValue;
    }

    public static void main(String[] args) {
        JavapDemo demoInstance = new JavapDemo();
        System.out.println("Square: " + demoInstance.square(5));
    }
}
