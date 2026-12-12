package solutions.Day11;

import java.util.Scanner;

public class Day11q2 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        long n = scanner.nextLong();

        long iterativeSum = 0;

        for (long number = 1; number <= n; number++) {
            iterativeSum = iterativeSum + number;
        }

        long formulaSum = (n * (n + 1)) / 2;

        System.out.println(iterativeSum);
        System.out.println(formulaSum);

        if (iterativeSum == formulaSum) {
            System.out.println("MATCH");
        } else {
            System.out.println("MISMATCH");
        }

        scanner.close();
    }
}