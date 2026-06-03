import java.sql.*;

class StudentDAO {
    private final Connection con;

    StudentDAO(Connection con) {
        this.con = con;
    }

    int insertStudent(int id, String name, int age) throws SQLException {
        String insertQuery = "INSERT INTO students VALUES (?,?,?)";

        try (PreparedStatement insertStmt = con.prepareStatement(insertQuery)) {
            insertStmt.setInt(1, id);
            insertStmt.setString(2, name);
            insertStmt.setInt(3, age);
            return insertStmt.executeUpdate();
        }
    }

    int updateStudentAge(int id, int age) throws SQLException {
        String updateQuery = "UPDATE students SET age=? WHERE id=?";

        try (PreparedStatement updateStmt = con.prepareStatement(updateQuery)) {
            updateStmt.setInt(1, age);
            updateStmt.setInt(2, id);
            return updateStmt.executeUpdate();
        }
    }
}

public class JDBCInsertUpdate {
    public static void main(String[] args) {

        String url = "jdbc:mysql://127.0.0.1:3306/studentdb";
        String user = "root";
        String password = "root123";

        try (Connection con = DriverManager.getConnection(url, user, password)) {
            StudentDAO studentDAO = new StudentDAO(con);

            int rows = studentDAO.insertStudent(4, "Sneha", 23);
            System.out.println(rows + " record inserted.");

            rows = studentDAO.updateStudentAge(4, 24);
            System.out.println(rows + " record updated.");

        } catch(Exception e) {
            e.printStackTrace();
        }
    }
}
