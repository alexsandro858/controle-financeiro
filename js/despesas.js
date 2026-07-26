// ===============================
// Meu Financeiro Pro
// despesas.js
// ===============================

const CHAVE = "lancamentos";

let despesas = JSON.parse(localStorage.getItem(CHAVE)) || [];

despesas = despesas.filter(item => item.tipo === "despesa");

let graficoDespesas = null;

// ===============================

function salvar() {

    const outros = JSON.parse(localStorage.getItem(CHAVE) || "[]")
        .filter(item => item.tipo !== "despesa");

    localStorage.setItem(CHAVE, JSON.stringify([
        ...outros,
        ...despesas
    ]));

}

// ===============================

function adicionarDespesa() {

    const descricao = document.getElementById("descricao").value.trim();

    const valor = Number(document.getElementById("valor").value);

    const categoria = document.getElementById("categoria").value;

    const data = document.getElementById("data").value;

    if (!descricao || valor <= 0 || !data) {

        alert("Preencha todos os campos.");

        return;

    }

    despesas.push({

        id: Date.now(),

        descricao,

        valor,

        categoria,

        data,

        tipo: "despesa"

    });

    salvar();

    limparFormulario();

    atualizarTela();

    mostrarMensagem("✅ Despesa adicionada com sucesso!");

}

// =====================================
// Atualiza o gráfico
// =====================================

function atualizarGrafico() {

    const categorias = {};

    despesas.forEach(despesa => {

        if (!categorias[despesa.categoria]) {
            categorias[despesa.categoria] = 0;
        }

        categorias[despesa.categoria] += despesa.valor;

    });

    const ctx = document.getElementById("graficoDespesas");

    if (graficoDespesas) {
        graficoDespesas.destroy();
    }

    graficoDespesas = new Chart(ctx, {

        type: "pie",

        data: {

            labels: Object.keys(categorias),

            datasets: [

                {

                    data: Object.values(categorias)

                }

            ]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    position: "bottom"

                }

            }

        }

    });

}

// =====================================
// Editar Despesa
// =====================================

function editarDespesa(id){

    const despesa = despesas.find(item => item.id === id);

    if(!despesa) return;

    document.getElementById("descricao").value = despesa.descricao;

    document.getElementById("valor").value = despesa.valor;

    document.getElementById("categoria").value = despesa.categoria;

    document.getElementById("data").value = despesa.data;

    despesas = despesas.filter(item => item.id !== id);

    salvar();

    atualizarTela();

}

// =====================================
// Pesquisa
// =====================================

document.getElementById("pesquisa")
.addEventListener("input", pesquisar);

function pesquisar(){

    const texto = document
        .getElementById("pesquisa")
        .value
        .toLowerCase();

    const linhas =
        document.querySelectorAll("#tabelaDespesas tr");

    linhas.forEach(linha=>{

        linha.style.display =
            linha.innerText.toLowerCase().includes(texto)
            ? ""
            : "none";

    });

}

// =====================================
// Filtro por categoria
// =====================================

document.getElementById("filtroCategoria")
.addEventListener("change", filtrarCategoria);

function filtrarCategoria(){

    const categoria =
        document.getElementById("filtroCategoria").value;

    const linhas =
        document.querySelectorAll("#tabelaDespesas tr");

    linhas.forEach(linha=>{

        if(categoria==="todos"){

            linha.style.display="";

            return;

        }

        linha.style.display =
            linha.innerText.toLowerCase().includes(categoria)
            ? ""
            : "none";

    });

}

// ===============================

function limparFormulario() {

    document.getElementById("descricao").value = "";

    document.getElementById("valor").value = "";

    document.getElementById("categoria").selectedIndex = 0;

    document.getElementById("data").value = "";

}

// ===============================

function excluirDespesa(id) {

    if (!confirm("Deseja excluir esta despesa?"))
        return;

    despesas = despesas.filter(item => item.id !== id);

    salvar();

    atualizarTela();

}
// =====================================
// Atualiza toda a tela
// =====================================

function atualizarTela() {

    atualizarTabela();

    atualizarCards();

    atualizarGrafico();

}

// =====================================
// Atualiza a tabela
// =====================================

function atualizarTabela() {

    const tbody = document.getElementById("tabelaDespesas");

    tbody.innerHTML = "";

    despesas.forEach(despesa => {

        tbody.innerHTML += `

        <tr>

            <td>${despesa.descricao}</td>

            <td>${despesa.categoria}</td>

            <td style="color:red;font-weight:bold;">
                ${formatarReal(despesa.valor)}
            </td>

            <td>${despesa.data}</td>

            <td>

                <button onclick="editarDespesa(${despesa.id})">

                    ✏️

                </button>

                <button onclick="excluirDespesa(${despesa.id})">

                    🗑

                </button>

            </td>

        </tr>

        `;

    });

}

// =====================================
// Atualiza os cards
// =====================================

function atualizarCards() {

    const total = despesas.reduce((soma, item) => soma + item.valor, 0);

    document.getElementById("totalDespesas").textContent =
        formatarReal(total);

    document.getElementById("quantidadeDespesas").textContent =
        despesas.length;

    const maior = despesas.length
        ? Math.max(...despesas.map(item => item.valor))
        : 0;

    document.getElementById("maiorDespesa").textContent =
        formatarReal(maior);

}

function filtrarCategoria(){

   // código

}

// =====================================
// Ordenar por data
// =====================================

function ordenarPorData() {

    despesas.sort((a, b) => {

        return new Date(b.data) - new Date(a.data);

    });

    atualizarTela();

}

// =====================================
// Ordenar por valor
// =====================================

function ordenarPorValor() {

    despesas.sort((a, b) => b.valor - a.valor);

    atualizarTela();

}

// =====================================
// Mensagem de sucesso
// =====================================

function mostrarMensagem(texto){

    const mensagem = document.createElement("div");

    mensagem.className = "mensagemSucesso";

    mensagem.innerText = texto;

    document.body.appendChild(mensagem);

    setTimeout(()=>{

        mensagem.remove();

    },2500);

}

// =====================================
// Formatar em Real
// =====================================

function formatarReal(valor){

    return valor.toLocaleString("pt-BR",{

        style:"currency",

        currency:"BRL"

    });

}
atualizarTela();