programa {
  funcao inicio() {
    
real desconto = 0.1
real final = 0
real preco = 0

   escreva("Digite o preço do produto: R$ ")

   leia(preco)
   
   final= preco - (preco * desconto)
   
   escreva("Preço com desconto: R$ ", final )
    
  }
}
