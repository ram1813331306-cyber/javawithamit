import java.util.Scanner;

public class Day9q1 {
    public static void main(String[] args) {
        
        Scanner sc= new Scanner(System.in);

        int    B = sc.nextInt();
        String T = sc.next();
        int    S = sc.nextInt();

        if(B < 20 ){
            System.out.println("RETURN_TO_BASE");
        }
        else if(T.equals("STORM")){
            System.out.println("SHELTER");   
        }
        else if(T.equals("ROCKY")){
            if(S==1){
                System.out.println("PROCEED_SLOWLY");

            }
            else{
                System.out.println("SHELTER");
            }
        }
        else if(T.equals("CLEAR")){
            if(B >= 60){
                System.out.println("EXPLORE");

            }
            else{
                System.out.println("PROCEED_CAUTIOUSLY");
            }

        }
    
        sc.close();
    }
    
}

    