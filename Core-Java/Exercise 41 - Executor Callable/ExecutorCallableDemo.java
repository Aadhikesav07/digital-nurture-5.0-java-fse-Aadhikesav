import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class ExecutorCallableDemo {
    private static Future<Integer> submitAddition(ExecutorService executorService, int firstValue, int secondValue) {
        return executorService.submit(() -> firstValue + secondValue);
    }

    public static void main(String[] args) throws Exception {
        ExecutorService executorService = Executors.newFixedThreadPool(2);

        try {
            Future<Integer> firstResult = submitAddition(executorService, 10, 20);
            Future<Integer> secondResult = submitAddition(executorService, 30, 40);
            Future<Integer> thirdResult = submitAddition(executorService, 50, 60);

            System.out.println("Result 1: " + firstResult.get());
            System.out.println("Result 2: " + secondResult.get());
            System.out.println("Result 3: " + thirdResult.get());
        } finally {
            executorService.shutdown();
        }
    }
}
