let amigos = [];

function agregarAmigo() {
    let amigo = document.getElementById('amigo');
    let nombre = amigo.value.trim().toUpperCase();

    if (nombre === '') {
        alert('Por favor, ingresa un nombre.');
        return;
    }

    if (amigos.includes(nombre)) {
        alert('Este nombre ya ha sido agregado.');
        return;
    }

    amigos.push(nombre);
    mostrarAmigosEnPantalla();
    amigo.value = '';
}

function sortearAmigo() {
    if (amigos.length < 4) {
        alert('Para un sorteo justo, deben ser al menos 4 amigos.');
        return;
    }

    let resultado = document.getElementById('resultado');
    resultado.innerHTML = ''; // Limpiamos los resultados anteriores

    // Mezclamos la lista de amigos
    mezclar(amigos);

    // Creamos la lista de resultados
    for (let i = 0; i < amigos.length; i++) {
        let amigoQueRegala = amigos[i];
        let amigoSecreto = amigos[(i + 1) % amigos.length]; // El operador % se asegura de que el último le dé al primero
        
        let elementoResultado = document.createElement('p');
        elementoResultado.textContent = `${amigoQueRegala} --> ${amigoSecreto}`;
        resultado.appendChild(elementoResultado);
    }
}

function mezclar(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function reiniciarJuego() {
    amigos = [];
    document.getElementById('listaAmigos').innerHTML = '';
    document.getElementById('resultado').innerHTML = '';
}

// Función auxiliar para mostrar la lista de amigos en la pantalla
function mostrarAmigosEnPantalla() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = amigos.join(', ');
}
