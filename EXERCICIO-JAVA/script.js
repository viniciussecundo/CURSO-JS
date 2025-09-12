function carregar() {
  var msg = window.document.getElementById("msg");
  var img = window.document.getElementById("imagem");
  var data = new Date();
  // var hora = data.getHours(); // pega a hora atual do sistema
  var hora = 16;
  msg.innerHTML = `Agora são ${hora} horas.`;

  if (hora >= 0 && hora < 12) {
    // BOM DIA!
    img.src = "/EXERCICIO-JAVA/modelos/dia.png";
    document.body.style.background = "#f8e5a7a8";
  } else if (hora >= 12 && hora < 18) {
    // BOA TARDE!
    img.src = "/EXERCICIO-JAVA/modelos/tarde.png";
    document.body.style.background = "rgba(148, 118, 84, 0.81)";
  } else {
    // BOA NOITE!
    img.src = "/EXERCICIO-JAVA/modelos/noite.png";
    document.body.style.background = "rgba(48, 48, 48, 0.87)";
  }
}
