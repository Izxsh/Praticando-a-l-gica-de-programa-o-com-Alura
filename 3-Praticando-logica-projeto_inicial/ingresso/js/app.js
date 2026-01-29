function comprar() {
    let tipo = document.getElementById('tipo-ingresso');
    let qtd = parseInt(document.getElementById('qtd').value);
    //let qtdPista = document.getElementById('qtd-pista');
    //let qtdSuperior = document.getElementById('qtd-superior');
    //let qtdInferior = document.getElementById('qtd-inferior');

    //alert(tipo.value);
    //alert(qtd.value);

    if (tipo.value == 'pista') {
        comprarPista(qtd);

    }
}

function comprarPista(qtd) {
    let qtdPista = parseInt(document.getElementById('qtd-pista').textContent);
    if (qtd > qtdPista) {
        alert('Quantidade indisponível para tipo pista');
    } else {
        qtdPista = qtdPista - qtd;
        document.getElementById('qtd-pista').textContent = qtdPista;
        alert('Compra realizada com sucesso');
    }

}