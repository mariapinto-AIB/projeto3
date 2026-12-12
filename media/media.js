const resultado = document.getElementById("resultado");

function calculaMedia() {
  
  let bioGeo = document.getElementById("valor_bioGeo").value;
  let bioGeo_peso = 2;

  let aib = document.getElementById("valoraib").value;
  let aib_peso = 1;

  let biologia1 = document.getElementById("valorbiologia1").value;
  let biologia1_peso = 1;

  let ingles = document.getElementById("valoringles").value;
  let ingles_peso = 2;

  let fisicoquimica = document.getElementById("valorfisicoquimica").value;
  let fisicoquimica_peso = 2;

  let filosofia = document.getElementById("valorFilosofia").value;
  let filosofia_peso = 2;

  let ef = document.getElementById("valoref").value;
  let ef_peso = 3;

  let matematica = document.getElementById("valormatematica").value;
  let matematica_peso = 3;

  let portugues = document.getElementById("valorportugues").value;
  let portugues_peso = 3;

  let mediaponderada = bioGeo*bioGeo_peso + aib*aib_peso + biologia1*biologia1_peso + ingles*ingles_peso + fisicoquimica*fisicoquimica_peso + filosofia*filosofia_peso + ef*ef_peso + matematica*matematica_peso + portugues*portugues_peso;
 
  const media = mediaponderada / 19;
 
  resultado.textContent = "A média é "+ media;

}

function limpar() {
  resultado.textContent = "";

}

