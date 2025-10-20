function calcular() {
  const etanolInput = document.getElementById('etanol').value.trim();
  const gasolinaInput = document.getElementById('gasolina').value.trim();
  const resultado = document.getElementById('resultado');

  const apenasNumeros = /^[0-9]*\.?[0-9]+$/;

  if (etanolInput === "" || gasolinaInput === "") {
    resultado.textContent = "Por favor, preencha os dois campos.";
    resultado.style.color = "red";
    return;
  }

  if (!apenasNumeros.test(etanolInput) || !apenasNumeros.test(gasolinaInput)) {
    resultado.textContent = "Insira apenas números válidos (use ponto para decimais).";
    resultado.style.color = "red";
    return;
  }

  const etanol = parseFloat(etanolInput);
  const gasolina = parseFloat(gasolinaInput);

  if (etanol < 0 || gasolina < 0) {
    resultado.textContent = "Os preços não podem ser negativos!";
    resultado.style.color = "red";
    return;
  }

  const relacao = etanol / gasolina;

  if (relacao <= 0.7) {
    resultado.textContent = "Compensa abastecer com ETANOL!";
    resultado.style.color = "green";
  } else {
    resultado.textContent = "Compensa abastecer com GASOLINA!";
    resultado.style.color = "blue";
  }
}
