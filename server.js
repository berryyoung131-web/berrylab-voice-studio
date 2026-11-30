const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { MsEdgeTTS, OUTPUT_FORMAT } = require("msedge-tts");

const PORT = Number(process.env.PORT || 3456);
const ROOT = __dirname;
const DATA_DIR = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : ROOT;
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const LEGACY_KEYS_FILE = path.join(ROOT, ".berrylab-keys.json");
const LEGACY_DATA_FILE = path.join(ROOT, ".berrylab-data.json");
const USERS_FILE = path.join(DATA_DIR, ".berrylab-users.json");
const APP_KEYS_FILE = path.join(DATA_DIR, ".berrylab-app-keys.json");
const SECRET_FILE = path.join(DATA_DIR, ".berrylab-session.secret");

function getSessionSecret() {
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;
  try {
    if (fs.existsSync(SECRET_FILE)) return fs.readFileSync(SECRET_FILE, "utf8").trim();
    const fresh = crypto.randomBytes(32).toString("hex");
    fs.writeFileSync(SECRET_FILE, fresh, "utf8");
    return fresh;
  } catch {
    return "berrylab-fallback-dev-secret";
  }
}

const SESSION_SECRET = getSessionSecret();

function safeUid(uid) {
  return String(uid || "").replace(/[^a-zA-Z0-9_-]/g, "");
}

function userKeysFile(uid) {
  return path.join(DATA_DIR, `.berrylab-keys-${safeUid(uid)}.json`);
}

function userDataFile(uid) {
  return path.join(DATA_DIR, `.berrylab-data-${safeUid(uid)}.json`);
}

function loadUsers() {
  try {
    if (!fs.existsSync(USERS_FILE)) return [];
    const parsed = JSON.parse(fs.readFileSync(USERS_FILE, "utf8") || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  const tmp = `${USERS_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(users, null, 2), "utf8");
  fs.renameSync(tmp, USERS_FILE);
}

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(String(password), salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedHash) {
  const [salt, expectedHex] = String(storedHash || "").split(":");
  if (!salt || !expectedHex) return false;
  const actual = crypto.scryptSync(String(password), salt, 64);
  const expected = Buffer.from(expectedHex, "hex");
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
}

function signSessionToken(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(body).digest("base64url");
  return `${body}.${sig}`;
}

function parseCookies(req) {
  const raw = req.headers.cookie || "";
  const out = {};
  raw.split(";").forEach((part) => {
    const idx = part.indexOf("=");
    if (idx > 0) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  });
  return out;
}

function getSessionUser(req) {
  if (!req) return null;
  const token = parseCookies(req).berrylab_session;
  if (!token || !token.includes(".")) return null;
  const [body, sig] = token.split(".");
  const expectedSig = crypto.createHmac("sha256", SESSION_SECRET).update(body).digest("base64url");
  const sigBuf = Buffer.from(sig || "");
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (!parsed?.uid || (parsed.exp && Date.now() > parsed.exp)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function setSessionCookie(res, user) {
  const token = signSessionToken({
    uid: user.uid,
    email: user.email,
    name: user.name,
    role: user.role || "creator",
    exp: Date.now() + 30 * 24 * 3600 * 1000
  });
  res.setHeader("Set-Cookie", `berrylab_session=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${30 * 24 * 3600}`);
}

function clearSessionCookie(res) {
  res.setHeader("Set-Cookie", "berrylab_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0");
}

function loadWorkspaceData(uid) {
  if (!uid) return { projects: [], activeProjectId: "", rules: [], exportsLog: [], updatedAt: null };
  const file = userDataFile(uid);
  try {
    if (!fs.existsSync(file)) {
      return { projects: [], activeProjectId: "", rules: [], exportsLog: [], updatedAt: null };
    }
    const parsed = JSON.parse(fs.readFileSync(file, "utf8") || "{}");
    return {
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
      activeProjectId: typeof parsed.activeProjectId === "string" ? parsed.activeProjectId : "",
      rules: Array.isArray(parsed.rules) ? parsed.rules : [],
      exportsLog: Array.isArray(parsed.exportsLog) ? parsed.exportsLog : [],
      updatedAt: parsed.updatedAt || null
    };
  } catch {
    return { projects: [], activeProjectId: "", rules: [], exportsLog: [], updatedAt: null };
  }
}

function saveWorkspaceData(payload, uid) {
  if (!uid) throw new Error("Sign in to sync workspace");
  const file = userDataFile(uid);
  const next = {
    projects: Array.isArray(payload.projects) ? payload.projects : [],
    activeProjectId: typeof payload.activeProjectId === "string" ? payload.activeProjectId : "",
    rules: Array.isArray(payload.rules) ? payload.rules : [],
    exportsLog: Array.isArray(payload.exportsLog) ? payload.exportsLog.slice(0, 50) : [],
    updatedAt: new Date().toISOString()
  };
  const tmpFile = `${file}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(next, null, 2), "utf8");
  fs.renameSync(tmpFile, file);
  return next;
}

function loadAppKeys() {
  try {
    if (!fs.existsSync(APP_KEYS_FILE)) return [];
    const parsed = JSON.parse(fs.readFileSync(APP_KEYS_FILE, "utf8") || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveAppKeys(list) {
  const tmp = `${APP_KEYS_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(list, null, 2), "utf8");
  fs.renameSync(tmp, APP_KEYS_FILE);
}

function hashAppKey(raw) {
  return crypto.createHash("sha256").update(String(raw || "")).digest("hex");
}

function getAuthenticatedActor(req) {
  const sessionUser = getSessionUser(req);
  if (sessionUser) return sessionUser;
  const auth = String(req?.headers?.authorization || "");
  if (auth.startsWith("Bearer blv_")) {
    const token = auth.slice(7).trim();
    const h = hashAppKey(token);
    const list = loadAppKeys();
    const match = list.find((k) => k.keyHash === h);
    if (match) {
      match.lastUsedAt = new Date().toISOString();
      try { saveAppKeys(list); } catch {}
      return { uid: match.uid, role: "creator", viaApiKey: true, keyId: match.id };
    }
  }
  return null;
}

function loadPlatformKeys() {
  const envKeys = {
    ...(process.env.ELEVENLABS_API_KEY ? { elevenlabs: process.env.ELEVENLABS_API_KEY } : {}),
    ...(process.env.CLOUDFLARE_API_TOKEN && process.env.CLOUDFLARE_ACCOUNT_ID ? {
      cloudflareToken: process.env.CLOUDFLARE_API_TOKEN,
      cloudflareAccountId: process.env.CLOUDFLARE_ACCOUNT_ID
    } : {}),
    ...(process.env.GEMINI_API_KEY ? { gemini: process.env.GEMINI_API_KEY } : {}),
    ...(process.env.YARNGPT_API_KEY ? { yarngpt: process.env.YARNGPT_API_KEY } : {}),
    ...(process.env.HF_TOKEN ? { huggingface: process.env.HF_TOKEN } : {})
  };
  try {
    const users = loadUsers();
    const owner = users.find((u) => u.role === "owner");
    const ownerFile = owner ? userKeysFile(owner.uid) : null;
    if (ownerFile && fs.existsSync(ownerFile)) {
      return { ...JSON.parse(fs.readFileSync(ownerFile, "utf8") || "{}"), ...envKeys };
    }
    if (fs.existsSync(LEGACY_KEYS_FILE)) {
      return { ...JSON.parse(fs.readFileSync(LEGACY_KEYS_FILE, "utf8") || "{}"), ...envKeys };
    }
  } catch {}
  return envKeys;
}

function loadServerKeys(uid) {
  if (!uid) return {};
  const platform = loadPlatformKeys();
  const file = userKeysFile(uid);
  try {
    if (!fs.existsSync(file)) return platform;
    const own = JSON.parse(fs.readFileSync(file, "utf8") || "{}");
    return { ...platform, ...own };
  } catch {
    return platform;
  }
}

function saveServerKeys(keys, uid) {
  if (!uid) throw new Error("Sign in to save personal API keys");
  const file = userKeysFile(uid);
  const tmpFile = `${file}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(keys, null, 2), "utf8");
  fs.renameSync(tmpFile, file);
}

function maskKey(k) {
  if (!k || k.length < 6) return k ? "••••" : "";
  return `••••${k.slice(-4)}`;
}

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp"
};

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

function readJsonBody(req, maxBytes = 45e6) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > maxBytes) reject(new Error("Payload too large"));
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(raw || "{}"));
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function formatRate(rateNum) {
  const pct = Math.round((Number(rateNum || 1) - 1) * 100);
  return `${pct >= 0 ? "+" : ""}${pct}%`;
}

