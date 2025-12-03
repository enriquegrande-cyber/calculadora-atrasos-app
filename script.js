document.getElementById('calcularBtn').addEventListener('click', calcularAtrasos);

function calcularAtrasos() {
    // 1. Obtener el valor del Salario Bruto Mensual
    const inputSalario = document.getElementById('salarioBruto');
    const salarioBrutoMensual = parseFloat(inputSalario.value);

    // 2. Validar que el valor sea un número positivo
    if (isNaN(salarioBrutoMensual) || salarioBrutoMensual <= 0) {
        document.getElementById('montoAtrasos').textContent = "Por favor, introduce un salario bruto mensual válido.";
        return; // Detiene la ejecución si el valor no es válido
    }

    // --- Parámetros de Cálculo ---
    // Incremento salarial para 2025 (2.5%)
    const porcentajeIncremento = 0.025; 
    
    // Meses a calcular como retroactivos (Enero a Diciembre = 12 meses)
    const mesesRetroactivos = 12;

    // 3. Calcular el incremento mensual bruto
    // Incremento Bruto Mensual = Salario Actual * Porcentaje de Incremento
    const incrementoMensualBruto = salarioBrutoMensual * porcentajeIncremento;

    // 4. Calcular el monto total de atrasos (Bruto)
    // Atrasos Totales = Incremento Mensual * Meses Retroactivos
    const atrasosTotalesBruto = incrementoMensualBruto * mesesRetroactivos;

    // 5. Formatear el resultado a moneda (dos decimales)
    const resultadoFormateado = atrasosTotalesBruto.toLocaleString('es-ES', {
        style: 'currency',
        currency: 'EUR'
    });

    // 6. Mostrar el resultado al usuario
    const mensajeResultado = `El incremento mensual bruto es de ${incrementoMensualBruto.toFixed(2)} €. El monto total de atrasos brutos por ${mesesRetroactivos} meses es de: ${resultadoFormateado}.`;
    
    document.getElementById('montoAtrasos').textContent = mensajeResultado;
}