import java.util.Arrays;
import java.util.List;

public class LambdaSort {
    public static void main(String[] args) {
        List<String> fruitNames = Arrays.asList("banana", "apple", "pear");
        fruitNames.sort((leftItem, rightItem) -> leftItem.compareTo(rightItem));

        for (String fruitName : fruitNames) {
            System.out.println(fruitName);
        }
    }
}
