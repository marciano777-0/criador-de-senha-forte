const senha = document.getElementById("senha");
const barra = document.getElementById("forca");
const texto = document.getElementById("textoForca");

senha.addEventListener("input", function () {
    const valor = senha.value;
    let pontos = 0;

    // Mais de 8 caracteres
    if (valor.length >= 8) {
        pontos++;
    }

    // Contém números
    if (/[0-9]/.test(valor)) {
        pontos++;
    }

    // Contém caracteres especiais
    if (/[!@#$%^&*(),.?":{}|<>]/.test(valor)) {
        pontos++;
    }

    // Contém letras maiúsculas
    if (/[A-Z]/.test(valor)) {
        pontos++;
    }

    switch (pontos) {
        case 0:
            barra.style.width = "0%";
            barra.style.backgroundColor = "#ccc";
            texto.textContent = "Digite uma senha";
            break;

        case 1:
            barra.style.width = "25%";
            barra.style.backgroundColor = "red";
            texto.textContent = "Senha fraca";
            break;

        case 2:
            barra.style.width = "50%";
            barra.style.backgroundColor = "orange";
            texto.textContent = "Senha média";
            break;

        case 3:
            barra.style.width = "75%";
            barra.style.backgroundColor = "gold";
            texto.textContent = "Senha boa";
            break;

        case 4:
            barra.style.width = "100%";
            barra.style.backgroundColor = "green";
            texto.textContent = "Senha forte";
            break;
    }
});