import java.util.Scanner;

public class Day8q1 {
    public static void main(String[] args) {
        
        Scanner sc= new Scanner(System.in);

        int strength = sc.nextInt();

        if(strength < 30 ){
            System.out.println("WEAK");
        }
        else if(strength <= 70){
            System.out.println("STABLE");   
        }
        else{
            System.out.println("STRONG");
        }
    
        sc.close();
    }
    
}
