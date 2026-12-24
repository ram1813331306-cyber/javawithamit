package solutions.Day24;

import java.util.Scanner;

public class Day24q1 {
    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);
        int a = scanner.nextInt();
        int b = scanner.nextInt();

        int first = a;
        int second = b;

        while (second != 0) {
            int remainder = first % second;
            first = second;
            second = remainder;
        }

        int gcd = first;
        long lcm = ((long) (a / gcd)) * b;

        System.out.println(lcm);

        scanner.close();
    }
}

