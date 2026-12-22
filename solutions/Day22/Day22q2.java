package solutions.Day22;

import java.util.Scanner;

public class Day22q2 {
    public static void main(String[] args) {
                
        Scanner sc = new Scanner(System.in);
        int N = sc.nextInt();
        int count = 0;

        for (int D = 1; D <= N ; D++) {
            if (N % D == 0) {
                count++;
                
            } 
        }
        System.out.print(count);

        sc.close();
    }
    
}
