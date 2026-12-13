package solutions.Day13;

import java.util.Scanner;

public class Day13q1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int R = sc.nextInt(); 
        int C = sc.nextInt(); 

        for(int rows = 1; rows <= R; rows++){
            for(int column = 1; column <= C; column++){
                
                if(column>1){
                    System.out.print(" ");

                }
                System.out.print("*");
            }

            System.out.println();

        }

        sc.close();
        
    }
    
}
