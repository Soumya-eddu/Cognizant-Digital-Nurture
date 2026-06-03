import java.util.Arrays;
import java.util.List;

record Person(String name, int age) {}

public class RecordExample {
    public static void main(String[] args) {
        Person p1 = new Person("Soumya", 20);
        Person p2 = new Person("Ravi", 25);
        Person p3 = new Person("Anjali", 18);

        System.out.println("Person Records:");
        System.out.println(p1);
        System.out.println(p2);
        System.out.println(p3);

        List<Person> people = Arrays.asList(p1, p2, p3);

        System.out.println("\nPeople aged 20 or above:");
        people.stream()
              .filter(person -> person.age() >= 20)
              .forEach(System.out::println);
    }
}