import java.util.Scanner;

public class Day7q1 {
    public static void main(String[] args) {
        Scanner sc= new Scanner(System.in);

        int mass = sc.nextInt();

        if(mass<=10 ){
            System.out.println("12");
        }
        if(mass>10 && mass<=50 ){
            System.out.println("30");
        }
        if(mass>50 ){
            System.out.println("65");
        }
    

        sc.close();
    }
    
}
