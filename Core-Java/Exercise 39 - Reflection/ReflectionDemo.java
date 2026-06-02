import java.lang.reflect.Method;

public class ReflectionDemo {
    public static void sayHello(String name) {
        System.out.println("Hello " + name + " via reflection");
    }

    public static void main(String[] args) throws Exception {
        Class<?> reflectionClass = Class.forName("ReflectionDemo");

        for (Method declaredMethod : reflectionClass.getDeclaredMethods()) {
            System.out.println("Method: " + declaredMethod.getName());
            for (Class<?> parameterType : declaredMethod.getParameterTypes()) {
                System.out.println("Parameter: " + parameterType.getSimpleName());
            }
        }

        Method helloMethod = reflectionClass.getMethod("sayHello", String.class);
        helloMethod.invoke(null, "Student");
    }
}
