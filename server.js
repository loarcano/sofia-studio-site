// SOFIA STUDIO — static site + socios (partner) cabinet API. No dependencies.
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const PORT = process.env.PORT || 8080;
const ROOT = __dirname;
const DATA_DIR = process.env.DATA_DIR || (fs.existsSync('/data') ? '/data' : path.join(ROOT, 'data'));
fs.mkdirSync(DATA_DIR, { recursive: true });
const DB_FILE = path.join(DATA_DIR, 'socios-db.json');
const TELNYX_EVENTS_FILE = path.join(DATA_DIR, 'telnyx-whatsapp-events.jsonl');
const USDT_PAYMENTS_FILE = path.join(DATA_DIR, 'usdt-payments.jsonl');
const USDT_ORDERS_FILE = path.join(DATA_DIR, 'usdt-orders.json');
const REVIEWS_FILE = path.join(DATA_DIR, 'reviews.json');
// Receiving address comes ONLY from the server env, verified by Alex in his
// BingX app before enabling. No address is hard-coded in the site.
const USDT_TRC20_ADDRESS = /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(String(process.env.USDT_TRC20_ADDRESS||'').trim())
  ? String(process.env.USDT_TRC20_ADDRESS).trim() : '';
const AUDIO_DIR = path.join(DATA_DIR, 'whatsapp-audio');
fs.mkdirSync(AUDIO_DIR, { recursive: true });
const SECRET = process.env.SESSION_SECRET || 'dev-secret-change-me';
const MP_TOKEN = process.env.MP_ACCESS_TOKEN || '';
const BASE = 'https://sofiastudio.agency';

const SERVICES = [
  { id:'diagnostico', name:'Diagnóstico digital', total:499, due:499, payUrl:'https://www.mercadopago.com.mx/checkout/v1/redirect?pref_id=1163855608-57bf7b10-565b-425c-8e0e-d2f6ddfc0ca2' },
  { id:'reel-prueba', name:'Reel de prueba', total:499, due:499, payUrl:'https://www.mercadopago.com.mx/checkout/v1/redirect?pref_id=1163855608-2c987aa0-27e4-4770-8dea-34540d3109d3' },
  { id:'reel-suelto', name:'Reel suelto', total:650, due:650, payUrl:'https://www.mercadopago.com.mx/checkout/v1/redirect?pref_id=1163855608-9ae9e917-9007-471f-835d-0aadda9164d1' },
  { id:'pagina-express', name:'Página Express (50% anticipo)', total:2990, due:1495, payUrl:'https://www.mercadopago.com.mx/checkout/v1/redirect?pref_id=1163855608-4d36fec1-04f8-4d85-8719-07b949769003' },
  { id:'landing-entrega', name:'Landing WhatsApp + entrega Uber/DiDi (50% anticipo)', total:4990, due:2495, payUrl:null },
  { id:'tienda-premium', name:'Tienda premium Mercado Libre (50% anticipo)', total:8990, due:4495, payUrl:null },
  { id:'tienda-pago', name:'Tienda con carrito y pago en línea (desde $9,990)', total:9990, due:4995, payUrl:null, quote:true },
  { id:'sincronizacion-ml', name:'Sincronización Mercado Libre (50% anticipo)', total:19990, due:9995, payUrl:null },
  { id:'pagina-simple', name:'Página Simple (desde $20,000)', total:20000, due:10000, payUrl:null, quote:true },
  { id:'pagina-completa', name:'Página Completa (desde $40,000)', total:40000, due:20000, payUrl:null, quote:true },
  { id:'plataforma', name:'Plataforma (desde $80,000)', total:80000, due:40000, payUrl:null, quote:true },
  { id:'app', name:'Aplicación Android/iOS (desde $2,222 USD)', total:0, due:0, payUrl:null, quote:true },
  { id:'presencia', name:'Paquete Presencia (primer mes)', total:2990, due:2990, payUrl:'https://mpago.la/1rep26c' },
  { id:'ventas', name:'Paquete Ventas (primer mes)', total:4990, due:4990, payUrl:'https://mpago.la/1kpACjS' },
  { id:'total', name:'Paquete Total (primer mes)', total:7990, due:7990, payUrl:'https://mpago.la/2BBQvrT' },
  { id:'mantenimiento', name:'Mantenimiento de sitio (primer mes)', total:499, due:499, payUrl:null },
  { id:'fanpage', name:'Diseño de Fanpage Facebook/Instagram (50% anticipo)', total:2990, due:1495, payUrl:null },
  { id:'app-completa', name:'Aplicación completa para sitio existente ($15,000–$20,000 USD)', total:0, due:0, payUrl:null, quote:true },
  { id:'enterprise', name:'Enterprise / plataforma grande (desde $1,000,000)', total:1000000, due:500000, payUrl:null, quote:true },
  { id:'automatizacion-ia', name:'Automatización de mensajes con IA en WhatsApp (instalación desde $4,990 + $999/mes)', total:4990, due:2495, payUrl:null, quote:true },
  { id:'otro', name:'Otro proyecto (precio a cotizar)', total:0, due:0, payUrl:null, quote:true },
];
// What the client wants — agent marks every form that applies; studio prices the exact combination.
const NEEDS = [
  { id:'pagina', name:'Página web / landing' },
  { id:'tienda', name:'Tienda en línea (catálogo / carrito)' },
  { id:'mercado-libre', name:'Integración Mercado Libre' },
  { id:'entrega', name:'Entrega a domicilio Uber / DiDi' },
  { id:'pago-en-linea', name:'Pago en línea (Mercado Pago)' },
  { id:'pedido-whatsapp', name:'Pedidos por WhatsApp' },
  { id:'redes', name:'Redes sociales / Reels' },
  { id:'app', name:'Aplicación móvil' },
  { id:'fanpage', name:'Diseño de Fanpage Facebook/Instagram' },
  { id:'otro', name:'Otro' },
];

