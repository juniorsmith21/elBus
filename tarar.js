let correoCorrecto="pepito@gmail.com"
let asientoCorrecto="4"

let intentos=0


function ingresar(){
let correito=document.getElementById("correo")
let asientico=document.getElementById("asiento")
let mensajito=document.getElementById("mensaje")


if(intentos<3){
if(correito===correoCorrecto&&asientico===asientoCorrecto){
    mensajito.textContent="Asiento correcto. Buen viaje"
    return;

}


}



}