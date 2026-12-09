 import java.util.*;
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner (System.in);
        float n1 , n2;
        System.out.println("Digite o primeiro numero? ");
        n1 = sc.nextFloat();
        System.out.println("Digite o segundo numero? ");
        n2 = sc.nextFloat();

        float soma = n1 + n2;
        float sub = n1 - n2;
        float div = n1 / n2;
        float mult = n1 * n2;

        System.out.println("A soma dos números são: " + soma);
        System.out.println("A subtração dos números são: " + sub);
        System.out.println("A multiplicação dos números são: " + mult);
        System.out.println("A divisão dos números são: " + div);
    }
}