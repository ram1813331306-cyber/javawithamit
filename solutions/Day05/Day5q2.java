import java.util.Scanner;

public class Day5q2 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int k = sc.nextInt();
        int b = sc.nextInt();
        int e = sc.nextInt();
        int o = sc.nextInt();
        int l = sc.nextInt();

        if (l == 0 && ((k == 1 && b == 1) || (e == 1 && o == 1))) {
            System.out.println("UNLOCK");
        } else {
            System.out.println("REMAIN_LOCKED");
        }

        sc.close();
    }
}
