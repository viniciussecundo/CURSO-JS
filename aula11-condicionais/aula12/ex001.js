var idade = 59;
if (idade < 16) {
  console.log("nao vota");
} else if (idade < 18) {
  console.log("voto opcional");
} else if (idade >= 18 && idade <= 60) {
  console.log("Vote com sabedoria !");
} else if (idade >= 60) {
  console.log("vai descasar velho");
}
