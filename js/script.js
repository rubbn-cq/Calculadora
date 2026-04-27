function calcular(operacion) {

    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);
    let resultado;

    
    if (isNaN(n1) || isNaN(n2)) {
        document.getElementById("resultado").textContent = "Resultado: Ingresa números válidos";
        return;
    }

    switch (operacion) {
        case "suma":
            resultado = n1 + n2;
            break;

        case "resta":
            resultado = n1 - n2;
            break;

        case "multi":
            resultado = n1 * n2;
            break;

        case "div":
            if (n2 === 0) {
                document.getElementById("resultado").textContent = "Resultado: No se puede dividir entre 0";
                return;
            }
            resultado = n1 / n2;
            break;

        default:
            document.getElementById("resultado").textContent = "Resultado: Error";
            return;
    }


    let resultadoFormateado = parseFloat(resultado.toFixed(3));

    document.getElementById("resultado").textContent = "Resultado: " + resultadoFormateado;
}