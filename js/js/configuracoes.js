// ==============================
// CONFIGURAÇÕES
// ==============================


const usuarioConfig =
localStorage.getItem("usuarioLogado");



// Carregar nome salvo

let nomeSalvo =
localStorage.getItem(
"perfil_" + usuarioConfig
);



if(nomeSalvo){

document.getElementById("nomePerfil").value =
nomeSalvo;

}




function salvarPerfil(){


let nome =
document.getElementById("nomePerfil").value;



localStorage.setItem(

"perfil_" + usuarioConfig,

nome

);



alert("Perfil atualizado!");

}




// ==============================
// EXPORTAR BACKUP
// ==============================


function exportarBackup(){


let backup = {};


Object.keys(localStorage)
.forEach(chave=>{


backup[chave] =
localStorage.getItem(chave);


});



let arquivo =
new Blob(

[
JSON.stringify(backup,null,2)
],

{
type:"application/json"
}

);



let link =
document.createElement("a");


link.href =
URL.createObjectURL(arquivo);


link.download =
"backup_financeiro.json";


link.click();


}




// ==============================
// IMPORTAR BACKUP
// ==============================


function importarBackup(){


let arquivo =
document.getElementById("arquivoBackup")
.files[0];



if(!arquivo){

alert("Escolha um arquivo!");

return;

}



let leitor =
new FileReader();



leitor.onload=function(e){


let dados =
JSON.parse(e.target.result);



Object.keys(dados)
.forEach(chave=>{


localStorage.setItem(

chave,

dados[chave]

);


});



alert("Backup restaurado!");

location.reload();


}



leitor.readAsText(arquivo);


}