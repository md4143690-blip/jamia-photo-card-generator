const canvas = document.getElementById('cardCanvas');
const ctx = canvas.getContext('2d', { alpha: false });
const photoInput = document.getElementById('photo');
const nameInput = document.getElementById('personName');
const titleInput = document.getElementById('personTitle');
const zoomInput = document.getElementById('zoom');
const horizontalInput = document.getElementById('horizontal');
const verticalInput = document.getElementById('vertical');
const nameSizeInput = document.getElementById('nameSize');
const titleSizeInput = document.getElementById('titleSize');
const statusEl = document.getElementById('status');
const uploadTitle = document.getElementById('uploadTitle');
const uploadHint = document.getElementById('uploadHint');

const template = new Image();
template.src = 'assets/template.webp';
let uploadedPhoto = null;
let photoReady = false;
let fontsReady = false;

// Calibrated to the supplied blank template (1370 × 1536).
// Keep these coordinates proportional if the template resolution changes.
const BASE = { w: 1370, h: 1536 };
const layout = {
  photo: { x: 99, y: 510, w: 400, h: 490, inset: 10 },
  name: { x: 99, baseline: 1090, maxWidth: 870, size: 78, color: '#e65b28' },
  title: { x: 99, baseline: 1158, maxWidth: 870, size: 43, color: '#171b19' }
};

function setStatus(message, error = false) {
  statusEl.textContent = message;
  statusEl.classList.toggle('error', error);
}

function drawCoverImage(image, box, zoom, shiftX, shiftY) {
  const scale = Math.max(box.w / image.width, box.h / image.height) * zoom;
  const sourceW = box.w / scale;
  const sourceH = box.h / scale;
  const freeX = Math.max(0, image.width - sourceW);
  const freeY = Math.max(0, image.height - sourceH);
  const sourceX = freeX / 2 + (shiftX / 100) * freeX / 2;
  const sourceY = freeY / 2 + (shiftY / 100) * freeY / 2;
  ctx.save();
  ctx.beginPath();
  ctx.rect(box.x, box.y, box.w, box.h);
  ctx.clip();
  ctx.drawImage(image,
    Math.max(0, Math.min(freeX, sourceX)),
    Math.max(0, Math.min(freeY, sourceY)),
    sourceW, sourceH,
    box.x, box.y, box.w, box.h);
  ctx.restore();
}

function fitFont(text, family, maxWidth, preferredSize, weight = '700') {
  let size = preferredSize;
  while (size > 22) {
    ctx.font = `${weight} ${size}px "${family}"`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 1;
  }
  return size;
}

function drawText(text, config, family, weight, wanted, baseline) {
  if (!text) return wanted;
  const size = fitFont(text, family, config.maxWidth, wanted, weight);
  ctx.font = `${weight} ${size}px "${family}"`;
  ctx.fillStyle = config.color;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  // Shift by the first glyph's side-bearing so the visible ink starts at the frame edge.
  const bearing = ctx.measureText(text).actualBoundingBoxLeft || 0;
  ctx.fillText(text, config.x + bearing, baseline, config.maxWidth);
  return size;
}

function drawCard() {
  if (!template.complete || !template.naturalWidth) return;
  const width = template.naturalWidth;
  const height = template.naturalHeight;
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const sx = width / BASE.w;
  const sy = height / BASE.h;
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(template, 0, 0, width, height);

  if (uploadedPhoto && photoReady) {
    const p = layout.photo;
    drawCoverImage(uploadedPhoto, {
      x: (p.x + p.inset) * sx,
      y: (p.y + p.inset) * sy,
      w: (p.w - p.inset * 2) * sx,
      h: (p.h - p.inset * 2) * sy
    }, Number(zoomInput.value), Number(horizontalInput.value), Number(verticalInput.value));
  }

  ctx.save();
  ctx.scale(sx, sy);
  // Name and title start on the exact same vertical guide as the photo frame's left edge (x=99).
  // Font glyphs may have their own natural side-bearing; the Canvas anchor is identical for both lines.
  const nameSize = Number(nameSizeInput.value);
  const titleSize = Number(titleSizeInput.value);
  // Move the title down as fonts grow, so the two lines do not collide.
  const titleBaseline = layout.title.baseline
    + Math.max(0, nameSize - layout.name.size) * 0.3
    + Math.max(0, titleSize - layout.title.size) * 0.9;
  const usedName = drawText(nameInput.value.trim(), layout.name, 'Nill Jannati Matra Bold', '700', nameSize, layout.name.baseline);
  const usedTitle = drawText(titleInput.value.trim(), layout.title, 'SutonnyMJ', '400', titleSize, titleBaseline);
  ctx.restore();

  // Long text is auto-shrunk to stay on the card; show the size actually used.
  const label = (wanted, used) => used < wanted ? `${wanted} (জায়গা অনুযায়ী ${used})` : `${wanted}`;
  document.getElementById('nameSizeValue').value = label(nameSize, usedName);
  document.getElementById('titleSizeValue').value = label(titleSize, usedTitle);
  document.getElementById('zoomValue').value = `${Math.round(Number(zoomInput.value) * 100)}%`;
  document.getElementById('horizontalValue').value = horizontalInput.value;
  document.getElementById('verticalValue').value = verticalInput.value;
}

