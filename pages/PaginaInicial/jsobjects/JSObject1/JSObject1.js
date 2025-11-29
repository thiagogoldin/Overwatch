export default {
  irParaDetalhes () {
    navigateTo("DetalhesPersonagens", {
      Nome: Text1Copy.text,
      NomeCompleto: InputNomeCompleto.text,
      Imagem: Image1Copy.image,
      Funcao: InputFuncao.text,
      Origem: InputOrigem.text,
      Aniversario: InputAniversario.text,
      Descricao: InputDescricao.text
    });
  }
}