function formatPitch(pitchNum) {
  const hz = Math.round((Number(pitchNum || 1) - 1) * 40);
  return `${hz >= 0 ? "+" : ""}${hz}Hz`;
}

async function synthesizeEdgeTtsOnce(text, voice, rate, pitch) {
  const tts = new MsEdgeTTS();
  await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
  return new Promise((resolve, reject) => {
    const { audioStream } = tts.toStream(text, {
      rate: formatRate(rate),
      pitch: formatPitch(pitch)
    });
    const chunks = [];
    audioStream.on("data", (chunk) => chunks.push(chunk));
    audioStream.on("end", () => {
      const buf = Buffer.concat(chunks);
      if (!buf.length) reject(new Error("Empty audio stream received"));
      else resolve(buf);
    });
    audioStream.on("error", (err) => reject(err));
  });
}

async function handleTts(req, res) {
  try {
    const { text, voice = "en-US-AndrewMultilingualNeural", rate = 1, pitch = 1 } = await readJsonBody(req);
    const trimmed = String(text || "").trim();
    if (!trimmed) {
      return sendJson(res, 400, { error: "Text is required." });
    }

    let lastErr;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const buffer = await synthesizeEdgeTtsOnce(trimmed, voice, rate, pitch);
        res.writeHead(200, {
          "Content-Type": "audio/mpeg",
          "Content-Length": buffer.length,
          "Cache-Control": "no-store"
        });
        return res.end(buffer);
      } catch (err) {
        lastErr = err;
        await sleep(250 * (attempt + 1));
      }
    }
    sendJson(res, 502, { error: lastErr?.message || "TTS stream failed after retries" });
  } catch (err) {
    sendJson(res, 500, { error: err.message || "Failed to generate speech" });
  }
}

function handleStatic(req, res) {
  const cleanUrl = (req.url || "/").split("?")[0];
  const relPath = cleanUrl === "/"
    ? "landing.html"
    : cleanUrl === "/studio"
    ? "index.html"
    : cleanUrl.replace(/^\/+/, "");
  const filePath = path.join(ROOT, relPath);

  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      return res.end("Not found");
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(content);
  });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function findDeepKey(obj, keys) {
  if (!obj || typeof obj !== "object") return null;
  for (const k of keys) {
    if (obj[k] !== undefined && obj[k] !== null && obj[k] !== "") return obj[k];
  }
  for (const val of Object.values(obj)) {
    if (val && typeof val === "object") {
      const found = findDeepKey(val, keys);
      if (found) return found;
    }
  }
  return null;
}

