package solutions.Day22;

import java.util.Scanner;

public class Day22q1 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int number = scanner.nextInt();

        boolean firstPrinted = false;
        int divisor = 1;

        while (divisor <= number / divisor) {
            if (number % divisor == 0) {
                if (firstPrinted) {
                    System.out.print(" ");
                }
                System.out.print(divisor);
                firstPrinted = true;
            }
            divisor++;
        }

        divisor--;
        while (divisor >= 1) {
            if (number % divisor == 0) {
                int pairedDivisor = number / divisor;
                if (pairedDivisor != divisor) {
                    if (firstPrinted) {
                        System.out.print(" ");
                    }
                    System.out.print(pairedDivisor);
                    firstPrinted = true;
                }
            }
            divisor--;
        }

        System.out.println();

        scanner.close();
    }
}