import java.util.Scanner;

public class Day1q2 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int lower = sc.nextInt();
        int upper = sc.nextInt();

        if (n < lower) {
            System.out.println("BELOW_RANGE");
        } else if (n > upper) {
            System.out.println("ABOVE_RANGE");
        } else {
            System.out.println("ELIGIBLE");
        }

        sc.close();
    }
}
