let nivel = "";
let batalha = battle();

function battle(win, loss) {
  if (win === undefined || loss === undefined) {
    win = Math.floor(Math.random() * 110) + 1;
    loss = Math.floor(Math.random() * win);
    return win - loss;
  } else {
    return win - loss;
  }
}

if (batalha <= 10) {
  nivel = "Ferro";
} else if (batalha > 10 && batalha <= 20) {
  nivel = "Bronze";
} else if (batalha > 20 && batalha <= 50) {
  nivel = "Prata";
} else if (batalha > 50 && batalha <= 80) {
  nivel = "Ouro";
} else if (batalha > 80 && batalha <= 90) {
  nivel = "Diamante";
} else if (batalha > 90 && batalha <= 100) {
  nivel = "Lendário";
} else {
  nivel = "Imortal";
}

console.log(
  "O Heroi tem saldo de " + batalha + " vitórias e está no nivel de " + nivel,
);
