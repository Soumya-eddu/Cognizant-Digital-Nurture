import java.sql.*;

public class TransactionExample {

    static void transfer(Connection con, int fromAccount, int toAccount, int amount)
            throws SQLException {
        String debitQuery =
                "UPDATE accounts SET balance = balance - ? WHERE acc_no = ?";
        String creditQuery =
                "UPDATE accounts SET balance = balance + ? WHERE acc_no = ?";

        try (PreparedStatement debitStmt = con.prepareStatement(debitQuery);
             PreparedStatement creditStmt = con.prepareStatement(creditQuery)) {

            debitStmt.setInt(1, amount);
            debitStmt.setInt(2, fromAccount);
            debitStmt.executeUpdate();

            creditStmt.setInt(1, amount);
            creditStmt.setInt(2, toAccount);
            creditStmt.executeUpdate();
        }
    }

    public static void main(String[] args) {

        String url = "jdbc:mysql://127.0.0.1:3306/studentdb";
        String user = "root";
        String password = "root123";
        Connection con = null;

        try {

            con = DriverManager.getConnection(url, user, password);

            
            con.setAutoCommit(false);

            transfer(con, 101, 102, 1000);
            
            con.commit();

            System.out.println("Transaction Successful!");

            con.close();

        } catch(Exception e) {
            e.printStackTrace();

            try {
                if (con != null) {
                    con.rollback();
                    System.out.println("Transaction failed. Rolled back changes.");
                    con.close();
                }
            } catch (SQLException rollbackException) {
                rollbackException.printStackTrace();
            }
        }
    }
}
