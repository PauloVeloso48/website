document.getElementById("btnSobreCursos").addEventListener("click", function () {
    const conteudo = document.getElementById("conteudoCursos");
    if (conteudo.style.display === "none") {
    conteudo.style.display = "block";
    } else {
    conteudo.style.display = "none";
    }
    });