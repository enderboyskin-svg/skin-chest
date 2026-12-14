/**
 * Skin Chest: penghubung antara web (index.html) dan Google Drive pemilik.
 *
 * Semua fungsi tanpa garis bawah di akhir namanya bisa dipanggil dari luar,
 * jadi hanya ada tiga: doGet, api (wajib kode akses), dan setup (hanya pemilik). Ditambah doPost, yaitu pintu ke api untuk web di GitHub Pages.
 * Izin yang diminta hanya drive.file: skrip ini cuma bisa membuka file yang ia buat sendiri.
 */
const DRIVE = "https://www.googleapis.com/drive/v3/files";
const UPLOAD = "https://www.googleapis.com/upload/drive/v3/files";
const FOLDER = "application/vnd.google-apps.folder";
const MAX_LEVELS = 30, MAX_PNG = 200000, MAX_MEMBERS = 40, KEEP_BACKUPS = 14;

/* ================= halaman ================= */
function doGet() {
  return HtmlService.createHtmlOutputFromFile("index")
    .setTitle("Skin Chest")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}

/* ================= persiapan (dijalankan pemilik dari editor) ================= */
/** Membuat folder di Drive dan kode akses pemilik. Jalankan lagi kalau kode pemilik hilang. */
function setup() {
  const me = Session.getEffectiveUser().getEmail();
  if (!me || Session.getActiveUser().getEmail() !== me) throw new Error("Only the owner can run setup.");
  const p = props_();
  if (!p.getProperty("ROOT")) p.setProperty("ROOT", makeFolder_("Skin Chest"));
  const root = p.getProperty("ROOT");
  if (!p.getProperty("BACKUPS")) p.setProperty("BACKUPS", makeFolder_("_Backups", root));
  if (!p.getProperty("DB")) {
    p.setProperty("DB", sendFile_(null, { name: "_skin-chest-data.json", parents: [root] }, "application/json",
      Utilities.base64Encode(JSON.stringify({ v: 1, rev: 0, items: {} }), Utilities.Charset.UTF_8)).id);
    p.setProperty("REV", "0");
  }
  const code = newCode_();
  p.setProperty("OWNER", hash_(code));
  console.log("Kode pemilik (simpan di tempat aman): " + code);
}

/* ================= pintu masuk dari web ================= */
function api(request) {
  try {
    const q = JSON.parse(request), all = props_().getProperties(), me = whoIs_(q.code, all);
    if (!me) throw fail_("unauthorized", "That access code doesn't work.");
    const a = Object.prototype.hasOwnProperty.call(ACTIONS, q.action) ? ACTIONS[q.action] : null;
    if (!a) throw fail_("bad_request", "Unknown action.");
    if (a.owner && me.role !== "owner") throw fail_("forbidden", "Only the owner can do this.");
    return JSON.stringify({ ok: true, data: a.run(q.data || {}, me, all) });
  } catch (e) {
    if (!e.code) console.error(e.stack || String(e));
    return JSON.stringify({ ok: false, code: e.code || "server_error", message: e.code ? e.message : "Google Drive didn't answer. Try again." });
  }
}

const ACTIONS = {
  hello: { run: (d, me) => ({ name: me.name, role: me.role }) },
  changes: { run: changes_ },
  save: { run: (d, me) => locked_(() => save_(d, me)) },
  remove: { run: d => locked_(() => remove_(d)) },
  members: { owner: true, run: (d, me, all) => members_(all).map(publicMember_) },
  addMember: { owner: true, run: d => locked_(() => addMember_(d)) },
  removeMember: { owner: true, run: d => locked_(() => removeMember_(d)) }
};

/* ================= skin ================= */
/** Hanya mengirim skin yang berubah sejak `since`. Kalau tidak ada perubahan, Drive tidak dibuka. */
function changes_(d, me, all) {
  const since = typeof d.since === "number" ? d.since : -1;
  if (since >= 0 && Number(all.REV) === since) return { rev: since };
  const db = readDb_();
  return { rev: db.rev, ids: Object.keys(db.items), items: Object.values(db.items).filter(s => s.rev > since).map(publicSkin_) };
}

function save_(d, me) {
  const clean = checkSkin_(d.item), db = readDb_(), now = Date.now();
  let old = null, id = d.item.id;
  if (id != null) {
    old = Object.prototype.hasOwnProperty.call(db.items, id) ? db.items[id] : null;
    if (!old) throw fail_("gone", "This skin was deleted by someone else.");
    if (old.rev !== d.item.rev) throw fail_("conflict", "Someone else just changed this skin. The latest version is loaded now.");
  } else id = "s" + Utilities.getUuid().replace(/-/g, "").slice(0, 16);
  backup_();
  const skin = Object.assign({ id: id }, clean, { created: old ? old.created : now, updated: now, by: me.name, rev: db.rev + 1 });
  mirror_(skin, old);
  db.items[id] = skin; db.rev++;
  writeDb_(db);
  return { rev: db.rev, item: publicSkin_(skin) };
}

