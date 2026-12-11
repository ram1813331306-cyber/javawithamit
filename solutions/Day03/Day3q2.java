import java.util.Scanner;

public class Day3q2 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int left = sc.nextInt();
        int right = sc.nextInt();
        int a = sc.nextInt();
        int b = sc.nextInt();
        boolean first = true;

        for (int i = left; i <= right; i++) {
            if (i % a == 0 && i % b == 0) {
                if (!first) {
                    System.out.print(" ");
                }
                System.out.print(i);
                first = false;
            }
        }

        if (first) {
            System.out.print("NONE");
        }
        System.out.println();

        sc.close();
    }
}
