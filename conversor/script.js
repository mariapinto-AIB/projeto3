const form = document.getElementById("conversor");
const resultado = document.getElementById("resultado");

function converter() {
  const horas = document.getElementById("horas").value;

  if (horas < 0) {
    resultado.textContent = "Introduza um número de horas válido.";
    return;
  }

  resultado.textContent = horas * 60 +" minutos";
};

function reset() {
  resultado.textContent = "";
};
