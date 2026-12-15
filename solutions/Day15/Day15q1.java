import java.util.Scanner;

public class Day15q1 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int n = scanner.nextInt();

        for (int row = 1; row <= n; row++) {
            for (int count = 1; count <= row; count++) {
                if (count > 1) {
                    System.out.print(" ");
                }
                System.out.print(row);
            }
            System.out.println();
        }

        scanner.close();
    }
}