const visorImg = document.querySelector("#imagem-principal");
const legenda = document.querySelector("#legenda");
const thumbsWrap = document.querySelector("#thumbs");
const btnPrev = document.querySelector("#btn-prev");
const btnNext = document.querySelector("#btn-next");

const imagens = [
{ src: "https://institucional.ifood.com.br/wp-content/uploads/2024/07/comidas-tipicas-coxinha.jpg" },
  { src: "https://cdn.oantagonista.com/uploads/2024/07/Picanha-e-eleita-comida-mais-gostosa-do-mundo.-Vatapa-fica-no-top-20.jpg" },
  { src: "https://www.guiadasemana.com.br/contentFiles/image/opt_w1280h720/2018/01/FEA/56297_churros.jpg"},
  { src: "https://www.gastronomia.com.br/wp-content/uploads/2023/11/comida-com-d-donuts-doce-de-leite-damasco-e-muito-mais.jpg"},
  { src: "https://www.receitasnestle.com.br/sites/default/files/2023-05/receitas-com-uma-panela.jpeg"}
];

let atual = 0; 

function atualizarVisor() {
  visorImg.src = imagens[atual].src;
  visorImg.alt = imagens[atual].alt;
  legenda.textContent = imagens[atual].alt;

  Array.from(thumbsWrap.children).forEach((thumb, i) => {
    thumb.classList.toggle("active", i === atual);
  });
}

function mudarPara(index) {
  atual = (index + imagens.length) % imagens.length; 
  atualizarVisor();
}

imagens.forEach((img, i) => {
  const thumb = document.createElement("button");
  thumb.className = "thumb";
  thumb.type = "button";
  thumb.innerHTML = '<img src="${img.src}" alt="${img.alt}">';
  thumb.addEventListener("click", () => mudarPara(i));
  thumbsWrap.appendChild(thumb);
});

btnPrev.addEventListener("click", () => mudarPara(atual - 1));
btnNext.addEventListener("click", () => mudarPara(atual + 1));

document.addEventListener("keydown", (e) => {
  if(e.key === "ArrowRight") mudarPara(atual + 1);
  if(e.key === "ArrowLeft") mudarPara(atual - 1);
});

document.addEventListener("DOMContentLoaded", atualizarVisor);