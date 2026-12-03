# Site GTA VI

Atividade prática de Programação de Aplicativos.

## Sobre o projeto
É uma página simples sobre o jogo GTA VI, feita com HTML, CSS e JavaScript. Ela tem informações gerais sobre o jogo, uma lista de destaques e um formulário que calcula em quantas semanas o usuário terminaria uma campanha estimada em 60 horas.

Arquivos:
- `index.html`: estrutura da página e formulário
- `css/style.css`: estilo, cores e adaptação para celular
- `js/script.js`: validação dos campos com try/catch e cálculo
- `img/logo-gta6.webp`: imagem usada no site

## Regras do formulário
- Os campos obrigatórios não podem ficar em branco.
- Idade: número inteiro entre 1 e 120.
- Horas por semana: número entre 1 e 168.
- E-mail: precisa ter `@` e `.`.
- Se algo estiver errado, aparece um aviso na tela sem quebrar a página. Se estiver certo, mostra o resultado do cálculo.

## Testes realizados
- Enviei com o nickname vazio: bloqueou e mostrou a mensagem de erro.
- Testei idade 150: recusou e pediu um número entre 1 e 120.
- Testei 0 horas por semana: recusou e pediu um valor entre 1 e 168.
- Testei um e-mail sem @: deu erro de e-mail inválido.
- Depois dos erros, preenchi tudo certo: aceitou normalmente e calculou 6 semanas.

## Uso de IA
Usei o Gemini para revisar e corrigir erros no meu HTML, CSS e JavaScript, além de ajudar na validação com try/catch e no ajuste para celular.