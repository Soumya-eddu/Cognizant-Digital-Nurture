public class TypeCastingExample {
    public static void main(String[] args) {
        double d = 45.67;
        int num = (int) d;
        int n = 25;
        double value = (double) n;
        System.out.println("Double value: " + d);
        System.out.println("After casting to int: " + num);
        System.out.println("Integer value: " + n);
        System.out.println("After casting to double: " + value);
    }
}