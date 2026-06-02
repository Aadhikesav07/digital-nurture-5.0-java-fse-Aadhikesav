import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.net.ServerSocket;
import java.net.Socket;

public class ChatServer {
    private static final int PORT_NUMBER = 5000;

    public static void main(String[] args) throws Exception {
        try (ServerSocket serverSocket = new ServerSocket(PORT_NUMBER)) {
            System.out.println("Server waiting for client...");

            try (Socket clientSocket = serverSocket.accept();
                 BufferedReader clientReader = new BufferedReader(new InputStreamReader(clientSocket.getInputStream()));
                 BufferedWriter clientWriter = new BufferedWriter(new OutputStreamWriter(clientSocket.getOutputStream()));
                 BufferedReader consoleReader = new BufferedReader(new InputStreamReader(System.in))) {
                System.out.println("Client connected");

                while (true) {
                    String clientMessage = clientReader.readLine();
                    if (clientMessage == null || "bye".equals(clientMessage)) {
                        break;
                    }

                    System.out.println("Client: " + clientMessage);
                    System.out.print("Server: ");
                    String serverReply = consoleReader.readLine();
                    clientWriter.write(serverReply);
                    clientWriter.newLine();
                    clientWriter.flush();
                }
            }
        }
    }
}
