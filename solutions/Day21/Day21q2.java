package solutions.Day21;

import java.util.Scanner;

public class Day21q2 {
    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);
        int number = scanner.nextInt();
        scanner.close();

        if (number <= 1){
            System.out.println("NOT PRIME");
            return ;
        }
        int divisor= 2;

        while (divisor <= number / divisor) {

            if (number % divisor == 0){
                int factor = number / divisor;
                System.out.println("COMPOSITE\\n" + divisor + " " + factor );
                return;  
            }
            divisor++;
        }
        
        System.out.println("PRIME");
            
    }
        
    }
    
