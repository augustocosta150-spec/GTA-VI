const formulario = document.getElementById("formulario");
const caixaMensagem = document.getElementById("mensagem");
const caixaResumo = document.getElementById("resumo");

function lerFormulario() {
  return {
    codinome: formulario.querySelector("#codinome").value,
    nome: formulario.querySelector("#nome").value,
    idadeTexto: formulario.querySelector("#idade").value,
    horasTexto: formulario.querySelector("#horas").value,
    email: formulario.querySelector("#email").value,
    plataforma: formulario.querySelector("#plataforma").value,
    jaJogouGta: formulario.querySelector("#ja-jogou-gta").checked
  };
}

function capitalizar(texto) {
  const limpo = texto.trim();
  if (limpo === "") {
    return "";
  }

  const palavras = limpo.toLowerCase().split(" ").filter(Boolean);
  const resultado = [];

  for (const palavra of palavras) {
    resultado.push(palavra[0].toUpperCase() + palavra.slice(1));
  }

  return resultado.join(" ");
}