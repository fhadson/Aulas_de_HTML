//4) Faça um programa que receba três notas de um aluno (cada nota de 0 a 10) e calcule a média ponderada considerando pesos 2,
// 3 e 5 para as notas, respectivamente.

import java.util.Scanner;

public class q4 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double n1, n2, n3;

        System.out.println("Digite a primeira nota (peso 2): ");
        n1 = sc.nextDouble();
        System.out.println("Digite a segunda nota (peso 3): ");
        n2 = sc.nextDouble();
        System.out.println("Digite a terceira nota (peso 5): ");
        n3 = sc.nextDouble();

        double media = (n1 * 2 + n2 * 3 + n3 * 5) / (2 + 3 + 5);

        System.out.printf("Média ponderada é de %.2f%n", media);
        sc.close();
    }
}