(function aplicarFondoAstrolabio() {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 900;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createRadialGradient(800, 360, 40, 800, 450, 950);
  grad.addColorStop(0, "#24190f");
  grad.addColorStop(0.55, "#120d09");
  grad.addColorStop(1, "#080605");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  ctx.translate(800, 430);
  ctx.strokeStyle = "rgba(212, 175, 95, 0.14)";
  ctx.lineWidth = 1;

  [160, 270, 390, 510].forEach((r, idx) => {
    ctx.beginPath();
    if (idx === 1) ctx.setLineDash([6, 8]);
    else ctx.setLineDash([]);
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  ctx.setLineDash([]);
  for (let i = 0; i < 12; i++) {
    const ang = (i * Math.PI) / 6;
    ctx.beginPath();
    ctx.moveTo(Math.cos(ang) * 160, Math.sin(ang) * 160);
    ctx.lineTo(Math.cos(ang) * 510, Math.sin(ang) * 510);
    ctx.stroke();
  }
  ctx.restore();

  for (let i = 0; i < 140; i++) {
    const x = (i * 197) % canvas.width;
    const y = (i * 313) % canvas.height;
    const alpha = 0.08 + ((i % 5) * 0.04);
    ctx.fillStyle = `rgba(243, 217, 153, ${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, (i % 2) + 0.7, 0, Math.PI * 2);
    ctx.fill();
  }

  document.documentElement.style.setProperty(
    "--bg-astrolabio",
    `url("${canvas.toDataURL("image/png")}")`
  );
})();
