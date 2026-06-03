public class OperatorPrecedence {
    public static void main(String[] args) {
        int result1 = 10 + 5 * 2;
        int result2 = (10 + 5) * 2;
        int result3 = 20 / 2 + 3;
        int result4 = 5 + 2 * 3 - 1;
        System.out.println("10 + 5 * 2 = " + result1);
        System.out.println("(10 + 5) * 2 = " + result2);
        System.out.println("20 / 2 + 3 = " + result3);
        System.out.println("5 + 2 * 3 - 1 = " + result4);
        System.out.println("\nOrder of Operations:");
        System.out.println("1. Brackets ()");
        System.out.println("2. Multiplication/Division");
        System.out.println("3. Addition/Subtraction");
    }
}
