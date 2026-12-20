package solutions.Day20;

import java.util.Scanner;

public class Day20q2 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int number = sc.nextInt();

        while (number >= 10) {21
            int sum = 0;
            int remaining = number;

            while (remaining > 0) {
                int digit = remaining % 10;
                sum = sum + digit;
                remaining = remaining / 10;
            }

            number = sum;
        }

        System.out.println(number);
        
        sc.close();
    }
}

    

