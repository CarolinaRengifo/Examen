const botonesAdoptar = document.querySelectorAll(".adoptarBtn");
botonesAdoptar.forEach((boton) => {
  boton.addEventListener("click", () => {
    if (boton.textContent === "Adoptar") {
      boton.textContent = "Adoptado";
      boton.classList.add("adoptando");
    } else {
      boton.textContent = "Adoptar";
      boton.classList.remove("adoptando");
    }
  });
});
const botonesDonar = document.querySelectorAll(".donate-button");
botonesDonar.forEach((boton) => {
  boton.addEventListener("click", () => {
    alert("Gracias por tu donación");
  });
});

function seleccionar(opcion) {
  document.getElementById("dropdownBtn").textContent =
    opcion.textContent + " ⬇";

  const h2Mostrar = document.querySelector(".container1 h2");
  h2Mostrar.textContent = "Mostrando: " + opcion.textContent;
}
