package solutions.Day19;
        
import java.util.Scanner;
        
    public class Day19q2 {
        public static void main(String[] args) {
        
            Scanner sc = new Scanner(System.in);
            int n = sc.nextInt();
        
            int reverse = 0;
        
            int temp = n;
                
            while (temp != 0) {
        
            int lastDigit = temp%10; 
            reverse = reverse*10 + lastDigit;
            temp/=10; 
            
                }
        
                if(reverse==n){
                    System.out.println("YES");
                }
                else{
                    System.out.println("NO");
                }
                
                sc.close();
            }
            
        }
        

