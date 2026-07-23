// ==============================
// ANÁLISE FINANCEIRA
// ==============================


const usuarioAnalise =
localStorage.getItem("usuarioLogado");


const chaveAnalise =
"financeiro_" + usuarioAnalise;



let dados =
JSON.parse(
localStorage.getItem(chaveAnalise)
)
|| [];



let receitas = 0;

let despesas = 0;



dados.forEach(item=>{


if(item.tipo === "receita"){

receitas += item.valor;

}

else{

despesas += item.valor;

}


});



let saldo =
receitas - despesas;



document.getElementById("saldoAnalise")
.innerHTML =
formatarMoeda(saldo);



document.getElementById("gastosAnalise")
.innerHTML =
formatarMoeda(despesas);





let mensagem = "";



if(despesas > receitas){

mensagem =
"⚠️ Seus gastos estão maiores que suas receitas. Tente reduzir despesas.";

}

else if(despesas > receitas * 0.7){

mensagem =
"💡 Seus gastos estão altos. Procure guardar uma parte da renda.";

}

else{

mensagem =
"🎉 Boa! Suas finanças estão equilibradas.";

}



document.getElementById("mensagemAnalise")
.innerHTML = mensagem;