import java.util.Scanner;

public class Day7q2 {
    public static void main(String[] args) {
        Scanner sc= new Scanner(System.in);

        int units = sc.nextInt();
        long bill;

        if(units<=100 ){
            bill = units * 2;
        }
        
        else if(units<=200){
            bill = 200 + (units - 100 ) * 3;    
        }
        else{
            bill = 500 + (units - 200) * 5;
        }
        
        System.out.println(bill);
    
        sc.close();
    }
    


    }
    

