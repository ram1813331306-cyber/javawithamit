import java.util.Scanner;

public class Day5q1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int p = sc.nextInt();
        int t = sc.nextInt();
        int d = sc.nextInt();
        int m = sc.nextInt();

        if (p == 1 && (t == 1 || d == 1) && m == 0) {
            System.out.println("ACTIVATE");
        } else {
            System.out.println("STANDBY");
        }

        sc.close();
    }
}
