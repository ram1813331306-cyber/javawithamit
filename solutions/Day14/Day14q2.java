package solutions.Day14;

import java.util.*;

public class Day14q2 {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        for(int row = 1; row <= n; row++){
            for(int column = 1;column <= n; column++){

                if (row == 1 || row == n || column == 1  || column == n) {
                    System.out.print("*");
                }
                else{
                    System.out.print(" ");
                }
            }

            System.out.println();

        }

        sc.close();

    }

    
}
