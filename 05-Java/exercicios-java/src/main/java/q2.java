//2) Escreva um programa que leia o raio de um círculo e calcule sua área e perímetro.
import java.util.Scanner;
public class q2 {
    public static void main(String[] args) {
        Scanner sc = new Scanner (System.in);
            double raio = 0;
        System.out.println("digite o valor do raio: ");
        raio = sc.nextDouble();
            double perimetro = Math.PI * Math.pow(raio, 2);

        System.out.printf("O perimetro do circulo é de %.2f%n", perimetro);

    sc.close();



    }
}
