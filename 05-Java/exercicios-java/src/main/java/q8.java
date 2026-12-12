

import java.util.Scanner;
public class q8 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
            int n1, n2, a = 0;
            int b = 0;
        System.out.println("Digite o primeiro número: ");
        n1 = sc.nextInt();
        System.out.println("Digite o segundo número: ");
        n2 = sc.nextInt();

        System.out.println("Sequência um... "+ n1 + ", "+ n2);

        a = n2;
        b = n1;
        System.out.println("Valores trocados: ");
        System.out.println("Primeiro número (A): " + a);
        System.out.println("Segundo número (B): " + b);

        sc.close();

    }
}

