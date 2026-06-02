import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class StreamFilterEven {
    public static void main(String[] args) {
        List<Integer> numberSeries = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
        List<Integer> evenNumbers = numberSeries.stream()
                .filter(numberValue -> numberValue % 2 == 0)
                .collect(Collectors.toList());

        System.out.println(evenNumbers);
    }
}
