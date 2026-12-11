package solutions.Day11;

import java.util.Scanner;

public class Day11q1 {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();

        long sum = 0;

        for(int i = 1;i <= n; i++){

            if (i < n) {

                System.out.print(" ");
            }
        
            sum+=i;

            System.out.print(i + " ");
        }

            System.out.println();
            System.out.println(sum);

        }
    }
