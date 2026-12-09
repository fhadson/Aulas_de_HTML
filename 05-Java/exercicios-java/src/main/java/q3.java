//3) Crie um programa que leia a base e a altura de um triângulo e calcule sua área

import java.util.Scanner;
public class q3 {
    public static void main(String[] args) {
        Scanner sc = new Scanner (System.in);
        double b, a;

        System.out.println("digite a base do triângulo : ");
        b = sc.nextDouble();
        System.out.println("digite a altura do triângulo : ");
        a = sc.nextDouble();

        double area = (b * a) /2 ;
        System.out.println("A área do triângulo é de %.2f%n"+ area);

    }
}
