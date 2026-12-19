package solutions.Day18;

import java.util.Scanner;

public class Day18q2 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int number = scanner.nextInt();

        if (number == 0) {
            System.out.println(1);
        } else {
            int count = 0;

            while (number != 0) {
                number = number / 10;
                count++;
            }

            System.out.println(count);
        }

        scanner.close();
    }
}