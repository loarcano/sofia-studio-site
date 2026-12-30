#!/usr/bin/env python3
"""Generate multilingual static pages for SOFIA STUDIO from i18n/source-es.html.

Languages: es (root), en, ru, zh, pt, fr, de, ar (RTL), id, th.
Each language gets its own index.html with translated static text and JS
strings, a language switcher, canonical + hreflang alternates, plus
sitemap.xml and robots.txt at the root.
"""
import json
import os
import re
import urllib.parse

BASE = "https://sofiastudio.agency"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
I18N = os.path.join(ROOT, "i18n")

LANGS = [
    ("es", "ES · Español", "es_MX"),
    ("en", "EN · English", "en_US"),
    ("ru", "RU · Русский", "ru_RU"),
    ("zh", "ZH · 中文", "zh_CN"),
    ("pt", "PT · Português", "pt_BR"),
    ("fr", "FR · Français", "fr_FR"),
    ("de", "DE · Deutsch", "de_DE"),
    ("ar", "AR · العربية", "ar_EG"),
    ("id", "ID · Indonesia", "id_ID"),
    ("th", "TH · ไทย", "th_TH"),
]

WA_TEXTS = [
    "Hola, SOFIA STUDIO. Quiero información para mi negocio.",
    "Hola, SOFIA STUDIO. Quiero una aplicación para mi negocio.",
    "Hola, SOFIA STUDIO. Vi los ejemplos y quiero uno para mi negocio.",
    "Hola, SOFIA STUDIO. Quiero mi demo gratis para mi negocio.",
]

SWITCHER_CSS = """
.lang-switch{flex:none;background:#101013;color:#f4efe6;border:1px solid #3a362c;border-radius:0;
  font:inherit;font-weight:700;font-size:.85rem;min-height:44px;padding:8px 6px;cursor:pointer;max-width:118px}
.lang-switch:focus{outline:2px solid #c6a15b;outline-offset:2px}
[dir="rtl"] .reel-wheel{direction:ltr}
[dir="rtl"] .eyebrow::before{margin-right:0;margin-left:11px}
@media (max-width:560px){.lang-switch{width:66px;max-width:66px;font-size:.8rem;padding:8px 2px}.nav{gap:10px}}
.logo b,.logo small{white-space:nowrap}
"""


# Auto-language: on the root only, send the visitor to the version matching
# their browser language (navigator.languages). A manual choice in the
# language switcher is stored and always wins over auto-detection.
# Query string and hash (#demos, ?ref=...) are preserved. Language pages
# never redirect, so no loops; known bots stay on the root for SEO.
AUTO_LANG_SCRIPT = """<script>
(function(){try{
var KEY='sofia_lang_choice',SUPPORTED={es:1,en:1,ru:1,zh:1,pt:1,fr:1,de:1,ar:1,id:1,th:1};
window.sofiaChooseLang=function(path){
  try{var code=path==='/'?'es':path.replace(/\\//g,'');
  if(SUPPORTED[code])localStorage.setItem(KEY,code);}catch(e){}
  location.href=path+location.search+location.hash;
};
if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
if(/bot|crawl|spider|slurp|bingpreview|facebookexternalhit|whatsapp|telegram/i.test(navigator.userAgent||''))return;
var saved=null;try{saved=localStorage.getItem(KEY);}catch(e){}
var target=null;
if(saved&&SUPPORTED[saved]){target=saved;}
else{
  var langs=(navigator.languages&&navigator.languages.length)?navigator.languages:[navigator.language||''];
  for(var i=0;i<langs.length;i++){
    var code=String(langs[i]||'').toLowerCase().split('-')[0];
    if(SUPPORTED[code]){target=code;break;}
  }
}
if(target&&target!=='es')location.replace('/'+target+'/'+location.search+location.hash);
}catch(e){}})();
</script>"""


def url_for(code):
    return BASE + "/" if code == "es" else f"{BASE}/{code}/"


def hreflang_block(code, locale):
    lines = [f'<link rel="canonical" href="{url_for(code)}">']
    for c, _label, _loc in LANGS:
        lines.append(f'<link rel="alternate" hreflang="{c}" href="{url_for(c)}">')
    lines.append(f'<link rel="alternate" hreflang="x-default" href="{BASE}/">')
    lines.append(f'<meta property="og:locale" content="{locale}">')
    lines.append(f'<meta property="og:url" content="{url_for(code)}">')
    return "\n".join(lines)


def switcher(code, aria_label):
    opts = []
    for c, label, _loc in LANGS:
        path = "/" if c == "es" else f"/{c}/"
        sel = " selected" if c == code else ""
        opts.append(f'<option value="{path}"{sel}>{label}</option>')
    return (
        f'<select class="lang-switch" aria-label="{aria_label}" '
        f'onchange="if(this.value)(window.sofiaChooseLang?sofiaChooseLang(this.value):location.href=this.value)">'
        + "".join(opts)
        + "</select>"
    )


