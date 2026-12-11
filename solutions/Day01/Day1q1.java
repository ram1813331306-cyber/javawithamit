import java.util.Scanner;

public class Day1q1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();

        if (n > 0) {
            System.out.println("SURPLUS");
        } else if (n < 0) {
            System.out.println("SHORTFALL");
        } else {
            System.out.println("BALANCED");
        }

        sc.close();
    }
}
