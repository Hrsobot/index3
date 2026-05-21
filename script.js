const boton = document.querySelector("button")
const color = document.getElementById("color")
const arriba = document.getElementById("arriba");
const abajo = document.getElementById("abajo");


function generarColorHexAletorio(){
    let digitos = "0123456789ABCDEF";
    let colorHex = "#";

    for(let i = 0; i < 6; i++){
        let indiceAletorio = Math.floor(Math.random() * 16);
        colorHex += digitos[indiceAletorio];
    }

    return colorHex
}
arriba.style.backgroundColor = "#1a1a1a";
abajo.style.backgroundColor = "#2B807B";

boton.addEventListener("click", function(){
    let ColorAletorio = generarColorHexAletorio();

    arriba.style.backgroundColor = abajo.style.backgroundColor;
    abajo.style.backgroundColor = ColorAletorio;

    color.textContent = ColorAletorio;

})