async function handleYarnGpt(req, res) {
  try {
    const { text, voice = "idera", apiKey } = await readJsonBody(req);
    const trimmed = String(text || "").trim();
    const stored = loadServerKeys(getAuthenticatedActor(req)?.uid);
    const key = String(apiKey || stored.yarngpt || "").trim();
    if (!trimmed) return sendJson(res, 400, { error: "Text is required." });
    if (!key) return sendJson(res, 400, { error: "YarnGPT API key is not configured." });

    const upstream = await fetch("https://api.yarngpt.ai/api/v1/tts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "Idempotency-Key": crypto.randomUUID()
      },
      body: JSON.stringify({
        text: trimmed,
        voice: String(voice || "idera").toLowerCase(),
        output_format: "mp3"
      })
    });

    if (!upstream.ok) {
      const errText = await upstream.text().catch(() => "");
      return sendJson(res, upstream.status, {
        error: errText || `YarnGPT returned ${upstream.status}`
      });
    }

    const contentType = (upstream.headers.get("content-type") || "").toLowerCase();
    if (contentType.startsWith("audio/")) {
      const buffer = Buffer.from(await upstream.arrayBuffer());
      res.writeHead(200, {
        "Content-Type": contentType,
        "Content-Length": buffer.length,
        "Cache-Control": "no-store"
      });
      return res.end(buffer);
    }

    const data = await upstream.json();
    let audioUrl = findDeepKey(data, ["audio_url", "audioUrl", "url"]);
    const jobId = findDeepKey(data, ["job_id", "jobId", "id"]);

    if (!audioUrl && jobId) {
      for (let attempt = 0; attempt < 30; attempt++) {
        await sleep(1000);
        const statusRes = await fetch(`https://api.yarngpt.ai/api/v1/status/${encodeURIComponent(jobId)}`, {
          headers: { Authorization: `Bearer ${key}` }
        });
        if (!statusRes.ok) {
          const errText = await statusRes.text().catch(() => "");
          return sendJson(res, statusRes.status, {
            error: errText || `YarnGPT status error ${statusRes.status}`
          });
        }
        const statusData = await statusRes.json();
        audioUrl = findDeepKey(statusData, ["audio_url", "audioUrl", "url"]);
        if (audioUrl) break;
        const jobStatus = String(findDeepKey(statusData, ["status", "state"]) || "").toLowerCase();
        if (jobStatus === "failed" || jobStatus === "error") {
          return sendJson(res, 502, {
            error: findDeepKey(statusData, ["error", "message"]) || "YarnGPT job failed"
          });
        }
      }
    }

    if (!audioUrl) {
      return sendJson(res, 502, { error: `Unexpected YarnGPT response: ${JSON.stringify(data)}` });
    }

    const audioRes = await fetch(audioUrl);
    if (!audioRes.ok) {
      return sendJson(res, 502, { error: `Failed to download YarnGPT audio (${audioRes.status})` });
    }
    const audioBuf = Buffer.from(await audioRes.arrayBuffer());
    res.writeHead(200, {
      "Content-Type": audioRes.headers.get("content-type") || "audio/mpeg",
      "Content-Length": audioBuf.length,
      "Cache-Control": "no-store"
    });
    res.end(audioBuf);
  } catch (err) {
    sendJson(res, 500, { error: err.message || "YarnGPT request failed" });
  }
}

