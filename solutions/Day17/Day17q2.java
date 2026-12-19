package solutions.Day17;*

import java.util.Scanner;

public class Day17q2 {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int r = sc.nextInt();
        int c = sc.nextInt();

        for (int i = 1; i <= r; i++) {
            for (int j = 1; j <= c; j++) {

                if ((i + j) % 2 == 0) {
                    System.out.print("A");
                } else {
                    System.out.print("S");
                }
            }
            System.out.println();
        }

        sc.close();
    }
}