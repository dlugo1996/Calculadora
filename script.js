// Obtiene el elemento con id "pantalla" del HTML y lo guarda en una variable
// Este será el campo donde se muestran los números y resultados
const pantalla = document.getElementById("pantalla");


// Función para agregar valores (números, operadores, punto) a la pantalla
function agregar(valor) {
  // Expresión regular que solo permite números, operadores (+ - * /) y punto decimal
  const permitido = /^[0-9+\-*/.]*$/;

  // Si el valor no coincide con lo permitido, no hace nada (previene errores)
  if (!permitido.test(valor)) return;

  // Evitar que se agreguen dos puntos decimales en el mismo número
  // Se divide la expresión actual de la pantalla en partes, usando los operadores como separadores
  const partes = pantalla.value.split(/[\+\-\*\/]/);
  
  // Se obtiene la última parte (el último número escrito)
  const ultimoNumero = partes[partes.length - 1];
  
  // Si el usuario intenta poner otro punto (.) en un número que ya tiene uno, se cancela
  if (valor === "." && ultimoNumero.includes(".")) return;

  // Si todo es válido, agrega el valor presionado a la pantalla
  pantalla.value += valor;
}


// Función para limpiar toda la pantalla (como el botón "C")
function limpiar() {
  pantalla.value = ""; // Deja el campo vacío
}


// Función para borrar solo el último carácter (como la tecla "⌫")
function borrarUltimo() {
  // El método slice(0, -1) elimina el último carácter de la cadena actual
  pantalla.value = pantalla.value.slice(0, -1);
}


// Función para realizar el cálculo de la expresión escrita
function calcular() {
  try {
    // Verifica si el usuario intenta dividir por cero
    if (pantalla.value.includes("/0")) {
      alert("Error: No se puede dividir por cero"); // Muestra un mensaje de error
      return; // Sale de la función sin calcular
    }

    // Usa eval() para evaluar la expresión matemática escrita en la pantalla
    // Ejemplo: "2+3*4" → eval() → 14
    const resultado = eval(pantalla.value);

    // Muestra el resultado en la pantalla
    pantalla.value = resultado;
  } catch (error) {
    // Si hay un error (por ejemplo, una expresión incompleta o inválida), muestra una alerta
    alert("Expresión inválida");
  }
}
