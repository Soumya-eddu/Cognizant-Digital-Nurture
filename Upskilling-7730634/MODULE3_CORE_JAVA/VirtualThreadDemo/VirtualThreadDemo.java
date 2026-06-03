package VirtualThreadDemo;

import java.util.ArrayList;
import java.util.List;

public class VirtualThreadDemo {
    public static void main(String[] args) throws InterruptedException {

        int count = 100000;

        long startTime = System.currentTimeMillis();

        List<Thread> threads = new ArrayList<>();

        for (int i = 0; i < count; i++) {
            int threadNumber = i;

            Thread vt = Thread.startVirtualThread(() -> {
                System.out.println("Virtual Thread " + threadNumber);
            });

            threads.add(vt);
        }

        for (Thread t : threads) {
            t.join();
        }

        long endTime = System.currentTimeMillis();

        System.out.println("\nTotal Virtual Threads: " + count);
        System.out.println("Time Taken: " + (endTime - startTime) + " ms");
    }
}