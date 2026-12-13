package solutions.Day12;
import java.util.Scanner;

public class Day12q2 {


    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        long l = scanner.nextLong();
        long r = scanner.nextLong();
        long a = scanner.nextLong();
        long b = scanner.nextLong();

        long count = 0;

        for (long number = l; number <= r; number++) {
            if (number % a == 0 && number % b == 0) {
                count++;
            }
        }

        System.out.println(count);

        scanner.close();
    }
}