async function handleElevenLabs(req, res) {
  try {
    const { text, voiceId = "pNInz6obpgDQGcFmaJgB", apiKey, stability = 0.45, similarity = 0.78 } = await readJsonBody(req);
    const trimmed = String(text || "").trim();
    const stored = loadServerKeys(getAuthenticatedActor(req)?.uid);
    const key = String(apiKey || stored.elevenlabs || "").trim();
    if (!trimmed) return sendJson(res, 400, { error: "Text is required." });
    if (!key) {
      try {
        const fallbackBuf = await synthesizeEdgeTtsOnce(trimmed, "en-NG-AbeoNeural", 0.98, 1.0);
        res.writeHead(200, { "Content-Type": "audio/mpeg", "Content-Length": fallbackBuf.length, "Cache-Control": "no-store" });
        return res.end(fallbackBuf);
      } catch {
        return sendJson(res, 400, { error: "ElevenLabs API key is not configured." });
      }
    }

    const upstream = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`, {
      method: "POST",
      headers: {
        "xi-api-key": key,
        "Content-Type": "application/json",
        Accept: "audio/mpeg"
      },
      body: JSON.stringify({
        text: trimmed,
        model_id: "eleven_multilingual_v2",
        voice_settings: {
          stability: Math.min(1, Math.max(0, Number(stability) || 0.45)),
          similarity_boost: Math.min(1, Math.max(0, Number(similarity) || 0.78)),
          style: 0.3,
          use_speaker_boost: true
        }
      })
    });
    if (!upstream.ok) {
      const errText = await upstream.text().catch(() => "");
      if (upstream.status === 404 || errText.includes("voice_not_found")) {
        try {
          const fallbackBuf = await synthesizeEdgeTtsOnce(trimmed, "en-NG-AbeoNeural", 0.98, 1.0);
          res.writeHead(200, { "Content-Type": "audio/mpeg", "Content-Length": fallbackBuf.length, "Cache-Control": "no-store" });
          return res.end(fallbackBuf);
        } catch {}
      }
      return sendJson(res, upstream.status, { error: errText || `ElevenLabs error ${upstream.status}` });
    }
    const buf = Buffer.from(await upstream.arrayBuffer());
    res.writeHead(200, { "Content-Type": "audio/mpeg", "Content-Length": buf.length, "Cache-Control": "no-store" });
    res.end(buf);
  } catch (err) {
    sendJson(res, 500, { error: err.message || "ElevenLabs request failed" });
  }
}

async function handleElevenLabsVoices(req, res) {
  try {
    const stored = loadServerKeys(getAuthenticatedActor(req)?.uid);
    if (!stored.elevenlabs) return sendJson(res, 200, { voices: [] });
    const r = await fetch("https://api.elevenlabs.io/v1/voices", {
      headers: { "xi-api-key": stored.elevenlabs }
    });
    if (!r.ok) return sendJson(res, r.status, { voices: [], error: `ElevenLabs returned ${r.status}` });
    const data = await r.json().catch(() => ({}));
    const voices = (data.voices || []).map((v) => ({
      voice_id: v.voice_id,
      name: v.name,
      category: v.category,
      labels: v.labels || {},
      description: v.description || "",
      preview_url: v.preview_url || "",
      samples: (v.samples || []).map((s) => s.file_name || s.sample_id)
    }));
    return sendJson(res, 200, { voices });
  } catch (err) {
    return sendJson(res, 500, { voices: [], error: err.message || "Failed to load voices" });
  }
}

async function handleProvidersGet(req, res) {
  const user = getSessionUser(req);
  const isOwner = user?.role === "owner";
  const stored = loadServerKeys(user?.uid);
  const maskIfOwner = (val) => (isOwner ? maskKey(val || "") : "");
  sendJson(res, 200, {
    isOwner,
    signedIn: Boolean(user),
    msedge: { configured: true, status: "ready" },
    yarngpt: { configured: Boolean(stored.yarngpt), masked: maskIfOwner(stored.yarngpt) },
    elevenlabs: { configured: Boolean(stored.elevenlabs), masked: maskIfOwner(stored.elevenlabs) },
    huggingface: { configured: Boolean(stored.huggingface), masked: maskIfOwner(stored.huggingface) },
    gemini: { configured: Boolean(stored.gemini), masked: maskIfOwner(stored.gemini) },
    cloudflare: { configured: Boolean(stored.cloudflareToken && stored.cloudflareAccountId), masked: maskIfOwner(stored.cloudflareToken) }
  });
}

async function handleProvidersSave(req, res) {
  try {
    const user = getSessionUser(req);
    if (!user || user.role !== "owner") {
      return sendJson(res, 403, { error: "Only the studio owner can edit backend AI provider keys." });
    }
    const { provider, apiKey, accountId } = await readJsonBody(req);
    if (!["yarngpt", "elevenlabs", "huggingface", "gemini", "cloudflare"].includes(provider)) {
      return sendJson(res, 400, { error: "Unsupported provider" });
    }
    const stored = loadServerKeys(user.uid);
    const clean = String(apiKey || "").trim();
    if (provider === "cloudflare") {
      const acc = String(accountId || "").trim();
      if (clean && acc) {
        stored.cloudflareToken = clean;
        stored.cloudflareAccountId = acc;
      } else {
        delete stored.cloudflareToken;
        delete stored.cloudflareAccountId;
      }
      saveServerKeys(stored, user.uid);
      return sendJson(res, 200, { ok: true, configured: Boolean(clean && acc), masked: maskKey(clean) });
    }
    if (clean) stored[provider] = clean;
    else delete stored[provider];
    saveServerKeys(stored, user.uid);
    sendJson(res, 200, { ok: true, configured: Boolean(clean), masked: maskKey(clean) });
  } catch (err) {
    sendJson(res, 500, { error: err.message });
  }
}

async function handleProvidersTest(req, res) {
  try {
    const { provider } = await readJsonBody(req);
    const stored = loadServerKeys(getAuthenticatedActor(req)?.uid);
    if (provider === "msedge") {
      const tts = new MsEdgeTTS();
      const voices = await tts.getVoices();
      return sendJson(res, 200, { ok: voices.length > 0, message: `${voices.length} neural voices reachable.` });
    }
    if (provider === "elevenlabs") {
      if (!stored.elevenlabs) return sendJson(res, 400, { ok: false, message: "No ElevenLabs API key saved." });
      const r = await fetch("https://api.elevenlabs.io/v1/user", { headers: { "xi-api-key": stored.elevenlabs } });
      return sendJson(res, r.ok ? 200 : 401, { ok: r.ok, message: r.ok ? "ElevenLabs connection verified." : `ElevenLabs returned ${r.status}` });
    }
    if (provider === "yarngpt") {
      if (!stored.yarngpt) return sendJson(res, 400, { ok: false, message: "No YarnGPT API key saved." });
      const r = await fetch("https://api.yarngpt.ai/api/v1/tts", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${stored.yarngpt}`,
          "Content-Type": "application/json",
          "Idempotency-Key": crypto.randomUUID()
        },
        body: JSON.stringify({ text: "Test", voice: "idera", output_format: "mp3" })
      });
      return sendJson(res, r.ok ? 200 : r.status, { ok: r.ok, message: r.ok ? "YarnGPT connection verified." : `YarnGPT returned ${r.status}` });
    }
    if (provider === "huggingface") {
      if (!stored.huggingface) return sendJson(res, 400, { ok: false, message: "No Hugging Face token saved." });
      const r = await fetch("https://huggingface.co/api/whoami-v2", {
        headers: { Authorization: `Bearer ${stored.huggingface}` }
      });
      return sendJson(res, r.ok ? 200 : 401, { ok: r.ok, message: r.ok ? "Hugging Face token verified." : `Hugging Face returned ${r.status}` });
    }
    if (provider === "gemini") {
      if (!stored.gemini) return sendJson(res, 400, { ok: false, message: "No Google AI Studio API key saved." });
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(stored.gemini)}`);
      return sendJson(res, r.ok ? 200 : 401, { ok: r.ok ? 200 : 401, ok_flag: r.ok, message: r.ok ? "Google AI Studio key verified." : `Google AI Studio returned ${r.status}` });
    }
    if (provider === "cloudflare") {
      if (!stored.cloudflareToken || !stored.cloudflareAccountId) {
        return sendJson(res, 400, { ok: false, message: "Save both Cloudflare Account ID and API Token first." });
      }
      const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(stored.cloudflareAccountId)}/ai/models/search?per_page=1`, {
        headers: { Authorization: `Bearer ${stored.cloudflareToken}` }
      });
      return sendJson(res, r.ok ? 200 : 401, { ok: r.ok, message: r.ok ? "Cloudflare Workers AI connected (10,000 free Neurons/day)." : `Cloudflare returned ${r.status}` });
    }
    sendJson(res, 400, { ok: false, message: "Unknown provider" });
  } catch (err) {
    sendJson(res, 500, { ok: false, message: err.message });
  }
}

