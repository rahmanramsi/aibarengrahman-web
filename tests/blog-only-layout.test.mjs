import { readFile } from "node:fs/promises";
import test from "node:test";
import assert from "node:assert/strict";

const readBuiltPage = (path) => readFile(new URL(path, import.meta.url), "utf8");

const oldPersonalSiteCopy = [
  "Tentang",
  "Layanan",
  "Pengalaman",
  "Kontak",
  "Konsultasi Gratis",
  "Konsultan &amp; Edukator AI",
];

const expectedPostTitles = [
  "Cara Mulai Karir di Bidang AI Tanpa Background Teknis",
  "5 Tools AI Gratis yang Wajib Dicoba di 2025",
  "AI untuk UMKM: Mulai dari Mana?",
];

test("home page is the selected personal reading-journal blog", async () => {
  const html = await readBuiltPage("../dist/index.html");

  assert.match(html, /Belajar AI Bareng Rahman/);
  assert.match(html, /Belajar AI bareng Rahman, satu tulisan tiap kali\./);
  assert.match(html, /Tempat saya berbagi cara memakai AI dengan bahasa yang dekat/);
  assert.match(html, /Catatan terbaru/);
  assert.match(html, /Arsip lengkap/);

  for (const title of expectedPostTitles) {
    assert.match(html, new RegExp(title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }

  for (const oldCopy of oldPersonalSiteCopy) {
    assert.doesNotMatch(html, new RegExp(oldCopy.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});

test("blog index uses the same selected blog-only brand", async () => {
  const html = await readBuiltPage("../dist/blog/index.html");

  assert.match(html, /Belajar AI Bareng Rahman/);
  assert.match(html, /Belajar AI bareng Rahman, satu tulisan tiap kali\./);

  for (const title of expectedPostTitles) {
    assert.match(html, new RegExp(title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }

  for (const oldCopy of oldPersonalSiteCopy) {
    assert.doesNotMatch(html, new RegExp(oldCopy.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});

const detailPages = [
  {
    path: "../dist/blog/cara-mulai-karir-ai/index.html",
    title: "Cara Mulai Karir di Bidang AI Tanpa Background Teknis",
    body: "Bidang AI bukan cuma untuk engineer.",
  },
  {
    path: "../dist/blog/5-tools-ai-gratis-2025/index.html",
    title: "5 Tools AI Gratis yang Wajib Dicoba di 2025",
    body: "Tools AI berbayar banyak sekali",
  },
  {
    path: "../dist/blog/ai-untuk-umkm/index.html",
    title: "AI untuk UMKM: Mulai dari Mana?",
    body: "Banyak pemilik UMKM yang penasaran dengan AI",
  },
];

test("blog post pages use a clean personal reading layout", async () => {
  for (const page of detailPages) {
    const html = await readBuiltPage(page.path);

    assert.match(html, /Belajar AI Bareng Rahman/);
    assert.match(html, /Catatan Rahman/);
    assert.match(html, /Kembali ke semua tulisan/);
    assert.match(html, new RegExp(page.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    assert.match(html, new RegExp(page.body.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    assert.doesNotMatch(html, /\/blog\/cover-[0-9]+\.svg/);

    for (const oldCopy of oldPersonalSiteCopy) {
      assert.doesNotMatch(html, new RegExp(oldCopy.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    }
  }
});