function hashPw(pw){ const s=crypto.randomBytes(16).toString('hex'); return s+':'+crypto.scryptSync(pw,s,32).toString('hex'); }
function checkPw(pw,stored){ if(!stored) return false; const [s,h]=stored.split(':'); return crypto.timingSafeEqual(Buffer.from(h,'hex'), crypto.scryptSync(pw,s,32)); }
let db;
try { db = JSON.parse(fs.readFileSync(DB_FILE,'utf8')); } catch { db = { agents:[], clients:[], payments:[] }; }
function save(){ fs.writeFileSync(DB_FILE, JSON.stringify(db,null,1)); }
function seed(code,name,role,pw){ if(pw && !db.agents.find(a=>a.code===code)) db.agents.push({code,name,role,pw:hashPw(pw),createdAt:new Date().toISOString()}); }
seed('ADMIN','Administrador SOFIA STUDIO','admin',process.env.ADMIN_PASSWORD);
seed('SOCIO01','Socio 01','agent',process.env.SOCIO01_PASSWORD);
save();

function sign(data){ return crypto.createHmac('sha256',SECRET).update(data).digest('base64url'); }
function makeSession(code){ const p=Buffer.from(JSON.stringify({code,exp:Date.now()+7*864e5})).toString('base64url'); return p+'.'+sign(p); }
function readSession(req){ const m=(req.headers.cookie||'').match(/socios=([^;]+)/); if(!m) return null;
  const [p,s]=m[1].split('.'); if(!p||sign(p)!==s) return null;
  try{ const o=JSON.parse(Buffer.from(p,'base64url')); if(o.exp<Date.now()) return null;
    return db.agents.find(a=>a.code===o.code)||null; }catch{ return null; } }
