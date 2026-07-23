// ==============================
// RELATÓRIOS
// ==============================


const usuarioRelatorio =
localStorage.getItem("usuarioLogado");


const chaveRelatorio =
"financeiro_" + usuarioRelatorio;



let dados =
JSON.parse(
localStorage.getItem(chaveRelatorio)
)
|| [];



let receitas = 0;

let despesas = 0;



const tabela =
document.getElementById("tabelaRelatorio");



dados.forEach(item=>{


if(item.tipo=="receita"){

receitas += item.valor;

}

else{

despesas += item.valor;

}



tabela.innerHTML += `

<tr>

<td>${item.descricao}</td>

<td>${formatarMoeda(item.valor)}</td>

<td>${item.tipo}</td>

<td>${item.data}</td>

</tr>

`;



});




document.getElementById("saldoRelatorio")
.innerHTML =
formatarMoeda(receitas-despesas);



document.getElementById("receitasRelatorio")
.innerHTML =
formatarMoeda(receitas);



document.getElementById("despesasRelatorio")
.innerHTML =
formatarMoeda(despesas);





function exportarCSV(){


let csv =
"Descrição,Valor,Tipo,Data\n";



dados.forEach(item=>{


csv +=

`${item.descricao},${item.valor},${item.tipo},${item.data}\n`;



});



let arquivo =
new Blob(
[csv],
{type:"text/csv"}
);



let link =
document.createElement("a");


link.href =
URL.createObjectURL(arquivo);


link.download =
"relatorio_financeiro.csv";


link.click();



}