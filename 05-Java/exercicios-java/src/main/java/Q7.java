//Faça um programa que receba o salário base de um funcionário e calcule o seu salário líquido,
// considerando que o funcionário recebe 5% de comissão sobre o salário base.

import java.util.Scanner;

public class Q7 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double salario_base = 0;

            System.out.println("Digite seu salario base: ");
            salario_base = sc.nextDouble();

        double salario_liquido = (salario_base * 0.05) + salario_base;


            System.out.println("Seu salário-liquído mais com a comissão de 5% é de "+ salario_liquido);

            sc.close();

    }
}
