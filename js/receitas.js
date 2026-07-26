// ===== Meu Financeiro Pro =====

// Chave do localStorage
const CHAVE = "lancamentos";

// Lista de receitas
let receitas = JSON.parse(localStorage.getItem(CHAVE)) || [];

// Mantém somente receitas
receitas = receitas.filter(item => item.tipo === "receita");

// Gráfico
let graficoReceitas = null;

// ----------------------------

function salvar() {
    localStorage.setItem(CHAVE, JSON.stringify([
        ...JSON.parse(localStorage.getItem(CHAVE) || "[]")
            .filter(item => item.tipo !== "receita"),
        ...receitas
    ]));
}

// ----------------------------

function adicionarReceita() {

    const descricao = document.getElementById("descricao").value.trim();

    const valor = Number(document.getElementById("valor").value);

    const categoria = document.getElementById("categoria").value;

    const data = document.getElementById("data").value;

    if (!descricao || valor <= 0 || !data) {

        alert("Preencha todos os campos.");

        return;

    }

    receitas.push({

        id: Date.now(),

        descricao,

        valor,

        categoria,

        data,

        tipo: "receita"

    });

    salvar();

    limparFormulario();

    atualizarTela();

    mostrarMensagem("✅ Receita adicionada com sucesso!");

}

// ----------------------------

function limparFormulario(){

    document.getElementById("descricao").value="";

    document.getElementById("valor").value="";

    document.getElementById("categoria").selectedIndex=0;

    document.getElementById("data").value="";

}

// ----------------------------

function excluirReceita(id){

    if(!confirm("Deseja excluir esta receita?"))
        return;

    receitas = receitas.filter(r => r.id !== id);

    salvar();

    atualizarTela();

}

// ===============================
// Atualiza toda a tela
// ===============================

function atualizarTela(){

    atualizarTabela();

    atualizarCards();

    atualizarGrafico();

}

// ===============================
// Atualiza a tabela
// ===============================

function atualizarTabela() {

    const tbody = document.getElementById("tabelaReceitas");

    tbody.innerHTML = "";

    receitas.forEach(receita => {

        tbody.innerHTML += `

        <tr>

            <td>${receita.descricao}</td>

            <td>${receita.categoria}</td>

            <td style="color:green;font-weight:bold;">
                ${formatarReal(receita.valor)}ss
            </td>

            <td>${receita.data}</td>

            <td>

                <button onclick="editarReceita(${receita.id})">

                    ✏️

                </button>

                <button onclick="excluirReceita(${receita.id})">

                    🗑

                </button>

            </td>

        </tr>

        `;

    });

}

// ===============================
// Atualiza os Cards
// ===============================

function atualizarCards(){

    const total = receitas.reduce((soma,item)=>{

        return soma + item.valor;

    },0);

    document.getElementById("totalReceitas").textContent =
        "R$ " + total.toLocaleString("pt-BR",{
            minimumFractionDigits:2
        });

    document.getElementById("quantidadeReceitas").textContent =
        receitas.length;

    const media = receitas.length
        ? total / receitas.length
        : 0;

    document.getElementById("mediaReceitas").textContent =
        "R$ " + media.toLocaleString("pt-BR",{
            minimumFractionDigits:2
        });

}

// ===============================
// Inicialização
// ===============================
// =======================================
// Gráfico de Receitas
// =======================================

function atualizarGrafico() {

    const categorias = {};
    
    receitas.forEach(receita => {

        if (!categorias[receita.categoria]) {
            categorias[receita.categoria] = 0;
        }

        categorias[receita.categoria] += receita.valor;

    });

    const nomes = Object.keys(categorias);

    const valores = Object.values(categorias);

    const ctx = document.getElementById("graficoReceitas");

    if (graficoReceitas) {
        graficoReceitas.destroy();
    }

    graficoReceitas = new Chart(ctx, {

        type: "bar",

        data: {

            labels: nomes,

            datasets: [

                {

                    label: "Receitas",

                    data: valores,

                    borderWidth: 1

                }

            ]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    display: false

                }

            }

        }

    });

}

// =======================================
// Editar Receita
// =======================================

function editarReceita(id){

    const receita = receitas.find(r => r.id === id);

    if(!receita) return;

    document.getElementById("descricao").value = receita.descricao;

    document.getElementById("valor").value = receita.valor;

    document.getElementById("categoria").value = receita.categoria;

    document.getElementById("data").value = receita.data;

    receitas = receitas.filter(r => r.id !== id);

    salvar();

    atualizarTela();

}

// =======================================
// Pesquisa
// =======================================

document.getElementById("pesquisa").addEventListener("input", pesquisar);

function pesquisar(){

    const texto = document
        .getElementById("pesquisa")
        .value
        .toLowerCase();

    const linhas = document.querySelectorAll("#tabelaReceitas tr");

    linhas.forEach(linha => {

        linha.style.display =
            linha.innerText.toLowerCase().includes(texto)
            ? ""
            : "none";

    });

}

// =======================================
// Filtro por categoria
// =======================================

document.getElementById("filtroCategoria")
.addEventListener("change", filtrarCategoria);

function filtrarCategoria(){

    const categoria =
        document.getElementById("filtroCategoria").value;

    const linhas = document.querySelectorAll("#tabelaReceitas tr");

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

// ==============================
// Ordenar por data
// ==============================

function ordenarPorData() {

    receitas.sort((a, b) => {

        return new Date(b.data) - new Date(a.data);

    });

    atualizarTela();

}

// ==============================
// Ordenar por valor
// ==============================

function ordenarPorValor() {

    receitas.sort((a, b) => b.valor - a.valor);

    atualizarTela();

}

// ==============================
// Formatar valores em Real
// ==============================

function formatarReal(valor) {

    return valor.toLocaleString("pt-BR", {

        style: "currency",

        currency: "BRL"

    });

}

// ==============================
// Mensagem de sucesso
// ==============================

function mostrarMensagem(texto){

    const aviso = document.createElement("div");

    aviso.innerText = texto;

    aviso.className = "mensagemSucesso";

    document.body.appendChild(aviso);

    setTimeout(()=>{

        aviso.remove();

    },2500);

}
atualizarTela();