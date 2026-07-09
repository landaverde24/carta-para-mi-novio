function crearCorazon() {
    const corazon = document.createElement("div");

    corazon.innerHTML = "❤️";
    corazon.classList.add("corazon-caida");

    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.animationDuration = (Math.random() * 3 + 2) + "s";

    document.body.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 5000);
}

setInterval(crearCorazon, 300);
function mostrarCarta() {
    document.getElementById("inicio").style.display = "none";
    document.getElementById("carta").style.display = "block";
}
const fechaInicio = new Date("2024-02-11");

function actualizarContador() {
    const hoy = new Date();
    const diferencia = hoy - fechaInicio;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

    document.getElementById("contador").innerHTML =
        "❤️ Han pasado " + dias + " días desde que comenzó nuestra historia. ❤️";
}

actualizarContador();