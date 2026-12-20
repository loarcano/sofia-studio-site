# SOFIA STUDIO site deploy — 14 Dec 2026

- Source artifact: `sofia-studio-agencia-digital`, exported static HTML (65,153 bytes).
- Local site dir: `~/workspace/your_files/sofia-studio-site/` (index.html, Dockerfile nginx, railway.json).
- Link update before deploy: FORJA demo muse.ai link replaced with https://forjabulat.com (2 occurrences). Demo links (fotógrafo, clínica, tienda, comida) kept as client demos. Idiomas link already https://idiomasconsofia.com.
- GitHub repo: `loarcano/sofia-studio-site` — PUBLIC (Railway GitHub App cannot read new private repos, same as forja-bulat-site). Content is the public studio site only, no secrets.
- Railway: separate project creation REJECTED — "Free plan resource provision limit exceeded" (trial). Deployed as separate SERVICE `sofia-studio-site` (`2271bf1f-7139-475c-af7e-a229beb39124`) inside existing project `forja-bulat` (`2dc7a03c-e08c-413d-abb4-c6aa915280e3`), environment production (`c476792b-41b5-4867-8ff6-4435595646c1`). No money spent, no domain bought.
- Temp URL: https://sofia-studio-site-production.up.railway.app — verified live 14 Dec 2026 ~12:43 CST, HTTP 200, 64,991 bytes, title SOFIA STUDIO — Agencia Digital, 8 «Comprar ahora» Mercado Pago buttons present.
- When Alex buys a studio domain: add custom domain to this service in Railway + DNS at Hostinger, then update the sidebar door page button.

## Black-gold style transfer — 14 Dec 2026 ~12:50 CST
- Alex approved («Добро»): black-gold style of old SOFIA STUDIO page (artifact sofia-studio) transferred to Railway site: palette #0d0c0a/#c9a227/#e6c65c/#f2ede1, Playfair Display headings, hero brand SOFIA STUDIO (STUDIO gold), tagline «Contenido que vende, sin publicidad pagada», green WhatsApp button, «Hola, soy Sofía» block.
- New hero photo generated from reference face: Sofía in burgundy blouse at desk with laptop showing black-gold website. File sofia-hero.jpg (900x1593, 166,251 bytes), Dockerfile copies it. Original generated file media-generation-sofia-studio-hero-computadora-0-951e95aa-b9c8-4ff1-9302-568774dcca2f.jpg kept locally.
- Functionality preserved: 4 screens, mobile tabbar, 8 Comprar ahora Mercado Pago buttons, prices/links unchanged (verified vs pre-edit copy), FORJA https://forjabulat.com, Idiomas https://idiomasconsofia.com.
- Pushed GitHub loarcano/sofia-studio-site main (index 57393ad, Dockerfile d4ed850, sofia-hero.jpg acd4d70). Railway deployment c7388cab-8ebc-45db-bf47-c52469722f57 SUCCESS. Live verified HTTP 200, new style markers present, sofia-hero.jpg 200. Mobile layout verified by local Chromium screenshot 390px (live screenshot via headless Chromium failed on network tunnel; same HTML verified live by curl).
- Old artifact sofia-studio turned into doorway button to https://sofia-studio-site-production.up.railway.app (not deleted).

## Hero photo fix — 14 Dec 2026 ~12:53 CST
- Alex flagged fake laptop (base wider than screen, screen turned to viewer). Regenerated from reference face: Sofía in burgundy blouse typing, laptop lid toward viewer at side angle, realistic proportions. New sofia-hero.jpg 900x1593, 182,179 bytes. Pushed GitHub commit d2b5ded, Railway deploy triggered via serviceInstanceDeploy (push alone did not auto-deploy), live sofia-hero.jpg verified byte-identical, site HTTP 200.

## Hero horizontal — 14 Dec 2026 ~13:00 CST
- Alex: face more sexy, closed smile without teeth, photo horizontal so it does not fill phone screen. Regenerated from reference face (sofia-desk-square.jpg): burgundy blouse, realistic laptop lid to viewer, looking at camera, closed-lip smile, black-gold studio, 2048x1152. Compressed sofia-hero.jpg 1600x900, 204,896 bytes. CSS figure width min(92vw,720px), img width/height 1600/900.
- Pushed GitHub main: index b18bbbd, sofia-hero.jpg 89ccf9d. Railway deploy needs latestCommit:true (plain serviceInstanceDeploy redeploys old commit d2b5ded). Live verified: index HTTP 200, hero HTTP 200 byte-identical md5 6204d385f924e609325e0b015c76a160, 8 Comprar ahora buttons.

