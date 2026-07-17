const aportes = [
    { id: 1, descricao: 'Aporte Mensal Fixo', valor: 300.00 },
    { id: 2, descricao: 'Aporte Mensal Variável', valor: 25.00 }
];

const dividas = [
    { id: 1, descricao: 'Chuteira (Cartão do Irmão)', parcelas: '10x Sem Juros', valor: 85.00 },
    { id: 2, descricao: 'Assinatura Anual', parcelas: '12x Sem Juros', valor: 29.90 }
];

const listaAportesHTML = document.querySelector('.lista-aportes');

const formulario = document.querySelector('form')

const inputDescricao = document.querySelector('#descricao')

const inputValor = document.querySelector('#valor')

function renderizarAportes() {
    listaAportesHTML.innerHTML = '';

    aportes.forEach((aporte) => {
        const li = document.createElement('li');

        li.textContent = `${aporte.descricao} - R$ ${aporte.valor}`;

        listaAportesHTML.appendChild(li);
    });
}

renderizarAportes();

formulario.addEventListener('submit', (e)=>{
    e.preventDefault()

    const textoDigitado = inputDescricao.value
    const valorDigitado = inputValor.value

    const novoAporte = {
        id: Date.now(),
        descricao: textoDigitado,
        valor: valorDigitado
    }

    aportes.push(novoAporte)
    renderizarAportes()

    inputDescricao.value = ''
    inputValor.value = ''
})