

let form = document.getElementById("form");

if(form){
form.addEventListener("submit", function(e){
e.preventDefault();

let sexo = document.getElementById("sexo").value;
let peso = parseFloat(document.getElementById("peso").value);
let altura = parseFloat(document.getElementById("altura").value);
let edad = parseFloat(document.getElementById("edad").value);
let actividad = parseFloat(document.getElementById("actividad").value);

let tmb;

if(sexo === "hombre"){
tmb = 10*peso + 6.25*altura - 5*edad + 5;
}else{
tmb = 10*peso + 6.25*altura - 5*edad - 161;
}

let calorias = tmb * actividad;

let proteina = peso * 2;
let grasas = peso * 1;

let caloriasProte = proteina * 4;
let caloriasGrasas = grasas * 9;

let caloriasRestantes = calorias - (caloriasProte + caloriasGrasas);
let carbos = caloriasRestantes / 4;

document.getElementById("calorias").innerText = Math.round(calorias) + " kcal";
document.getElementById("proteina").innerText = Math.round(proteina) + " g";
document.getElementById("grasas").innerText = Math.round(grasas) + " g";
document.getElementById("carbos").innerText = Math.round(carbos) + " g";
});
}




let buscador = document.getElementById("buscador");

if(buscador){
let filtro = document.getElementById("filtro");
let recetas = document.querySelectorAll(".receta");

function filtrar(){
let texto = buscador.value.toLowerCase();
let tipo = filtro.value;

recetas.forEach(r => {
let nombre = r.dataset.nombre;
let prote = r.dataset.proteina;

let coincideTexto = nombre.includes(texto);
let coincideFiltro = (tipo === "all" || prote === tipo);

r.style.display = (coincideTexto && coincideFiltro) ? "block" : "none";
});
}

buscador.addEventListener("input", filtrar);
filtro.addEventListener("change", filtrar);
}




function guardarReceta(){

let receta = document.body.dataset.receta;

let favoritas = JSON.parse(localStorage.getItem("recetas")) || [];

if(!favoritas.includes(receta)){
favoritas.push(receta);
localStorage.setItem("recetas", JSON.stringify(favoritas));


let modalElement = document.getElementById("modalGuardado");

if(modalElement){
let modal = new bootstrap.Modal(modalElement);
modal.show();
}

}else{
alert("Ya la tienes guardada");
}

}

window.addEventListener("load", function(){

let receta = document.body.dataset.receta;
let favoritas = JSON.parse(localStorage.getItem("recetas")) || [];

let btn = document.querySelector("button.btn-warning");

if(btn && favoritas.includes(receta)){
btn.innerText = "Guardado ❤️";
}
});




function valorar(nota){

let receta = document.body.dataset.receta; 
let porcentaje = nota * 20;


localStorage.setItem("valoracion_" + receta, nota);


let barra = document.getElementById("barra");
barra.style.width = porcentaje + "%";
barra.innerText = porcentaje + "%";

document.getElementById("textoValoracion").innerText =
"Has valorado con " + nota + " estrellas ⭐";
}

window.addEventListener("load", function(){

let receta = document.body.dataset.receta; 
let nota = localStorage.getItem("valoracion_" + receta);

if(nota){

let porcentaje = nota * 20;

let barra = document.getElementById("barra");
if(barra){
barra.style.width = porcentaje + "%";
barra.innerText = porcentaje + "%";
}

let texto = document.getElementById("textoValoracion");
if(texto){
texto.innerText = "Tu valoración: " + nota + " estrellas ⭐";
}

}
});



document.addEventListener("DOMContentLoaded", () => {



const form = document.getElementById("formContacto");
const mensaje = document.getElementById("mensajeEnviado");

if(form){
form.addEventListener("submit", function(e){
e.preventDefault(); 


mensaje.style.display = "block";
mensaje.style.opacity = "1";


form.reset();


setTimeout(() => {
mensaje.style.opacity = "0";

setTimeout(() => {
mensaje.style.display = "none";
}, 500);

}, 2500);

});
}

});