function json(res,code,obj,headers){ res.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',...(headers||{})}); res.end(JSON.stringify(obj)); }
function body(req){ return new Promise(r=>{ let d=''; req.on('data',c=>{d+=c; if(d.length>1e6) req.destroy();}); req.on('end',()=>{ try{r(JSON.parse(d||'{}'))}catch{r({})} }); }); }
// Compare phones by their last 10 digits, so 7701050555, +52 770 105 0555
// and +52 1 770 105 0555 are the same client and cannot be registered twice.
const normPhone = p => String(p||'').replace(/\D/g,'').slice(-10);
const pubClient = c => ({...c});
function totalsFor(code){ const pays=db.payments.filter(p=>!code||p.agentCode===code);
  return { paidTotal:pays.reduce((s,p)=>s+p.amount,0),
    commissionEarned:pays.reduce((s,p)=>s+p.commission,0),
    commissionPending:pays.filter(p=>!p.commissionPaid).reduce((s,p)=>s+p.commission,0),
    commissionPaid:pays.filter(p=>p.commissionPaid).reduce((s,p)=>s+p.commission,0) }; }

function clientPrice(c){ const s=SERVICES.find(x=>x.id===c.serviceId)||{};
  return { service:s, total: c.exactTotal!=null?c.exactTotal:(s.total||0),
    due: c.exactDue!=null?c.exactDue:(s.due||0), quoted: c.status==='cotizacion' }; }
async function mpCreatePreference(client, service, due){
  const r = await fetch('https://api.mercadopago.com/checkout/preferences', { method:'POST',
    headers:{'Authorization':'Bearer '+MP_TOKEN,'Content-Type':'application/json','X-Idempotency-Key':'socios-'+client.id+'-'+due},
    body: JSON.stringify({ items:[{title:'SOFIA STUDIO — '+service.name+' — '+client.business, quantity:1, currency_id:'MXN', unit_price:due}],
      external_reference: client.id, notification_url: BASE+'/api/socios/mp-webhook',
      back_urls:{success:BASE+'/socios/pagar/?c='+client.id+'&ok=1', failure:BASE+'/socios/pagar/?c='+client.id},
      auto_return:'approved' }) });
  const d = await r.json(); return d.init_point || null;
}
function recordPayment(client, amount, source, mpId){
  if (mpId && db.payments.find(p=>p.mpId===String(mpId))) return null;
  const pay = { id:crypto.randomUUID(), clientId:client.id, agentCode:client.agentCode, amount,
    commission: Math.round(amount*0.20*100)/100, commissionPaid:false, source, mpId: mpId?String(mpId):null,
    createdAt:new Date().toISOString() };
  db.payments.push(pay); client.status='pagado'; client.paidAt=pay.createdAt; save(); return pay;
}

// Telnyx WhatsApp webhook receiver. Events are appended as JSON lines on the
// Railway volume; message contents are only readable via the admin session.
function rawBody(req, limit){ return new Promise(resolve=>{ const chunks=[]; let size=0, truncated=false;
  req.on('data',c=>{ size+=c.length;
    if(size<=limit) chunks.push(c);
    else { truncated=true; const room=limit-(size-c.length); if(room>0) chunks.push(c.subarray(0,room)); } });
  req.on('end',()=>resolve({ text:Buffer.concat(chunks).toString('utf8'), truncated }));
  req.on('error',()=>resolve({ text:Buffer.concat(chunks).toString('utf8'), truncated })); }); }
async function telnyxApi(req,res,url){
  const p=url.pathname;
  if(p==='/api/telnyx/whatsapp-webhook' && req.method==='GET')
    return json(res,200,{ok:true,service:'telnyx-whatsapp-webhook'});
  if(p==='/api/telnyx/whatsapp-webhook' && req.method==='POST'){
    const {text,truncated}=await rawBody(req,2*1024*1024);
    let parsed;
    try{ parsed=JSON.parse(text||'{}'); }
    catch(e){ console.error('telnyx webhook invalid JSON:',e.message);
      parsed={raw:text.slice(0,10000),parseError:true}; }
    const headers={};
    for(const h of ['telnyx-signature-ed25519','telnyx-timestamp'])
      if(req.headers[h]) headers[h]=req.headers[h];
    const record={receivedAt:new Date().toISOString(),headers,body:parsed};
    if(truncated) record.truncated=true;
    try{ fs.appendFileSync(TELNYX_EVENTS_FILE,JSON.stringify(record)+'\n'); }
    catch(e){ console.error('telnyx webhook store failed:',e.message); }
    return json(res,200,{ok:true});
  }
  if(p==='/api/telnyx/count' && req.method==='GET'){
    // Public lightweight counter for cheap polling: counts only, never
    // message contents, phone numbers or any other event data.
    let total=0, incoming=0, lastIncomingAt=null;
    try{ for(const line of fs.readFileSync(TELNYX_EVENTS_FILE,'utf8').split('\n')){
      if(!line.trim()) continue;
      total++;
      try{ const e=JSON.parse(line);
        const msgs=e&&e.body&&e.body.data&&e.body.data.payload&&e.body.data.payload.messages;
        if(Array.isArray(msgs)&&msgs.length){ incoming++; lastIncomingAt=e.receivedAt||null; }
      }catch{}
    } }catch{}
    return json(res,200,{ok:true,total,incoming,lastIncomingAt});
  }
  if(p==='/api/telnyx/audio' && req.method==='POST'){
    // Audio bridge for WhatsApp voice replies: admin uploads a freshly
    // recorded mp3, gets a public /audio/<id>.mp3 link for Telnyx to fetch.
    const me=readSession(req);
    if(!me) return json(res,401,{error:'Sesión no iniciada'});
    if(me.role!=='admin') return json(res,403,{error:'Solo el administrador'});
    const chunks=[]; let size=0;
    for await (const c of req){ size+=c.length; if(size>16*1024*1024) return json(res,413,{error:'Audio demasiado grande'}); chunks.push(c); }
    const buf=Buffer.concat(chunks);
    if(!buf.length) return json(res,400,{error:'Audio vacío'});
    const name=crypto.randomUUID()+'.mp3';
    fs.writeFileSync(path.join(AUDIO_DIR,name),buf);
    return json(res,201,{ok:true,url:BASE+'/audio/'+name,bytes:buf.length});
  }
  if(p==='/api/telnyx/events' && req.method==='GET'){
    const me=readSession(req);
    if(!me) return json(res,401,{error:'Sesión no iniciada'});
    if(me.role!=='admin') return json(res,403,{error:'Solo el administrador'});
    let events=[];
    try{ events=fs.readFileSync(TELNYX_EVENTS_FILE,'utf8').split('\n').filter(Boolean).slice(-100)
      .map(line=>{ try{return JSON.parse(line);}catch{return null;} }).filter(Boolean); }
    catch{ events=[]; }
    return json(res,200,{ok:true,events});
  }
  return json(res,404,{error:'No encontrado'});
}

// USDT (TRC-20) one-time payment orders + TxID claims from the hidden
// /pago/ page. Amount/service for generated links live on the server (the
// link carries only an unguessable token), so editing the URL cannot change
// the price. A TxID claim is NOT a confirmed payment: an admin verifies it
// on-chain / in BingX and confirms manually. Nothing is auto-confirmed.
const usdtHits = new Map(); // ip -> submit timestamps (1 h window)
function readUsdtPayments(){
  try{ return fs.readFileSync(USDT_PAYMENTS_FILE,'utf8').split('\n').filter(Boolean)
    .map(line=>{ try{return JSON.parse(line);}catch{return null;} }).filter(Boolean); }
  catch{ return []; }
}
function readUsdtOrders(){
  try{ const d=JSON.parse(fs.readFileSync(USDT_ORDERS_FILE,'utf8'));
    return Array.isArray(d)?d:[]; }catch{ return []; }
}
function saveUsdtOrders(orders){
  const tmp=USDT_ORDERS_FILE+'.tmp';
  fs.writeFileSync(tmp,JSON.stringify(orders,null,1));
  fs.renameSync(tmp,USDT_ORDERS_FILE);
}
const cleanText = (v,max)=>String(v||'').replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,max);
const usdtOrderLink = o => BASE+'/pago/?orden='+o.token;
const pubUsdtOrder = o => ({...o, link:usdtOrderLink(o)});
function requireAdmin(req,res){
  const me=readSession(req);
  if(!me){ json(res,401,{error:'Sesión no iniciada'}); return null; }
  if(me.role!=='admin'){ json(res,403,{error:'Solo el administrador'}); return null; }
  return me;
}
async function usdtApi(req,res,url){
  const p=url.pathname;
  if(p==='/api/usdt/config' && req.method==='GET')
    return json(res,200,{ok:true,network:'TRC-20 (Tron)',currency:'USDT',
      address: USDT_TRC20_ADDRESS || null});
  if(p==='/api/usdt/order' && req.method==='GET'){
    const token=String(url.searchParams.get('orden')||'');
    const o=readUsdtOrders().find(x=>x.token===token);
    if(!o) return json(res,404,{error:'order_not_found'});
    // Public view: only what the payer needs. No client contact exposed.
    return json(res,200,{ok:true,order:{code:o.code,client:o.client,service:o.service,
      amount:o.amount,currency:'USDT',network:'TRC-20',lang:o.lang,status:o.status}});
  }
  if(p==='/api/usdt/submit' && req.method==='POST'){
    const ip=String(req.headers['x-forwarded-for']||req.socket.remoteAddress||'').split(',')[0].trim();
    const now=Date.now();
    const hits=(usdtHits.get(ip)||[]).filter(t=>now-t<60*60e3);
    if(hits.length>=10) return json(res,429,{error:'rate_limited'});
    const b=await body(req);
    const txid=String(b.txid||'').trim().toLowerCase();
    if(!/^[0-9a-f]{64}$/.test(txid)) return json(res,400,{error:'txid_invalid'});
    const contact=cleanText(b.contact,160);
    if(!contact) return json(res,400,{error:'contact_required'});
    if(readUsdtPayments().some(x=>x.txid===txid)) return json(res,409,{error:'txid_duplicate'});
    // Generated one-time order: server amount/service/status win over the URL.
    let order=null, orders=null;
    const token=cleanText(b.orderToken,80);
    if(token){
      orders=readUsdtOrders();
      order=orders.find(x=>x.token===token)||null;
      if(!order) return json(res,404,{error:'order_not_found'});
      if(order.status==='paid') return json(res,409,{error:'order_paid'});
      if(order.status==='cancelled') return json(res,409,{error:'order_cancelled'});
      if(order.status==='txid_submitted') return json(res,409,{error:'order_txid_submitted'});
      if(order.status!=='pending') return json(res,409,{error:'order_closed'});
    }
    const amount=order?order.amount:Number(b.amount);
    if(!Number.isFinite(amount)||amount<=0||amount>1000000) return json(res,400,{error:'amount_invalid'});
    const record={ id:crypto.randomUUID(), txid,
      amount:Math.round(amount*100)/100, currency:'USDT', network:'TRC-20',
      order:order?order.code:cleanText(b.order,80),
      orderId:order?order.id:null,
      service:order?order.service:cleanText(b.service,200),
      name:cleanText(b.name,120)||(order?order.client:''),
      contact, comment:cleanText(b.comment,500),
      lang:order?order.lang:(['ru','es','en'].includes(b.lang)?b.lang:'ru'),
      status:'pending_manual_review',
      ipHash:crypto.createHash('sha256').update(ip).digest('hex').slice(0,16),
      createdAt:new Date().toISOString() };
    try{ fs.appendFileSync(USDT_PAYMENTS_FILE,JSON.stringify(record)+'\n'); }
    catch(e){ console.error('usdt store failed:',e.message); return json(res,500,{error:'store_failed'}); }
    if(order){
      order.status='txid_submitted'; order.txid=txid; order.paymentId=record.id;
      order.submittedAt=record.createdAt;
      try{ saveUsdtOrders(orders); }
      catch(e){ console.error('usdt order save failed:',e.message); }
    }
    hits.push(now); usdtHits.set(ip,hits);
    return json(res,201,{ok:true,id:record.id,status:record.status,
      orderStatus:order?order.status:null});
  }
  if(p==='/api/usdt/orders' && req.method==='GET'){
    if(!requireAdmin(req,res)) return;
    return json(res,200,{ok:true,addressConfigured:!!USDT_TRC20_ADDRESS,
      orders:readUsdtOrders().slice(-200).reverse().map(pubUsdtOrder)});
  }
  if(p==='/api/usdt/orders' && req.method==='POST'){
    if(!requireAdmin(req,res)) return;
    const b=await body(req);
    const client=cleanText(b.client,120), service=cleanText(b.service,200);
    const amount=Number(b.amount);
    if(!client||!service) return json(res,400,{error:'Faltan cliente o servicio'});
    if(!Number.isFinite(amount)||amount<=0||amount>1000000)
      return json(res,400,{error:'Monto USDT no válido'});
    const orders=readUsdtOrders();
    const order={ id:crypto.randomUUID(),
      code:'USDT-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'-'+
        crypto.randomBytes(3).toString('hex').toUpperCase(),
      token:crypto.randomBytes(24).toString('base64url'),
      client, contact:cleanText(b.contact,160), service,
      amount:Math.round(amount*100)/100, currency:'USDT', network:'TRC-20',
      lang:['ru','es','en'].includes(b.lang)?b.lang:'ru',
      status:'pending', txid:null, paymentId:null,
      createdAt:new Date().toISOString(), submittedAt:null,
      confirmedAt:null, cancelledAt:null };
    orders.push(order);
    try{ saveUsdtOrders(orders); }
    catch(e){ console.error('usdt order store failed:',e.message);
      return json(res,500,{error:'store_failed'}); }
    return json(res,201,{ok:true,order:pubUsdtOrder(order)});
  }
  const orderAction=p.match(/^\/api\/usdt\/orders\/([\w-]+)\/(confirm|cancel)$/);
  if(orderAction && req.method==='POST'){
    if(!requireAdmin(req,res)) return;
    const orders=readUsdtOrders();
    const order=orders.find(x=>x.id===orderAction[1]);
    if(!order) return json(res,404,{error:'Pedido no encontrado'});
    if(orderAction[2]==='confirm'){
      if(order.status==='paid') return json(res,409,{error:'Este pedido ya está confirmado como pagado'});
      if(order.status!=='txid_submitted')
        return json(res,409,{error:'Primero el cliente debe enviar el TxID; confirma solo tras verificarlo en Tron/BingX'});
      order.status='paid'; order.confirmedAt=new Date().toISOString();
    }else{
      if(order.status==='paid') return json(res,409,{error:'Un pedido pagado no se puede cancelar'});
      if(order.status==='cancelled') return json(res,409,{error:'Este pedido ya está cancelado'});
      order.status='cancelled'; order.cancelledAt=new Date().toISOString();
    }
    try{ saveUsdtOrders(orders); }
    catch(e){ console.error('usdt order save failed:',e.message);
      return json(res,500,{error:'store_failed'}); }
    return json(res,200,{ok:true,order:pubUsdtOrder(order)});
  }
  if(p==='/api/usdt/payments' && req.method==='GET'){
    if(!requireAdmin(req,res)) return;
    return json(res,200,{ok:true,addressConfigured:!!USDT_TRC20_ADDRESS,
      payments:readUsdtPayments().slice(-200).reverse()});
  }
  return json(res,404,{error:'No encontrado'});
}

