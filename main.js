/**
 * main.js — Carrossel "Deuses"
 *
 * Controla o carrossel de tela cheia da página (troca de slides,
 * sincronização com as miniaturas), a barra de progresso do slide
 * automático e o botão de reprodução da trilha sonora de fundo.
 *
 * Estrutura esperada no HTML:
 *   .carousel
 *     .list        -> slides grandes (.item), o primeiro é sempre o visível
 *     .thumbnail   -> miniaturas (.item), mesma ordem dos slides
 *     .arrows      -> botões #prev / #next / #play_btn
 *     .time        -> barra de progresso animada via CSS
 *
 * A troca de slide é feita reordenando os elementos no DOM (o item
 * que sai vai para o fim/início da lista) e as classes "next"/"prev"
 * disparam as animações definidas em style.css.
 */

// Seleciona os elementos do DOM
const botaoMusica = document.getElementById('play_btn');
const musica = new Audio('som/song.mp3');

let nextDom = document.getElementById('next');
let prevDom = document.getElementById('prev');

let carouselDom = document.querySelector('.carousel');
let SliderDom = carouselDom.querySelector('.carousel .list');

// Seleciona os elementos do carrossel
let thumbnailBorderDom = document.querySelector('.carousel .thumbnail');
let thumbnailItemsDom = thumbnailBorderDom.querySelectorAll('.item');
let timeDom = document.querySelector('.carousel .time');

// Adiciona o primeiro item do carrossel ao final da lista para criar a animação de loop
thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);

// Define o tempo de duração da animação e o tempo de espera para o próximo slide automático
// timeRunning precisa ser >= à duração da animação mais longa disparada por .next/.prev
// (contentOut, 1.5s, em style.css) para as setas não ficarem travadas mais tempo que o necessário.
let timeRunning = 1500; // Tempo da animação (em milissegundos)
let timeAutonext = 9000; // Tempo de espera para o próximo slide automático (em milissegundos)

// Adiciona um evento de clique ao botão de reprodução
botaoMusica.addEventListener("click", () => {
  // Verifica se a música está pausada
  if (musica.paused) {
    // Reproduz a música
    musica.play();
  } else {
    // Pausa a música
    musica.pause();
  }
});

// Adiciona eventos de clique aos botões "próximo" e "anterior"
nextDom.onclick = function () {
  showSlider('next');
};
prevDom.onclick = function () {
  showSlider('prev');
};

// Inicializa o temporizador para o próximo slide automático
let runTimeOut;
let runNextAuto = setTimeout(() => {
  showSlider('next');
}, timeAutonext);

// Impede que uma nova transição comece enquanto a anterior ainda está
// rodando. É a trava "de verdade": o CSS (pointer-events em .arrows
// button) só cobre cliques manuais e é ignorado por cliques sintéticos
// (ex: o avanço automático chamava nextDom.click()), então sem esta
// flag era possível iniciar "next" e "prev" quase ao mesmo tempo, o
// que deixava as classes "next"/"prev" coexistindo e a animação de
// encolher a imagem (outFrame) disparando mais de uma vez em sequência.
let isAnimating = false;

/**
 * Avança ou volta um slide do carrossel.
 *
 * Reordena o item ativo (e sua miniatura correspondente) para o
 * início ou fim da lista no DOM e aplica a classe "next"/"prev" ao
 * carrossel, o que dispara as animações de transição em style.css.
 * Também reinicia o temporizador do avanço automático.
 *
 * @param {'next'|'prev'} type - Direção da navegação.
 */
function showSlider(type) {
  // Ignora cliques (ou o avanço automático) enquanto a transição atual
  // ainda não terminou, em vez de empilhar animações uma sobre a outra.
  if (isAnimating) return;
  isAnimating = true;

  // Seleciona os itens do carrossel e do slider
  let SliderItemsDom = SliderDom.querySelectorAll('.carousel .list .item');
  let thumbnailItemsDom = document.querySelectorAll('.carousel .thumbnail .item');

  // Verifica se o tipo de slide é "próximo"
  if (type === 'next') {
    // Move o primeiro item do slider para o final
    SliderDom.appendChild(SliderItemsDom[0]);
    // Move o primeiro item do carrossel para o final
    thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);
    // Adiciona a classe "next" ao carrossel para iniciar a animação
    carouselDom.classList.add('next');
  } else {
    // Move o último item do slider para o início
    SliderDom.prepend(SliderItemsDom[SliderItemsDom.length - 1]);
    // Move o último item do carrossel para o início
    thumbnailBorderDom.prepend(thumbnailItemsDom[thumbnailItemsDom.length - 1]);
    // Adiciona a classe "prev" ao carrossel para iniciar a animação
    carouselDom.classList.add('prev');
  }

  // Limpa o temporizador anterior
  clearTimeout(runTimeOut);

  // Define um novo temporizador para remover as classes de animação após o tempo definido
  runTimeOut = setTimeout(() => {
    carouselDom.classList.remove('next');
    carouselDom.classList.remove('prev');
    // Só libera uma nova transição depois que a atual realmente terminou
    isAnimating = false;
  }, timeRunning);

  // Limpa o temporizador do próximo slide automático
  clearTimeout(runNextAuto);

  // Define um novo temporizador para o próximo slide automático
  runNextAuto = setTimeout(() => {
    showSlider('next');
  }, timeAutonext);
}
