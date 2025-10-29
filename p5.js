let P1 = 0;
let P2 = 0;
let jogoAtivo = true;

function setup() {
  createCanvas(400, 400);
  textAlign(CENTER, CENTER);
}

function draw() {
  ativaJogo();
  desenhaLinhaDeChegada();
  desenhaJogadores();
  verificaVencedor();
}

function keyReleased() {
  if (!jogoAtivo) {
    if (key === "r" || key === "R") {
      reiniciaJogo();
    }
    return;
  }

  if (key === "z" || key === "Z") {
    P1 += random(1, 20);
  }
  if (key === "x" || key === "X") {
    P2 += random(10, 20);
  }
}

function ativaJogo() {
  if (focused) {
    background("grey");
  } else {
    background("rgb(228, 178, 178)");
  }
}

function desenhaJogadores() {
  textSize(40);
  fill(0);
  text("👻", P1, 150);
  text("🎃", P2, 250);
}

function desenhaLinhaDeChegada() {
  fill("black");
  rect(350, 0, 10, height);
}

function verificaVencedor() {
  textSize(20);
  fill(0);

  if (P1 > 350) {
    text("🏁 JOGADOR 1 VENCEU!!!", width / 2, height / 2);
    text("Pressione 'R' para reiniciar", width / 2, height / 2 + 40);
    noLoop();
    jogoAtivo = false;
  } else if (P2 > 350) {
    text("🏁 JOGADOR 2 VENCEU!!!", width / 2, height / 2);
    text("Pressione 'R' para reiniciar", width / 2, height / 2 + 40);
    noLoop();
    jogoAtivo = false;
  }
}

function reiniciaJogo() {
  P1 = 0;
  P2 = 0;
  jogoAtivo = true;
  loop();
}