const loginFails = new Map(); // ip|code -> failed login timestamps (15 min window)
async function api(req,res,url){
  const p = url.pathname;
  if (p==='/api/socios/mp-webhook' && req.method==='POST'){
    const b = await body(req); const pid = (b.data&&b.data.id)||url.searchParams.get('data.id');
    if (MP_TOKEN && pid){ try{
      const r=await fetch('https://api.mercadopago.com/v1/payments/'+pid,{headers:{'Authorization':'Bearer '+MP_TOKEN}});
      const pay=await r.json();
      if (pay.status==='approved' && pay.currency_id==='MXN'){ const c=db.clients.find(x=>x.id===pay.external_reference);
        // Auto-record only the exact amount we asked for; anything else waits
        // for the admin to check Mercado Pago and confirm manually.
        if(c && c.exactDue!=null && Math.abs(pay.transaction_amount-c.exactDue)<0.01)
          recordPayment(c, pay.transaction_amount, 'mercadopago', pay.id); }
    }catch(e){ console.error('webhook',e.message); } }
    return json(res,200,{ok:true});
  }
  if (p==='/api/socios/login' && req.method==='POST'){
    const b=await body(req); const code=String(b.code||'').trim().toUpperCase();
    const ip=String(req.headers['x-forwarded-for']||req.socket.remoteAddress||'').split(',')[0].trim();
    const key=ip+'|'+code, now=Date.now();
    const fails=(loginFails.get(key)||[]).filter(t=>now-t<15*60e3);
    if(fails.length>=10) return json(res,429,{error:'Demasiados intentos. Espera 15 minutos.'});
    const a=db.agents.find(x=>x.code===code);
    if(!a || !checkPw(String(b.password||''), a.pw)){ fails.push(now); loginFails.set(key,fails);
      return json(res,401,{error:'Código o contraseña incorrectos'}); }
    loginFails.delete(key);
    return json(res,200,{code:a.code,name:a.name,role:a.role},
      {'Set-Cookie':'socios='+makeSession(a.code)+'; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800'});
  }
  if (p==='/api/socios/pay-page' && req.method==='GET'){
    const c=db.clients.find(x=>x.id===url.searchParams.get('c'));
    if(!c) return json(res,404,{error:'Enlace no válido'});
    const {service:s,total,due,quoted}=clientPrice(c);
    return json(res,200,{business:c.business,service:s.name,total,due,status:c.status,quoted,
      payPercent: c.payPercent||(total?Math.round(due/total*100):100), remainder: Math.max(0,Math.round((total-due)*100)/100),
      payUrl: quoted?null:(c.payUrl||(due===s.due?s.payUrl:null)), mpAuto:!!MP_TOKEN});
  }
  const me = readSession(req);
  if(!me) return json(res,401,{error:'Sesión no iniciada'});
  if (p==='/api/socios/logout' && req.method==='POST')
    return json(res,200,{ok:true},{'Set-Cookie':'socios=; Path=/; HttpOnly; Secure; Max-Age=0'});
  if (p==='/api/socios/me') return json(res,200,{code:me.code,name:me.name,role:me.role,services:SERVICES,needs:NEEDS,
    bank: me.bank||null, mpAuto:!!MP_TOKEN});
  if (p==='/api/socios/bank' && req.method==='POST'){
    if(me.role!=='agent') return json(res,403,{error:'Solo un socio guarda sus datos bancarios'});
    const b=await body(req);
    const holder=String(b.holder||'').trim().slice(0,120), bankName=String(b.bank||'').trim().slice(0,80);
    const clabe=String(b.clabe||'').replace(/\D/g,'');
    if(!holder||!bankName) return json(res,400,{error:'Faltan nombre como en el banco o banco'});
    if(clabe.length!==18) return json(res,400,{error:'La CLABE debe tener 18 dígitos'});
    me.bank={holder,bank:bankName,clabe,updatedAt:new Date().toISOString()}; save();
    return json(res,200,{ok:true,bank:me.bank});
  }
  if (p==='/api/socios/change-password' && req.method==='POST'){
    const b=await body(req);
    if(!checkPw(String(b.current||''),me.pw)) return json(res,400,{error:'Contraseña actual incorrecta'});
    if(String(b.next||'').length<8) return json(res,400,{error:'La nueva contraseña debe tener 8+ caracteres'});
    me.pw=hashPw(String(b.next)); save(); return json(res,200,{ok:true});
  }
  if (p==='/api/socios/clients' && req.method==='GET'){
    const list = db.clients.filter(c=>me.role==='admin'||c.agentCode===me.code)
      .map(c=>({...pubClient(c), payments:db.payments.filter(x=>x.clientId===c.id)}));
    return json(res,200,{clients:list, totals:totalsFor(me.role==='admin'?null:me.code),
      agents: me.role==='admin' ? db.agents.filter(a=>a.role==='agent').map(a=>({code:a.code,name:a.name,bank:a.bank||null,
        clients:db.clients.filter(c=>c.agentCode===a.code).length, ...totalsFor(a.code)})) : undefined});
  }
  if (p==='/api/socios/clients' && req.method==='POST'){
    if(me.role!=='agent') return json(res,403,{error:'Solo un socio registra clientes'});
    const b=await body(req); const s=SERVICES.find(x=>x.id===b.serviceId);
    if(!b.business||!b.whatsapp||!s) return json(res,400,{error:'Faltan negocio, WhatsApp o servicio'});
    const phone=normPhone(b.whatsapp);
    if(phone.length<10) return json(res,400,{error:'WhatsApp no válido'});
    if(db.clients.find(c=>normPhone(c.whatsapp)===phone))
      return json(res,409,{error:'Este cliente ya está registrado en SOFIA STUDIO. Un cliente pertenece a un solo socio.'});
    const needs=Array.isArray(b.needs)?b.needs.filter(id=>NEEDS.find(n=>n.id===id)).slice(0,NEEDS.length):[];
    const description=String(b.description||b.note||'').trim().slice(0,1500);
    const needsQuote=!!s.quote||!!b.requestQuote;
    if(needsQuote && !description)
      return json(res,400,{error:'Describe exactamente qué quiere el cliente para cotizar el precio exacto'});
    // The agent may ask for MORE upfront, never less than the service terms:
    // services due in full (diagnóstico, reels, monthly packages, maintenance)
    // stay at 100%, 50/50 services allow 50/70/100.
    const minPct = s.total>0 ? Math.round((s.due||s.total)/s.total*100) : 50;
    const wanted=[50,70,100].includes(Number(b.payPercent))?Number(b.payPercent):minPct;
    const payPercent=Math.max(wanted,minPct);
    const c={ id:crypto.randomUUID(), agentCode:me.code, business:String(b.business).slice(0,120),
      whatsapp:String(b.whatsapp).slice(0,30), serviceId:s.id, needs, description, payPercent,
      note:description.slice(0,300),
      exactTotal: needsQuote?null:s.total,
      exactDue: needsQuote?null:Math.round(s.total*payPercent)/100,
      status: needsQuote?'cotizacion':'registrado', payUrl:null, createdAt:new Date().toISOString() };
    if(!needsQuote && MP_TOKEN && c.exactDue>0){ try{ c.payUrl=await mpCreatePreference(c,s,c.exactDue); }catch(e){ console.error('mp pref',e.message); } }
    db.clients.push(c); save();
    return json(res,201,{client:c, payPage:BASE+'/socios/pagar/?c='+c.id});
  }
  const priceMatch = p.match(/^\/api\/socios\/clients\/([\w-]+)\/set-price$/);
  if (priceMatch && req.method==='POST'){
    if(me.role!=='admin') return json(res,403,{error:'Solo el administrador pone el precio exacto'});
    const c=db.clients.find(x=>x.id===priceMatch[1]); if(!c) return json(res,404,{error:'Cliente no encontrado'});
    if(c.status==='pagado') return json(res,400,{error:'Este cliente ya pagó'});
    const b=await body(req); const total=Number(b.total);
    const pct=[50,70,100].includes(Number(c.payPercent))?Number(c.payPercent):50;
    let due=b.due!=null&&b.due!==''?Number(b.due):Math.round(total*pct)/100;
    if(!total||total<=0||!due||due<=0||due>total) return json(res,400,{error:'Precio no válido'});
    c.exactTotal=Math.round(total*100)/100; c.exactDue=Math.round(due*100)/100;
    c.payPercent=Math.round(c.exactDue/c.exactTotal*100);
    c.status='precio-listo'; c.priceSetAt=new Date().toISOString(); c.payUrl=null;
    const s=SERVICES.find(x=>x.id===c.serviceId);
    if(MP_TOKEN){ try{ c.payUrl=await mpCreatePreference(c,s,c.exactDue); }catch(e){ console.error('mp pref',e.message); } }
    save(); return json(res,200,{client:c});
  }
  const payMatch = p.match(/^\/api\/socios\/clients\/([\w-]+)\/confirm-payment$/);
  if (payMatch && req.method==='POST'){
    if(me.role!=='admin') return json(res,403,{error:'Solo el administrador confirma pagos'});
    const c=db.clients.find(x=>x.id===payMatch[1]); if(!c) return json(res,404,{error:'Cliente no encontrado'});
    if(c.status==='cotizacion') return json(res,400,{error:'Primero pon el precio exacto de este cliente'});
    const b=await body(req); const amount=Number(b.amount);
    if(!amount||amount<=0) return json(res,400,{error:'Monto no válido'});
    return json(res,201,{payment:recordPayment(c,amount,'manual',null)});
  }
  const delMatch = p.match(/^\/api\/socios\/clients\/([\w-]+)\/delete$/);
  if (delMatch && req.method==='POST'){
    if(me.role!=='admin') return json(res,403,{error:'Solo el administrador puede eliminar clientes'});
    const idx=db.clients.findIndex(x=>x.id===delMatch[1]);
    if(idx<0) return json(res,404,{error:'Cliente no encontrado'});
    const b=await body(req);
    const pays=db.payments.filter(x=>x.clientId===delMatch[1]);
    if(pays.length && !b.force)
      return json(res,409,{error:'Este cliente tiene pagos verificados. Confirma la eliminación forzada para borrarlo con sus pagos y comisiones.',payments:pays.length});
    db.clients.splice(idx,1);
    db.payments=db.payments.filter(x=>x.clientId!==delMatch[1]);
    save(); return json(res,200,{ok:true,deletedPayments:pays.length});
  }
  const commMatch = p.match(/^\/api\/socios\/payments\/([\w-]+)\/commission-paid$/);
  if (commMatch && req.method==='POST'){
    if(me.role!=='admin') return json(res,403,{error:'Solo el administrador'});
    const pay=db.payments.find(x=>x.id===commMatch[1]); if(!pay) return json(res,404,{error:'Pago no encontrado'});
    pay.commissionPaid=true; pay.commissionPaidAt=new Date().toISOString(); save();
    return json(res,200,{ok:true});
  }
  if (p==='/api/socios/agents' && req.method==='POST'){
    if(me.role!=='admin') return json(res,403,{error:'Solo el administrador'});
    const b=await body(req); const code=String(b.code||'').trim().toUpperCase();
    if(!/^[A-Z0-9_-]{3,20}$/.test(code)||db.agents.find(a=>a.code===code))
      return json(res,400,{error:'Código no válido o ya existe'});
    if(String(b.password||'').length<8) return json(res,400,{error:'Contraseña de 8+ caracteres'});
    db.agents.push({code,name:String(b.name||code).slice(0,80),role:'agent',pw:hashPw(String(b.password)),createdAt:new Date().toISOString()});
    save(); return json(res,201,{ok:true,code});
  }
  return json(res,404,{error:'No encontrado'});
}


