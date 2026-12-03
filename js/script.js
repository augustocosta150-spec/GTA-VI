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

  if (Number.isNaN(jogador.horas) || jogador.horas < 1 || jogador.horas > 168) {
    throw new Error("As horas por semana devem ser um número entre 1 e 168.");
  }

  if (jogador.email === "") {
    throw new Error("Informe seu e-mail.");
  }

  if (!jogador.email.includes("@") || !jogador.email.includes(".")) {
    throw new Error("Informe um e-mail válido (exemplo: nome@email.com).");
  }

  if (jogador.plataforma === "") {
    throw new Error("Selecione uma plataforma.");
  }
}

function calcularCampanha(jogador) {
  const duracaoEstimadaHoras = 60;
  const semanasParaZerar = Math.ceil(duracaoEstimadaHoras / jogador.horas);

  let statusClassificacao = "Apto para a classificação indicativa 18+.";
  if (jogador.idade < 18) {
    const anosRestantes = 18 - jogador.idade;
    statusClassificacao = `Falta(m) ${anosRestantes} ano(s) para atingir a classificação 18+.`;
  }

  return {
    semanasParaZerar: semanasParaZerar,
    statusClassificacao: statusClassificacao
  };
}

function mostrarMensagem(texto, tipo) {
  caixaMensagem.textContent = texto;
  caixaMensagem.className = `mensagem ${tipo}`;
  caixaMensagem.hidden = false;
}

function mostrarResultado(jogador, calculo) {
  caixaResumo.innerHTML = "";

  const itens = [
    ["Jogador", `${jogador.nome} (${jogador.codinome})`],
    ["Plataforma", jogador.plataforma],
    ["Experiência prévia", jogador.jaJogouGta ? "Veterano na franquia GTA" : "Primeiro GTA"],
    ["Tempo estimado para zerar (60h)", `${calculo.semanasParaZerar} semana(s) jogando ${jogador.horas}h/semana`],
    ["Classificação etária", calculo.statusClassificacao]
  ];

  for (const [titulo, valor] of itens) {
    const dt = document.createElement("dt");
    dt.textContent = titulo;
    const dd = document.createElement("dd");
    dd.textContent = valor;
    caixaResumo.appendChild(dt);
    caixaResumo.appendChild(dd);
  }

  caixaResumo.hidden = false;
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  try {
    const dadosBrutos = lerFormulario();
    const jogador = tratar(dadosBrutos);

    validar(jogador);

    const calculo = calcularCampanha(jogador);
    mostrarMensagem("Dados validados com sucesso! Confira sua estimativa abaixo:", "sucesso");
    mostrarResultado(jogador, calculo);
  } catch (erro) {

    caixaResumo.hidden = true;
    mostrarMensagem(erro.message, "erro");
  }
});