## Reels de ejemplo demos — 15 Dec 2026
- Alex approved adding the 7 demo Reels to the studio site Demos screen.
- Local index.html already had «Reels de ejemplo» grid (restaurante, dental, fotografo, tienda, viajes, forja, belleza); Dockerfile fixed to `COPY demos/ /usr/share/nginx/html/demos/` (was missing, videos would 404).
- Pushed GitHub loarcano/sofia-studio-site main commit 6d83ee63e79ebb8e300ace1cac10d935ed29b068 (index, Dockerfile, 7 mp4 ~43 MB total).
- Railway serviceInstanceDeploy latestCommit:true commitSha 6d83ee6, deployment 93fc9c80-3639-45ac-b268-f689bf43ebf7 SUCCESS (created 2026-12-15T22:26:20Z).
- Live verified https://sofia-studio-site-production.up.railway.app/ HTTP 200, 73,027 bytes, byte-identical to local index, «Reels de ejemplo» present, 8 Comprar ahora buttons intact. All 7 /demos/*.mp4 HTTP 200 video/mp4 with correct Content-Length; Range request 206.

## Reels wheel carousel — 15 Dec 2026
- Alex asked carousel wheel: center large, sides smaller/lower. Replaced grid with .reel-wheel JS carousel (arrows, swipe, click side, center video controls, sides paused).
- Pushed GitHub commit 2d60361cea5ff5aa6de5b8f90e57335ebc8a4f4a, Railway serviceInstanceDeploy latestCommit.
- Live verified HTTP 200, byte-identical to local, reel-wheel present, 8 Comprar ahora intact.

## Demo 8 + numbering — 15 Dec 2026
- Alex: add Iren sample to site, number each demo so client can request style by number.
- Carousel now 8: №1 Restaurante, №2 Clínica dental, №3 Fotógrafo, №4 Tienda en línea, №5 Viajes·Misterio, №6 FORJA BULAT, №7 Salón de belleza, №8 Psicología y retiros (demo-iren.mp4, dinámico con humor). Hint text: «quiero como el №3».
- GitHub commit 000b60f13d6b8b281811d16ce4c9f5fae872fcec, Railway deployment 8ecaabcf-458a-4f22-a896-7871c610a3b1 SUCCESS.
- Live verified HTTP 200, byte-identical index, all №1-№8 present, 8 Comprar ahora, demo-iren.mp4 200 video/mp4.

## Sidebar doorway + visible demo numbers — 15 Dec 2026
- Alex: sidebar SOFIA STUDIO opened old version, demos/numbers not visible. Cause: (1) HTML served without Cache-Control, phone kept old copy; (2) carousel caption with № was clipped by wheel overflow (video 300px wide 9/16 + caption > 560px wheel height).
- Sidebar artifact `sofia-studio-agencia-digital` doorway updated via artifact.inspect repair: auto-redirect + buttons use cache-busted fresh() URL (?v=Date.now()), second button «Ver demos y Reels №1–8» opens #demos.
- Site fix: reel width min(260px,62vw), wheel height 580/545px, gold number badge №1–№8 overlay top-left of each video, caption fully visible (verified 390px Chromium screenshot).
- Dockerfile: Cache-Control "no-cache, must-revalidate" for / and /index.html.
- GitHub commits c950c970 (index.html), 021fe635 (Dockerfile). Railway serviceInstanceDeploy latestCommit.
- Live verified: HTTP 200, Cache-Control present, index byte-identical to local (md5 8fa5e909effe030ff5b935398e3360dd), badges №1–№8 present, 8 Comprar ahora, demo-iren.mp4 200 video/mp4.