// Reviews: real clients only, moderated. New = pending, never public until
// admin approves in /socios/ session. Seed is Dmitrii's real review.
function readReviews(){
  try{ const d=JSON.parse(fs.readFileSync(REVIEWS_FILE,'utf8')); if(Array.isArray(d)) return d; }catch{}
  const seed=[{id:'dmitrii-2026-12-29',name:'Dmitrii',country:'UAE',stars:5,text:'¡Excelente!',lang:'ru',status:'approved',createdAt:'2026-12-29T18:48:00.000Z',ipHash:null}];
  saveReviews(seed); return seed;
}
function saveReviews(r){ const tmp=REVIEWS_FILE+'.tmp'; fs.writeFileSync(tmp,JSON.stringify(r,null,1)); fs.renameSync(tmp,REVIEWS_FILE); }
const pubReview=r=>({id:r.id,name:r.name,country:r.country,stars:r.stars,text:r.text,lang:r.lang,createdAt:r.createdAt});
async function reviewsApi(req,res,url){
  const p=url.pathname;
  if(p==='/api/reviews' && req.method==='GET'){
    const approved=readReviews().filter(r=>r.status==='approved')
      .sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt))).map(pubReview);
    const avg=approved.length?Math.round(approved.reduce((s,r)=>s+r.stars,0)/approved.length*10)/10:null;
    return json(res,200,{ok:true,reviews:approved,count:approved.length,average:avg});
  }
  if(p==='/api/reviews' && req.method==='POST'){
    const b=await body(req);
    if(b.website) return json(res,200,{ok:true,status:'pending'}); // honeypot: silent
    const name=cleanText(b.name,40), country=cleanText(b.country,40), text=cleanText(b.text,500);
    const stars=Number(b.stars), lang=cleanText(b.lang,5)||'es';
    if(!name||!text||!(stars>=1&&stars<=5)) return json(res,400,{error:'invalid_review'});
    if(Number(b.elapsedMs||0)<3000) return json(res,429,{error:'too_fast'});
    const ip=String(req.headers['x-forwarded-for']||req.socket.remoteAddress||'').split(',')[0].trim();
    const ipHash=crypto.createHash('sha256').update(SECRET+ip).digest('hex');
    const all=readReviews(), now=Date.now();
    const mine=all.filter(r=>r.ipHash===ipHash);
    if(mine.some(r=>now-Date.parse(r.createdAt)<864e5)) return json(res,429,{error:'rate_limited'});
    if(mine.filter(r=>r.status==='pending').length>=3) return json(res,429,{error:'too_many_pending'});
    const norm=text.toLowerCase().replace(/\s+/g,' ');
    if(all.some(r=>r.text.toLowerCase().replace(/\s+/g,' ')===norm)) return json(res,409,{error:'duplicate'});
    const hasLink=/https?:\/\/|www\.|\.com\b|\.ru\b/i.test(text);
    const review={id:crypto.randomUUID(),name,country,stars,text,lang,status:'pending',
      hasLink,createdAt:new Date().toISOString(),ipHash};
    all.push(review); saveReviews(all);
    return json(res,201,{ok:true,status:'pending',id:review.id});
  }
  if(p==='/api/reviews/admin' && req.method==='GET'){
    if(!requireAdmin(req,res)) return;
    return json(res,200,{ok:true,reviews:readReviews().slice().reverse()});
  }
  const m=p.match(/^\/api\/reviews\/([A-Za-z0-9-]+)\/(approve|reject)$/);
  if(m && req.method==='POST'){
    if(!requireAdmin(req,res)) return;
    const all=readReviews(), r=all.find(x=>x.id===m[1]);
    if(!r) return json(res,404,{error:'not_found'});
    r.status=m[2]==='approve'?'approved':'rejected'; r.moderatedAt=new Date().toISOString();
    saveReviews(all);
    return json(res,200,{ok:true,review:pubReview(r),status:r.status});
  }
  return json(res,404,{error:'No encontrado'});
}

