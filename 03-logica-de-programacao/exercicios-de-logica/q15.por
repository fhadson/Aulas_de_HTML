programa {
  funcao inicio() {
    real media = 0
    real aprovados = 0
 para (inteiro i = 1; i <= 6; i++) {
      escreva("\n","Digite a média do ", i, "º aluno: ","\n" )
      leia(media)

      se (media >= 6.0) {
        aprovados = aprovados +1
      }
     
  } 
    escreva("\n","Total de alunos aprovados: ", aprovados)
}
}