function loadPhoto(file) {
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    setStatus('JPG, PNG অথবা WebP ছবি নির্বাচন করুন।', true);
    return;
  }
  if (file.size > 15 * 1024 * 1024) {
    setStatus('ছবির সাইজ ১৫ MB-এর কম হতে হবে।', true);
    return;
  }
  const url = URL.createObjectURL(file);
  const image = new Image();
  image.onload = () => {
    uploadedPhoto = image;
    photoReady = true;
    URL.revokeObjectURL(url);
    uploadTitle.textContent = file.name.length > 28 ? `${file.name.slice(0, 25)}…` : file.name;
    uploadHint.textContent = `${image.naturalWidth} × ${image.naturalHeight} px · ছবি যুক্ত হয়েছে`;
    setStatus('ছবি যুক্ত হয়েছে। জুম ও অবস্থান ঠিক করে প্রিভিউ দেখুন।');
    drawCard();
  };
  image.onerror = () => {
    URL.revokeObjectURL(url);
    setStatus('ছবিটি খোলা যায়নি। অন্য একটি ছবি নির্বাচন করুন।', true);
  };
  image.src = url;
}

photoInput.addEventListener('change', event => loadPhoto(event.target.files?.[0]));
let frame = 0;
function scheduleDraw() {
  if (!frame) frame = requestAnimationFrame(() => { frame = 0; drawCard(); });
}
[nameInput, titleInput, nameSizeInput, titleSizeInput, zoomInput, horizontalInput, verticalInput].forEach(input => {
  input.addEventListener('input', scheduleDraw);
});

document.getElementById('downloadBtn').addEventListener('click', async () => {
  if (!photoReady) {
    setStatus('PNG ডাউনলোডের আগে আপনার ছবি আপলোড করুন।', true);
    photoInput.click();
    return;
  }
  if (document.fonts?.ready) await document.fonts.ready;
  drawCard();
  canvas.toBlob(blob => {
    if (!blob) {
      setStatus('PNG তৈরি করা যায়নি। আবার চেষ্টা করুন।', true);
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'jamia-photo-card.png';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    setStatus('আপনার PNG ফটোকার্ড ডাউনলোড হয়েছে।');
  }, 'image/png');
});

document.getElementById('resetBtn').addEventListener('click', () => {
  photoInput.value = '';
  uploadedPhoto = null;
  photoReady = false;
  nameInput.value = '';
  titleInput.value = '';
  nameSizeInput.value = nameSizeInput.defaultValue;
  titleSizeInput.value = titleSizeInput.defaultValue;
  zoomInput.value = '1';
  horizontalInput.value = '0';
  verticalInput.value = '0';
  uploadTitle.textContent = 'আপনার ছবি আপলোড করুন';
  uploadHint.textContent = 'JPG, PNG অথবা WebP · সর্বোচ্চ ১৫ MB';
  setStatus('ফর্ম রিসেট হয়েছে। নতুন ছবি নির্বাচন করুন।');
  drawCard();
});

async function initialize() {
  try {
    if (document.fonts?.load) {
      const results = await Promise.all([
        document.fonts.load('700 48px "Nill Jannati Matra Bold"'),
        document.fonts.load('400 32px "SutonnyMJ"')
      ]);
      fontsReady = results.every(list => list.length > 0);
    }
  } catch (_) { fontsReady = false; }
  drawCard();
  if (!fontsReady) {
    setStatus('নির্দিষ্ট ফন্ট ফাইল পাওয়া যায়নি বা লোড হয়নি। assets/fonts ফোল্ডারে দুটি TTF ফন্ট যোগ করুন।', true);
  }
}

template.onload = initialize;
template.onerror = () => setStatus('মূল টেমপ্লেট লোড হয়নি। assets/template.webp ফাইলটি পরীক্ষা করুন।', true);
