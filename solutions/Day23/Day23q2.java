package solutions.Day23;

import java.util.Scanner;

public class Day23q2 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int a = scanner.nextInt();
        int b = scanner.nextInt();

        int originalA = a;
        int originalB = b;

        while (b != 0) {
            int remainder = a % b;
            a = b;
            b = remainder;
        }

        int gcd = a;
        int tilesAlongA = originalA / gcd;
        int tilesAlongB = originalB / gcd;

        System.out.println(gcd + " " + tilesAlongA + " " + tilesAlongB);

        scanner.close();
    }
}
    

