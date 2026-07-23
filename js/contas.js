// ==============================
// CONTAS A PAGAR
// ==============================


const usuarioConta =
localStorage.getItem("usuarioLogado");


const chaveContas =
"contas_" + usuarioConta;



let contas =
JSON.parse(localStorage.getItem(chaveContas))
|| [];



function salvarContas(){

localStorage.setItem(
chaveContas,
JSON.stringify(contas)
);

}




function adicionarConta(){


let nome =
document.getElementById("nomeConta").value;


let valor =
Number(document.getElementById("valorConta").value);


let vencimento =
document.getElementById("vencimento").value;



if(nome=="" || valor<=0 || vencimento==""){

alert("Preencha todos os campos!");

return;

}



contas.push({

id:Date.now(),

nome:nome,

valor:valor,

vencimento:vencimento,

pago:false

});



salvarContas();


mostrarContas();


}




function mostrarContas(){


let tabela =
document.getElementById("tabelaContas");


tabela.innerHTML="";



const hoje =
new Date();



contas.forEach(conta=>{


let dataConta =
new Date(conta.vencimento);



let status = "🟡 Pendente";



if(conta.pago){

status="🟢 Pago";

}


else if(dataConta < hoje){

status="🔴 Atrasada";

}



tabela.innerHTML += `

<tr>

<td>${conta.nome}</td>

<td>${formatarMoeda(conta.valor)}</td>

<td>${conta.vencimento}</td>

<td>${status}</td>


<td>

<button onclick="pagarConta(${conta.id})">

✔️

</button>

</td>


</tr>

`;



});


}





function pagarConta(id){


let conta =
contas.find(c=>c.id===id);



if(conta){

conta.pago=true;

}


salvarContas();


mostrarContas();


}




mostrarContas();