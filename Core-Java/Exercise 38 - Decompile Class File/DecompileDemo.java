import java.util.List;

public class DecompileDemo {
    private final String profileName;

    public DecompileDemo(String profileName) {
        this.profileName = profileName;
    }

    public String greet(String messageText) {
        return profileName + " says " + messageText;
    }

    public static int sumEven(List<Integer> numbers) {
        int evenTotal = 0;
        for (int value : numbers) {
            if (value % 2 == 0) {
                evenTotal += value;
            }
        }
        return evenTotal;
    }

    public static void main(String[] args) {
        DecompileDemo demoInstance = new DecompileDemo("Demo");
        System.out.println(demoInstance.greet("Hello"));
        System.out.println(sumEven(List.of(1, 2, 3, 4, 5, 6)));
    }
}
