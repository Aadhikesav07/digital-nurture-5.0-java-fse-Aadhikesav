public class VirtualThreadsDemo {
    private static long runVirtualThreadDemo() throws InterruptedException {
        long startTime = System.currentTimeMillis();
        Thread[] virtualThreads = new Thread[100_000];

        for (int index = 0; index < virtualThreads.length; index++) {
            int taskId = index;
            virtualThreads[index] = Thread.startVirtualThread(() ->
                    System.out.println("Task " + taskId + " running on " + Thread.currentThread())
            );
        }

        for (Thread virtualThread : virtualThreads) {
            virtualThread.join();
        }

        return System.currentTimeMillis() - startTime;
    }

    private static long runPlatformThreadDemo() throws InterruptedException {
        long startTime = System.currentTimeMillis();
        Thread[] regularThreads = new Thread[1000];

        for (int index = 0; index < regularThreads.length; index++) {
            int taskId = index;
            regularThreads[index] = new Thread(() -> System.out.println("Normal task " + taskId));
            regularThreads[index].start();
        }

        for (Thread regularThread : regularThreads) {
            regularThread.join();
        }

        return System.currentTimeMillis() - startTime;
    }

    public static void main(String[] args) throws Exception {
        long virtualThreadTime = runVirtualThreadDemo();
        System.out.println("Virtual threads time: " + virtualThreadTime + " ms");

        long platformThreadTime = runPlatformThreadDemo();
        System.out.println("Normal threads time for 1000 threads: " + platformThreadTime + " ms");
    }
}
