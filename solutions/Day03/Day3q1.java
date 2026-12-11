import java.util.Scanner;

public class Day3q1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int k = sc.nextInt();
        boolean compatible = true;

        for (int i = 0; i < k; i++) {
            int divisor = sc.nextInt();
            if (n % divisor != 0) {
                compatible = false;
            }
        }

        if (compatible) {
            System.out.println("COMPATIBLE");
        } else {
            System.out.println("NOT_COMPATIBLE");
        }

        sc.close();
    }
}
