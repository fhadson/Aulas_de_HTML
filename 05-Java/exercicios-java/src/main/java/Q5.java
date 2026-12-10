import java.util.Scanner;

public class Q5 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.println("Qual o valor do produto? ex: 9,00 ");
        double preco = sc.nextDouble();

        System.out.println("Qual a quantidade? ex: 10 ");
        int quant = sc.nextInt();

        double total = preco * quant;

        if (quant > 10) {
            total = total * 0.90;
            System.out.printf("O valor a ser pago com desconto de 10%% é de: %.2f%n", total);
        } else {
            System.out.printf("O valor a ser pago é de: %.2f%n", total);
        }

        sc.close();
    }
}