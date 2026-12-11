const form = document.getElementById("calculadora");
const resultadoTXT = document.getElementById("resultado");
let resultado = 0;

function calcular() {

  const valor1 = Number(document.getElementById("valor1").value);
  const valor2 = Number(document.getElementById("valor2").value);

  const operacao = document.getElementById("operacao").value;

  if(operacao==="+"){
    resultado = valor1 + valor2;
  }
  
  if(operacao==="-"){
    resultado = valor1 - valor2;
  }

  if(operacao==="*"){
    resultado = valor1 * valor2;
  }
  
  if(operacao==="/"){
    resultado = valor1 / valor2;
  }

  resultadoTXT.textContent = "Resultado: "+resultado;

};

function reset() {
  resultadoTXT.textContent = "";
};