function remove_(d) {
  const db = readDb_();
  const old = Object.prototype.hasOwnProperty.call(db.items, d.id) ? db.items[d.id] : null;
  if (!old) return { rev: db.rev };
  backup_();
  delete db.items[d.id]; db.rev++;
  writeDb_(db);
  // Folder PNG masuk Sampah Drive, jadi masih bisa dikembalikan
  if (old.folder) try { drive_("patch", DRIVE + "/" + old.folder, { trashed: true }); } catch (e) { console.warn("Folder belum terhapus: " + e.message); }
  return { rev: db.rev };
}

function checkSkin_(s) {
  const text = (v, max) => String(v == null ? "" : v).trim().slice(0, max);
  if (!s || typeof s !== "object" || !Array.isArray(s.levels) || !s.levels.length) throw fail_("bad_request", "This skin has no levels.");
  if (s.levels.length > MAX_LEVELS) throw fail_("bad_request", "A skin can hold up to " + MAX_LEVELS + " levels.");
  return {
    name: text(s.name, 60) || "Untitled skin",
    tags: (Array.isArray(s.tags) ? s.tags : []).slice(0, 12).map(t => text(t, 40)).filter(Boolean),
    note: text(s.note, 600),
    levels: s.levels.map((l, i) => {
      const png = l && l.png;
      if (typeof png !== "string" || png.length > MAX_PNG || !/^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+\/]+={0,2}$/.test(png)) throw fail_("bad_request", "Level " + (i + 1) + " is not a valid PNG.");
      return { name: text(l.name, 40) || "Level " + (i + 1), png: png, slim: !!l.slim };
    })
  };
}

function publicSkin_(s) {
  return { id: s.id, name: s.name, tags: s.tags, note: s.note, levels: s.levels, created: s.created, updated: s.updated, by: s.by, rev: s.rev };
}

/** Menyamakan folder PNG di Drive dengan isi skin. Hanya file yang berubah yang dikirim. */
function mirror_(skin, old) {
  const title = fileName_(skin.name);
  skin.folder = old && old.folder;
  if (!skin.folder) skin.folder = makeFolder_(title, props_().getProperty("ROOT"));
  else if (fileName_(old.name) !== title) drive_("patch", DRIVE + "/" + skin.folder, { name: title });
  const before = (old && old.files) || [], jobs = [];
  skin.files = skin.levels.map((l, i) => {
    const was = before[i], f = { id: was && was.id, name: ("0" + (i + 1)).slice(-2) + " " + fileName_(l.name) + ".png", hash: hash_(l.png) };
    if (!was || was.name !== f.name || was.hash !== f.hash)
      jobs.push({ file: f, req: uploadRequest_(f.id, f.id ? { name: f.name } : { name: f.name, parents: [skin.folder] }, "image/png", l.png.split(",")[1]) });
    return f;
  });
  before.slice(skin.levels.length).forEach(f => jobs.push({ req: request_("patch", DRIVE + "/" + f.id, { trashed: true }) }));
  if (!jobs.length) return;
  UrlFetchApp.fetchAll(jobs.map(j => j.req)).forEach((res, i) => { const r = result_(res); if (jobs[i].file) jobs[i].file.id = r.id; });
}

/* ================= data dan cadangan ================= */
function readDb_() {
  const res = UrlFetchApp.fetchAll([request_("get", DRIVE + "/" + props_().getProperty("DB") + "?alt=media")])[0];
  if (res.getResponseCode() !== 200) throw new Error("Data tidak terbaca: " + res.getResponseCode());
  const db = JSON.parse(res.getContentText("UTF-8"));
  if (!db || !db.items || typeof db.rev !== "number") throw new Error("Isi data tidak dikenali");
  return db;
}
function writeDb_(db) {
  sendFile_(props_().getProperty("DB"), {}, "application/json", Utilities.base64Encode(JSON.stringify(db), Utilities.Charset.UTF_8));
  props_().setProperty("REV", String(db.rev));
}
/** Satu salinan data per hari, dibuat sebelum perubahan pertama hari itu. */
function backup_() {
  const p = props_(), day = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd");
  if (p.getProperty("BACKUP_DAY") === day) return;
  try {
    const copy = drive_("post", DRIVE + "/" + p.getProperty("DB") + "/copy", { name: "skin-chest-data " + day + ".json", parents: [p.getProperty("BACKUPS")] });
    const list = JSON.parse(p.getProperty("BACKUP_IDS") || "[]").concat(copy.id);
    p.setProperty("BACKUP_DAY", day);
    while (list.length > KEEP_BACKUPS) drive_("patch", DRIVE + "/" + list.shift(), { trashed: true });
    p.setProperty("BACKUP_IDS", JSON.stringify(list));
  } catch (e) { console.warn("Cadangan harian gagal: " + e.message); }
}

