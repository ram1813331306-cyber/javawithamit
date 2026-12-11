import java.util.Scanner;

public class Day9q2 {
    public static void main(String[] args) {
        
        Scanner sc= new Scanner(System.in);

        int    S = sc.nextInt();
        int    O = sc.nextInt();
        String D = sc.next();
        int    F = sc.nextInt();

        if(S == 0 ){
            System.out.println("MANUAL_INSPECTION");
        }
        else if(O == 1){
            System.out.println("SPECIAL_BELT");   
        }
        else if(D.equals("INTERNATIONAL")){
                System.out.println("CUSTOMS_BELT");
            }
        
        else if(D.equals("DOMESTIC")){
            if(F == 1){
                System.out.println("CARE_HANDLING_BELT");
            }
            else{
                System.out.println("STANDARD_BELT");
            }
        }
        sc.close();

    }

}
    

