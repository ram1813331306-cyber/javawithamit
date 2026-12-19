package solutions.Day18;

public class Day18q1 {
    public static void main(String[] args) {
        
        int n = 5;

        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n-i; j++) {
                System.out.print(" ");
            }

                for (int K = 1; K <= 2*i-1; K++) {
                    System.out.print("*");    
                }
                

                System.out.println();
            }

            

        }
    }


