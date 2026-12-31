const canvas = document.getElementById("cardCanvas");
const ctx = canvas.getContext("2d");
const photoInput = document.getElementById("photo");
const nameInput = document.getElementById("personName");
const titleInput = document.getElementById("personTitle");
const zoomInput = document.getElementById("zoom");
const verticalInput = document.getElementById("vertical");
const statusEl = document.getElementById("status");
const downloadBtn = document.getElementById("downloadBtn");

const template = new Image();
template.src = "assets/template.png";
let uploadedPhoto = null;
let photoReady = false;

// Coordinates are calibrated to the supplied blank template (1370 × 1536).
const photoBox = { x: 99, y: 510, w: 400, h: 490 };

function drawCoverImage(image, x, y, w, h, zoom = 1, yShift = 0) {
  const scale = Math.max(w / image.width, h / image.height) * zoom;
  const sw = w / scale, sh = h / scale;
  const sx = (image.width - sw) / 2;
  const sy = (image.height - sh) / 2 - (yShift / 100) * (image.height - sh) / 2;
  ctx.drawImage(image, Math.max(0, sx), Math.max(0, Math.min(image.height - sh, sy)), sw, sh, x, y, w, h);
}

function fitText(text, fontFamily, maxWidth, startSize, weight = "700") {
  let size = startSize;
  do {
    ctx.font = `${weight} ${size}px "${fontFamily}"`;
    if (ctx.measureText(text).width <= maxWidth || size <= 24) break;
    size -= 2;
  } while (size > 20);
  return size;
}

function drawCard() {
  if (!template.complete || !template.naturalWidth) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(template, 0, 0, canvas.width, canvas.height);

  if (uploadedPhoto && photoReady) {
    // Leave the original dashed frame visible by placing the photo just inside it.
    drawCoverImage(uploadedPhoto, photoBox.x + 10, photoBox.y + 10,
      photoBox.w - 20, photoBox.h - 20, Number(zoomInput.value), Number(verticalInput.value));
  }

  const name = nameInput.value.trim();
  const title = titleInput.value.trim();

  // Text placement follows the supplied filled-card example.
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#e65b28";
  const nameFont = "Nill Jannati Matra Bold";
  const nameSize = fitText(name, nameFont, 790, 78);
  ctx.font = `700 ${nameSize}px "${nameFont}"`;
  ctx.fillText(name, 130, 1090, 790);

  ctx.fillStyle = "#171b19";
  const titleFont = "SutonnyMJ";
  const titleSize = fitText(title, titleFont, 790, 43, "400");
  ctx.font = `400 ${titleSize}px "${titleFont}"`;
  ctx.fillText(title, 132, 1158, 790);
}

function loadPhoto(file) {
  if (!file) { uploadedPhoto = null; photoReady = false; drawCard(); return; }
  if (!file.type.startsWith("image/")) {
    statusEl.textContent = "অনুগ্রহ করে JPG, PNG অথবা WebP ছবি নির্বাচন করুন।";
    return;
  }
  const url = URL.createObjectURL(file);
  const image = new Image();
  image.onload = () => {
    uploadedPhoto = image;
    photoReady = true;
    URL.revokeObjectURL(url);
    statusEl.textContent = "ছবি যুক্ত হয়েছে। প্রিভিউ দেখে প্রয়োজনে জুম/অবস্থান ঠিক করুন।";
    drawCard();
  };
  image.onerror = () => {
    statusEl.textContent = "ছবিটি খোলা যায়নি। অন্য ছবি চেষ্টা করুন।";
    URL.revokeObjectURL(url);
  };
  image.src = url;
}

photoInput.addEventListener("change", e => loadPhoto(e.target.files[0]));
[nameInput, titleInput, zoomInput, verticalInput].forEach(el =>
  el.addEventListener("input", drawCard)
);

downloadBtn.addEventListener("click", async () => {
  if (!uploadedPhoto || !photoReady) {
    statusEl.textContent = "প্রথমে আপনার ছবি আপলোড করুন।";
    photoInput.focus();
    return;
  }
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  drawCard();
  const link = document.createElement("a");
  link.download = "jamia-photo-card.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
  statusEl.textContent = "PNG ফটোকার্ড ডাউনলোড শুরু হয়েছে।";
});

document.getElementById("cardForm").addEventListener("reset", () => {
  setTimeout(() => {
    photoInput.value = "";
    uploadedPhoto = null;
    photoReady = false;
    zoomInput.value = "1";
    verticalInput.value = "0";
    statusEl.textContent = "ছবি আপলোড করে প্রিভিউ দেখুন।";
    drawCard();
  }, 0);
});

template.onload = drawCard;
template.onerror = () => statusEl.textContent = "টেমপ্লেট লোড হয়নি। assets/template.png ফাইলটি পরীক্ষা করুন।";
