const dado = document.getElementById("dado");
const resultado = document.getElementById("lancamentos");
const botao = document.getElementById("botao");
let lancamentos = 0;
let lancamentosComUm = 0;
let lancamentosComDois = 0;
let lancamentosComTres = 0;
let lancamentosComQuatro = 0;
let lancamentosComCinco = 0;
let lancamentosComSeis = 0;

botao.addEventListener("click", () => {
  lancamentos++;
  const valor = Math.floor(Math.random() * 6) + 1;
  dado.innerHTML = valor;
  resultado.innerHTML = "Lançamentos: "+lancamentos;
  if(valor === 1) {
    lancamentosComUm++;
  }
  if(valor === 2) {
    lancamentosComDois++;
  }
  if(valor === 3) {
    lancamentosComTres++;
  }
  if(valor === 4) {
    lancamentosComQuatro++;
  }
  if(valor === 5) {
    lancamentosComCinco++;
  }
  if(valor === 6) {
    lancamentosComSeis++;
  }
  mostrarEstatisticas();
});

function reset() {
  lancamentos = 0;
  lancamentosComUm = 0;
  lancamentosComDois = 0;
  lancamentosComTres = 0;
  lancamentosComQuatro = 0;
  lancamentosComCinco = 0;
  lancamentosComSeis = 0;
  document.getElementById("lanca_1").innerHTML = 0;
  document.getElementById("lanca_2").innerHTML = 0;
  document.getElementById("lanca_3").innerHTML = 0;
  document.getElementById("lanca_4").innerHTML = 0;
  document.getElementById("lanca_5").innerHTML = 0;
  document.getElementById("lanca_6").innerHTML = 0;
  document.getElementById("percent_1").innerHTML = "0.00%";
  document.getElementById("percent_2").innerHTML = "0.00%";
  document.getElementById("percent_3").innerHTML = "0.00%";
  document.getElementById("percent_4").innerHTML = "0.00%";
  document.getElementById("percent_5").innerHTML = "0.00%";
  document.getElementById("percent_6").innerHTML = "0.00%";
  document.getElementById("lancamentos").innerHTML = "Pronto para lançar.";
}

function mostrarEstatisticas() {
    document.getElementById("lanca_1").innerHTML = lancamentosComUm;
    document.getElementById("percent_1").innerHTML = ((lancamentosComUm / lancamentos) * 100).toFixed(2) + "%";
    document.getElementById("lanca_2").innerHTML = lancamentosComDois;
    document.getElementById("percent_2").innerHTML = ((lancamentosComDois / lancamentos) * 100).toFixed(2) + "%";
    document.getElementById("lanca_3").innerHTML = lancamentosComTres;
    document.getElementById("percent_3").innerHTML = ((lancamentosComTres / lancamentos) * 100).toFixed(2) + "%";
    document.getElementById("lanca_4").innerHTML = lancamentosComQuatro;
    document.getElementById("percent_4").innerHTML = ((lancamentosComQuatro / lancamentos) * 100).toFixed(2) + "%";
    document.getElementById("lanca_5").innerHTML = lancamentosComCinco;
    document.getElementById("percent_5").innerHTML = ((lancamentosComCinco / lancamentos) * 100).toFixed(2) + "%";
    document.getElementById("lanca_6").innerHTML = lancamentosComSeis;
    document.getElementById("percent_6").innerHTML = ((lancamentosComSeis / lancamentos) * 100).toFixed(2) + "%";
}