async function handleTranslate(req, res) {
  try {
    const { text, sourceLang = "en", targetLang = "fr" } = await readJsonBody(req);
    const trimmed = String(text || "").trim();
    if (!trimmed) return sendJson(res, 400, { error: "Text is required." });
    if (sourceLang === targetLang) return sendJson(res, 200, { translatedText: trimmed });

    // Split into <=450-char chunks for MyMemory free API
    const chunks = [];
    let cur = "";
    for (const sentence of trimmed.split(/(?<=[.!?])\s+/)) {
      if ((cur + " " + sentence).length > 440) {
        if (cur) chunks.push(cur.trim());
        cur = sentence;
      } else {
        cur = cur ? `${cur} ${sentence}` : sentence;
      }
    }
    if (cur) chunks.push(cur.trim());

    const results = [];
    for (const part of chunks) {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(part)}&langpair=${encodeURIComponent(sourceLang)}|${encodeURIComponent(targetLang)}`;
      const r = await fetch(url);
      if (!r.ok) throw new Error(`Translation service returned ${r.status}`);
      const data = await r.json();
      const translated = data?.responseData?.translatedText;
      if (!translated) throw new Error("Empty translation received");
      results.push(translated);
    }
    sendJson(res, 200, { translatedText: results.join(" ") });
  } catch (err) {
    sendJson(res, 502, { error: err.message || "Translation failed" });
  }
}

async function handleTranscribe(req, res) {
  try {
    const { audioBase64, mimeType = "audio/mpeg", fileName = "audio.mp3" } = await readJsonBody(req);
    const stored = loadServerKeys(getAuthenticatedActor(req)?.uid);
    if (!stored.elevenlabs) {
      return sendJson(res, 400, {
        error: "Audio file transcription requires an ElevenLabs API key in Settings → ElevenLabs Cloud (or use Live Microphone Dictation in the browser)."
      });
    }
    if (!audioBase64) return sendJson(res, 400, { error: "Audio file is required." });

    const buf = Buffer.from(audioBase64, "base64");
    const form = new FormData();
    form.append("model_id", "scribe_v1");
    form.append("file", new Blob([buf], { type: mimeType }), fileName);

    const upstream = await fetch("https://api.elevenlabs.io/v1/speech-to-text", {
      method: "POST",
      headers: { "xi-api-key": stored.elevenlabs },
      body: form
    });
    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      return sendJson(res, upstream.status, { error: data?.detail?.message || data?.error || `Transcription failed (${upstream.status})` });
    }
    sendJson(res, 200, { text: data.text || "", language: data.language_code || "en" });
  } catch (err) {
    sendJson(res, 500, { error: err.message || "Transcription failed" });
  }
}

async function handleVoiceClone(req, res) {
  try {
    const { name, description = "", audioBase64, mimeType = "audio/mpeg", fileName = "sample.mp3" } = await readJsonBody(req);
    const stored = loadServerKeys(getAuthenticatedActor(req)?.uid);
    if (!stored.elevenlabs) {
      return sendJson(res, 400, {
        error: "Voice cloning requires an ElevenLabs API key in Settings → ElevenLabs Cloud."
      });
    }
    if (!name || !audioBase64) {
      return sendJson(res, 400, { error: "Voice name and audio sample are required." });
    }

    const buf = Buffer.from(audioBase64, "base64");
    const form = new FormData();
    form.append("name", String(name).trim());
    if (description) form.append("description", String(description).trim());
    form.append("files", new Blob([buf], { type: mimeType }), fileName);

    const upstream = await fetch("https://api.elevenlabs.io/v1/voices/add", {
      method: "POST",
      headers: { "xi-api-key": stored.elevenlabs },
      body: form
    });
    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      return sendJson(res, upstream.status, { error: data?.detail?.message || data?.error || `Voice cloning failed (${upstream.status})` });
    }
    sendJson(res, 200, { ok: true, voiceId: data.voice_id, name: String(name).trim() });
  } catch (err) {
    sendJson(res, 500, { error: err.message || "Voice cloning failed" });
  }
}

function trimPromptToLimit(text, maxLen) {
  if (text.length <= maxLen) return text;
  const slice = text.slice(0, maxLen);
  const lastSentence = Math.max(slice.lastIndexOf(". "), slice.lastIndexOf("! "), slice.lastIndexOf("? "));
  if (lastSentence >= Math.floor(maxLen * 0.7)) {
    return slice.slice(0, lastSentence + 1).trim();
  }
  const lastBreak = Math.max(slice.lastIndexOf(", "), slice.lastIndexOf(" "));
  if (lastBreak >= Math.floor(maxLen * 0.7)) {
    return slice.slice(0, lastBreak).trim();
  }
  return slice.trim();
}

async function handleGenerateImage(req, res) {
  try {
    const { prompt, width = 1024, height = 1024, model = "flux" } = await readJsonBody(req);
    const trimmed = String(prompt || "").trim();
    if (!trimmed) return sendJson(res, 400, { error: "Image prompt is required." });

    const w = Math.min(1280, Math.max(512, Number(width) || 1024));
    const h = Math.min(1280, Math.max(512, Number(height) || 1024));
    const stored = loadServerKeys(getAuthenticatedActor(req)?.uid);

    if (model === "flux-cf") {
      if (!stored.cloudflareToken || !stored.cloudflareAccountId) {
        return sendJson(res, 400, {
          error: "Add your Cloudflare Account ID and Workers AI Token in Settings → Cloudflare Workers AI first."
        });
      }
      const cfPrompt = trimPromptToLimit(trimmed, 2048);
      const cfUrl = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(stored.cloudflareAccountId)}/ai/run/@cf/black-forest-labs/flux-1-schnell`;
      const upstream = await fetch(cfUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${stored.cloudflareToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ prompt: cfPrompt, steps: 4 })
      });
      const ctype = (upstream.headers.get("content-type") || "").toLowerCase();
      if (!upstream.ok) {
        const errText = await upstream.text().catch(() => "");
        let msg = errText || `Cloudflare returned ${upstream.status}`;
        try {
          const parsed = JSON.parse(errText);
          if (parsed?.errors?.[0]?.message) msg = parsed.errors[0].message;
        } catch {}
        return sendJson(res, upstream.status, { error: msg });
      }
      let buf;
      let outType = "image/jpeg";
      if (ctype.includes("application/json")) {
        const data = await upstream.json();
        const b64 = data?.result?.image;
        if (!b64) return sendJson(res, 502, { error: data?.errors?.[0]?.message || "Cloudflare did not return an image." });
        buf = Buffer.from(b64, "base64");
      } else {
        outType = ctype || "image/jpeg";
        buf = Buffer.from(await upstream.arrayBuffer());
      }
      res.writeHead(200, { "Content-Type": outType, "Content-Length": buf.length, "Cache-Control": "no-store" });
      return res.end(buf);
    }

    if (model === "nano-banana") {
      if (!stored.gemini) {
        return sendJson(res, 400, {
          error: "Add your Google AI Studio API key in Settings → Google AI Studio (Nano Banana) first."
        });
      }
      const aspectHint = w > h ? "16:9 widescreen" : h > w ? "9:16 vertical portrait" : "1:1 square";
      const upstream = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent", {
        method: "POST",
        headers: {
          "x-goog-api-key": stored.gemini,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${trimmed} (${aspectHint} composition)` }] }]
        })
      });
      const data = await upstream.json().catch(() => ({}));
      if (!upstream.ok) {
        return sendJson(res, upstream.status, { error: data?.error?.message || `Google AI Studio returned ${upstream.status}` });
      }
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const imgPart = parts.find((p) => p.inlineData?.data);
      if (!imgPart) {
        return sendJson(res, 502, { error: "Google AI Studio did not return image data." });
      }
      const buf = Buffer.from(imgPart.inlineData.data, "base64");
      res.writeHead(200, {
        "Content-Type": imgPart.inlineData.mimeType || "image/png",
        "Content-Length": buf.length,
        "Cache-Control": "no-store"
      });
      return res.end(buf);
    }

    if (model === "ai-horde") {
      const hw = w > h ? 768 : 512;
      const hh = h > w ? 768 : 512;
      const startRes = await fetch("https://aihorde.net/api/v2/generate/async", {
        method: "POST",
        headers: {
          apikey: "0000000000",
          "Content-Type": "application/json",
          "Client-Agent": "BerryLabVoice:1.0:berrylab"
        },
        body: JSON.stringify({
          prompt: trimmed,
          params: { width: hw, height: hh, steps: 20, n: 1 }
        })
      });
      const startData = await startRes.json().catch(() => ({}));
      if (!startRes.ok || !startData.id) {
        return sendJson(res, startRes.status || 502, { error: startData.message || "AI Horde failed to queue job" });
      }
      for (let i = 0; i < 40; i++) {
        await sleep(1500);
        const chk = await fetch(`https://aihorde.net/api/v2/generate/check/${startData.id}`);
        const chkData = await chk.json().catch(() => ({}));
        if (chkData.faulted) return sendJson(res, 502, { error: "AI Horde generation faulted" });
        if (chkData.done) break;
      }
      const stRes = await fetch(`https://aihorde.net/api/v2/generate/status/${startData.id}`);
      const stData = await stRes.json().catch(() => ({}));
      const imgVal = stData?.generations?.[0]?.img;
      if (!imgVal) return sendJson(res, 502, { error: "AI Horde timed out or returned no image" });
      let buf;
      let outType = "image/webp";
      if (imgVal.startsWith("http")) {
        const dl = await fetch(imgVal);
        outType = dl.headers.get("content-type") || "image/webp";
        buf = Buffer.from(await dl.arrayBuffer());
      } else {
        buf = Buffer.from(imgVal, "base64");
      }
      res.writeHead(200, { "Content-Type": outType, "Content-Length": buf.length, "Cache-Control": "no-store" });
      return res.end(buf);
    }

    if (model === "flux-hf" || model === "sdxl-hf") {
      if (!stored.huggingface) {
        return sendJson(res, 400, {
          error: "Add a free Hugging Face token in Settings → Hugging Face (FLUX & Stable Diffusion) to use this model."
        });
      }
      const hfUrl = model === "sdxl-hf"
        ? "https://router.huggingface.co/fal-ai/fal-ai/fast-sdxl"
        : "https://router.huggingface.co/fal-ai/fal-ai/flux/schnell";
      const upstream = await fetch(hfUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${stored.huggingface}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt: trimmed,
          image_size: { width: w, height: h }
        })
      });
      if (!upstream.ok) {
        const errText = await upstream.text().catch(() => "");
        return sendJson(res, upstream.status, { error: errText || `Hugging Face returned ${upstream.status}` });
      }
      const ctype = (upstream.headers.get("content-type") || "").toLowerCase();
      let buf;
      let outType = ctype || "image/jpeg";
      if (ctype.includes("application/json")) {
        const data = await upstream.json();
        const imgUrl = data?.images?.[0]?.url || data?.image?.url || data?.url;
        if (!imgUrl) return sendJson(res, 502, { error: `Unexpected image response: ${JSON.stringify(data)}` });
        const imgRes = await fetch(imgUrl);
        if (!imgRes.ok) return sendJson(res, 502, { error: `Failed to download generated image (${imgRes.status})` });
        outType = imgRes.headers.get("content-type") || "image/jpeg";
        buf = Buffer.from(await imgRes.arrayBuffer());
      } else {
        buf = Buffer.from(await upstream.arrayBuffer());
      }
      res.writeHead(200, {
        "Content-Type": outType,
        "Content-Length": buf.length,
        "Cache-Control": "no-store"
      });
      return res.end(buf);
    }

    const seed = Math.floor(Math.random() * 1e6);
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(trimmed)}?width=${w}&height=${h}&seed=${seed}&model=flux&nologo=true`;

    const upstream = await fetch(url);
    if (!upstream.ok) {
      return sendJson(res, upstream.status, {
        error: `Free fallback image service returned ${upstream.status}. For reliable high-quality images, add a free Hugging Face token in Settings and choose FLUX.1-schnell or Stable Diffusion XL.`
      });
    }
    const buf = Buffer.from(await upstream.arrayBuffer());
    res.writeHead(200, {
      "Content-Type": upstream.headers.get("content-type") || "image/jpeg",
      "Content-Length": buf.length,
      "Cache-Control": "no-store"
    });
    res.end(buf);
  } catch (err) {
    sendJson(res, 502, { error: err.message || "Image generation failed" });
  }
}

async function handleAiText(req, res) {
  try {
    const { system = "", prompt = "", temperature = 0.7, maxTokens = 1600, provider = "auto" } = await readJsonBody(req);
    const userPrompt = String(prompt || "").trim();
    if (!userPrompt) return sendJson(res, 400, { error: "Prompt is required." });

    const stored = loadServerKeys(getAuthenticatedActor(req)?.uid);
    const hasCf = Boolean(stored.cloudflareToken && stored.cloudflareAccountId);
    const hasGemini = Boolean(stored.gemini);

    const tryOrder = provider === "gemini"
      ? ["gemini", "cloudflare"]
      : provider === "cloudflare"
      ? ["cloudflare", "gemini"]
      : ["cloudflare", "gemini"];

    let lastErr = "No free AI text provider configured. Add Cloudflare Workers AI or Google AI Studio in Settings.";
    for (const p of tryOrder) {
      if (p === "cloudflare" && hasCf) {
        const model = "@cf/meta/llama-3.1-8b-instruct";
        const cfUrl = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(stored.cloudflareAccountId)}/ai/run/${model}`;
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 30000);
        try {
          const r = await fetch(cfUrl, {
            method: "POST",
            signal: controller.signal,
            headers: {
              Authorization: `Bearer ${stored.cloudflareToken}`,
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              messages: [
                ...(system ? [{ role: "system", content: String(system) }] : []),
                { role: "user", content: userPrompt }
              ],
              temperature: Number(temperature) || 0.7,
              max_tokens: Math.min(2048, Number(maxTokens) || 1600)
            })
          });
          const data = await r.json().catch(() => ({}));
          const rawResp = data?.result?.response;
          const textOut = typeof rawResp === "string"
            ? rawResp.trim()
            : rawResp && typeof rawResp === "object"
            ? JSON.stringify(rawResp)
            : "";
          if (r.ok && textOut) {
            return sendJson(res, 200, {
              text: textOut,
              provider: "Cloudflare Workers AI",
              model
            });
          }
          lastErr = data?.errors?.[0]?.message || `Cloudflare AI returned ${r.status}`;
        } catch (err) {
          lastErr = err.name === "AbortError" ? "Cloudflare AI request timed out." : (err.message || "Cloudflare AI failed");
        } finally {
          clearTimeout(timer);
        }
      }

      if (p === "gemini" && hasGemini) {
        const model = "gemini-2.5-flash";
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 30000);
        try {
          const r = await fetch(url, {
            method: "POST",
            signal: controller.signal,
            headers: {
              "x-goog-api-key": stored.gemini,
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              ...(system ? { systemInstruction: { parts: [{ text: String(system) }] } } : {}),
              contents: [{ parts: [{ text: userPrompt }] }],
              generationConfig: { temperature: Number(temperature) || 0.7, maxOutputTokens: Math.min(4096, Number(maxTokens) || 1600) }
            })
          });
          const data = await r.json().catch(() => ({}));
          const outText = data?.candidates?.[0]?.content?.parts?.map((pt) => pt.text || "").join("") || "";
          if (r.ok && outText.trim()) {
            return sendJson(res, 200, {
              text: outText.trim(),
              provider: "Google AI Studio",
              model
            });
          }
          lastErr = data?.error?.message || `Google AI Studio returned ${r.status}`;
        } catch (err) {
          lastErr = err.name === "AbortError" ? "Google AI Studio request timed out." : (err.message || "Google AI Studio failed");
        } finally {
          clearTimeout(timer);
        }
      }
    }

    return sendJson(res, hasCf || hasGemini ? 502 : 400, { error: lastErr });
  } catch (err) {
    return sendJson(res, 500, { error: err.message || "AI text request failed" });
  }
}

