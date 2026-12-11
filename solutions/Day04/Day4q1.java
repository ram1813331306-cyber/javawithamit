import java.util.Scanner;

public class Day4q1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int a = sc.nextInt();
        int b = sc.nextInt();

        if (a > b) {
            System.out.println("ENGINE_A");
        } else if (a < b) {
            System.out.println("ENGINE_B");
        } else {
            System.out.println("TIE");
        }

        sc.close();
    }
}
