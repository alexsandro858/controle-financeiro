// ==============================
// CARTÕES
// ==============================


const usuarioCartao =
localStorage.getItem("usuarioLogado");


const chaveCartao =
"cartoes_" + usuarioCartao;



let cartoes =
JSON.parse(localStorage.getItem(chaveCartao))
|| [];



function salvarCartoes(){

localStorage.setItem(

chaveCartao,

JSON.stringify(cartoes)

);

}




function adicionarCartao(){


let nome =
document.getElementById("nomeCartao").value;


let limite =
Number(
document.getElementById("limiteCartao").value
);



if(nome=="" || limite<=0){

alert("Preencha os dados!");

return;

}



cartoes.push({

id:Date.now(),

nome:nome,

limite:limite,

gasto:0

});



salvarCartoes();


mostrarCartoes();


}




function mostrarCartoes(){


let lista =
document.getElementById("listaCartoes");


lista.innerHTML="";



cartoes.forEach(cartao=>{


lista.innerHTML += `

<div class="card">


<h2>💳 ${cartao.nome}</h2>


<p>
Limite:
${formatarMoeda(cartao.limite)}
</p>


<p>
Disponível:
${formatarMoeda(
cartao.limite-cartao.gasto
)}
</p>


</div>

`;



});


}



mostrarCartoes();