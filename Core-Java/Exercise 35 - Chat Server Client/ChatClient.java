import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.net.Socket;

public class ChatClient {
    private static final String HOST_NAME = "localhost";
    private static final int PORT_NUMBER = 5000;

    public static void main(String[] args) throws Exception {
        try (Socket socket = new Socket(HOST_NAME, PORT_NUMBER);
             BufferedReader serverReader = new BufferedReader(new InputStreamReader(socket.getInputStream()));
             BufferedWriter serverWriter = new BufferedWriter(new OutputStreamWriter(socket.getOutputStream()));
             BufferedReader consoleReader = new BufferedReader(new InputStreamReader(System.in))) {
            while (true) {
                System.out.print("Client: ");
                String clientMessage = consoleReader.readLine();
                serverWriter.write(clientMessage);
                serverWriter.newLine();
                serverWriter.flush();

                if ("bye".equals(clientMessage)) {
                    break;
                }

                String serverMessage = serverReader.readLine();
                System.out.println("Server: " + serverMessage);
            }
        }
    }
}