async function handleWikiSearch(req, res) {
  try {
    const { query = "" } = await readJsonBody(req);
    const q = String(query || "").trim();
    if (!q) return sendJson(res, 400, { error: "Search query is required." });
    const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&srlimit=4&format=json`;
    const r = await fetch(url, { headers: { "User-Agent": "BerryLabVoiceStudio/1.0" } });
    if (!r.ok) return sendJson(res, 502, { error: `Wikipedia search returned ${r.status}` });
    const data = await r.json();
    const results = (data?.query?.search || []).map((item) => ({
      title: item.title,
      snippet: String(item.snippet || "").replace(/<[^>]+>/g, ""),
      url: `https://en.wikipedia.org/wiki/${encodeURIComponent(String(item.title || "").replace(/\s+/g, "_"))}`
    }));
    return sendJson(res, 200, { results });
  } catch (err) {
    return sendJson(res, 502, { error: err.message || "Research lookup failed" });
  }
}

async function handleAuthMe(req, res) {
  const user = getSessionUser(req);
  const users = loadUsers();
  return sendJson(res, 200, {
    user: user ? { uid: user.uid, email: user.email, name: user.name, role: user.role } : null,
    hasOwner: users.length > 0
  });
}

async function handleAuthRegister(req, res) {
  try {
    const { name = "", email = "", password = "" } = await readJsonBody(req);
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanName = String(name).trim() || cleanEmail.split("@")[0] || "Creator";
    if (!cleanEmail || !cleanEmail.includes("@")) return sendJson(res, 400, { error: "Valid email is required." });
    if (String(password).length < 6) return sendJson(res, 400, { error: "Password must be at least 6 characters." });

    const users = loadUsers();
    if (users.some((u) => u.email === cleanEmail)) {
      return sendJson(res, 409, { error: "An account with this email already exists. Please sign in." });
    }

    const isFirstOwner = users.length === 0;
    const uid = `u_${crypto.randomBytes(8).toString("hex")}`;
    const newUser = {
      uid,
      name: cleanName,
      email: cleanEmail,
      role: isFirstOwner ? "owner" : "creator",
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    saveUsers(users);

    // Migrate legacy single-user workspace & keys ONLY for the very first owner account
    if (isFirstOwner) {
      if (fs.existsSync(LEGACY_KEYS_FILE) && !fs.existsSync(userKeysFile(uid))) {
        fs.copyFileSync(LEGACY_KEYS_FILE, userKeysFile(uid));
      }
      if (fs.existsSync(LEGACY_DATA_FILE) && !fs.existsSync(userDataFile(uid))) {
        fs.copyFileSync(LEGACY_DATA_FILE, userDataFile(uid));
      }
    }

    setSessionCookie(res, newUser);
    return sendJson(res, 200, {
      ok: true,
      user: { uid: newUser.uid, email: newUser.email, name: newUser.name, role: newUser.role }
    });
  } catch (err) {
    return sendJson(res, 400, { error: err.message || "Registration failed" });
  }
}

async function handleAuthLogin(req, res) {
  try {
    const { email = "", password = "" } = await readJsonBody(req);
    const cleanEmail = String(email).trim().toLowerCase();
    const users = loadUsers();
    const user = users.find((u) => u.email === cleanEmail);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return sendJson(res, 401, { error: "Invalid email or password." });
    }
    setSessionCookie(res, user);
    return sendJson(res, 200, {
      ok: true,
      user: { uid: user.uid, email: user.email, name: user.name, role: user.role }
    });
  } catch (err) {
    return sendJson(res, 400, { error: err.message || "Sign in failed" });
  }
}

