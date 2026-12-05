programa {
  funcao inicio() {
    real  preco, final1, final2 = 0


   escreva("Digite o preço do produto: R$ ")

   leia(preco)
   
   se (preco >= 200){
    final1 = preco - (preco* 0.15)
  escreva("Preço com desconto de 15% é : R$ ",final1 )
  }
   senao {
       final2 = preco - (preco* 0.5)
  escreva("Preço com desconto de 15% é : R$ ",final2 )
   }

  }
}
