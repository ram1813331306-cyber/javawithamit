import java.util.Scanner;

public class Day6q2{
    public static void main(String[] args) {
        Scanner sc= new Scanner(System.in);

        int entryMinute = sc.nextInt();
        int openingMinute = sc.nextInt();
        int closingMinute = sc.nextInt();

        if(entryMinute>=openingMinute && entryMinute<closingMinute){
            System.out.println("ADMIT");
        }
        else{
            System.out.println("WAIT");
        }

        sc.close();
    }
}