/* ==========================================================================
   SENAI MINAS GERAIS • CURSO TÉCNICO EM PROGRAMAÇÃO PARA INTERNET
   DESENVOLVIMENTO FRONT-END • AULA 24 (03/12/2026)
   LABORATÓRIO PRÁTICO: EVENTOS E MANIPULAÇÃO DE FORMULÁRIOS (4 BLOCOS)
   ========================================================================== */


/* ==========================================================================
   BLOCO 1: EVENTOS DE CLIQUE COM addEventListener('click', ...)
   ==========================================================================
   Atividade 1.1: Contador de Curtidas
   - Capture o botão #btn-curtir e o contador #contador-curtidas.
   - Crie uma variável mutável iniciando em 0 para guardar o total de curtidas.
   - Ao clicar no botão, some 1 ao total e atualize o texto de #contador-curtidas.

   Atividade 1.2: Mensagem Sob Demanda
   - Capture o botão #btn-saudacao e o parágrafo #texto-aviso.
   - Ao clicar no botão, exiba em #texto-aviso a mensagem:
     "Evento de clique capturado com sucesso!"
   ========================================================================== */

// Escreva o código do Bloco 1 abaixo:
console.log("Atividade 1.1: Contador de Curtidas");
const botaoCurtir = document.querySelector("#btn-curtir");
let totalCurtidas = 0;

botaoCurtir.addEventListener('click',() => {
  totalCurtidas++;
  document.querySelector('#contador-curtidas').textContent = totalCurtidas;
});

console.log("Atividade 1.2: Mensagem Sob Demanda");
const botaoSaudacao = document.querySelector('#btn-saudacao');
const paragrafo = document.querySelector('#texto-aviso');

botaoSaudacao.addEventListener('click',() => {
  paragrafo.textContent = "Evento de clique capturado com sucesso!";
});



/* ==========================================================================
   BLOCO 2: EVENTOS DE DIGITAÇÃO (input) E event.target.value
   ==========================================================================
   Atividade 2.1: Espelho de Digitação em Tempo Real
   - Capture o campo #campo-bio e o elemento #preview-bio.
   - Adicione um ouvinte para o evento "input" no campo de texto.
   - A cada tecla digitada, atualize #preview-bio com o texto atual digitado
     (caso o campo fique vazio, volte a exibir "Nada digitado ainda...").

   Atividade 2.2: Contador de Caracteres ao Vivo
   - Capture o elemento #contador-caracteres.
   - Dentro do mesmo evento "input", atualize #contador-caracteres com a
     quantidade atual de caracteres digitados.
   ========================================================================== */

// Escreva o código do Bloco 2 abaixo:
console.log("Atividade 2.1: Espelho de Digitação em Tempo Real");
const campoBio = document.querySelector('#campo-bio');
const previewBio = document.querySelector('#preview-bio');

campoBio.addEventListener('input',(event) => {
  let texto = event.target.value
  const contadorCaracteres = document.querySelector('#contador-caracteres');
  contadorCaracteres.textContent = campoBio.value.length;

  if (texto.length > 0) {
    previewBio.textContent = texto;
  }
  else {
    previewBio.textContent = "Nada digitado ainda...";
  }
});







/* ==========================================================================
   BLOCO 3: INTERCEPTANDO FORMULÁRIOS (submit & event.preventDefault)
   ==========================================================================
   Atividade 3.1: Bloqueando o Recarregamento da Página
   - Capture o formulário #form-inscricao, os inputs #input-nome e #input-email,
     e o container #mensagem-formulario.
   - Adicione um ouvinte para o evento "submit" no formulário.
   - Utilize event.preventDefault() para impedir que a página recarregue.

   Atividade 3.2: Captura de Valores e Confirmação
   - Leia os valores digitados em #input-nome e #input-email (use .trim() para
     remover espaços extras nas pontas).
   - Exiba em #mensagem-formulario a confirmação:
     "Inscrição confirmada para [nome] ([email])!"
   ========================================================================== */

// Escreva o código do Bloco 3 abaixo (você vai evoluí-lo no Bloco 4):
console.log("Atividade 3.1: Bloqueando o Recarregamento da Página")
const formInscricao = document.querySelector('#form-inscricao');
const inputNome = document.querySelector('#input-nome');
const inputEmail = document.querySelector('#input-email');
const mensagemForm = document.querySelector('#mensagem-formulario');

formInscricao.addEventListener('submit',(event) => {
  event.preventDefault();
  const nome = inputNome.value.trim();
  const email = inputEmail.value.trim();
  
  
  if (nome === '' || email === ''||!email.includes('@') ) {
    mensagemForm.textContent = "Preencha nome e um e-mail válido!";
    mensagemForm.classList.add('msg-erro')
    return;
  }
  else {
    mensagemForm.textContent = `Inscrição confirmada para ${nome} (${email})`;
    mensagemForm.classList.remove('msg-erro');
    mensagemForm.classList.add('msg-sucesso');
    formInscricao.reset()
  }
})



/* ==========================================================================
   BLOCO 4: VALIDAÇÃO DE CAMPOS & LIMPEZA DO FORMULÁRIO
   ==========================================================================
   Atividade 4.1: Validação de Campos Obrigatórios
   - No mesmo ouvinte de "submit" do Bloco 3, antes de confirmar a inscrição:
     • Verifique se o nome está vazio OU se o e-mail está vazio OU se o e-mail
       não contém "@".
     • Se for inválido: exiba a mensagem de erro "Preencha nome e um e-mail válido!",
       aplique a classe "msg-erro" (removendo "msg-sucesso") e interrompa com return.

   Atividade 4.2: Feedback de Sucesso e Reset Automático
   - Quando os dados forem válidos:
     • Aplique a classe "msg-sucesso" (removendo "msg-erro") em #mensagem-formulario.
     • Limpe os campos do formulário automaticamente usando form.reset().
   ========================================================================== */

