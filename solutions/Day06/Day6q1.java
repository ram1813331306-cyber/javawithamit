import java.util.Scanner;

public class Day6q1{
    public static void main(String[] args) {
        Scanner sc= new Scanner(System.in);

        int charge = sc.nextInt();
        int minimumSafe = sc.nextInt();
        int maxmumSafe = sc.nextInt();

        if(charge>=minimumSafe && charge<=maxmumSafe){
            System.out.println("LAUNCH");
        }
        else{
            System.out.println("HOLD");
        }

        sc.close();
    }
}