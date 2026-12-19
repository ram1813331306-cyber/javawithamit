package solutions.Day19;

import java.util.Scanner;

public class Day19q1 {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        long reverse = 0;

        int temp = n;
        
        while (temp != 0) {

            int lastDigit = temp%10; 
            reverse = reverse*10 + lastDigit;
            temp/=10;    
        }
        
        if(reverse > Integer.MAX_VALUE || reverse < Integer.MIN_VALUE){
            System.out.println("OVERFLOW");
        }
        else{
            System.out.println(reverse);
        }
        
        sc.close();
    }
    
}
