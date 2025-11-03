window.onload = function() {
  let canvas2 = document.getElementById('canvas2');
  let ctx = canvas2.getContext('2d');

  // Fundo branco
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, 400, 400);

  // Quadrados nos cantos
  ctx.fillStyle = "blue";   ctx.fillRect(0, 0, 100, 100);
  ctx.fillStyle = "red";    ctx.fillRect(300, 0, 100, 100);
  ctx.fillStyle = "yellow"; ctx.fillRect(0, 300, 100, 100);
  ctx.fillStyle = "black";  ctx.fillRect(300, 300, 100, 100);

  // Quadrados laterais
  ctx.fillStyle = "cyan";
  ctx.fillRect(0, 180, 60, 40);
  ctx.fillRect(340, 180, 60, 40);

  // Círculos e formas
  ctx.beginPath();
  ctx.fillStyle = "cyan";
  ctx.arc(200, 120, 20, 0, 2 * Math.PI);
  ctx.fill();

  ctx.fillStyle = "red";
  ctx.fillRect(180, 180, 40, 40);

  ctx.beginPath();
  ctx.fillStyle = "yellow";
  ctx.arc(130, 260, 20, 0, 2 * Math.PI);
  ctx.arc(270, 260, 20, 0, 2 * Math.PI);
  ctx.fill();

  ctx.beginPath();
  ctx.fillStyle = "cyan";
  ctx.arc(200, 330, 40, 0, Math.PI, true);
  ctx.fill();

  // Linhas centrais e diagonais
  ctx.beginPath();
  ctx.strokeStyle = "green";
  ctx.moveTo(0, 200);
  ctx.lineTo(400, 200);
  ctx.moveTo(200, 0);
  ctx.lineTo(200, 400);
  ctx.stroke();

  ctx.beginPath();
  ctx.strokeStyle = "blue";
  ctx.moveTo(200, 200);
  ctx.lineTo(0, 0);
  ctx.stroke();

  ctx.beginPath();
  ctx.strokeStyle = "red";
  ctx.moveTo(200, 200);
  ctx.lineTo(400, 0);
  ctx.stroke();

  // Arcos concêntricos
  ctx.beginPath();
  ctx.strokeStyle = "green";
  ctx.arc(200, 200, 40, Math.PI, 2 * Math.PI);
  ctx.arc(200, 200, 60, Math.PI, 2 * Math.PI);
  ctx.arc(200, 200, 80, 0, Math.PI);
  ctx.arc(200, 200, 100, 0, Math.PI);
  ctx.stroke();

  // Texto
  ctx.fillStyle = "black";
  ctx.font = "20px Arial";
  ctx.textAlign = "center";
  ctx.fillText("Canvas", 200, 100);
};
