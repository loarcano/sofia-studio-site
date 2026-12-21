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
- GitHub commit e22cb8cc0cbf3b460c5a01112f9ae853da83c2f9, Railway deployment 54fda9f0-24ca-480f-bdb6-ef760f18193c SUCCESS. Live verified: home/en/ru + demos k21studios/taqueria with ?ref=SOCIO01 contain referral logic; node test of extracted logic: wa.me link ends "Vengo recomendado por el socio SOCIO01.", localStorage+cookie stored 90 days.

## Socios cabinet — 20 Dec 2026
- Alex: partner cabinet at https://sofiastudio.agency/socios/ . Site converted from nginx static to Node stdlib server (server.js, Dockerfile node:22-alpine) serving same static files (range requests, www 301, cache headers) + /api/socios/* API. DB JSON on Railway volume sofia-studio-site-volume (71a8339b-45d2-4172-a50f-46e98c9d7e5e) mounted /data, survives redeploys.
- Agent login code+password (first agent SOCIO01), admin login ADMIN; passwords in Railway env ADMIN_PASSWORD/SOCIO01_PASSWORD/SESSION_SECRET, access note ~/workspace/your_files/sofia-studio/socios-acceso.md (not in repo). Agent registers client (business, WhatsApp, service) -> client locked to agent, duplicate WhatsApp across agents rejected 409; gets pay page /socios/pagar/?c=ID to forward, client pays from own phone. Services catalog with existing Mercado Pago links (diagnóstico/reel prueba/reel suelto/página express anticipo, Presencia/Ventas/Total subscriptions); services without a ready link show WhatsApp payment-link request. Commission 20% auto on each confirmed payment; admin confirms payments manually and marks commission paid; agent sees only own clients/totals, admin sees all agents/clients/payments/commissions and creates agents.
- Full payment automation ready in code: if MP_ACCESS_TOKEN env is set in Railway, registration creates a dynamic Mercado Pago preference (external_reference=client id, notification_url /api/socios/mp-webhook) and webhook verifies approved payment via MP API and records it + commission automatically. Token currently only in Muse connector vault, NOT in Railway — Alex must paste production Access Token into Railway variable MP_ACCESS_TOKEN himself (never in chat/repo). Until then payments confirmed manually by admin after checking Mercado Pago.
- Pushed GitHub loarcano/sofia-studio-site: server.js, Dockerfile, socios/index.html, socios/pagar/index.html. Railway deploy latestCommit SUCCESS. Live verified 20 Dec: home/socios/en/demo/sitemap 200, mp4 range 206, www 301, SOCIO01+ADMIN login live, empty client lists. Local full-path test: register, duplicate rejected, pay page with MP link, admin confirm $1,495 -> commission $299 pending.

## Socios payment QR — 20 Dec 2026
- Alex: payment by QR in agent cabinet. Registering a client now opens a large unique QR (also "Mostrar QR" per client row) encoding that client's personal pay page https://sofiastudio.agency/socios/pagar/?c=ID — unique per client/service/amount shown on the page; client scans with own phone and pays. Download PNG card (business, service, amount, QR, URL) + Share (Web Share file, fallback WhatsApp link) + copy link. Self-contained QR encoder (byte mode, ECC M) in socios/index.html, no external service.
- Verified by decoding screenshot back to modules: payload exact URL, Reed-Solomon syndromes zero; local server register client + modal screenshot 430px checked.
- GitHub commit 3edb6e630060f5e8c61a8c305a5df9c222ebf425 (socios/index.html). Railway deploy latestCommit + live check below.

