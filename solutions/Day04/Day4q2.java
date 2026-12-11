import java.util.Scanner;

public class Day4q2 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int a = sc.nextInt();
        int b = sc.nextInt();
        int c = sc.nextInt();

        int max = Math.max(a, Math.max(b, c));
        int count = 0;

        if (a == max) {
            count++;
        }
        if (b == max) {
            count++;
        }
        if (c == max) {
            count++;
        }

        System.out.println(max);
        System.out.println(count);

        sc.close();
    }
}
