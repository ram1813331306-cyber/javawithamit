package solutions.Day22;
import java.util.Scanner;

public class Day22q2 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int number = scanner.nextInt();

        long divisorCount = 0;
        int divisor = 1;

        while (divisor <= number / divisor) {
            if (number % divisor == 0) {
                int pairedDivisor = number / divisor;

                if (pairedDivisor == divisor) {
                    divisorCount++;
                } else {
                    divisorCount += 2;
                }
            }
            divisor++;
        }

        System.out.println(divisorCount);
        scanner.close();
    }
}