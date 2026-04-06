let correoCorrecto = "albertico@gmail.com";
let asientoCorrecto = Math.floor(Math.random()*10)+1;

//aqui vamos a contar los intentos que hace el usuario
let intentos = 0;

function ingresar() {

    let correo = document.getElementById("correo").value;
    let asiento = document.getElementById("asiento").value;
    let mensaje = document.getElementById("mensaje");

    // le decimos que le atina al bus correecto puede subir
    if (intentos < 3) {

        if (correo === correoCorrecto && Number(asiento)=== asientoCorrecto) {  // validamos los daots del usuario
            mensaje.textContent = "Bus correcto, buen viaje";
            mensaje.style.color="green"
            return;
        } 
        
        else { // si falla el usuario ponemos esto
            intentos++;

            if (intentos === 3) {
                mensaje.textContent = "Perdiste el viaje :(";
                mensaje.style.color="red"
            } else {
                mensaje.textContent = " Datos incorrectos. Intento " + intentos;
                mensaje.style.color="blue"
            }
        }
    }
} 
