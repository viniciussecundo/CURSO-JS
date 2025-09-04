var agora = new Date();
var hora = agora.getHours();
console.log(`Agora são exatamento ${hora} horas.`);
if (hora < 12) {
  console.log("Bom dia!");
} else if (hora < 18) {
  // cobre de 12 até 17
  console.log("Boa tarde!");
} else {
  // cobre de 18 em diante
  console.log("Boa noite!");
}
