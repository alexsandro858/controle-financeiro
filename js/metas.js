// ==============================
// METAS FINANCEIRAS
// ==============================


const usuarioMeta =
localStorage.getItem("usuarioLogado");


const chaveMeta =
"metas_" + usuarioMeta;



let metas =
JSON.parse(localStorage.getItem(chaveMeta))
|| [];



function salvarMetas(){

localStorage.setItem(

chaveMeta,

JSON.stringify(metas)

);

}




function criarMeta(){


let nome =
document.getElementById("nomeMeta").value;


let valor =
Number(
document.getElementById("valorMeta").value
);



if(nome=="" || valor<=0){

alert("Preencha os dados!");

return;

}



metas.push({

id:Date.now(),

nome:nome,

valor:valor,

guardado:0

});



salvarMetas();


mostrarMetas();


}




function mostrarMetas(){


let lista =
document.getElementById("listaMetas");


lista.innerHTML="";



metas.forEach(meta=>{


let porcentagem =
(meta.guardado / meta.valor) * 100;



if(porcentagem > 100){

porcentagem = 100;

}



lista.innerHTML += `

<div class="card">


<h2>🎯 ${meta.nome}</h2>


<p>
Objetivo:
${formatarMoeda(meta.valor)}
</p>


<p>
Guardado:
${formatarMoeda(meta.guardado)}
</p>



<div style="
background:#ddd;
height:20px;
border-radius:10px;
">


<div style="
width:${porcentagem}%;
background:#16a34a;
height:100%;
border-radius:10px;
">
</div>


</div>


<p>
${porcentagem.toFixed(0)}%
</p>


</div>

`;



});


}



mostrarMetas();