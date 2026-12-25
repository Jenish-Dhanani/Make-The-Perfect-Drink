import * as THREE from 'three';

export interface ChapterTheme {
  wall: string;
  glow: string;
  accents: readonly string[];
  table: string;
  map: [string, string];
  motif: 'shelf' | 'beach' | 'garden' | 'peaks' | 'neon';
}
/** One look per chapter: used by the 3D backdrop, the table tint and the level map. */
export const THEMES: readonly ChapterTheme[] = [
  { wall: '#ffd9a0', glow: '#fff3cf', accents: ['#ff8a5c', '#5cc4b0', '#ffc93c', '#f26d7d'], table: '#ffffff', map: ['#ffd27a', '#ff9f6b'], motif: 'shelf' },
  { wall: '#ffb7a8', glow: '#ffe9d6', accents: ['#e4572e', '#7bc67b', '#ffd166', '#b56bd6'], table: '#fff1e6', map: ['#ff9f8f', '#f2668b'], motif: 'shelf' },
  { wall: '#8fd3c4', glow: '#e9fff4', accents: ['#ff9f43', '#3aa6b9', '#ffe066', '#ee6c7b'], table: '#ffffff', map: ['#6fd0bb', '#2f9fa8'], motif: 'shelf' },
  { wall: '#b9a4ee', glow: '#fbe9ff', accents: ['#ff7eb6', '#64b5f6', '#ffd54f', '#81c995'], table: '#fff0ea', map: ['#b193f2', '#7a5fd6'], motif: 'shelf' },
  { wall: '#7fd6f7', glow: '#fff6c9', accents: ['#ffd23f', '#ff8c42', '#3bb273', '#ffffff'], table: '#fff3d6', map: ['#5fcbf2', '#ffd36b'], motif: 'beach' },
  { wall: '#bfe89a', glow: '#fffbe0', accents: ['#e63e6d', '#7b4fb5', '#ff9ec4', '#4f9d3a'], table: '#ffeedd', map: ['#a5dc7a', '#e6709d'], motif: 'garden' },
  { wall: '#a9d8ff', glow: '#ffffff', accents: ['#5a8ee6', '#ffffff', '#8fb8ff', '#d5ecff'], table: '#f2ecee', map: ['#8cc8ff', '#5b83e0'], motif: 'peaks' },
  { wall: '#5b3f9e', glow: '#ff8fd0', accents: ['#ff4fa3', '#37e0d8', '#ffd84d', '#9b6bff'], table: '#e6cfe0', map: ['#7a4fd0', '#e0489a'], motif: 'neon' },
  { wall: '#8c3b4f', glow: '#ffd98a', accents: ['#ffcf56', '#d9566b', '#7c4fc4', '#ffe9b8'], table: '#f2d6c8', map: ['#b8475f', '#6b3fa0'], motif: 'shelf' },
];
export const themeFor = (chapterIndex: number): ChapterTheme => THEMES[(chapterIndex - 1) % THEMES.length];