## Demo №9 + aplicaciones — 18 Dec 2026
- Alex: Idiomas Shorts as demo №9, apps block at bottom.
- demos/demo-idiomas.mp4: Shorts 720x1280 with SOFIA STUDIO watermark + DEMO, 6.1 MB. Caption №9 · Escuela de idiomas / Shorts y Reels para tu negocio.
- Creación de aplicaciones section before footer: sencilla desde $2,222 USD (México según cálculo), completa $15,000–20,000 USD, mantenimiento aparte. Footer line adds Aplicaciones Android e iOS.
- GitHub commit 18b3cb03929a5f5cbb05ed52dae2beecbb746b90, Railway serviceInstanceDeploy latestCommit. Live verified byte-identical index, demo-idiomas.mp4 200 video/mp4. Screenshot checks/apps-390.png (local copy, live HTML identical; headless live screenshot blocked by tunnel).

## Premium style — 19 Dec 2026 ~15:32 CST
- Alex approved («Добро»): premium design «чёрный шёлк и шампань» from ~/workspace/proactivity/2026-12-19-premium-design/sofia-studio-premium.html applied, style only.
- Palette #0b0b0d / #f4efe6 / #a49c8d / champagne #c6a15b / line #26241f; Georgia serif weight 400; sharp corners; outline buttons; left-aligned hero; more air; no gradients/glow. Content verified byte-identical apart from CSS/inline style colors (body identical check), 8 Comprar ahora, Mercado Pago/WhatsApp links unchanged.
- GitHub commit 1b445938972def011408282b5dda278587eb01f5, Railway deployment ec12730a-a762-408e-8cb5-f3356b3d8046 SUCCESS. Live HTTP 200, 83,675 bytes, md5 60892db086b53cf5ca31619ec1c4b9f1 byte-identical to local. Screenshot checks/premium-390.png.

## 10 languages — 19 Dec 2026
- Alex: site must be seen in client's native language worldwide + Thai added. Languages: es (root), en, ru, zh, pt, fr, de, ar (RTL), id, th — separate static pages /en/ /ru/ /zh/ /pt/ /fr/ /de/ /ar/ /id/ /th/ so Google indexes each; language switcher select in header (mobile too); canonical + hreflang all 10 + x-default; og:locale; sitemap.xml with alternates; robots.txt.
- Source of truth: i18n/source-es.html + i18n/keys.json (333 strings) + i18n/{en,ru,zh,pt,fr,de,ar,id,th}.json; regenerate with python3 i18n/build.py (never edit generated lang pages or root index by hand — edit source-es.html / dictionaries, rebuild).
- Prices/Mercado Pago/WhatsApp links unchanged in all languages; WhatsApp prefilled texts translated. Content still says Mexico/MXN.
- Pushed GitHub loarcano/sofia-studio-site (25 files), Railway serviceInstanceDeploy latestCommit. Live verified 19 Dec: all 10 pages + sitemap + robots HTTP 200 byte-identical to local, hreflang complete, ar dir=rtl, demo mp4 206. Screenshots checks/i18n-*-390.png.

## sofiastudio.agency — 19 Dec 2026 night
- Domain bought Hostinger MXN $85.84/yr. Railway custom domains added to sofia-studio-site (port 8080): sofiastudio.agency id 3a281eda-ade5-4502-ae23-7605491605b5 CNAME @ -> 477vz93k.up.railway.app, TXT _railway-verify railway-verify=7e6ed39ad646c11c6ba9208196f7e1b60c7101223a306c0e603b7da00c554257; www.sofiastudio.agency id 19598a4e-1105-46f2-8e10-f429ecfc66e8 CNAME www -> ti527384.up.railway.app, TXT _railway-verify.www railway-verify=99614c3959a861f66f27b949d54b23f111a0c3adb8952ee8c28eedaf8f8ffee5.
- BASE in i18n/build.py changed to https://sofiastudio.agency, rebuilt 10 languages, canonical/hreflang/og/sitemap/robots updated, no railway.app in generated files. Nginx 301 www -> apex.
- GitHub commit 26d4d111abea1f469d553a8df8f9296def03fe54, Railway deployment fbb151d5-2d3c-4920-81a7-e17a6cb4b2ff SUCCESS. Live via railway.app: all 10 + sitemap + robots 200, canonical sofiastudio.agency.
- BLOCKED: public DNS NXDOMAIN (Google DNS Status 3, no NS) as of ~22:15 CST 19 Dec — Hostinger registration/DNS not yet propagated/active; DNS records above still need entering in Hostinger (2FA code from Alex). HTTPS on new domain not yet verified. Search Console pending after DNS live.
- 19 Dec 2026 ~22:40 CST: public links updated to https://sofiastudio.agency/ per Alex decision (before DNS/cert propagation completes): idiomasconsofia.com/links SOFIA STUDIO button (commit 8cd8bb9d in loarcano/idiomas-con-sofia, live verified), future outreach templates maik-bewerbung.md and michele-primery.md. Historical records above keep old railway.app URL as history.

