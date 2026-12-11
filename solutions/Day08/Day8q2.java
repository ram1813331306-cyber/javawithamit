import java.util.Scanner;

public class Day8q2 {
    public static void main(String[] args) {
        
        Scanner sc= new Scanner(System.in);

        int age = sc.nextInt();

        if(age < 13 ){
            System.out.println("CHILD");
        }
        else if(age <= 19){
            System.out.println("TEENAGER");   
        }
        else if(age <= 59){
            System.out.println("ADULT");
        }
        else{
            System.out.println("ELDER");
        }
    
        sc.close();
    }
    
}