/* ================= anggota dan kode akses ================= */
function members_(all) { return JSON.parse(all.MEMBERS || "[]"); }
function publicMember_(m) { return { id: m.id, name: m.name, created: m.created }; }
function whoIs_(code, all) {
  if (typeof code !== "string" || code.length > 60) return null;
  const h = hash_(code.toUpperCase().replace(/[^A-Z0-9]/g, ""));
  if (all.OWNER && h === all.OWNER) return { name: "Owner", role: "owner" };
  const m = members_(all).find(x => x.hash === h);
  return m ? { name: m.name, role: "member" } : null;
}
function addMember_(d) {
  const name = String(d.name || "").trim().slice(0, 30), list = members_(props_().getProperties());
  if (!name) throw fail_("bad_request", "Type a name first.");
  if (list.some(m => m.name.toLowerCase() === name.toLowerCase())) throw fail_("bad_request", "That name is already on the list.");
  if (list.length >= MAX_MEMBERS) throw fail_("bad_request", "The team list is full.");
  const code = newCode_(), m = { id: Utilities.getUuid().slice(0, 8), name: name, created: Date.now(), hash: hash_(code) };
  props_().setProperty("MEMBERS", JSON.stringify(list.concat(m)));
  return { member: publicMember_(m), code: code };
}
function removeMember_(d) {
  const list = members_(props_().getProperties()).filter(m => m.id !== d.id);
  props_().setProperty("MEMBERS", JSON.stringify(list));
  return list.map(publicMember_);
}
/** 16 huruf acak, tanpa huruf yang mirip angka (I, L, O, U). Yang disimpan hanya sidik jarinya. */
function newCode_() {
  const abc = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid() + Utilities.getUuid());
  return bytes.slice(0, 16).map(b => abc[b & 31]).join("").replace(/(.{4})(?=.)/g, "$1-");
}
function hash_(text) {
  const t = /^[0-9A-Z]{4}(-[0-9A-Z]{4}){3}$/.test(text) ? text.replace(/-/g, "") : text;
  return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, t));
}

/* ================= alat bantu Drive ================= */
function props_() { return PropertiesService.getScriptProperties(); }
function fail_(code, message) { const e = new Error(message); e.code = code; return e; }
function fileName_(s) { return String(s).replace(/[\\\/:*?"<>|\x00-\x1f]+/g, " ").trim().slice(0, 60) || "Untitled"; }
function locked_(fn) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(25000)) throw fail_("busy", "The chest is busy. Try again in a moment.");
  try { return fn(); } finally { lock.releaseLock(); }
}
function request_(method, url, body) {
  const r = { url: url, method: method, headers: { Authorization: "Bearer " + ScriptApp.getOAuthToken() }, muteHttpExceptions: true };
  if (body) { r.contentType = "application/json"; r.payload = JSON.stringify(body); }
  return r;
}
function uploadRequest_(id, meta, mime, base64) {
  const b = "skinchest" + Utilities.getUuid(), r = request_(id ? "patch" : "post", UPLOAD + (id ? "/" + id : "") + "?uploadType=multipart&fields=id");
  r.contentType = "multipart/related; boundary=" + b;
  r.payload = "--" + b + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" + JSON.stringify(meta) +
    "\r\n--" + b + "\r\nContent-Type: " + mime + "\r\nContent-Transfer-Encoding: base64\r\n\r\n" + base64 + "\r\n--" + b + "--";
  return r;
}
function result_(res) {
  if (res.getResponseCode() >= 300) throw new Error("Drive " + res.getResponseCode() + ": " + res.getContentText().slice(0, 300));
  return JSON.parse(res.getContentText());
}
function drive_(method, url, body) { return result_(UrlFetchApp.fetchAll([request_(method, url, body)])[0]); }
function sendFile_(id, meta, mime, base64) { return result_(UrlFetchApp.fetchAll([uploadRequest_(id, meta, mime, base64)])[0]); }
function makeFolder_(name, parent) { return drive_("post", DRIVE + "?fields=id", Object.assign({ name: name, mimeType: FOLDER }, parent ? { parents: [parent] } : {})).id; }
function doPost(e) { return ContentService.createTextOutput(api(e.postData.contents)).setMimeType(ContentService.MimeType.JSON); }
