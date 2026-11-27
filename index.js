let batalha = battle();
let nivel = level(batalha);

function battle(win, loss) {
  if (win === undefined || loss === undefined) {
    win = Math.floor(Math.random() * 110) + 1;
    loss = Math.floor(Math.random() * 110) + 1;
    return win - loss;
  } else {
    return win - loss;
  }
}

function level(battle) {
  if (battle <= 0) {
    return "Morto";
  } else if (battle <= 10) {
    return "Ferro";
  } else if (battle > 10 && battle <= 20) {
    return "Bronze";
  } else if (battle > 20 && battle <= 50) {
    return "Prata";
  } else if (battle > 50 && battle <= 80) {
    return "Ouro";
  } else if (battle > 80 && battle <= 90) {
    return "Diamante";
  } else if (battle > 90 && battle <= 100) {
    return "Lendário";
  } else {
    return "Imortal";
  }
}

if (nivel === "Morto") {
  console.log("O Heroi foi derrotado");
} else {
  console.log(
    "O Heroi tem saldo de " + batalha + " vitórias e está no nivel de " + nivel,
  );
}