## Socios exact-price quotes + bank data + 50/70/100 — 20 Dec 2026
- Alex: agent registration form marks every service form the client wants (página, tienda, integración Mercado Libre, entrega Uber/DiDi, pago en línea, pedidos WhatsApp, redes/Reels, app, otro) + exact description + what part the client pays now (50% / 70% / 100%). "Desde" services (tienda-pago desde $9,990, página-simple $20,000, página-completa $40,000, plataforma $80,000, app $2,222 USD, otro) and agent-ticked "precio exacto" go to status cotizacion: no QR yet, pay page says price being calculated; admin sets exact total in admin cabinet (due defaults to chosen percent, editable), status precio-listo, agent sees total/percent/due/remainder and QR+link appear on the exact amount. Fixed-price services keep immediate QR, due = total x chosen percent (ready Mercado Pago link only used when due matches its preset amount; other percents go via WhatsApp payment-link request until MP_ACCESS_TOKEN is set). Commission 20% on the actually paid part, as before.
- Agent bank data in cabinet: holder name as in bank, bank, CLABE (18 digits validated), agent edits it himself; admin sees it in Socios table for commission transfer within 3 business days.
- Document ~/workspace/your_files/sofia-studio/socio-guia.md updated to the new process (needs checklist, quote flow, 50/70/100, bank data, commission example $45,000 x 70% = $31,500 -> $6,300).
- Local full-path test passed: bank save/bad CLABE rejected, quote client 70% (needs+description), pay page quoted without payUrl, confirm before price rejected 400, admin set $45,000 -> due $31,500/remainder $13,500, confirm payment -> commission $6,300, fixed Página Express 70% -> due $2,093/remainder $897, 50% keeps ready MP link, admin sees bank data, quote without description rejected.
- GitHub commits 0c8561c (server.js), 065497a (socios/index.html), 6ce8754 (socios/pagar/index.html). Railway deployment a77f317c-4c6a-4a0d-a9dc-c4138b892123 SUCCESS. Live verified: home/socios/pagar/en/sitemap 200, www 301, 8 Comprar ahora intact, SOCIO01+ADMIN login live, 9 needs + 6 quote services in /me, prod client list still empty (no test data in prod).

## Full services list everywhere — 20 Dec 2026
- Alex: services described incompletely; full list is the VK catalogue (vk-katalog-uslug.png/-2.png, published personal VK wall752825756_21 16 Dec, same list sent to niece uslugi-detalno-usd.md). Missing vs that list: Fanpage design $2,990, Enterprise desde $1,000,000, full app $15,000–20,000 USD, plus landing-entrega/tienda-premium/sincronizacion/mantenimiento not in site catalog.
- socio-guia.md: full detailed list grouped (únicos/páginas-tiendas-apps/redes mensuales), what is included, price, commission 20% amount per service; Idiomas con Sofía separate section ($129/mes, A1 $399, conditions confirmed before sale).
- Socios cabinet server.js SERVICES now 20: added fanpage $2,990, app-completa quote USD, enterprise quote desde $1,000,000. Local login test: 20 services listed.
- Site catalog source-es.html: added fanpage/landing-entrega/tienda-premium/sincronizacion-ml/mantenimiento cards (custom/quote group, no invented MP links), 25 new strings translated all 9 dictionaries, rebuilt 10 languages, 8 Comprar ahora intact.
- Pushed GitHub via API (server.js 9be642f … th/index.html 35d83fa), Railway serviceInstanceDeploy latestCommit. Live verified: home 200 with all 5 new service ids, /ru/ premium store present, /socios/ 200.

## Socios footer link — 20 Dec 2026
- Alex: visible Socios link on site to attract new partners. Footer nav gold link "Socios · Gana 20% trayendo clientes" -> /socios/, translated all 10 languages (1 new i18n string), rebuilt.
- Pushed GitHub via API (source-es 9ba41c7 … th/index d4be6f9), Railway serviceInstanceDeploy latestCommit. Live verified: home 200 with link, /en/ and /ru/ translated link, /socios/ 200, 8 Comprar ahora intact.

## Socios security fixes — 20 Dec 2026
- Alex approved applying audit fixes (~/workspace/proactivity/2026-12-20-socios-audit/auditoria-socios.md): duplicate client by phone last-10-digits (+52/no-prefix same, 409), pay percent never below service terms (100% services stay 100%), needs checkboxes cleaned to add-ons only (no priced services), login rate limit 10 fails/15 min per IP+code, MP webhook auto-records only exact MXN amount.
- Local test passed: Ventas 50% forced to 100% $4,990 with MP link, duplicate +52 rejected 409, agent set-price/confirm 403, delete 404.
- GitHub commit 19927e056d4bc61f8b8560e944c0d195a7520634 (server.js), Railway deployment 2bf1efcd-d58b-4634-9a0d-6032a3a30e82 SUCCESS. Live verified: home/socios 200, 8 Comprar ahora, ADMIN+SOCIO01 login 200, 20 services, clean needs list.

