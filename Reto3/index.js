let continuar = "sí";;

while (continuar === "sí") {
  let numero = parseInt(prompt("Ingresa un número para ver su tabla de multiplicar:"));

    for (let i = 1; i <= 10; i++) {
  alert(numero + " x " + i + " = " + (numero * i));
  }

  continuar = prompt("¿Deseas ver otra tabla? (sí / no)");

alert("Gracias por usar el generador de tablas.");
}