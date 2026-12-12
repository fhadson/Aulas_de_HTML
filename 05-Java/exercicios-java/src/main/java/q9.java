// Crie um programa que leia o valor do depósito mensal em uma poupança
// e a taxa de juros mensal
// e calcule o montante após 12 meses.

import java.util.Locale;
import java.util.Scanner;
public class q9 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);
        double deposito = 0;

        System.out.println("Quanto você quer depositar? ");
        deposito = sc.nextDouble();
        System.out.println("Qual a taxa de juros mensal (em %)? ");
        double taxa = sc.nextDouble();
        double decimalTaxa = taxa / 100;

        double juroM = deposito + (deposito + decimalTaxa);
        double juroA = deposito * ((Math.pow(1 + decimalTaxa, 12) - 1) / decimalTaxa);

        System.out.printf("Seu depósito com Juros mensal de %.2f%% ao mês é de: %.2f%n", taxa, juroM);
        System.out.println(" ");
        System.out.printf("Seu montante acumulado após 12 meses é de: %.2f%n", juroA);

        sc.close();




    }
}
