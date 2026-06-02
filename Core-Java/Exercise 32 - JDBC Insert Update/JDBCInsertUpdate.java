import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.Statement;

class LearnerRepository {
    private static final String DATABASE_URL = "jdbc:sqlite:Core-Java/sample.db";

    private void createTableIfNeeded(Connection connection) throws Exception {
        try (Statement statement = connection.createStatement()) {
            statement.execute("CREATE TABLE IF NOT EXISTS students (id INTEGER PRIMARY KEY, name TEXT, grade INTEGER)");
        }
    }

    public void insertStudent(int studentId, String studentName, int studentGrade) {
        String insertQuery = "INSERT INTO students VALUES (?, ?, ?)";

        try (Connection connection = DriverManager.getConnection(DATABASE_URL)) {
            createTableIfNeeded(connection);
            try (PreparedStatement preparedStatement = connection.prepareStatement(insertQuery)) {
                preparedStatement.setInt(1, studentId);
                preparedStatement.setString(2, studentName);
                preparedStatement.setInt(3, studentGrade);
                preparedStatement.executeUpdate();
            }
            System.out.println("Inserted: " + studentName);
        } catch (Exception exception) {
            System.out.println(exception.getMessage());
        }
    }

    public void updateStudent(int studentId, int updatedGrade) {
        String updateQuery = "UPDATE students SET grade = ? WHERE id = ?";

        try (Connection connection = DriverManager.getConnection(DATABASE_URL)) {
            createTableIfNeeded(connection);
            int affectedRows;
            try (PreparedStatement preparedStatement = connection.prepareStatement(updateQuery)) {
                preparedStatement.setInt(1, updatedGrade);
                preparedStatement.setInt(2, studentId);
                affectedRows = preparedStatement.executeUpdate();
            }

            if (affectedRows > 0) {
                System.out.println("Updated student " + studentId + " to grade " + updatedGrade);
            } else {
                System.out.println("Student not found");
            }
        } catch (Exception exception) {
            System.out.println(exception.getMessage());
        }
    }
}

public class JDBCInsertUpdate {
    public static void main(String[] args) {
        LearnerRepository learnerRepository = new LearnerRepository();
        learnerRepository.insertStudent(3, "Charlie", 78);
        learnerRepository.updateStudent(3, 88);
    }
}
