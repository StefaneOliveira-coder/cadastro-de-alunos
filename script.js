let alunos = [];

function adicionarAluno() {
    let nome = document.getElementById('nome').value;
    let nota = parseFloat(document.getElementById('nota').value);

    if (nome !== "" && nota !== "") {
        
        alunos.push({ 
            nome: nome, 
            nota: parseFloat(nota) 
        });

        document.getElementById('nome').value = "";
        document.getElementById('nota').value = "";
        alert("Salvo!");
    }else {
        alert("Preencha todos os campos!");
    }
}

function listarAlunos() {
    let div = document.getElementById('lista');
    div.innerHTML = "<h3>Lista:</h3>";
    
    alunos.forEach(a => {
        div.innerHTML += `<p>${a.nome} - Nota: ${a.nota}</p>`;
    });
}

function mostrarMedia() {
    let div = document.getElementById('lista');
    let soma = 0;

    alunos.forEach(a => soma += a.nota);
    let media = soma / alunos.length;

    div.innerHTML = `<h3>Média: ${media.toFixed(1)}</h3>`;

    alunos.forEach(a => {
        let status = a.nota >= 7 ? "Aprovado" : "Reprovado";
        div.innerHTML += `<p>${a.nome}: ${status}</p>`;
    });
}