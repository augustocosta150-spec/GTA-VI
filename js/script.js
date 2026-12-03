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

function tratar(dados) {
  const idadeLimpa = dados.idadeTexto.trim();
  const horasLimpas = dados.horasTexto.trim();

  return {
    codinome: capitalizar(dados.codinome),
    nome: capitalizar(dados.nome),
    idadeLimpa: idadeLimpa,
    idade: idadeLimpa === "" ? NaN : Number(idadeLimpa),
    horasLimpas: horasLimpas,
    horas: horasLimpas === "" ? NaN : Number(horasLimpas),
    email: dados.email.trim().toLowerCase(),
    plataforma: dados.plataforma.trim(),
    jaJogouGta: dados.jaJogouGta
  };
}

function validar(jogador) {
  if (jogador.codinome === "") {
    throw new Error("Informe seu nickname/codinome.");
  }

  if (jogador.nome === "") {
    throw new Error("Informe seu nome completo.");
  }

  if (jogador.idadeLimpa === "") {
    throw new Error("Informe sua idade.");
  }

  if (!Number.isInteger(jogador.idade) || jogador.idade < 1 || jogador.idade > 120) {
    throw new Error("A idade deve ser um número inteiro entre 1 e 120.");
  }

  if (jogador.horasLimpas === "") {
    throw new Error("Informe quantas horas por semana pretende jogar.");
  }