## Socios admin-only client delete + clean cabinet — 20 Dec 2026
- Alex: full deletion from our side only, agent cannot delete; hand agent a clean cabinet without test records.
- POST /api/socios/clients/:id/delete: admin only (agent 403), client with verified payments returns 409 unless force:true (UI double-confirm, deletes payments/commissions too). Admin UI red "Eliminar cliente" button per row with confirm dialog; agent UI has no button.
- Local test: agent delete 403, admin delete unpaid 200, paid without force 409, paid force 200.
- GitHub commits 64dbeab (server.js), 67343c8 (socios/index.html), Railway serviceInstanceDeploy latestCommit. Live verified: /socios/ 200 with delete button code, ADMIN+SOCIO01 login 200, agent delete attempts 403 live, admin deleted test clients "Test" and "TEST VERIFICACION TOKEN", client list empty for admin and agent.

## Telnyx WhatsApp webhook — 20 Dec 2026 ~18:42 CST
- Alex approved webhook setup after Telnyx WhatsApp coexistence connected (+52 77 0105 0555, display name AGENCY in Telnyx, website sofiastudio.agency).
- server.js: POST /api/telnyx/whatsapp-webhook appends {receivedAt, telnyx signature/timestamp headers, body} as JSON line to DATA_DIR/telnyx-whatsapp-events.jsonl (2MB cap, invalid JSON stored raw truncated, always 200); GET same path health {ok,service}; GET /api/telnyx/events admin-session only, last 100 events. Socios routing unchanged.
- Local test passed (health, POST test, invalid JSON 200, events 401 unauthenticated, admin login reads events, home 200, pay-page invalid 404).
- GitHub commit 71b5ba58e3201242501b9ba8f74becf6af050a20 (server.js via API), Railway deployment 2be69d21-1a7a-4972-bbe0-80c865ced425 SUCCESS.
- Live verified: GET https://sofiastudio.agency/api/telnyx/whatsapp-webhook 200, POST sofia.test event 200 (stored on volume), home 200 89,983 bytes 8 Comprar ahora, /socios/ 200, pay-page invalid 404 JSON, events unauthenticated 401.
- Remaining: set this webhook URL + event subscriptions in Telnyx portal, then real WhatsApp message test; signature verification not yet implemented (headers stored for later).

## Telnyx count endpoint — 20 Dec 2026 ~19:03 CST
- GET /api/telnyx/count public lightweight counter for cheap polling: {ok,total,incoming,lastIncomingAt} from DATA_DIR/telnyx-whatsapp-events.jsonl; incoming = events with non-empty body.data.payload.messages. No contents/numbers/secrets.
- Local test passed (4 lines incl. invalid JSON -> total 4, incoming 1, lastIncomingAt correct; home 200; pay-page invalid 404).
- GitHub commit 89e77c0be2ce64b2b7e57adb06d644b6bf695d90 (server.js via API, remote diff only count endpoint), Railway deployment 0b1231fe-ea00-4a69-90bc-eba04a63a6db SUCCESS.
- Live verified: GET https://sofiastudio.agency/api/telnyx/count -> {"ok":true,"total":4,"incoming":0,"lastIncomingAt":null}; home 200 89,983 bytes 8 Comprar ahora; pay-page invalid 404.

