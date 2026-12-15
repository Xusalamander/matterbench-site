(() => {
  "use strict";
  const KEY = "mb.lang", LANGS = ["en", "zh"];
  const TITLE = {
    en: "MatterBench · Turn your idea to desktop",
    zh: "MatterBench · 让创造无黑盒",
  };
  const DESC = {
    en: "MatterBench by OriginFab: describe what you want, let AI plan the pattern and parts, then build it from real beads, rods and clips, and make it glow and turn.",
    zh: "MatterBench 是 OriginFab 正在开发的 AI 辅助桌面创作系统:说出想法,AI 给出图案和零件,用真实的拼豆、圆棒和卡扣搭出来,让它亮起来、转起来。",
  };
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = (v) => { try { localStorage.setItem(KEY, v); } catch { /* private mode */ } };
  const fromUrl = new URLSearchParams(location.search).get("lang");
  let lang = LANGS.includes(fromUrl) ? fromUrl : LANGS.includes(read()) ? read() : "en";

  function apply(next) {
    lang = next;
    const root = document.documentElement;
    root.dataset.lang = lang;
    root.lang = lang === "zh" ? "zh-CN" : "en";
    // A page can carry its own title/description: <html data-title-en data-title-zh data-desc-en data-desc-zh>.
    const suf = lang === "zh" ? "Zh" : "En";
    document.title = root.dataset["title" + suf] || TITLE[lang];
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = root.dataset["desc" + suf] || DESC[lang];
    window.dispatchEvent(new CustomEvent("mb:lang", { detail: lang }));
  }
  window.MBLang = { get: () => lang, set: (v) => { if (LANGS.includes(v) && v !== lang) { save(v); apply(v); } } };
  apply(lang);

  document.addEventListener("DOMContentLoaded", () => {
    apply(lang);
    document.querySelectorAll("[data-lang-toggle]").forEach((b) => b.addEventListener("click", () => window.MBLang.set(lang === "en" ? "zh" : "en")));
  });
})();
