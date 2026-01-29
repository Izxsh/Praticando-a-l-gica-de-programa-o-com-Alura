function sortear() {
  const quantidade = Number(document.getElementById('quantidade').value);
  const de = Number(document.getElementById('de').value);
  const ate = Number(document.getElementById('ate').value);

  if (!Number.isInteger(quantidade) || quantidade < 1) {
    alert('Informe uma quantidade válida (>= 1).');
    return;
  }
  if (!Number.isFinite(de) || !Number.isFinite(ate)) {
    alert('Preencha os campos "Do número" e "Até o número".');
    return;
  }
  if (de >= ate) {
    alert('Campo "Do número" deve ser inferior ao campo "Até o número". Verifique!');
    return;
  }
  if (quantidade > (ate - de + 1)) {
    alert('Quantidade maior do que o intervalo disponível (sem repetição).');
    return;
  }

  const sorteados = [];
  while (sorteados.length < quantidade) {
    const numero = obterNumeroAleatorio(de, ate);
    if (!sorteados.includes(numero)) {
      sorteados.push(numero);
    }
  }

  const resultado = document.getElementById('resultado');
  resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${sorteados.join(', ')}</label>`;

  alterarStatusBotao(true);
}

function obterNumeroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function alterarStatusBotao(habilitar) {
  const botao = document.getElementById('btn-reiniciar');
  if (habilitar) {
    botao.classList.remove('container__botao-desabilitado');
    botao.classList.add('container__botao');
  } else {
    botao.classList.remove('container__botao');
    botao.classList.add('container__botao-desabilitado');
  }
}

function reiniciar() {
  document.getElementById('quantidade').value = '';
  document.getElementById('de').value = '';
  document.getElementById('ate').value = '';
  document.getElementById('resultado').innerHTML = `<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>`;
  alterarStatusBotao(false);
}
