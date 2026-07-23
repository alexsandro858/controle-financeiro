// ===========================================
// MEU FINANCEIRO PRO
// dashboard.js
// ===========================================


// ===== LOGIN =====

const usuario = localStorage.getItem("usuarioLogado");

if (!usuario) {
    window.location.href = "index.html";
}

document.getElementById("nomeUsuario").textContent = usuario;


// ===== BANCO LOCAL =====

const chave = `financeiro_${usuario}`;

let lancamentos =
JSON.parse(localStorage.getItem(chave)) || [];


// ===== VARIÁVEIS =====

let receitas = 0;
let despesas = 0;
let saldo = 0;

let grafico = null;

let filtroAtual = "todos";


// ===== SALVAR =====

function salvar(){

    localStorage.setItem(
        chave,
        JSON.stringify(lancamentos)
    );

}


// ===== CARREGAR =====

window.onload = function(){

    atualizarDashboard();

}

// ==========================
// FORMATAR VALORES
// ==========================

function atualizarCards(){

    receitas = 0;
    despesas = 0;

    lancamentos.forEach(item=>{

        if(item.tipo=="receita"){
            receitas += item.valor;
        }

        else{
            despesas += item.valor;
        }

    });


    saldo = receitas - despesas;


    document.getElementById("saldo").innerHTML =
        formatarMoeda(saldo);


    document.getElementById("receitas").innerHTML =
        formatarMoeda(receitas);


    document.getElementById("despesas").innerHTML =
        formatarMoeda(despesas);

}
    despesas = 0;

    lancamentos.forEach(item=>{

        if(item.tipo=="receita"){
            receitas += item.valor;
        }

        else{
            despesas += item.valor;
        }

    });

// ==========================
// DASHBOARD
// ==========================

function atualizarDashboard(){

    atualizarCards();

    atualizarTabela();

    atualizarGrafico();

    atualizarGraficoCategorias();

}

// ===========================================
// ADICIONAR LANÇAMENTO
// ===========================================


function adicionarLancamento(){

    const descricao =
    document.getElementById("descricao").value.trim();


    const valor =
    Number(document.getElementById("valor").value);


    const tipo =
    document.getElementById("tipo").value;

    const categoria = 
    document.getElementById("categoria").value;


    if(descricao === "" || valor <= 0){

        alert("Preencha os dados corretamente!");

        return;

    }

    const novoLancamento = {

        id: Date.now(),

        descricao: descricao,

        valor: valor,

        tipo: tipo,

        categoria: categoria,

        data: new Date().toLocaleDateString("pt-BR")
     };
     
     lancamentos.push(novoLancamento);

    salvar();


    atualizarDashboard();



    document.getElementById("descricao").value = "";

    document.getElementById("valor").value = "";

    document.getElementById("tipo").value = "receita";

    document.getElementById("categoria").value = "alimentacao";

}

// ===========================================
// TABELA DE LANÇAMENTOS
// ===========================================


function atualizarTabela(){

    const tabela =
    document.getElementById("tabelaLancamentos");


    tabela.innerHTML = "";


    lancamentos.forEach(item=>{


        tabela.innerHTML += `

        <tr>

            <td>${item.descricao}</td>

            <td>${formatarMoeda(item.valor)}</td>

            <td>${item.tipo}</td>

            <td>${item.categoria}</td>

            <td>${item.data}</td>


            <td>

                <button onclick="editarLancamento(${item.id})">
                    ✏️
                </button>


                <button onclick="excluirLancamento(${item.id})">
                    🗑️
                </button>

            </td>


        </tr>

        `;


    });


}



// ===========================================
// EXCLUIR
// ===========================================


function excluirLancamento(id){


    const confirmar =
    confirm("Deseja excluir este lançamento?");


    if(!confirmar){
        return;
    }


    lancamentos =
    lancamentos.filter(item => item.id !== id);


    salvar();


    atualizarDashboard();


}



// ===========================================
// EDITAR
// ===========================================


function editarLancamento(id){


    const item =
    lancamentos.find(item=>item.id === id);



    if(!item){
        return;
    }



    document.getElementById("descricao").value =
    item.descricao;


    document.getElementById("valor").value =
    item.valor;


    document.getElementById("tipo").value =
    item.tipo;

    document.getElementById("categoria").value =
    item.categoria;



    excluirLancamento(id);


}

// ===========================================
// GRÁFICO FINANCEIRO
// ===========================================


function atualizarGrafico(){


    const canvas =
    document.getElementById("graficoFinanceiro");


    if(!canvas){
        return;
    }



    const ctx =
    canvas.getContext("2d");



    if(grafico){

        grafico.destroy();

    }



    grafico = new Chart(ctx, {


        type:"doughnut",


        data:{


            labels:[

                "Receitas",

                "Despesas"

            ],


            datasets:[{

                data:[

                    receitas,

                    despesas

                ]


            }]


        },


        options:{


            responsive:true,


            plugins:{


                legend:{


                    position:"bottom"


                }


            }


        }



    });



}

// ===========================================
// FILTROS
// ===========================================


function filtrarLancamentos(){


    const texto =
    document.getElementById("pesquisa")
    .value
    .toLowerCase();



    const tipo =
    document.getElementById("filtroTipo")
    .value;

    const categoria =

    document.getElementById("categoria").value;



    const tabela =
    document.getElementById("tabelaLancamentos");


    tabela.innerHTML = "";



    lancamentos
    .filter(item=>{


        const nome =
        item.descricao
        .toLowerCase()
        .includes(texto);



        const tipoOk =
        tipo === "todos" ||
        item.tipo === tipo;



        return nome && tipoOk;


    })

    .forEach(item=>{


        tabela.innerHTML += `

        <tr>

        <td>${item.descricao}</td>

        <td>${formatarMoeda(item.valor)}</td>

        <td>${item.tipo}</td>

        <td>${item.data}</td>

        <td>

        <button onclick="editarLancamento(${item.id})">
        ✏️
        </button>


        <button onclick="excluirLancamento(${item.id})">
        🗑️
        </button>

        </td>

        </tr>

        `;


    });


}

// ===========================================
// MODO ESCURO
// ===========================================


function alternarTema(){


    document.body.classList.toggle("escuro");


    let tema = 
    document.body.classList.contains("escuro")
    ? "escuro"
    : "claro";


    localStorage.setItem(
        "tema_" + usuario,
        tema
    );


}



// Carregar tema salvo

let temaSalvo =
localStorage.getItem("tema_" + usuario);



if(temaSalvo === "escuro"){

    document.body.classList.add("escuro");

}
// ===========================================
// GRÁFICO POR CATEGORIA
// ===========================================


let graficoCategorias;



function atualizarGraficoCategorias(){


const canvas =
document.getElementById("graficoCategorias");



if(!canvas){
    return;
}



let categorias = {};



lancamentos.forEach(item=>{


if(item.tipo === "despesa"){


if(!categorias[item.categoria]){

categorias[item.categoria] = 0;

}


categorias[item.categoria] += item.valor;


}


});



if(graficoCategorias){

graficoCategorias.destroy();

}



graficoCategorias = new Chart(

canvas,

{

type:"bar",


data:{


labels:Object.keys(categorias),


datasets:[{


label:"Gastos",

data:Object.values(categorias)


}]


},


options:{


responsive:true


}


}

);



}