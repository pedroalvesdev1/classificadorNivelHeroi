function classificarHeroi() {
    let nameUser = document.getElementById('nameUser').value;
    let quantXp = document.getElementById('quantXP').value;

    const form = document.getElementById('formHero');

    let caminhoImagem = "";

    let classificacao = "";

    console.log(nameUser);

    if (quantXp < 1001) {
        classificacao = "Ferro";
        caminhoImagem = "heroiFerro.png";
    }
    else if (quantXp > 1001 && quantXp < 2000) {
        classificacao = "Bronze";
        caminhoImagem = "heroiBronze.png";
    }
    else if (quantXp > 2001 && quantXp < 5000) {
        classificacao = "Prata";
        caminhoImagem = "heroiPrata.png";
    }
    else if (quantXp > 5001 && quantXp < 7000) {
        classificacao = "Ouro";
        caminhoImagem = "heroiOuro.png";
    }
    else if (quantXp > 7001 && quantXp < 8000) {
        classificacao = "Platina";
        caminhoImagem = "heroiPlatina.png";
    }
    else if (quantXp > 8001 && quantXp < 9000) {
        classificacao = "Ascendente";
        caminhoImagem = "heroiAscendente.png";
    }
    else if (quantXp > 9001 && quantXp < 10000) {
        classificacao = "Imortal";
        caminhoImagem = "heroiImortal.png";
    }
    else if (quantXp > 10001) {
        classificacao = "Radiante";
        caminhoImagem = "heroiRadiante.png";
    }

    console.log(classificacao);

    form.style.display = "none";
    msg.innerHTML = `
        <h2>Olá ${nameUser}!</h2>
        <p>Seu nível de herói é <strong>${classificacao}</strong></p>
        <img src="img/${caminhoImagem}" alt="" id="heroImage">
        <button onclick="location.reload();">Consultar meu nível novamente</button>
    `;
}