async function handleAuthLogout(res) {
  clearSessionCookie(res);
  return sendJson(res, 200, { ok: true });
}

async function handleAuthDeleteAccount(req, res) {
  try {
    const user = getSessionUser(req);
    if (!user) return sendJson(res, 401, { error: "Sign in required." });
    const users = loadUsers().filter((u) => u.uid !== user.uid);
    saveUsers(users);
    saveAppKeys(loadAppKeys().filter((k) => k.uid !== user.uid));
    [userDataFile(user.uid), userKeysFile(user.uid)].forEach((f) => {
      try { if (fs.existsSync(f)) fs.unlinkSync(f); } catch {}
    });
    clearSessionCookie(res);
    return sendJson(res, 200, { ok: true });
  } catch (err) {
    return sendJson(res, 500, { error: err.message || "Failed to delete account" });
  }
}

async function handleAppKeysGet(req, res) {
  const user = getSessionUser(req);
  if (!user) return sendJson(res, 401, { error: "Sign in to manage your App API keys." });
  const keys = loadAppKeys()
    .filter((k) => k.uid === user.uid)
    .map((k) => ({ id: k.id, name: k.name, prefix: k.prefix, createdAt: k.createdAt, lastUsedAt: k.lastUsedAt || null }));
  return sendJson(res, 200, { keys });
}

