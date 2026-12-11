import java.util.Scanner;

public class Day10q1 {
    public static void main(String[] args) {
        
        Scanner sc= new Scanner(System.in);

        int E = sc.nextInt();
        int D = sc.nextInt();
        int F = sc.nextInt();
        int P = sc.nextInt();

        if (E < 1 || E > 5 ){
            System.out.println("INVALID_REQUEST");
        }
        else if (D == 0){
            System.out.println("DEPOT_UNAVAILABLE");   
        }
        else if (E == 5){
            System.out.println("CRITICAL_RESPONSE");
        }
        else if (F == 1){
            System.out.println("FLOOD_RESPONSE");
        }
        else if (E >= 3 && P == 1){
            System.out.println("PRIORITY_RESPONSE");
        }
        else {
            System.out.println("STANDARD_RESPONSE");
            
        }

        
        sc.close();

    }

}
    

