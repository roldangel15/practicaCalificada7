
// Ejercicio 1:Área de triángulos múltiples
function calcularAreaTriangulo(b,a) {
    return (b * a) / 2;
}

function abrirAreasMultiplesTriangulos() {
    let resultados = "";
    for (let i = 1; i <= 3; i++) {
        
        let base = parseFloat(prompt(`Triángulo ${i}: Ingresa la base:`));
        let altura = parseFloat(prompt(`Triángulo ${i}: Ingresa la altura:`));

        if (base > 0 && altura > 0) {
            let area = calcularAreaTriangulo(base, altura);
            resultados = `El área del triángulo ${i} con altura ${altura} y base ${base} es: ${area}\n`;
        } else {
            resultados = `Datos no válidos para el triángulo ${i}.\n`;
        }
       console.log(resultados);
    }
    
}

// Ejercicio 2: Conversor de Celsius a Fahrenheit
function conversorCelciusAFahrenheit(celsius) { 
    return (celsius * 9/5) + 32; 
}

function abrirConversorTemperatura() {
  
    let resultados = "";
    for (let i = 1; i <= 5; i++) {

        let celsius = parseFloat(prompt(`Temperatura ${i}: Ingresa los grados Celsius:`));
        
        if (!isNaN(celsius)) {
            
            let fahrenheit = conversorCelciusAFahrenheit(celsius);
            resultados = `${celsius}°C es equivalente a ${fahrenheit.toFixed(2)}°F\n`;

        } else {
            resultados = `Error en ingreso de datos ${i}: "${celsius}" no es dato válido.\n`;
        }
        console.log(resultados);
    }
   
}

// Ejercicio 3: Contador de Vocales



function contarVocales(texto) {
    
    let cont = 0;
    let textMinus = texto.toLowerCase();

    for (let i = 0; i < textMinus.length; i++) {
       
        let c = textMinus[i];

       
        if (c === 'a' || c === 'e' || c === 'i' || c === 'o' || c === 'u' ||
            c === 'á' || c === 'é' || c === 'í' || c === 'ó' || c === 'ú' || c === 'ü') {
            cont++;
        }
    }

    return cont;
}


function abrirContadorVocales() {
    let resultados = "";

    for (let i = 1; i <= 3; i++) {

        let textEntrada = prompt(`Texto ${i}: Ingresa texto (palabra o frase):`);

        if (textEntrada !== null && textEntrada !== "") {

            let cantVocales = contarVocales(textEntrada);
            resultados = `El texto "${textEntrada}" tiene ${cantVocales} vocales.\n`;

        } else {

            resultados = `Entrada de texto ${i} vacia o cancelada.\n`;

        }
       
        console.log(resultados);
    }
    
}

// Ejercicio 4: Pares e impares en un rango

function clasificarParesImpares(inicio, fin)
{
  let resultados = "";

 for (let i = inicio; inicio > fin ? i >= fin : i <= fin; inicio > fin ? i-- : i++)
 {

    if (i % 2 === 0) {

        resultados = `${i} es par\n`;

    } else {

        resultados = `${i} es impar\n`;
    }
   console.log(resultados);
  }
}


function abrirClasificadorParesImpares() {

    let numInicio = parseInt(prompt("Ingresa el numero de inicio:"));
    
    let numFin = parseInt(prompt("Ingresa el número de fin:"));
    
    let resultados = "";

    if (!isNaN(numInicio) && !isNaN(numFin)) {
    
        clasificarParesImpares(numInicio, numFin);
        
    } else {
        console.log("Datos Incorrectos \n");
    }
}

// Ejercicio 5: Número mayor y suma
function mayorYSuma() {

    let suma = 0;
    let mayor = 0; 

    for (let i = 1; i <= 5; i++) {

        let numero = parseFloat(prompt(`Número ${i}: Ingresa un valor:`));

        if (!isNaN(numero)) {
            
            suma += numero; 
            
            
            if (numero > mayor) {

                mayor = numero;

            }
        } else {

            console.log(`El ${i} : dato no es válida. Proceso cancelado.`);
            return;
        }
    }

    console.log(`
                 La suma total es: ${suma}
                 El número mayor ingresado es: ${mayor}`);
}


// MENU PRINCIPAL DEL SISTEMA

  let opcion;
   
  opcion = prompt(
    `¿Qué aplicación deseas abrir?
    1- Calcular Areas de 3 Triángulos
    2- Convertir 5 Temperaturas (C a F)
    3- Contar Vocales en 3 Textos
    4- Clasificar Rango de Pares/Impares
    5- Buscar Mayor y Suma de 5 Números`
);

if (opcion === "1") {
    abrirAreasMultiplesTriangulos();
} else if (opcion === "2") {
    abrirConversorTemperatura();
} else if (opcion === "3") {
    abrirContadorVocales();
} else if (opcion === "4") {
    abrirClasificadorParesImpares();
} else if (opcion === "5") {
    mayorYSuma();
} else {
    console.log("Opción de menú inválida.");
}

