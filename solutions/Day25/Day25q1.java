package solutions.Day25;
import java.util.*;
public class Day25q1 {
    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);
        int remaining = scanner.nextInt();

        boolean firstPrinted = false;
        int candidate = 2;

        while (candidate <= remaining / candidate) {
            while (remaining % candidate == 0) {
                if (firstPrinted) {
                    System.out.print(" ");
                }
                System.out.print(candidate);
                firstPrinted = true;
                remaining /= candidate;
            }
            candidate++;
        }

        if (remaining > 1) {
            if (firstPrinted) {
                System.out.print(" ");
            }
            System.out.print(remaining);
        }

        System.out.println();
    }
}
    