async function handleAppKeysCreate(req, res) {
  try {
    const user = getSessionUser(req);
    if (!user) return sendJson(res, 401, { error: "Sign in to create an App API key." });
    const { name = "My App Key" } = await readJsonBody(req);
    const cleanName = String(name || "My App Key").trim().slice(0, 60) || "My App Key";
    const list = loadAppKeys();
    if (list.filter((k) => k.uid === user.uid).length >= 10) {
      return sendJson(res, 400, { error: "Maximum of 10 active App API keys per account." });
    }
    const rawKey = `blv_${crypto.randomBytes(20).toString("hex")}`;
    const entry = {
      id: `ak_${crypto.randomBytes(6).toString("hex")}`,
      uid: user.uid,
      name: cleanName,
      prefix: `${rawKey.slice(0, 10)}••••${rawKey.slice(-4)}`,
      keyHash: hashAppKey(rawKey),
      createdAt: new Date().toISOString(),
      lastUsedAt: null
    };
    list.unshift(entry);
    saveAppKeys(list);
    return sendJson(res, 200, {
      ok: true,
      apiKey: rawKey,
      entry: { id: entry.id, name: entry.name, prefix: entry.prefix, createdAt: entry.createdAt }
    });
  } catch (err) {
    return sendJson(res, 400, { error: err.message || "Failed to create API key" });
  }
}

async function handleAppKeysDelete(req, res) {
  try {
    const user = getSessionUser(req);
    if (!user) return sendJson(res, 401, { error: "Sign in required." });
    const { id } = await readJsonBody(req);
    const list = loadAppKeys();
    const next = list.filter((k) => !(k.id === id && k.uid === user.uid));
    saveAppKeys(next);
    return sendJson(res, 200, { ok: true });
  } catch (err) {
    return sendJson(res, 400, { error: err.message || "Failed to revoke API key" });
  }
}

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/api/health") {
    return sendJson(res, 200, { ok: true, engine: "msedge-tts" });
  }
  if (req.method === "GET" && req.url === "/api/auth/me") {
    return handleAuthMe(req, res);
  }
  if (req.method === "POST" && req.url === "/api/auth/register") {
    return handleAuthRegister(req, res);
  }
  if (req.method === "POST" && req.url === "/api/auth/login") {
    return handleAuthLogin(req, res);
  }
  if (req.method === "POST" && req.url === "/api/auth/logout") {
    return handleAuthLogout(res);
  }
  if (req.method === "DELETE" && req.url === "/api/auth/account") {
    return handleAuthDeleteAccount(req, res);
  }
  if (req.method === "GET" && req.url === "/api/workspace") {
    const user = getSessionUser(req);
    if (!user) return sendJson(res, 200, { projects: [], activeProjectId: "", rules: [], exportsLog: [], storageBytes: 0, guest: true });
    const data = loadWorkspaceData(user.uid);
    const uFile = userDataFile(user.uid);
    const storageBytes = fs.existsSync(uFile) ? fs.statSync(uFile).size : 0;
    return sendJson(res, 200, { ...data, storageBytes, guest: false });
  }
  if (req.method === "POST" && req.url === "/api/workspace") {
    const user = getSessionUser(req);
    if (!user) return sendJson(res, 401, { error: "Sign in to sync projects to your cloud account." });
    return readJsonBody(req)
      .then((body) => {
        const saved = saveWorkspaceData(body || {}, user.uid);
        const uFile = userDataFile(user.uid);
        const storageBytes = fs.existsSync(uFile) ? fs.statSync(uFile).size : 0;
        return sendJson(res, 200, { ok: true, updatedAt: saved.updatedAt, storageBytes });
      })
      .catch((err) => sendJson(res, 400, { error: err.message || "Invalid workspace payload" }));
  }
  if (req.method === "GET" && req.url === "/api/providers") {
    return handleProvidersGet(req, res);
  }
  if (req.method === "POST" && req.url === "/api/providers/save") {
    return handleProvidersSave(req, res);
  }
  if (req.method === "POST" && req.url === "/api/providers/test") {
    return handleProvidersTest(req, res);
  }
  if (req.method === "GET" && req.url === "/api/app-keys") {
    return handleAppKeysGet(req, res);
  }
  if (req.method === "POST" && req.url === "/api/app-keys") {
    return handleAppKeysCreate(req, res);
  }
  if (req.method === "DELETE" && req.url === "/api/app-keys") {
    return handleAppKeysDelete(req, res);
  }
  if (req.method === "POST" && (req.url === "/api/tts" || req.url === "/api/v1/tts")) {
    return handleTts(req, res);
  }
  if (req.method === "POST" && req.url === "/api/yarngpt") {
    return handleYarnGpt(req, res);
  }
  if (req.method === "POST" && req.url === "/api/elevenlabs") {
    return handleElevenLabs(req, res);
  }
  if (req.method === "GET" && req.url === "/api/elevenlabs/voices") {
    return handleElevenLabsVoices(req, res);
  }
  if (req.method === "POST" && req.url === "/api/translate") {
    return handleTranslate(req, res);
  }
  if (req.method === "POST" && req.url === "/api/transcribe") {
    return handleTranscribe(req, res);
  }
  if (req.method === "POST" && req.url === "/api/voice-clone") {
    return handleVoiceClone(req, res);
  }
  if (req.method === "POST" && (req.url === "/api/generate-image" || req.url === "/api/v1/generate-image")) {
    return handleGenerateImage(req, res);
  }
  if (req.method === "POST" && (req.url === "/api/ai/text" || req.url === "/api/v1/ai/text")) {
    return handleAiText(req, res);
  }
  if (req.method === "POST" && req.url === "/api/research/wiki") {
    return handleWikiSearch(req, res);
  }
  return handleStatic(req, res);
});

server.listen(PORT, () => {
  console.log(`BerryLab.voice Studio running at http://localhost:${PORT}`);
});