function rand(seed: number): () => number {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

/** Paints small, then enlarges in steps: a soft out-of-focus look without canvas blur (which Safari lacks). */
function paint(t: ChapterTheme, seed: number): HTMLCanvasElement {
  const W = 128;
  const H = 64;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const x = c.getContext('2d')!;
  const r = rand(seed * 977 + 13);
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, t.wall);
  g.addColorStop(1, t.glow);
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  const dot = (px: number, py: number, rad: number, col: string, a = 1): void => {
    x.globalAlpha = a;
    x.fillStyle = col;
    x.beginPath();
    x.arc(px, py, rad, 0, 7);
    x.fill();
    x.globalAlpha = 1;
  };
  const pick = (): string => t.accents[Math.floor(r() * t.accents.length)];
  if (t.motif === 'shelf') {
    for (const [wx, ww] of [[8, 26], [94, 26]]) {
      x.fillStyle = t.glow;
      x.fillRect(wx, 6, ww, 40);
      x.fillStyle = '#ffffff';
      x.globalAlpha = 0.75;
      x.fillRect(wx + 2, 8, ww / 2 - 3, 36);
      x.fillRect(wx + ww / 2 + 1, 8, ww / 2 - 3, 36);
      x.globalAlpha = 1;
    }
    for (const sy of [24, 44]) {
      x.fillStyle = '#8a5a3a';
      x.fillRect(40, sy, 48, 2);
      for (let px = 42; px < 84; ) {
        const w = 3 + r() * 3;
        const h = 6 + r() * 8;
        x.fillStyle = pick();
        x.fillRect(px, sy - h, w, h);
        x.fillRect(px + w * 0.3, sy - h - 3, w * 0.4, 3);
        px += w + 1.5 + r() * 2;
      }
    }
    for (const px of [38, 64, 90]) {
      dot(px, 6, 6, '#fff6d8', 0.45);
      dot(px, 6, 3, '#ffffff', 0.95);
    }
  } else if (t.motif === 'beach') {
    dot(98, 16, 14, '#fff7cf', 0.6);
    dot(98, 16, 8, '#ffffff', 0.95);
    x.fillStyle = '#38b6d8';
    x.fillRect(0, 38, W, 14);
    x.fillStyle = '#ffe6a8';
    x.fillRect(0, 50, W, 14);
    for (const px of [16, 34, 112]) {
      x.fillStyle = '#9b6b3f';
      x.fillRect(px, 22, 3, 32);
      for (let i = 0; i < 6; i++) dot(px + Math.cos(i) * 8, 20 + Math.sin(i) * 4, 5, '#3bb273', 0.9);
    }
  } else if (t.motif === 'garden') {
    for (let i = 0; i < 46; i++) dot(r() * W, 26 + r() * 38, 4 + r() * 6, i % 3 ? '#6fbf52' : '#4f9d3a', 0.8);
    for (let i = 0; i < 40; i++) dot(r() * W, 24 + r() * 36, 1.5 + r() * 2, pick());
  } else if (t.motif === 'peaks') {
    for (const [px, h, col] of [[24, 40, '#7fa9e8'], [70, 50, '#94baf0'], [110, 38, '#7fa9e8']] as const) {
      x.fillStyle = col;
      x.beginPath();
      x.moveTo(px - 34, 64);
      x.lineTo(px, 64 - h);
      x.lineTo(px + 34, 64);
      x.fill();
      x.fillStyle = '#ffffff';
      x.beginPath();
      x.moveTo(px - 11, 64 - h * 0.68);
      x.lineTo(px, 64 - h);
      x.lineTo(px + 11, 64 - h * 0.68);
      x.fill();
    }
    for (let i = 0; i < 30; i++) dot(r() * W, r() * 50, 0.8 + r(), '#ffffff', 0.9);
  } else {
    for (let i = 0; i < 14; i++) {
      x.fillStyle = pick();
      x.globalAlpha = 0.85;
      if (i % 2) x.fillRect(r() * W, 6 + r() * 40, 10 + r() * 12, 2);
      else x.fillRect(r() * W, 6 + r() * 30, 2, 10 + r() * 12);
      x.globalAlpha = 1;
    }
    for (let i = 0; i < 18; i++) dot(r() * W, r() * 50, 2 + r() * 5, pick(), 0.35);
  }
  for (let i = 0; i < 12; i++) dot(r() * W, r() * 44, 3 + r() * 6, '#ffffff', 0.1);
  let cur = c;
  for (let s = 2; s <= 4; s *= 2) {
    const n = document.createElement('canvas');
    n.width = W * s;
    n.height = H * s;
    const nx = n.getContext('2d')!;
    nx.imageSmoothingEnabled = true;
    nx.imageSmoothingQuality = 'high';
    // Four offset passes average out the bilinear grid
    [[0, 0], [2, 0], [0, 2], [2, 2]].forEach(([ox, oy], i) => {
      nx.globalAlpha = 1 / (i + 1);
      nx.drawImage(cur, ox - 2, oy - 2, n.width + 2, n.height + 2);
    });
    cur = n;
  }
  return cur;
}

/** Soft painted room behind the table. One quad, one small texture, no per-frame work. */
export class Backdrop {
  readonly mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  private index = -1;
  constructor() {
    this.mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(44, 11),
      new THREE.MeshBasicMaterial({ fog: false, toneMapped: false })
    );
    this.mesh.position.set(0, 2.9, -9);
    this.mesh.renderOrder = -1;
  }
  setChapter(chapterIndex: number): boolean {
    if (this.index === chapterIndex) return false;
    this.index = chapterIndex;
    const tex = new THREE.CanvasTexture(paint(themeFor(chapterIndex), chapterIndex));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.MirroredRepeatWrapping; // mirrored tiles join without a seam
    tex.repeat.x = 3;
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    this.mesh.material.map?.dispose();
    this.mesh.material.map = tex;
    this.mesh.material.needsUpdate = true;
    return true;
  }
  setMood(golden: number, night: number): void {
    this.mesh.material.color.setRGB(1, 1 - golden * 0.14, 1 - golden * 0.3).multiplyScalar(1 - night * 0.975);
  }
  dispose(): void {
    this.mesh.geometry.dispose();
    this.mesh.material.map?.dispose();
    this.mesh.material.dispose();
  }
}