## Antislop hybrid B+C+A live — 20 Dec 2026 23:27 CST
- Alex approved publishing hybrid sample (checks/antislop-hybrid.html) with App desde $2,222 USD, Android only honestly (no iOS promise; footer/app section iOS wording removed).
- Inicio hero replaced with B (phone with Taqueria demo, Abrir la demo real, 4 price chips 2x2: Pagina $2,990 / Tienda desde $8,990 / Reel $499 / App Android desde $2,222 USD), proof section C (FORJA 110 productos + Idiomas 6 idiomas), price ladder (Express $2,990 50/50, Tienda $8,990-11,990, Cuidado $499/mes, App Android desde $2,222 USD, full $15,000-20,000 USD), contact A line "Yo hago tu pagina. Tu recibes los pedidos" + 4-variant strip + cuidado.
- Removed from home/FAQ/niche levels: plataformas desde $80,000 and Simple desde $20,000 (niche levels now $8,990 / $11,990). Full services catalog in Pedir screen kept intact (incl. simple/completa/plataforma quote entries), 8 Comprar ahora + Mercado Pago links untouched, demos/Reels/calculator/referral/socios/Telnyx untouched.
- New strings translated in all 9 dictionaries (46 strings), rebuilt 10 languages via i18n/build.py. Screenshot checks/antislop-live-390.png checked.
- GitHub commits: index 31103c30bd01, en c15b28ecee79, ru fde353fab4a5, zh 19a12fbfa843, pt 8593ea77d2cf, fr da518fb58557, de 50ba778e041b, ar 0746ea9cb55d, id c2c5da411140, th 827a12195de3, source-es 39817056e599, dictionaries 75323a8c8a49..b1e1a2fddc4d. Railway deployment ed59411f-d1dd-4588-8f67-8bf807df6854 SUCCESS.
- Live verified: home 200 96,022 bytes md5 identical to local, new hero + App chip present, $80,000 absent, 8 Comprar ahora; /en/ /ru/ 200; /demos/taqueria/ 200; /socios/ 200; /api/telnyx/count 200.

## Hero phone mockup class collision fix — 20 Dec 2026 23:38 CST
- Alex on real phone saw empty oval under 4 price chips: phone mockup inner div used class "screen", colliding with site screens rule .screen{display:none}; standalone sample had no such rule so local screenshot looked fine.
- Renamed to .phone-screen in i18n/source-es.html, rebuilt all 10 languages via i18n/build.py. Screenshot checks/phonefix-390.png verified: phone with Taqueria menu visible.
- GitHub commits: index 913cb874b7fb, en 22ce1c7a5b2d, ru a58302fc780c, zh fc6f6a52a29e, pt d7be28cbf00a, fr 48b2803fcf87, de c4fe4594776e, ar 7e3d28291634, id 2d1d7ff4f501, th bf390456b902, source-es 56221132edc3. Railway deployment 5c3c95f4-d9a9-46e0-a968-dfbee35403a1 SUCCESS.
- Live verified: home/en/ru 200 with phone-screen marker, home md5 identical to local, old class absent, /socios/ 200.

## Antislop plus + GPT-review fixes live — 20 Dec 2026 ~23:59 CST
- Alex approved: "hazlo como consideres mejor para nuestro sitio". From checks/antislop-plus.html sample: animated phone (order checkmarks cycle, WhatsApp button pulse, "Pedido enviado" toast, order total $205, prefers-reduced-motion respected), free-demo plaque "Demo gratis de tu negocio... antes de que pagues un peso" + WhatsApp button with prefilled text (translated WA text added to build.py WA_TEXTS), facts strip (10 idiomas / 6 demos reales / 2 negocios propios vendiendo / respuesta directa por WhatsApp).
- GPT-review fixes Sofía agreed with: App Android tiers explained (desde $2,222 USD sencilla un negocio catalogo/pedidos/reservas; completa $15,000-20,000 USD cuentas/pagos/panel/sucursales-roles; mantenimiento aparte; solo Android), Cuidado $499/mes includes/limits (hosting nuestro servidor HTTPS, cambios pequenos texto/fotos/precios, soporte WhatsApp + backups; aparte dominio/secciones/funciones nuevas; pausa tras aviso si no paga, copia guardada), "sin pagar publicidad" clarified (sin pagar un anuncio por cada pedido; la pagina sola no trae clientes, llegan de Google/redes/recomendaciones), FORJA case numbers (110 productos, taller propio Iztapalapa, compra protegida Mercado Libre, envio todo Mexico). No invented testimonials.
- 25 new/changed strings translated all 9 dictionaries, rebuilt 10 languages. Screenshot checks/antislop-plus-live-390.png + checks/antislop-plus-live-demo-390.png checked by eye (phone checks, demo plaque, facts, nothing clipped).
- GitHub commits: index 536384383de6, en abe634158326, ru cbe42ffac6c6, zh e03ef37ff4b0, pt 4366ce306519, fr 47feb9c0ca27, de 205ef671b3c4, ar dbe46aa0f598, id a9cbd9298597, th 8bc5a6cba2f8, source-es 2e9c53ce0e99, build.py 05d2a96131b8, dictionaries 24dca0f7226f..2f123277a077. Railway deployment 8381b130-1422-41ce-85ef-b8cf28cc508c SUCCESS.
- Live verified as stranger: / 200 100,503 bytes md5 identical to local index.html, plus-demo markers, 8 Comprar ahora; /en/ /ru/ 200 with translated free-demo; /demos/taqueria/ 200; /socios/ 200; /api/telnyx/count 200.

