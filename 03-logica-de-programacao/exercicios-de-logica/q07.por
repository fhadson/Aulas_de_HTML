programa {
  funcao inicio() {
    inteiro  num1, num2 = 0
    inteiro soma, subtracao, multiplicacao = 0
 real  divisao = 0

    escreva("Digite o primeiro número inteiro: ")
   leia(num1)
   escreva("Digite o segundo número inteiro: ")
   leia(num2)
   
   soma = (num1 + num2)
   subtracao = (num1 - num2)
   multiplicacao = (num1 * num2)
   divisao = (num1 / num2)
   
   escreva("Soma: ", soma, "\n" )
   escreva("Subtração: ", subtracao, "\n" )
   escreva("Multiplicação: ", multiplicacao, "\n")
   escreva("Divisão: ", divisao, "\n")

  }
}
