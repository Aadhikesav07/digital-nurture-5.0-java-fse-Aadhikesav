class RepeatingMessageThread extends Thread {
    private final String textToPrint;

    RepeatingMessageThread(String textToPrint) {
        this.textToPrint = textToPrint;
    }

    @Override
    public void run() {
        for (int runCount = 0; runCount < 5; runCount++) {
            System.out.println(textToPrint);
            try {
                Thread.sleep(500);
            } catch (InterruptedException exception) {
                System.out.println("Thread interrupted");
                Thread.currentThread().interrupt();
                return;
            }
        }
    }
}

public class ThreadCreation {
    public static void main(String[] args) {
        Thread firstThread = new RepeatingMessageThread("Hello from thread 1");
        Thread secondThread = new RepeatingMessageThread("Hello from thread 2");

        firstThread.start();
        secondThread.start();
    }
}
