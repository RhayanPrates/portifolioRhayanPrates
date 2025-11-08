
const botaoTema = document.getElementById('alternar-tema');
const corpo = document.body;
const temaSalvo = localStorage.getItem('tema');


if (temaSalvo) {
  corpo.classList.toggle('claro', temaSalvo === 'claro');
} else {
  corpo.classList.add('claro');
}


botaoTema.addEventListener('click', () => {
  const modoClaro = corpo.classList.toggle('claro');
  localStorage.setItem('tema', modoClaro ? 'claro' : 'escuro');
});



const modal = document.getElementById('janela-modal');
const fecharModal = document.getElementById('fechar-modal');


document.querySelector('.botao-principal').addEventListener('click', (e) => {
  e.preventDefault();
  modal.classList.remove('oculto');
});


fecharModal.onclick = () => modal.classList.add('oculto');



document.getElementById('telefone').addEventListener('input', function (e) {
  let valor = e.target.value.replace(/\D/g, '').slice(0, 11); // Mantém apenas números
  valor = valor.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
  e.target.value = valor;
});



document.getElementById('form-contato').onsubmit = function (e) {
  const email = this.email.value;
  if (!/\S+@\S+\.\S+/.test(email)) {
    alert('Email inválido!');
    e.preventDefault();
  }
};



const tituloHero = document.querySelector('.principal h1');
if (tituloHero) {
  const texto = tituloHero.textContent;
  tituloHero.textContent = '';
  let indice = 0;
  function efeitoDigitacao() {
    if (indice < texto.length) {
      tituloHero.textContent += texto[indice++];
      setTimeout(efeitoDigitacao, 48);
    }
  }
  efeitoDigitacao();
}



const botaoMenu = document.getElementById('alternar-menu');
const menuNavegacao = document.getElementById('menu-navegacao');

botaoMenu.addEventListener('click', () => {
  menuNavegacao.classList.toggle('mostrar');
});
