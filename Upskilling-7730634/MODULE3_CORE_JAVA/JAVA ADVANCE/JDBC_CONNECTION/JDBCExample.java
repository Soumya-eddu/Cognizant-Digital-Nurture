import java.sql.*;

public class JDBCExample {
    public static void main(String[] args) {

       String url = "jdbc:mysql://localhost:3306/studentdb?useSSL=false&allowPublicKeyRetrieval=true";
       String user = "root";
       String password = "root123";

        try {
            
            Class.forName("com.mysql.cj.jdbc.Driver");

            
            Connection con = DriverManager.getConnection(url, user, password);

            System.out.println("Connected Successfully!");

           
            Statement stmt = con.createStatement();
            ResultSet rs = stmt.executeQuery("SELECT * FROM students");

            
            System.out.println("ID\tName\tAge");

            while (rs.next()) {
                System.out.println(
                    rs.getInt("id") + "\t" +
                    rs.getString("name") + "\t" +
                    rs.getInt("age")
                );
            }

           
            con.close();

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
