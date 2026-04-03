let correoCorrecto = "albertico@gmail.com";
let asientoCorrecto = "7";

//aqui vamos acontar los intentos que hace el usuario
let intentos = 0;

function ingresar() {

    let correo = document.getElementById("correo").value;
    let asiento = document.getElementById("asiento").value;
    let mensaje = document.getElementById("mensaje");

    // le decimos que le atina al bus correecto puede subir
    if (intentos < 3) {

        if (correo === correoCorrecto && asiento === asientoCorrecto) {  // validamos los daots del usuario
            mensaje.textContent = "Bus correcto, buen viaje";
            return;
        } 
        
        else { // si falla el usuario ponemos esto
            intentos++;

            if (intentos === 3) {
                mensaje.textContent = "Perdiste el viaje";
            } else {
                mensaje.textContent = " Datos incorrectos. Intento " + intentos;
            }
        }
    }
} 
