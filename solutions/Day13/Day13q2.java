package solutions.Day13;


import java.util.Scanner;

public class Day13q2 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int n = scanner.nextInt();

        for (int row = 1; row <= n; row++) {
            for (int column = 1; column <= row; column++) {
                if (column > 1) {
                    System.out.print(" ");
                }

                System.out.print("*");
            }

            System.out.println();
        }

        scanner.close();
    }
}
    

