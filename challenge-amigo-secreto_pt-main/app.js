let listaDosAmigos = [];

// Adicionar e verificar as condições
function adicionarAmigo(){
    const campoNome = document.getElementById('amigo');
    const nomeAmigo = campoNome.value.trim();

   // Verificar se realmente é um nome.
    const letrasValidas = /^[a-zA-ZÀ-ÿ\s]+$/; 
    if (nomeAmigo == '' || ! letrasValidas.test(nomeAmigo) ){
        document.querySelector('h2').innerText = 'Por gentileza, Digite um nome válido!';
        return;
    }
    if (nomeRepetido(nomeAmigo.toUpperCase())){
        document.querySelector('h2').innerText = 'Esse nome já está na lista. Tente novamente';
    }
    else{
        listaDosAmigos.push(nomeAmigo.toUpperCase());
        document.querySelector('h2').innerText = 'Digite mais um nome:';
        mostraListaDeAmigos();
    }
    
    atualizarCampo();
}

// Sortear um nome/amigo para você
function sortearAmigo(){
  const sorteio =document.getElementById('bottonSortear');
  const indiceSorteado = Math.floor(Math.random() * listaDosAmigos.length);
  const nomeSorteado = listaDosAmigos[indiceSorteado];
    // Verificar se a lista está vazia. Não é possível sortear algo que não existe.
    if (listaDosAmigos.length == 0){
      document.querySelector('h2').innerText = 'Nenhum nome registrado';
    }
    else{
      document.querySelector('h3').innerText = (`Seu amigo secreto será: ${nomeSorteado}`);
      // Retirando os nomes sorteados da lista.
      listaDosAmigos.splice(indiceSorteado,1);
       // Mostra quando todos os nomes já foram sorteados.
        if (listaDosAmigos.length == 0){
          document.querySelector('h2').innerText = 'Todos os nomes foram sorteados!';
        }
    }
} 
// Mostra a lista atualizada
function mostraListaDeAmigos (){
  document.querySelector('h4').innerText = listaDosAmigos.join('\n');
}
// Função que vai limpar o campo 'Digite um nome'
function atualizarCampo(){
  const campo = document.getElementById('amigo');
  campo.value = '';
}

// Verifica se o nome está repetido
function nomeRepetido(nome) {
  for (let i = 0; i < listaDosAmigos.length; i++) {
    if (listaDosAmigos[i] == nome) {
      return true; 
    }
  }
  return false; 
}

