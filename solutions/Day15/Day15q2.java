import java.util.Scanner;

public class Day15q2 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int n = scanner.nextInt();
        int number = 1;

        for (int row = 1; row <= n; row++) {
            for (int count = 1; count <= row; count++) {
                if (count > 1) {
                    System.out.print(" ");
                }
                System.out.print(number);
                number++;
            }
            System.out.println();
        }

        scanner.close();
    }
}