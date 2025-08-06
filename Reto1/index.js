let nombre = prompt("Ingrese el nombre del invitado:");
let edad = parseInt(prompt("Ingrese la edad del invitado:"));
let tieneInvitacion = confirm("¿" + nombre + ", tiene invitación? Presiona 'Aceptar' para SÍ o 'Cancelar' para NO");

if (edad < 18) {
  alert(nombre + ", no puede ingresar porque es menor de edad.");
} else if (edad >= 18 && tieneInvitacion) {
  alert(nombre + ", puede ingresar. ¡Bienvenido!");
} else if (edad >= 18 && !tieneInvitacion) {
  alert(nombre + ", no puede ingresar porque no tiene invitación.");
} else {
  alert("Información ingresada no válida.");
}