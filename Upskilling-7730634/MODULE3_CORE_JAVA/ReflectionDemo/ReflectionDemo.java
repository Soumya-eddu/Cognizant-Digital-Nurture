package ReflectionDemo;

import java.lang.reflect.Method;
import java.lang.reflect.Parameter;
import java.util.Arrays;

public class ReflectionDemo {
    public static void main(String[] args) {
        try {
            Class<?> cls = Class.forName("ReflectionDemo.Calculator");

            Object obj = cls.getDeclaredConstructor().newInstance();

            System.out.println("Methods in Calculator:");

            Method[] methods = cls.getDeclaredMethods();

            for (Method method : methods) {
                System.out.print("Method: " + method.getName());

                Parameter[] params = method.getParameters();
                System.out.print(" | Parameters: ");

                for (Parameter p : params) {
                    System.out.print(p.getType().getSimpleName() + " ");
                }

                System.out.println();
            }

            System.out.println("\nInvoking methods dynamically:");

            for (Method method : methods) {
                Object[] arguments = createArguments(method.getParameterTypes());

                System.out.println("Calling: " + method.getName()
                        + " with arguments " + Arrays.toString(arguments));

                Object result = method.invoke(obj, arguments);

                if (method.getReturnType() != void.class) {
                    System.out.println("Result: " + result);
                }
            }

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    private static Object[] createArguments(Class<?>[] parameterTypes) {
        Object[] arguments = new Object[parameterTypes.length];

        for (int i = 0; i < parameterTypes.length; i++) {
            if (parameterTypes[i] == int.class) {
                arguments[i] = (i + 1) * 10;
            } else if (parameterTypes[i] == String.class) {
                arguments[i] = "sample";
            } else {
                arguments[i] = null;
            }
        }

        return arguments;
    }
}
