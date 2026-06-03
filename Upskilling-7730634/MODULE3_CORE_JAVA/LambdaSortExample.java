import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class LambdaSortExample {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>();

        names.add("Soumya");
        names.add("Ravi");
        names.add("Anjali");
        names.add("Kiran");
        names.add("Bhavana");

        Collections.sort(names, (s1, s2) -> s1.compareTo(s2));

        System.out.println("Sorted List:");
        for (String name : names) {
            System.out.println(name);
        }
    }
}