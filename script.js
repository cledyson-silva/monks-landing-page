/* ====================  CAPTCHA SOMA  ===================== */

// Seleciona os elementos do captcha
const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const form = document.getElementById('form-seguranca');
const input = document.getElementById('resultado');
const mensagem = document.getElementById('mensagem');

// Gera dois números aleatórios entre 100 e 999
let n1 = Math.floor(Math.random() * 900) + 100;
let n2 = Math.floor(Math.random() * 900) + 100;

// Exibe os números na tela
num1.textContent = n1;
num2.textContent = n2;

// Evento de envio do formulário (validação do captcha)
form.addEventListener('submit', (e) => {
  e.preventDefault(); // impede reload da página

  const somaCorreta = n1 + n2;
  const respostaUsuario = parseInt(input.value);

  // Verifica se a soma está correta
  if (respostaUsuario === somaCorreta) {

    // Mensagem de sucesso
    mensagem.style.color = 'green';
    mensagem.textContent = '✅ Resposta correta!';

    // Gera novos números após o acerto
    n1 = Math.floor(Math.random() * 900) + 100;
    n2 = Math.floor(Math.random() * 900) + 100;

    // Atualiza na tela
    num1.textContent = n1;
    num2.textContent = n2;

    // Limpa o campo
    input.value = '';

  } else {
    // Mensagem de erro
    mensagem.style.color = 'red';
    mensagem.textContent = '❌ Resposta incorreta. Tente novamente.';
  }
});

/* ================= MENU MOBILE (ABRIR/FECHAR) ============= */
// Elementos do menu mobile
const toggleButton = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const backBtn = document.getElementById("back-btn");

// Abre o menu
toggleButton.addEventListener("click", () => {
  mobileMenu.classList.add("active");
});

// Fecha o menu ao clicar no botão de voltar
backBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("active");
});
