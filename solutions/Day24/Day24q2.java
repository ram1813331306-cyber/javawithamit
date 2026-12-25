package solutions.Day24;

import java.util.Scanner;

public class Day24q2 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        long a = scanner.nextLong();
        long b = scanner.nextLong();

        long first = a;
        long second = b;

        while (second != 0) {
            long remainder = first % second;
            first = second;
            second = remainder;
        }

        long gcd = first;
        long reducedA = a / gcd;

        if (reducedA > Long.MAX_VALUE / b) {
            System.out.println("OVERFLOW");
            return;
        }

        long lcm = reducedA * b;
        System.out.println(lcm);
    }
}
    
