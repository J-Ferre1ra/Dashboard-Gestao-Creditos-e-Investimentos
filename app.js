let aportes = [
    { id: 1, descricao: 'Aporte Mensal Fixo', valor: 300.00 },
    { id: 2, descricao: 'Aporte Mensal Variável', valor: 25.00 }
];

let dividas = [
    { id: 1, descricao: 'Chuteira (Cartão do Irmão)', parcelas: '10x Sem Juros', valor: 85.00 },
    { id: 2, descricao: 'Assinatura Anual', parcelas: '12x Sem Juros', valor: 29.90 }
];

const listaAportesHTML = document.querySelector('.lista-aportes');

const formularioAportes = document.querySelector('#form-aportes')

const descricaoAporte = document.querySelector('#descricao-aportes')

const valorAporte = document.querySelector('#valor-aportes')

const tbody = document.querySelector('.lista-dividas')

const limiteComprometido = document.querySelector('.p-limiteComprometido')

const limiteDisponivel = document.querySelector('.p-limiteDisponivel')

const formularioDividas = document.querySelector('#form-dividas')

const descricaoDivida = document.querySelector('#descricao-divida')

const valorDivida = document.querySelector('#valor-divida')

const qtParcelas = document.querySelector('#qt-parcela')


function renderizarAportes() {
    listaAportesHTML.innerHTML = '';

    aportes.forEach((aporte) => {
        const li = document.createElement('li');
        li.textContent = `${aporte.descricao} - R$ ${aporte.valor}`;

        const buttonDelete = document.createElement('button')
        buttonDelete.textContent = 'Excluir'

        buttonDelete.addEventListener('click', ()=>{
            aportes = aportes.filter((itemAtual) => itemAtual.id !== aporte.id)
            renderizarAportes()
            atualizarResumo()
        })
        
        li.appendChild(buttonDelete)
        listaAportesHTML.appendChild(li);

    });
}

renderizarAportes();

formularioAportes.addEventListener('submit', (e)=>{
    e.preventDefault()

    const textoDigitado = descricaoAporte.value
    const valorDigitado = parseFloat(valorAporte.value)

    const novoAporte = {
        id: Date.now(),
        descricao: textoDigitado,
        valor: valorDigitado
    }

    aportes.push(novoAporte)
    renderizarAportes()

    descricaoAporte.value = ''
    valorAporte.value = ''
    atualizarResumo()
})

function renderizarDividas() {
    tbody.innerHTML = ''
    dividas.forEach((divida) =>{
        const tr = document.createElement('tr')
        tr.innerHTML = `
    <td>${divida.descricao}</td>
    <td>${divida.parcelas}</td>
    <td>R$ ${divida.valor}</td>`

    const tdBotao = document.createElement('td')
    
    const btnQuitar = document.createElement('button')
    
    btnQuitar.textContent = 'Quitar dívida'
    btnQuitar.addEventListener('click', ()=>{
        dividas = dividas.filter((dividaAtual) => dividaAtual.id !== divida.id)

        renderizarDividas()
        atualizarResumo()
    })

    tdBotao.appendChild(btnQuitar)
    tr.appendChild(tdBotao)
    tbody.appendChild(tr)

    })

}

function calcularTotalAportes() {
    const somaTotalAportes = aportes.reduce((acc, itemAtual) =>{
        return acc + itemAtual.valor
    }, 0)
    return somaTotalAportes
}

function calcularTotalDividas() {
    const somaTotalDividas = dividas.reduce((acc, itemAtual)=>{
        return acc + itemAtual.valor
    }, 0)
    return somaTotalDividas
}

function atualizarResumo() {
    const reultadoTotalAporte = calcularTotalAportes()

    const resultadoTotalDividas = calcularTotalDividas()

    limiteComprometido.textContent = `Limite Comprometido: R$${resultadoTotalDividas}`

    limiteDisponivel.textContent = `Limite Dísponivel: R$${reultadoTotalAporte}`
}

formularioDividas.addEventListener('submit', (e) =>{
    e.preventDefault()

    const textoDigitado = descricaoDivida.value
    const parcelaDigitada = Number(qtParcelas.value)
    const valorDigitado = parseFloat(valorDivida.value)

    const novaDivida = {
        id: Date.now(),
        descricao: textoDigitado,
        parcelas: `${parcelaDigitada}x Sem Juros`,
        valor: valorDigitado
    }

    dividas.push(novaDivida)
    renderizarDividas()

    descricaoDivida.value = ''
    valorDivida.value = ''
    atualizarResumo()

})

atualizarResumo()
renderizarDividas()
