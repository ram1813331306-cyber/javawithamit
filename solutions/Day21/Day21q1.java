package solutions.Day21;

import java.util.Scanner;

public class Day21q1 {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        int number = sc.nextInt();
        
        boolean isPrime = true;
        
        int i = 2;
        while (i <= Math.sqrt(number)) {
            if(number % i == 0){
                isPrime = false;
                break;
            }
            i++;
        }
        if(number == 1){
            isPrime = false;
        }
        if (isPrime) {
            System.out.println("PRIME");
        }
        else{
            System.out.println("NOT PRIME");
        }

        sc.close();
    }
    
}
