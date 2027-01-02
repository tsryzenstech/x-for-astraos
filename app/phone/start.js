// X (for astraOS), on phones: runs before the scripts of x.com, in the page where the person signed in. The page asks its own server
// what it needs; this only keeps the answers, so that page.js can read them. It asks nothing, signs nothing and changes nothing.
(() => {
  if (window.__ax || window !== top) return;
  const H = { got: [], wait: [] }; Object.defineProperty(window, '__ax', { value: H });
  const split = t => { try { return [JSON.parse(t)] } catch (e) { const o = []; for (const l of t.split(/\r?\n/)) if (l.startsWith('{')) try { o.push(JSON.parse(l)) } catch (e) { } return o } };
  const name = u => { let m = /\/graphql\/([\w-]+)\/(\w+)/.exec(u); if (m) return { id: m[1], op: m[2] }; m = /\/1\.1\/((?:friendships|blocks|mutes)\/[\w/]+)\.json/.exec(u); return m && { id: '', op: m[1] } };
  const keep = (u, body, text, status) => { const n = name(u); if (!n) return; let vars = {}; try { const v = new URL(u, location).searchParams.get('variables'); vars = v ? JSON.parse(v) : body ? body[0] === '{' ? JSON.parse(body).variables || {} : Object.fromEntries(new URLSearchParams(body)) : {} } catch (e) { }
    H.got.push({ ...n, vars, parts: split(text || ''), status, at: Date.now() }); if (H.got.length > 60) H.got.shift(); for (const w of H.wait.splice(0)) w() };
  const ask = window.fetch; window.fetch = async function (i, o) {
    const u = String(i && i.url || i); if (!name(u)) return ask.apply(this, arguments);
    let body = o && typeof o.body === 'string' ? o.body : ''; if (!body && i instanceof Request && i.method === 'POST') body = await i.clone().text().catch(() => '');
    const r = await ask.apply(this, arguments); r.clone().text().then(t => keep(u, body, t, r.status)).catch(() => { }); return r };
  const X = XMLHttpRequest.prototype, open = X.open, send = X.send;
  X.open = function (m, u) { this.__u = String(u); return open.apply(this, arguments) };
  X.send = function (b) { if (name(this.__u || '')) this.addEventListener('load', () => { let t = ''; try { t = typeof this.response === 'string' ? this.response : this.responseType === 'json' ? JSON.stringify(this.response) : this.responseText } catch (e) { } keep(this.__u, typeof b === 'string' ? b : '', t, this.status) }); return send.apply(this, arguments) };
})();