## K21Studios demo card — 19 Dec 2026 night
- Alex: add premium playeras sublimadas demo (friend's shop K21Studios) to studio demos. Card in demo-grid after Tienda en línea: "K21Studios · Demo / Playeras sublimadas premium / Mercado Libre + pedido directo", honest "Ejemplo demo" caption, link https://muse.ai/s/playeras-sublimados-premium-axm7axji2xjxcs4/sDkhJEf-GdI_ptao4qJ9S8zTJ6KpkRLmitqTCIAIlJw . All 10 languages via i18n dictionaries (5 new strings + rename keys), prices/payment links untouched (8 Comprar ahora).
- GitHub commits 7e58695a8d3a322fa8c58b2a257a01dd3a686fa9 (card) + 96238e2a3cbfbe16b47826c9e36cfe54171d2094 (rename to K21Studios). Railway serviceInstanceDeploy latestCommit. Live verified on railway.app address: /, /en/, /ru/, /zh/ HTTP 200 with card + link + K21Studios name.

## Demos moved onto studio site — 19 Dec 2026 night
- Alex: all demo sites open inside sofiastudio.agency, not muse.ai. Exported static artifacts (self-contained, images inlined): demo-fotografo-sofia-studio, demo-clinica-dental-sofia-studio, demo-tienda-en-linea-sofia-studio, demo-landing-de-comida-con-pedido-en-linea, playeras-sublimados-premium (K21Studios).
- Placed at demos/fotografo/, demos/clinica-dental/, demos/tienda/, demos/comida/, demos/k21studios/ (index.html each; Dockerfile already COPY demos/). Cards + niche demo links in i18n/source-es.html changed to relative /demos/.../ paths, rebuilt all 10 languages; muse.ai links gone from site (old public links still exist, site no longer leads there). Reels mp4, FORJA, Idiomas untouched; 8 Comprar ahora intact.
- GitHub commit 6d1bb5e08cf2d7ab536f9c61da4ee729e92f9794, Railway deployment 1f12bba4-2faf-4ed5-8d81-7f52a7470546 SUCCESS.
- Live verified: railway address + https://sofiastudio.agency/ (domain now resolves, HTTPS 200) all 5 demos 200 with correct titles/sizes, www 301 to apex, demo mp4 Range 206.

## Taquería Los Primos demo — 19 Dec 2026 night
- Alex: taqueria landing ready, put it on studio site to share/show acquaintance. Copied variante-economica-landing-whatsapp-delivery.html to demos/taqueria/index.html (owner block with $4,990 price kept, Alex shows proposal). Card in demo-grid after comida: "Taquerías · Demo / Tacos con pedido por WhatsApp / Entrega DiDi / Uber", honest demo caption, all 10 languages via i18n (5 new strings, keys 345). Studio prices/payments untouched (8 Comprar ahora).
- GitHub commit dfb183480ed10adf163a8b310437b709f5410196, Railway deployment aeed12c3-793d-419a-91e1-25ed0aff359b SUCCESS.
- Live verified https://sofiastudio.agency/demos/taqueria/ HTTP 200, 904,440 bytes, title "Taquería Los Primos — Pide por WhatsApp", $4,990 present; home + en/ru/zh/ar/th cards link /demos/taqueria/.

## Referral automation — 19 Dec 2026 night
- Alex: partner referral links must work automatically. ?ref=CODE (sanitized [A-Za-z0-9_-]{1,32}) on home, all 10 languages and /demos/.../ pages is stored 90 days (localStorage sofia_ref + cookie). All WhatsApp buttons/forms append "Vengo recomendado por el socio CODE." automatically; demo links from main site carry ?ref=CODE; demo pages patch wa.me anchors and window.open. Prices/payments untouched (8 Comprar ahora).