def build(code, label, locale, source, dictionary):
    html = source
    if dictionary:
        # Protect JS identifiers that coincide with translatable words.
        html = re.sub(r"\banticipo(?=\s*:)", "\x00ANTICIPO\x00", html)
        html = re.sub(r"\.anticipo\b", ".\x00ANTICIPO\x00", html)
        html = re.sub(r"\bdesde(?=\s*:)", "\x00DESDE\x00", html)
        html = re.sub(r"\.desde\b", ".\x00DESDE\x00", html)
        # Longest keys first so full sentences win over fragments.
        for key in sorted(dictionary, key=len, reverse=True):
            val = dictionary[key]
            if not val or val == key:
                continue
            val = val.replace('"', "”").replace("'", "’").replace("\\", "")
            html = html.replace(key, val)
        html = html.replace("\x00ANTICIPO\x00", "anticipo")
        html = html.replace("\x00DESDE\x00", "desde")
        # WhatsApp prefilled texts (URL-encoded in hrefs)
        for es_text in WA_TEXTS:
            translated = dictionary.get(es_text, es_text)
            html = html.replace(
                urllib.parse.quote(es_text),
                urllib.parse.quote(translated),
            )
    # Absolute asset paths so /en/ etc. resolve demos and hero image.
    html = html.replace('src="demos/', 'src="/demos/')
    html = html.replace('src="sofia-hero-desk-ring-v4.jpg"', 'src="/sofia-hero-desk-ring-v4.jpg"')
    # html lang / dir
    if code == "ar":
        html = html.replace('<html lang="es">', '<html lang="ar" dir="rtl">')
    else:
        html = html.replace('<html lang="es">', f'<html lang="{code}">')
    # Fonts for Arabic / Thai / Chinese scripts
    html = html.replace(
        "family=Manrope:wght@400;500;600;700;800&display=swap",
        "family=Manrope:wght@400;500;600;700;800"
        "&family=Noto+Sans+Arabic:wght@400;700"
        "&family=Noto+Sans+Thai:wght@400;700"
        "&family=Noto+Sans+SC:wght@400;700&display=swap",
    )
    html = html.replace(
        'font-family:"Manrope",system-ui,sans-serif',
        'font-family:"Manrope","Noto Sans Arabic","Noto Sans Thai","Noto Sans SC",system-ui,sans-serif',
    )
    # SEO head block after meta description
    html = re.sub(
        r'(<meta name="description"[^>]*>)',
        r"\1\n" + hreflang_block(code, locale),
        html,
        count=1,
    )
    # Auto-language script right after charset, before first paint
    html = re.sub(
        r'(<meta charset="utf-8">)',
        r"\1\n" + AUTO_LANG_SCRIPT,
        html,
        count=1,
    )
    # Switcher CSS + element before burger button
    html = html.replace("</head>", f"<style>{SWITCHER_CSS}</style>\n</head>", 1)
    aria = (dictionary or {}).get("Idioma", "Idioma")
    html = html.replace(
        '<button class="burger"',
        switcher(code, aria) + '\n    <button class="burger"',
        1,
    )
    return html


def main():
    with open(os.path.join(I18N, "source-es.html"), encoding="utf-8") as f:
        source = f.read()
    for code, label, locale in LANGS:
        dictionary = None
        if code != "es":
            with open(os.path.join(I18N, f"{code}.json"), encoding="utf-8") as f:
                dictionary = json.load(f)
        html = build(code, label, locale, source, dictionary)
        if code == "es":
            out = os.path.join(ROOT, "index.html")
        else:
            os.makedirs(os.path.join(ROOT, code), exist_ok=True)
            out = os.path.join(ROOT, code, "index.html")
        with open(out, "w", encoding="utf-8") as f:
            f.write(html)
        print(code, len(html.encode("utf-8")), out)
    # sitemap.xml with alternates
    alts = "".join(
        f'<xhtml:link rel="alternate" hreflang="{c}" href="{url_for(c)}"/>'
        for c, _l, _loc in LANGS
    ) + f'<xhtml:link rel="alternate" hreflang="x-default" href="{BASE}/"/>'
    urls = "".join(
        f"<url><loc>{url_for(c)}</loc>{alts}</url>" for c, _l, _loc in LANGS
    )
    sitemap = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
        'xmlns:xhtml="http://www.w3.org/1999/xhtml">'
        + urls
        + "</urlset>\n"
    )
    with open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8") as f:
        f.write(sitemap)
    with open(os.path.join(ROOT, "robots.txt"), "w", encoding="utf-8") as f:
        f.write(f"User-agent: *\nAllow: /\nSitemap: {BASE}/sitemap.xml\n")
    print("sitemap.xml, robots.txt written")


if __name__ == "__main__":
    main()
