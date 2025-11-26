// Clase para manejar la conversión de monedas
class ConversorMonedas {

    constructor() {
        
        this.tasas = {
            MXN: { USD: 0.058, EUR: 0.053, JPY: 9.15, GBP: 0.045 },
            USD: { MXN: 17.2, EUR: 0.92, JPY: 158.3, GBP: 0.78 },
            EUR: { MXN: 18.7, USD: 1.09, JPY: 172.4, GBP: 0.85 },
            JPY: { MXN: 0.11, USD: 0.0063, EUR: 0.0058, GBP: 0.0049 },
            GBP: { MXN: 22.3, USD: 1.28, EUR: 1.17, JPY: 203.5 }
        };

    }

    convertir(origen, destino, cantidad) {
        if (origen === destino) {
            return cantidad;
        }
        return cantidad * this.tasas[origen][destino];
    }

    formatear(moneda, cantidad) {
        return `${cantidad.toFixed(2)}`;
    }
}

document.getElementById("btnConvertir").addEventListener("click", function () {

    const monedaOrigen = document.getElementById("monedaOrigen").value;
    const monedaDestino = document.getElementById("monedaDestino").value;
    const cantidad = parseFloat(document.getElementById("cantidad").value);
    const salida = document.getElementById("textoResultado");

    if (isNaN(cantidad) || cantidad <= 0) {
        salida.textContent = "Por favor ingrese una cantidad válida.";
        return;
    }

    // Crear objeto de conversión
    const conversor = new ConversorMonedas();

    const resultado = conversor.convertir(monedaOrigen, monedaDestino, cantidad);

    // Formatear salida final
    const cantidadFormateada = conversor.formatear(monedaOrigen, cantidad);
    const resultadoFormateado = conversor.formatear(monedaDestino, resultado);

    salida.innerHTML = `
        <strong>Conversión realizada:</strong><br>
        ${cantidadFormateada} → <br>
        <strong>${resultadoFormateado}</strong>
    `;
});
