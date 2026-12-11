import java.util.Scanner;

public class Day10q2 {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int A = sc.nextInt();
        int Z = sc.nextInt();
        int C = sc.nextInt();
        int P = sc.nextInt();

        // Step 1: Validate Journey

        if (A < 0 || A > 120 || Z < 1 || Z > 4 ||
            (C != 0 && C != 1) || (P != 0 && P != 1)) {

            System.out.println("INVALID_JOURNEY");

        } else {

            // Step 2: Calculate Base Fare

            int fare = 0;

            switch (Z) {
                case 1:
                    fare = 10;
                    break;

                case 2:
                    fare = 18;
                    break;

                case 3:
                    fare = 25;
                    break;

                case 4:
                    fare = 30;
                    break;
            }

            int baseFare = fare;

            // Step 3: Age Discount

            if (A < 12) {
                fare = fare - (fare * 50 / 100);
            }
            else if (A >= 60) {
                fare = fare - (fare * 30 / 100);
            }

            // Step 4: Travel Card Discount

            if (C == 1) {
                fare = fare - (fare * 10 / 100);
            }

            // Step 5: Peak Hour Surcharge

            if (P == 1) {
                fare = fare + (baseFare * 20 / 100);
            }

            // Step 6: Final Fare

            System.out.println(fare);
        }

        sc.close();
    }
}