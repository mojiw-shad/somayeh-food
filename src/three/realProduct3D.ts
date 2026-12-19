import * as THREE from 'three';
import type { ProductItem, ProductShapeType } from '../data/products';

export interface BuiltRealProduct {
  id: string;
  product: ProductItem;
  root: THREE.Group;
  shadowPlane: THREE.Mesh;
  dispose: () => void;
}

interface RowProfile {
  yPx: number;
  leftX: number;
  rightX: number;
  centerX: number;
  halfWidth: number;
  leftRGB: [number, number, number];
  rightRGB: [number, number, number];
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

/**
 * Soft photographic contact shadow tailored proportionally to the container's actual base footprint
 * (no wide grey saucer under slender bottles).
 */
function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 256);

  const grad = ctx.createRadialGradient(128, 128, 6, 128, 128, 118);
  grad.addColorStop(0, 'rgba(30, 23, 16, 0.34)');
  grad.addColorStop(0.38, 'rgba(48, 37, 26, 0.16)');
  grad.addColorStop(0.72, 'rgba(75, 58, 40, 0.04)');
  grad.addColorStop(1, 'rgba(75, 58, 40, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function analyzeSilhouette(img: HTMLImageElement): {
  canvas: HTMLCanvasElement;
  rows: RowProfile[];
  topY: number;
  bottomY: number;
  avgCenterX: number;
} {
  const srcW = img.naturalWidth || 600;
  const srcH = img.naturalHeight || 600;
  const maxDim = 760;
  const scale = Math.min(1, maxDim / Math.max(srcW, srcH));
  const w = Math.max(120, Math.round(srcW * scale));
  const h = Math.max(120, Math.round(srcH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, w, h);

  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;

  // Flood-fill solid white matte corners if present
  const cornerIdx = [
    0,
    (w - 1) * 4,
    (h - 1) * w * 4,
    ((h - 1) * w + (w - 1)) * 4,
  ];
  const opaqueWhiteCorners = cornerIdx.every(
    (idx) => data[idx + 3] > 240 && data[idx] > 242 && data[idx + 1] > 242 && data[idx + 2] > 242
  );
    if (opaqueWhiteCorners) {
    const visited = new Uint8Array(w * h);
    const queue = new Int32Array(w * h);
    let head = 0;
    let tail = 0;
    const seeds = [0, w - 1, (h - 1) * w, h * w - 1];
    for (const s of seeds) {
      visited[s] = 1;
      queue[tail++] = s;
    }
    while (head < tail) {
      const idx = queue[head++];
      const p = idx * 4;
      if (data[p] > 236 && data[p + 1] > 236 && data[p + 2] > 236) {
        data[p + 3] = 0;
        const x = idx % w;
        const y = (idx - x) / w;
        if (x > 0 && !visited[idx - 1]) {
          visited[idx - 1] = 1;
          queue[tail++] = idx - 1;
        }
        if (x + 1 < w && !visited[idx + 1]) {
          visited[idx + 1] = 1;
          queue[tail++] = idx + 1;
        }
        if (y > 0 && !visited[idx - w]) {
          visited[idx - w] = 1;
          queue[tail++] = idx - w;
        }
        if (y + 1 < h && !visited[idx + w]) {
          visited[idx + w] = 1;
          queue[tail++] = idx + w;
        }
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }

  // Outer left/right scanline envelope (preserves internal cutouts like pouch hang-holes while ignoring 1-2px dust specks)
  const ALPHA_THRESH = 165;
  const rowBounds: Array<{ left: number; right: number } | null> = new Array(h).fill(null);

  for (let y = 0; y < h; y++) {
    let left = -1;
    let right = -1;
    for (let x = 0; x < w - 2; x++) {
      if (
        data[(y * w + x) * 4 + 3] > ALPHA_THRESH &&
        data[(y * w + x + 1) * 4 + 3] > ALPHA_THRESH &&
        data[(y * w + x + 2) * 4 + 3] > ALPHA_THRESH
      ) {
        left = x;
        break;
      }
    }
    if (left !== -1) {
      for (let x = w - 1; x >= left + 2; x--) {
        if (
          data[(y * w + x) * 4 + 3] > ALPHA_THRESH &&
          data[(y * w + x - 1) * 4 + 3] > ALPHA_THRESH &&
          data[(y * w + x - 2) * 4 + 3] > ALPHA_THRESH
        ) {
          right = x;
          break;
        }
      }
      if (right - left >= 16) {
        rowBounds[y] = { left, right };
      }
    }
  }

  let topY = 0;
  let bottomY = h - 1;
  while (topY < h && !rowBounds[topY]) topY++;
  while (bottomY > topY && !rowBounds[bottomY]) bottomY--;

  // Trim 1-degree tilted corner slivers or single crimp teeth (where width jumps >1.6x within 6px)
  for (let step = 0; step < 8 && topY + 6 < bottomY; step++) {
    const cur = rowBounds[topY];
    const below = rowBounds[topY + 6];
    if (cur && below && cur.right - cur.left < (below.right - below.left) * 0.65) {
      topY++;
    } else {
      break;
    }
  }
  for (let step = 0; step < 8 && bottomY - 6 > topY; step++) {
    const cur = rowBounds[bottomY];
    const above = rowBounds[bottomY - 6];
    if (cur && above && cur.right - cur.left < (above.right - above.left) * 0.65) {
      bottomY--;
    } else {
      break;
    }
  }

  if (bottomY - topY < 24) {
    topY = Math.floor(h * 0.05);
    bottomY = Math.floor(h * 0.95);
  }

  // Bleed nearest opaque neighbor RGB into semi-transparent/transparent pixels so UV filtering never shows black fringe,
  // while preserving alpha=0 for true die-cut holes (such as the Euro hang-hole on Kashkam snack pouches).
  for (let pass = 0; pass < 3; pass++) {
    for (let y = topY; y <= bottomY; y++) {
      for (let x = 1; x < w - 1; x++) {
        const p = (y * w + x) * 4;
        if (data[p + 3] < 220) {
          const leftP = p - 4;
          const rightP = p + 4;
          const upP = y > 0 ? p - w * 4 : p;
          const downP = y < h - 1 ? p + w * 4 : p;
          const donor =
            data[leftP + 3] >= 220
              ? leftP
              : data[rightP + 3] >= 220
                ? rightP
                : data[upP + 3] >= 220
                  ? upP
                  : data[downP + 3] >= 220
                    ? downP
                    : -1;
          if (donor !== -1) {
            data[p] = data[donor];
            data[p + 1] = data[donor + 1];
            data[p + 2] = data[donor + 2];
          }
        }
      }
    }
  }
  ctx.putImageData(imgData, 0, 0);

  const sampleCount = 72;
  const rawRows: RowProfile[] = [];
  let sumCenter = 0;

  for (let i = 0; i <= sampleCount; i++) {
    const yPx = Math.min(
      h - 1,
      Math.max(0, Math.round(topY + ((bottomY - topY) * i) / sampleCount))
    );
    let b = rowBounds[yPx];
    if (!b) {
      for (let offset = 1; offset < 12; offset++) {
        b = rowBounds[yPx - offset] || rowBounds[yPx + offset];
        if (b) break;
      }
    }
    const leftX = b ? b.left : Math.floor(w * 0.25);
    const rightX = b ? b.right : Math.floor(w * 0.75);
    const centerX = (leftX + rightX) * 0.5;
    const halfWidth = Math.max(8, (rightX - leftX) * 0.5);
    sumCenter += centerX;

    const sampleLeftX = Math.min(rightX, leftX + Math.min(8, Math.floor(halfWidth * 0.26)));
    const sampleRightX = Math.max(leftX, rightX - Math.min(8, Math.floor(halfWidth * 0.26)));

    const lIdx = (yPx * w + sampleLeftX) * 4;
    const rIdx = (yPx * w + sampleRightX) * 4;

    rawRows.push({
      yPx,
      leftX,
      rightX,
      centerX,
      halfWidth,
      leftRGB: [data[lIdx], data[lIdx + 1], data[lIdx + 2]],
      rightRGB: [data[rIdx], data[rIdx + 1], data[rIdx + 2]],
    });
  }

  const avgCenterX = sumCenter / rawRows.length;

  const rows = rawRows.map((row, idx) => {
    if (idx === 0 || idx === rawRows.length - 1) return row;
    const prev = rawRows[idx - 1];
    const next = rawRows[idx + 1];
    const smoothedHalf = prev.halfWidth * 0.15 + row.halfWidth * 0.7 + next.halfWidth * 0.15;
    return {
      ...row,
      halfWidth: smoothedHalf,
    };
  });

  return { canvas, rows, topY, bottomY, avgCenterX };
}

function createSeamlessBackTexture(
  product: ProductItem,
  frontCanvas: HTMLCanvasElement,
  w: number,
  h: number,
  rows: RowProfile[],
  topY: number,
  bottomY: number,
  avgCenterX: number,
  logoImage: HTMLImageElement | null,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const backCanvas = document.createElement('canvas');
  backCanvas.width = w;
  backCanvas.height = h;
  const ctx = backCanvas.getContext('2d', { willReadFrequently: true })!;
  ctx.clearRect(0, 0, w, h);

  for (let y = 0; y < h; y++) {
    const t = THREE.MathUtils.clamp((y - topY) / Math.max(1, bottomY - topY), 0, 1);
    const fIdx = t * (rows.length - 1);
    const i0 = Math.floor(fIdx);
    const i1 = Math.min(rows.length - 1, i0 + 1);
    const alpha = fIdx - i0;

    const r0 = rows[i0];
    const r1 = rows[i1];

    const lR = Math.round(THREE.MathUtils.lerp(r0.leftRGB[0], r1.leftRGB[0], alpha));
    const lG = Math.round(THREE.MathUtils.lerp(r0.leftRGB[1], r1.leftRGB[1], alpha));
    const lB = Math.round(THREE.MathUtils.lerp(r0.leftRGB[2], r1.leftRGB[2], alpha));

    const rR = Math.round(THREE.MathUtils.lerp(r0.rightRGB[0], r1.rightRGB[0], alpha));
    const rG = Math.round(THREE.MathUtils.lerp(r0.rightRGB[1], r1.rightRGB[1], alpha));
    const rB = Math.round(THREE.MathUtils.lerp(r0.rightRGB[2], r1.rightRGB[2], alpha));

    const mR = Math.min(255, Math.round((lR + rR) * 0.5 + 8));
    const mG = Math.min(255, Math.round((lG + rG) * 0.5 + 8));
    const mB = Math.min(255, Math.round((lB + rB) * 0.5 + 8));

    const lx = THREE.MathUtils.lerp(r0.leftX, r1.leftX, alpha) - 6;
    const rx = THREE.MathUtils.lerp(r0.rightX, r1.rightX, alpha) + 6;
    const grad = ctx.createLinearGradient(lx, 0, rx, 0);
    grad.addColorStop(0, `rgb(${rR},${rG},${rB})`);
    grad.addColorStop(0.5, `rgb(${mR},${mG},${mB})`);
    grad.addColorStop(1, `rgb(${lR},${lG},${lB})`);

    ctx.fillStyle = grad;
    ctx.fillRect(Math.max(0, lx), y, Math.min(w, rx - lx), 1);
  }

  const midRow = rows[Math.floor(rows.length * 0.58)];
  const panelW = Math.min(w * 0.46, midRow.halfWidth * 1.25);
  const panelH = (bottomY - topY) * 0.36;
  const cx = midRow.centerX;
  const cy = topY + (bottomY - topY) * 0.6;

  if (panelW > 70 && panelH > 90) {
    ctx.save();
    ctx.fillStyle = 'rgba(250, 247, 242, 0.94)';
    roundRect(ctx, cx - panelW * 0.5, cy - panelH * 0.5, panelW, panelH, 14);
    ctx.fill();

    ctx.strokeStyle = '#887050';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    if (logoImage) {
      const lw = Math.min(panelW * 0.66, 98);
      const lh = lw * (logoImage.naturalHeight / Math.max(1, logoImage.naturalWidth));
      ctx.drawImage(logoImage, cx - lw * 0.5, cy - panelH * 0.36, lw, lh);
    }

    ctx.fillStyle = '#221B14';
    ctx.textAlign = 'center';
    ctx.font = 'bold 16px "Vazirmatn", Tahoma, sans-serif';
    ctx.fillText(product.nameFa.slice(0, 28), cx, cy + 10);

    ctx.fillStyle = '#887050';
    ctx.font = '600 12px "Inter", sans-serif';
    ctx.fillText(`${product.weight} • EST. 1980`, cx, cy + 36);
    ctx.restore();
  }

  // Mirror any interior die-cut hole (e.g. pouch top hang-hole) onto back texture alpha so hole sees cleanly through
  if (product.shapeType === 'pouch') {
    const frontCtx = frontCanvas.getContext('2d');
    if (frontCtx) {
      const fData = frontCtx.getImageData(0, 0, w, h).data;
      const bImg = ctx.getImageData(0, 0, w, h);
      const bData = bImg.data;
      for (let y = topY; y <= topY + Math.floor((bottomY - topY) * 0.22); y++) {
        for (let x = 0; x < w; x++) {
          const mx = THREE.MathUtils.clamp(Math.round(2 * avgCenterX - x), 0, w - 1);
          const fAlpha = fData[(y * w + mx) * 4 + 3];
          if (fAlpha < 80) {
            bData[(y * w + x) * 4 + 3] = fAlpha;
          }
        }
      }
      ctx.putImageData(bImg, 0, 0);
    }
  }

  const tex = new THREE.CanvasTexture(backCanvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function crossSectionPoint(
  theta: number,
  rx: number,
  shape: ProductShapeType,
  tFromTop: number
): [number, number] {
  const cosT = Math.cos(theta);
  const sinT = Math.sin(theta);

  if (shape === 'square-bottle') {
    const bodyWeight = THREE.MathUtils.smoothstep(tFromTop, 0.16, 0.34);
    const p = THREE.MathUtils.lerp(2.0, 3.25, bodyWeight);
    const rz = rx * THREE.MathUtils.lerp(1.0, 0.92, bodyWeight);
    const sx = Math.sign(sinT) * Math.pow(Math.abs(sinT), 2 / p);
    const sz = Math.sign(cosT) * Math.pow(Math.abs(cosT), 2 / p);
    return [rx * sx, rz * sz];
  }

  if (shape === 'pouch') {
    // Realistic pillow-bag geometry: pinched flat at top & bottom heat-seals, plump in the middle
    const seal = Math.sin(THREE.MathUtils.clamp(tFromTop, 0, 1) * Math.PI);
    const pinch = 0.028 + 0.42 * Math.pow(seal, 0.65);
    return [rx * sinT, rx * pinch * cosT];
  }

  if (shape === 'box') {
    const p = 5.0;
    const rz = rx * 0.38;
    const sx = Math.sign(sinT) * Math.pow(Math.abs(sinT), 2 / p);
    const sz = Math.sign(cosT) * Math.pow(Math.abs(cosT), 2 / p);
    return [rx * sx, rz * sz];
  }

  return [rx * sinT, rx * cosT];
}

function buildHalfShellGeometry(
  rows: RowProfile[],
  thetaStart: number,
  thetaEnd: number,
  imgW: number,
  imgH: number,
  topY: number,
  bottomY: number,
  avgCenterX: number,
  shape: ProductShapeType,
  totalHeightWorld: number,
  mirrorU = false
): THREE.BufferGeometry {
  const heightPx = Math.max(1, bottomY - topY);
  const segR = 36;
  const rowCount = rows.length;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let r = 0; r < rowCount; r++) {
    const row = rows[r];
    const tFromTop = (row.yPx - topY) / heightPx;
    const yWorld = (0.5 - tFromTop) * totalHeightWorld;
    const rx = (row.halfWidth / heightPx) * totalHeightWorld;
    const xOffsetWorld = ((row.centerX - avgCenterX) / heightPx) * totalHeightWorld;
    const v = 1 - row.yPx / imgH;
    const safeHalfW = Math.max(4, row.halfWidth * 0.985 - 1);

    for (let c = 0; c <= segR; c++) {
      const theta = thetaStart + ((thetaEnd - thetaStart) * c) / segR;
      const [px, pz] = crossSectionPoint(theta, rx, shape, tFromTop);
      positions.push(px + xOffsetWorld, yWorld, pz);

      const xNorm = rx > 1e-4 ? px / rx : 0;
      const u = THREE.MathUtils.clamp(
        (row.centerX + (mirrorU ? -xNorm : xNorm) * safeHalfW) / imgW,
        0.004,
        0.996
      );
      uvs.push(u, v);
    }
  }

  const stride = segR + 1;
  for (let r = 0; r < rowCount - 1; r++) {
    for (let c = 0; c < segR; c++) {
      const a = r * stride + c;
      const b = a + 1;
      const d = (r + 1) * stride + c;
      const e = d + 1;
      indices.push(a, d, e);
      indices.push(a, e, b);
    }
  }

  const addCap = (row: RowProfile, sampleYOffset: number, flip: boolean) => {
    const tFromTop = (row.yPx - topY) / heightPx;
    const yWorld = (0.5 - tFromTop) * totalHeightWorld;
    const rx = (row.halfWidth / heightPx) * totalHeightWorld;
    const xOffsetWorld = ((row.centerX - avgCenterX) / heightPx) * totalHeightWorld;
    const sampleYPx = THREE.MathUtils.clamp(row.yPx + sampleYOffset, 0, imgH - 1);
    const v = 1 - sampleYPx / imgH;
    const safeHalfW = Math.max(4, row.halfWidth * 0.985 - 1);

    const centerIdx = positions.length / 3;
    positions.push(xOffsetWorld, yWorld, 0);
    uvs.push(row.centerX / imgW, v);

    for (let c = 0; c <= segR; c++) {
      const theta = thetaStart + ((thetaEnd - thetaStart) * c) / segR;
      const [px, pz] = crossSectionPoint(theta, rx, shape, tFromTop);
      positions.push(px + xOffsetWorld, yWorld, pz);
      const xNorm = rx > 1e-4 ? px / rx : 0;
      uvs.push(
        THREE.MathUtils.clamp(
          (row.centerX + (mirrorU ? -xNorm : xNorm) * safeHalfW) / imgW,
          0.004,
          0.996
        ),
        v
      );
    }
    for (let c = 0; c < segR; c++) {
      if (flip) {
        indices.push(centerIdx, centerIdx + 2 + c, centerIdx + 1 + c);
      } else {
        indices.push(centerIdx, centerIdx + 1 + c, centerIdx + 2 + c);
      }
    }
  };

  addCap(rows[0], 3, false);
  addCap(rows[rows.length - 1], -3, true);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Calibrated true-color material for photographed food packaging:
 * Zero milky environment veil, zero metallic desaturation, and subtle grazing specular sheen
 * so brand crimson (#E02020), deep emerald, ruby pomegranate, and creamy kashk stay 100% rich and vivid.
 */
function createPackagingMaterial(
  tex: THREE.Texture,
  shape: ProductShapeType
): THREE.MeshStandardMaterial {
  const isGlossy = shape === 'jar' || shape === 'square-bottle' || shape === 'round-bottle';
  return new THREE.MeshStandardMaterial({
    map: tex,
    roughness: isGlossy ? 0.36 : 0.62,
    metalness: 0.0,
    alphaTest: shape === 'pouch' ? 0.32 : 0,
  });
}

export async function buildRealProduct3D(
  product: ProductItem,
  maxAnisotropy: number,
  logoImage: HTMLImageElement | null
): Promise<BuiltRealProduct> {
  const img = await loadImage(product.image);
  const { canvas: frontCanvas, rows, topY, bottomY, avgCenterX } = analyzeSilhouette(img);
  const w = frontCanvas.width;
  const h = frontCanvas.height;

  const frontTex = new THREE.CanvasTexture(frontCanvas);
  frontTex.colorSpace = THREE.SRGBColorSpace;
  frontTex.anisotropy = Math.min(8, maxAnisotropy);
  frontTex.needsUpdate = true;

  const backTex = createSeamlessBackTexture(
    product,
    frontCanvas,
    w,
    h,
    rows,
    topY,
    bottomY,
    avgCenterX,
    logoImage,
    maxAnisotropy
  );

  const frontMat = createPackagingMaterial(frontTex, product.shapeType);
  const backMat = createPackagingMaterial(backTex, product.shapeType);

  const totalHeightWorld = 2.75;
  const heightPx = Math.max(1, bottomY - topY);
  const root = new THREE.Group();

  const frontGeo = buildHalfShellGeometry(
    rows,
    -Math.PI * 0.5,
    Math.PI * 0.5,
    w,
    h,
    topY,
    bottomY,
    avgCenterX,
    product.shapeType,
    totalHeightWorld,
    false
  );
  const backGeo = buildHalfShellGeometry(
    rows,
    Math.PI * 0.5,
    Math.PI * 1.5,
    w,
    h,
    topY,
    bottomY,
    avgCenterX,
    product.shapeType,
    totalHeightWorld,
    true
  );

  root.add(new THREE.Mesh(frontGeo, frontMat), new THREE.Mesh(backGeo, backMat));

  // Proportional contact shadow sized to the container's actual lower body width
  const lowerRows = rows.slice(Math.floor(rows.length * 0.72));
  const avgLowerHalfPx =
    lowerRows.reduce((acc, r) => acc + r.halfWidth, 0) / Math.max(1, lowerRows.length);
  const baseRadiusWorld = THREE.MathUtils.clamp(
    (avgLowerHalfPx / heightPx) * totalHeightWorld,
    0.26,
    0.95
  );
  const shadowWidth = baseRadiusWorld * 2.65;
  const shadowDepth =
    product.shapeType === 'pouch'
      ? shadowWidth * 0.52
      : product.shapeType === 'box'
        ? shadowWidth * 0.58
        : shadowWidth * 0.88;

  const shadowTex = createContactShadowTexture();
  const shadowGeo = new THREE.PlaneGeometry(shadowWidth, shadowDepth);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
  });
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.position.y = -totalHeightWorld * 0.5 - 0.035;
  root.add(shadowPlane);

  const disposables: Array<{ dispose: () => void }> = [
    frontTex,
    backTex,
    frontMat,
    backMat,
    frontGeo,
    backGeo,
    shadowTex,
    shadowGeo,
    shadowMat,
  ];

  return {
    id: product.id,
    product,
    root,
    shadowPlane,
    dispose() {
      disposables.forEach((d) => d.dispose());
    },
  };
}