## Rotacion de nichos en el telefono + paneles opacos — 21 Dec 2026 00:18 CST
- Alex approved: hero phone rotates niches every 2 seconds (1s too fast to read). Slides: Taqueria Los Primos, Tienda Luna & Barro (real demo products/prices), Clinica Sonrisa Viva, Valentina Rios Fotografia; each checkmarks/total/button animation sped to 2s rhythm, button + hero CTA link to the matching real demo, caption under phone changes with niche. prefers-reduced-motion: no rotation/animation, static first niche. Phone height fixed 348px, no layout jump.
- Ghost text fix: header and bottom tabbar now fully opaque (#0b0b0d), content no longer shows through.
- 21 new strings translated all 9 dictionaries, rebuilt 10 languages. Screenshots checks/rotate-niche1-390.png + checks/rotate-niche2-390.png verified by eye (taqueria -> tienda, caption changed).

## Variante A como primer pantalla — 21 Dec 2026 00:25 CST
- Alex approved variant A as first screen. New .variant-a hero before the existing "Toca y mira" hero: large static Sofia photo, "Yo hago tu pagina. Tu recibes los pedidos.", 4 price variants (Pagina Express $2,990 / Tienda desde $8,990 / Reel $499 / App Android desde $2,222 USD), yellow free-demo main button, smaller green WhatsApp button, cuidado note. Existing rotating niche phone (2s), free demo, facts, FORJA+Idiomas proof, price ladder, contact, catalog, calculator, referral, socios and Telnyx kept below/unchanged. "Toca y mira" demoted to h2.
- Face/photo quality: portrait originals checked by eye — same face/outfit but different pose/expression (broad smile with laptop screen to viewer; profile looking down), so approved face was not swapped. Instead the identical approved frame at higher resolution media-generation-...-horizontal-...jpg 2048x1152 was copied byte-for-byte to sofia-hero-hq.jpg (no upscale, no re-encode, no generation/redraw) and used with object-fit:cover, object-position:40% 18%. Screenshot checks/variant-a-live-390.png checked by eye: face whole, sharp, not stretched; desktop checks/variant-a-live-desktop.png also checked.
- 3 new strings translated all 9 dictionaries, rebuilt 10 languages.
- GitHub commits: index 9e6048d2115b, en e5e22ca24cbb, ru f041f6b69b27, zh 655dd951bb83, pt 2e473257ebcd, fr 919faeb33b7d, de 2266d5246f65, ar c0d735276169, id a8843e928f1a, th 0f46ccb7dfe2, source-es 225135e41337, dictionaries b013bf2b6e7a..66708ed5ec87, sofia-hero-hq.jpg 573f80fc24f1. Railway deployment f2500c99-1591-43b1-a5fd-d90d7a0b6546 SUCCESS.
- Live verified as stranger: / 200 109,608 bytes md5 identical to local index.html, variant A markers, 8 Comprar ahora; /en/ /ru/ 200 with translated headline; /demos/taqueria/ 200; /socios/ 200; /api/telnyx/count 200; /sofia-hero-hq.jpg 200 491,176 bytes md5 identical, 2048x1152.

## Hero kicker removed — 21 Dec 2026 00:34 CST
- Alex: remove first line "HOLA, SOY SOFÍA · TODO MÉXICO, EN LÍNEA" above variant-A headline (the "Hola, soy Sofía" section below remains). Removed .va-kicker element + CSS from i18n/source-es.html, rebuilt all 10 languages.
- GitHub commits: source-es 30abff69c991, index 8802bd0e5ba9, en c85ebf1a3c13, ru e1579b11ccf9, zh 3504dd59b255, pt 88239a41165d, fr b09949005c23, de 025b6bfc0a7a, ar b8ceebe013eb, id f6261d616189, th b8e0b96d196c. Railway deployment 39e2c188-d67c-4c50-bc67-894788817d27 SUCCESS.
- Live verified: / 200 109,390 bytes md5 identical to local, /en/ 200 108,790 md5 identical, kicker absent in both, headline + $2,990 + $2,222 USD present, /socios/ 200. Screenshot checks/no-kicker-390.png checked by eye.

## Duplicated chips + free-demo banner removed — 21 Dec 2026 00:37 CST
- Alex: prices repeated (variant-A first screen + price chips under the phone) and "demo gratis" repeated (first-screen button + "SIN PAGAR NADA / Demo gratis de tu negocio" banner). Removed the .facts price-chip row and .plus-demo banner (HTML + dead CSS) from i18n/source-es.html, rebuilt all 10 languages. Kept: variant A with prices + demo button, "Toca y mira" rotating niche phone (2s) with demo/WhatsApp buttons, facts strip, proof, price ladder, contact, catalog, calculator, form, referral, /socios/, Telnyx.
- GitHub commits: source-es d981e660a1f7, index 2730f6b407b3, en 995395a3b540, ru 7e3761518ca2, zh 70dfa35b1a02, pt 04ba76cfe462, fr c14370542f90, de 82f0845af3e0, ar 1be4bda6e456, id 19e638fed959, th 9432d0e1ce70. Railway deployment c6154ca3-42e4-4b59-9a06-2f2690b5069c SUCCESS.
- Live verified: / 200 107,693 bytes md5 identical to local, /en/ 200 107,092 md5 identical, plus-demo/facts absent in both, one "Quiero mi demo gratis" button, 8 Comprar ahora, /socios/ 200, /api/telnyx/count 200. Screenshots checks/no-dupes-hero-390.png + checks/no-dupes-phone-390.png checked by eye (buttons lead straight to phone, no chips/banner).

## Duplicates audit whole page — 21 Dec 2026 00:38 CST
- Alex: check whole site for duplicates (after chips/banner removal c6154ca3). Removed clear adjacent duplicates: second identical "Pedir la mía por WhatsApp" button in Toca y mira (same button on variant-A screen right above), sentence "Mira un ejemplo real antes de pagar un peso" (hero note already says it), brand line "SOFIA STUDIO" + rule under header in Toca y mira, facts-strip "2 negocios propios vendiendo" right before proof heading "Dos negocios nuestros ya venden" (replaced with true fact "48 h entrega del Reel de prueba tras el pago"), duplicate sentence "El trabajo empieza cuando verificamos tu pago" in pay-note (secure line right above). Dictionaries updated for shortened paragraphs + new fact in all 9 languages, rebuilt 10.
- Kept intentionally: prices in hero/ladder/Pedir catalog/contact chips, Sofia photo hero + Hola section (Alex: remains), FORJA/Idiomas proof on Inicio + cards on Demos, Tres caminos vs calculator order paths, services 01-04 vs ladder, App ladder card vs apps section at end, closing CTA/contact repeats.
- GitHub commits: index 2d1a0d59451d, en a10e80db2247, ru 7e758ee3d5d7, source-es 36a0414b7ae5, dictionaries b82494ed6e1f..6c3392dacc38. Railway deployment eb58dded-b7cf-4258-821b-7b899535b957 SUCCESS.
- Live verified: / 200 107,271 bytes md5 identical to local, /en/ 200, one "Pedir la mía por WhatsApp", 48 h fact present, 8 Comprar ahora. Screenshot checks/no-dupes-audit-390.png.
