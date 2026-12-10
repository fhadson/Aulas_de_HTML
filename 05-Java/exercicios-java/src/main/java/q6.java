// Crie um programa que leia um número inteiro e exiba se ele é par ou ímpar.


import java.util.Scanner;

public class q6 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double resto;
        double n1;
        double n2;
        System.out.println("Digite o primeiro número: ");
        n1 = sc.nextDouble();
        System.out.println("Digite o segundo número: ");
        n2 = sc.nextDouble();

        resto = n1 % n2;
        if (resto % 2 == 0) {
            System.out.println("PAR");
        }else {
            System.out.println("IMPAR");
        }




    }
}