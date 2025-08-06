let pin = parseInt(prompt("Ingresa tu PIN:"));
let saldo = 100000;

if (pin === 1929) {
  let opcion = "";

  while (opcion !== "3") {
    opcion = prompt(
      "Selecciona una opción:\n1. Consultar saldo\n2. Retirar dinero\n3. Salir"
    );

    if (opcion === "1") {
      alert("Tu saldo actual es: $" + saldo);
    } else if (opcion === "2") {
      let retiro = prompt("¿Cuánto deseas retirar?");
      retiro = parseInt(retiro);

      if (retiro > saldo) {
        alert("No tienes suficiente saldo.");
      } else if (retiro > 0) {
        saldo -= retiro;
        alert("Has retirado $" + retiro + ". Saldo restante: $" + saldo);
      } else {
        alert("Ingresa una cantidad válida.");
      }
    } else if (opcion === "3") {
      alert("Gracias por usar el cajero. ¡Hasta pronto!");
    } else {
      alert("Opción inválida. Intenta de nuevo.");
    }
  }
} else {
  alert("PIN incorrecto. Acceso denegado.");
}