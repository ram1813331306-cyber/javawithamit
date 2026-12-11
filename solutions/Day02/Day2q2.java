import java.util.Scanner;

public class Day2q2 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int start = sc.nextInt() - 1;
        int end = sc.nextInt();

        int beforeStart = start / 4 - start / 100 + start / 400;
        int throughEnd = end / 4 - end / 100 + end / 400;

        System.out.println(throughEnd - beforeStart);

        sc.close();
    }
}
