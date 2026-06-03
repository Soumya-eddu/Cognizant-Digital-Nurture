package VirtualThreadDemo;

import java.util.ArrayList;
import java.util.List;

public class ThreadDemo {
    private static long runVirtualThreads(int count) throws InterruptedException {
        long start = System.currentTimeMillis();

        List<Thread> threads = new ArrayList<>();

        for (int i = 0; i < count; i++) {
            Thread t = Thread.startVirtualThread(() -> System.out.println("Virtual thread running"));
            threads.add(t);
        }

        for (Thread t : threads) {
            t.join();
        }

        return System.currentTimeMillis() - start;
    }

    private static long runTraditionalThreads(int count) throws InterruptedException {
        long start = System.currentTimeMillis();

        List<Thread> threads = new ArrayList<>();

        for (int i = 0; i < count; i++) {
            Thread t = new Thread(() -> System.out.println("Traditional thread running"));
            threads.add(t);
            t.start();
        }

        for (Thread t : threads) {
            t.join();
        }

        return System.currentTimeMillis() - start;
    }

    public static void main(String[] args) throws Exception {
        int virtualThreadCount = 100000;
        int traditionalThreadCount = 1000;

        long virtualTime = runVirtualThreads(virtualThreadCount);
        long traditionalTime = runTraditionalThreads(traditionalThreadCount);

        System.out.println("Created " + virtualThreadCount + " virtual threads");
        System.out.println("Virtual thread time: " + virtualTime + " ms");
        System.out.println("Created " + traditionalThreadCount + " traditional threads");
        System.out.println("Traditional thread time: " + traditionalTime + " ms");
    }
}
