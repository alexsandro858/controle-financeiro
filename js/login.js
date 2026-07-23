// Carrega usuários salvos
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

// Criar conta
function cadastrar() {

    const usuario = document.getElementById("usuario").value.trim();
    const senha = document.getElementById("senha").value.trim();

    if (usuario === "" || senha === "") {
        mensagem("Preencha todos os campos.", "red");
        return;
    }

    const existe = usuarios.find(u => u.usuario === usuario);

    if (existe) {
        mensagem("Esse usuário já existe.", "red");
        return;
    }

    usuarios.push({
        usuario,
        senha
    });

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    mensagem("Conta criada com sucesso!", "green");

    limparCampos();
}

// Entrar
function entrar() {

    const usuario = document.getElementById("usuario").value.trim();
    const senha = document.getElementById("senha").value.trim();

    const encontrado = usuarios.find(
        u => u.usuario === usuario && u.senha === senha
    );

    if (!encontrado) {
        mensagem("Usuário ou senha inválidos.", "red");
        return;
    }

    localStorage.setItem("usuarioLogado", usuario);

    window.location.href = "dashboard.html";

}

// Mostrar mensagens
function mensagem(texto, cor) {

    const msg = document.getElementById("mensagem");

    msg.innerHTML = texto;
    msg.style.color = cor;

}

// Limpar campos
function limparCampos() {

    document.getElementById("usuario").value = "";
    document.getElementById("senha").value = "";

}