const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg',
 '.png':'image/png','.webp':'image/webp','.mp4':'video/mp4','.xml':'application/xml','.txt':'text/plain',
 '.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.ico':'image/x-icon','.woff2':'font/woff2','.mp3':'audio/mpeg','.ogg':'audio/ogg','.m4a':'audio/mp4','.pdf':'application/pdf'};
function serveFile(req,res,file){
  const st=fs.statSync(file); const type=MIME[path.extname(file).toLowerCase()]||'application/octet-stream';
  const cache = file.endsWith('index.html') ? 'no-cache, must-revalidate' : 'public, max-age=86400';
  const range=req.headers.range;
  if(range){ const m=range.match(/bytes=(\d*)-(\d*)/); let start=m[1]?+m[1]:0, end=m[2]?+m[2]:st.size-1;
    res.writeHead(206,{'Content-Type':type,'Content-Range':`bytes ${start}-${end}/${st.size}`,
      'Accept-Ranges':'bytes','Content-Length':end-start+1,'Cache-Control':cache});
    return fs.createReadStream(file,{start,end}).pipe(res); }
  res.writeHead(200,{'Content-Type':type,'Content-Length':st.size,'Accept-Ranges':'bytes','Cache-Control':cache});
  fs.createReadStream(file).pipe(res);
}
const server=http.createServer(async (req,res)=>{
  try{
    const url=new URL(req.url,'http://x');
    if(req.headers.host==='www.sofiastudio.agency'){
      res.writeHead(301,{Location:'https://sofiastudio.agency'+req.url}); return res.end(); }
    if(url.pathname.startsWith('/api/telnyx/')) return await telnyxApi(req,res,url);
    if(url.pathname.startsWith('/audio/')){
      const name=path.basename(decodeURIComponent(url.pathname));
      if(!/^[0-9a-f-]{36}\.mp3$/.test(name)) { res.writeHead(404); return res.end(); }
      const fp=path.join(AUDIO_DIR,name);
      if(!fs.existsSync(fp)) { res.writeHead(404); return res.end(); }
      return serveFile(req,res,fp);
    }
    if(url.pathname.startsWith('/api/usdt/')) return await usdtApi(req,res,url);
    if(url.pathname.startsWith('/api/reviews')) return await reviewsApi(req,res,url);
    if(url.pathname.startsWith('/api/socios/')) return await api(req,res,url);
    let fp=path.normalize(path.join(ROOT,decodeURIComponent(url.pathname)));
    if(!fp.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
    if(fs.existsSync(fp)&&fs.statSync(fp).isDirectory()) fp=path.join(fp,'index.html');
    if(!fs.existsSync(fp)) fp=path.join(ROOT,'index.html');
    serveFile(req,res,fp);
  }catch(e){ console.error(e); res.writeHead(500); res.end('Error'); }
});
server.listen(PORT,()=>console.log('SOFIA STUDIO socios server on',PORT,'data',DATA_DIR,'mpAuto',!!MP_TOKEN));
