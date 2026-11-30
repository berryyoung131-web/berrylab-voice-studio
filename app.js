const VOICE_PERSONAS = [
  {
    id: "kwame",
    name: "Kwame",
    gender: "Male",
    region: "Ghana",
    accent: "Ghanaian English",
    category: "African",
    style: "Narration",
    personality: "Clear • Ghanaian",
    tags: ["African", "Ghanaian English", "Narration", "Documentary", "Male", "Professional"],
    description: "Natural Ghanaian English male narrator built for documentaries, football stories, and explainers.",
    rate: 0.98,
    pitch: 1.0,
    neuralVoice: "en-NG-AbeoNeural",
    yarnVoice: "umar",
    preferredVoices: ["abeo", "guy", "andrew"],
    elevenId: "FLEgchJ8E7ENIln0vPMh",
    preferElevenLabs: true,
    avatar: "assets/abeo.jpg",
    sample: "From Accra to Kumasi, authentic Ghanaian voices bring every story to life with clarity."
  },
  {
    id: "samuel",
    name: "Samuel",
    gender: "Male",
    region: "Ghana",
    accent: "Ghanaian English",
    category: "African",
    style: "Documentary",
    personality: "Crisp • Documentary",
    tags: ["African", "Ghanaian English", "Documentary", "Narration", "Male"],
    description: "Clear, grounded documentary voice ideal for sports analysis, history, and storytelling.",
    rate: 0.96,
    pitch: 1.0,
    neuralVoice: "en-NG-AbeoNeural",
    yarnVoice: "jude",
    preferredVoices: ["abeo", "brian", "david"],
    elevenId: "t5beMwVRQ3wbraYC4dHK",
    preferElevenLabs: true,
    avatar: "assets/chilemba.jpg",
    sample: "Under the floodlights, preparation and belief decide who writes history."
  },
  {
    id: "abeo",
    name: "Abeo",
    gender: "Male",
    region: "Nigeria",
    accent: "Nigerian English",
    category: "African",
    style: "Narration",
    personality: "Warm • Natural",
    tags: ["African", "Nigerian English", "Narration", "Documentary", "Male", "Warm & Friendly"],
    description: "Warm, grounded West African male voice ideal for documentaries, brand films, and narration.",
    rate: 0.98,
    pitch: 1.0,
    neuralVoice: "en-NG-AbeoNeural",
    yarnVoice: "umar",
    preferredVoices: ["abeo", "guy", "christopher", "david"],
    elevenId: "onwK4e9ZLuTAKqWW03F9",
    sample: "From Accra to Lagos, authentic African voices bring every story closer to home."
  },
  {
    id: "ezinne",
    name: "Ezinne",
    gender: "Female",
    region: "Nigeria",
    accent: "Nigerian English",
    category: "African",
    style: "Conversational",
    personality: "Clear • Expressive",
    tags: ["African", "Nigerian English", "Conversational", "Female", "Warm & Friendly"],
    description: "Clear, expressive West African female voice suited for podcasts, explainers, and creator channels.",
    rate: 1.0,
    pitch: 1.0,
    neuralVoice: "en-NG-EzinneNeural",
    yarnVoice: "idera",
    preferredVoices: ["ezinne", "aria", "jenny", "zira"],
    elevenId: "Xb7hH8MSUJpSbSDYk0k2",
    sample: "Good morning! Today we are exploring how creators across West Africa are building world-class media."
  },
  {
    id: "asilia",
    name: "Asilia",
    gender: "Female",
    region: "Kenya",
    accent: "Kenyan English",
    category: "African",
    style: "Storytelling",
    personality: "Poised • Warm",
    tags: ["African", "Kenyan English", "Conversational", "Storytelling", "Female"],
    description: "Articulate East African female voice with poised, conversational delivery.",
    rate: 1.0,
    pitch: 1.0,
    neuralVoice: "en-KE-AsiliaNeural",
    yarnVoice: "remi",
    preferredVoices: ["asilia", "sonia", "aria", "zira"],
    elevenId: "XrExE9yKIg1WjnnlVkGX",
    sample: "Every great documentary starts with a voice that feels honest, grounded, and deeply human."
  },
  {
    id: "chilemba",
    name: "Chilemba",
    gender: "Male",
    region: "Kenya",
    accent: "Kenyan English",
    category: "African",
    style: "Professional",
    personality: "Rich • Authoritative",
    tags: ["African", "Kenyan English", "Documentary", "Narration", "Male", "Professional"],
    description: "Rich East African male voice built for news, sports features, and long-form narration.",
    rate: 0.96,
    pitch: 1.0,
    neuralVoice: "en-KE-ChilembaNeural",
    yarnVoice: "jude",
    preferredVoices: ["chilemba", "ryan", "guy", "david"],
    elevenId: "iP95p4xoKVk53GoZ742B",
    sample: "From the first whistle to the final minute, the energy inside the stadium was unforgettable."
  },
  {
    id: "leah",
    name: "Leah",
    gender: "Female",
    region: "South Africa",
    accent: "South African English",
    category: "African",
    style: "Professional",
    personality: "Smooth • Modern",
    tags: ["African", "South African English", "Conversational", "Female", "Professional"],
    description: "Smooth South African female voice for brand commercials and product walkthroughs.",
    rate: 1.02,
    pitch: 1.0,
    neuralVoice: "en-ZA-LeahNeural",
    yarnVoice: "zainab",
    preferredVoices: ["leah", "libby", "jenny", "zira"],
    elevenId: "cgSgspJ2msm6clMCkdW9",
    sample: "Let's walk through the key highlights together in less than two minutes."
  },
  {
    id: "luke",
    name: "Luke",
    gender: "Male",
    region: "South Africa",
    accent: "South African English",
    category: "African",
    style: "Narration",
    personality: "Steady • Crisp",
    tags: ["African", "South African English", "Narration", "Documentary", "Male"],
    description: "Steady South African male voice for documentaries and corporate voiceovers.",
    rate: 0.98,
    pitch: 1.0,
    neuralVoice: "en-ZA-LukeNeural",
    yarnVoice: "tayo",
    preferredVoices: ["luke", "andrew", "mark", "david"],
    elevenId: "CwhRBWXzGAHq8TQ4Fs17",
    sample: "Precision and storytelling go hand in hand when every word lands naturally."
  },
  {
    id: "adam",
    name: "Adam",
    gender: "Male",
    region: "United States",
    accent: "American English",
    category: "Global",
    style: "Narration",
    personality: "Deep • Cinematic",
    tags: ["Narration", "Documentary", "Storytelling", "Male", "Professional"],
    description: "Deep, authoritative studio voice ideal for documentaries, explainers, and audiobooks.",
    rate: 0.96,
    pitch: 0.95,
    neuralVoice: "en-US-AndrewMultilingualNeural",
    preferredVoices: ["guy", "christopher", "eric", "steffan", "roger", "mark", "david"],
    elevenId: "pNInz6obpgDQGcFmaJgB",
    sample: "In a world shaped by rapid innovation, clarity of voice turns ideas into impact."
  },
  {
    id: "rachel",
    name: "Sarah",
    gender: "Female",
    region: "United States",
    accent: "American English",
    category: "Global",
    style: "Conversational",
    personality: "Mature • Reassuring",
    tags: ["Conversational", "Female", "Warm & Friendly"],
    description: "Warm, mature, reassuring female voice ideal for tutorials, narration, and podcasts.",
    rate: 1.0,
    pitch: 1.0,
    neuralVoice: "en-US-AvaMultilingualNeural",
    preferredVoices: ["aria", "jenny", "michelle", "samantha", "zira"],
    elevenId: "EXAVITQu4vr4xnSDxMaL",
    avatar: "assets/rachel.jpg",
    sample: "Hey there! Let me walk you through how everything works in just a few simple steps."
  },
  {
    id: "bella",
    name: "Bella",
    gender: "Female",
    region: "United States",
    accent: "American English",
    category: "Global",
    style: "Storytelling",
    personality: "Bright • Warm",
    tags: ["Storytelling", "Narration", "Female", "Professional"],
    description: "Polished, bright, professional storytelling voice with crisp diction and rhythmic pace.",
    rate: 0.96,
    pitch: 1.0,
    neuralVoice: "en-GB-SoniaNeural",
    preferredVoices: ["sonia", "libby", "ava", "emma", "hazel"],
    elevenId: "hpp4J3VqNfWAUOO0d1Us",
    sample: "The rain tapped softly against the window as the city lights began to fade into mist."
  },
  {
    id: "antoni",
    name: "George",
    gender: "Male",
    region: "United Kingdom",
    accent: "British English",
    category: "Global",
    style: "Storytelling",
    personality: "Warm • Captivating",
    tags: ["Male", "Storytelling", "Documentary", "Professional"],
    description: "Warm, captivating British storyteller with rich resonance—distinct from Adam.",
    rate: 0.98,
    pitch: 1.0,
    neuralVoice: "en-GB-RyanNeural",
    preferredVoices: ["ryan", "andrew", "brian", "george", "daniel"],
    elevenId: "JBFqnCBsd6RMkjVDRZzb",
    avatar: "assets/antoni.jpg",
    sample: "Meet the next generation of audio creation—warm, captivating, and ready in seconds."
  },
  {
    id: "josh",
    name: "Brian",
    gender: "Male",
    region: "United States",
    accent: "American English",
    category: "Global",
    style: "Documentary",
    personality: "Deep • Comforting",
    tags: ["Documentary", "Narration", "Male"],
    description: "Deep, resonant, comforting baritone tailored for journalism, sports recaps, and video essays.",
    rate: 0.96,
    pitch: 0.96,
    neuralVoice: "en-US-BrianMultilingualNeural",
    preferredVoices: ["davis", "tony", "brandon", "richard", "david"],
    elevenId: "nPczCjzI2devNBz1zQrb",
    avatar: "assets/josh.jpg",
    sample: "Every champion remembers the exact moment when preparation met opportunity."
  },
  {
    id: "elli",
    name: "Lily",
    gender: "Female",
    region: "United Kingdom",
    accent: "British English",
    category: "Global",
    style: "Expressive",
    personality: "Velvety • Clear",
    tags: ["Conversational", "Narration", "Female", "Warm & Friendly"],
    description: "Velvety British female voice delivering news, explainers, and narration with warmth and clarity.",
    rate: 1.0,
    pitch: 1.0,
    neuralVoice: "en-US-EmmaMultilingualNeural",
    preferredVoices: ["ana", "maisie", "jenny", "michelle", "zira"],
    elevenId: "pFZP5JQG7iQjIQuC4Bku",
    avatar: "assets/elli.jpg",
    sample: "Here are three quick production tricks that will elevate your next video in seconds."
  }
];

const PRODUCTION_PRESETS = {
  doc: {
    rate: 0.94,
    pitch: 0.96,
    script: "For centuries, storytellers carried history through voice alone. [SHORT PAUSE] Today, every creator can command a studio-grade voiceover from anywhere in the world."
  },
  launch: {
    rate: 1.06,
    pitch: 1.02,
    script: "Introducing BerryLab.voice. [SHORT PAUSE] Authentic African and global voices, precision pacing, and instant studio exports—built for modern creators."
  },
  podcast: {
    rate: 1.0,
    pitch: 1.0,
    script: "Welcome back to Builders Weekly! [SHORT PAUSE] Today we are breaking down how independent podcasters and filmmakers produce broadcast-ready audio in minutes."
  },
  story: {
    rate: 0.92,
    pitch: 0.98,
    script: "At 5:45 AM, the stadium was completely silent. [LONG PAUSE] Only the hum of the floodlights broke the morning air as the final preparations began."
  }
};

const SFX_ITEMS = [
  { id: "chime", name: "Notification Chime", category: "Intro", desc: "Clean two-tone harmonic chime for intros and cues." },
  { id: "boom", name: "Cinematic Sub Drop", category: "Transition", desc: "Deep low-end impact for trailers and title reveals." },
  { id: "success", name: "Warm Success Chord", category: "Outro", desc: "Uplifting triad for episode outros and sign-offs." },
  { id: "bell", name: "Studio Focus Bell", category: "Background ambience", desc: "Resonant studio bell with gentle atmospheric decay." },
  { id: "retro", name: "Synth Accent Blip", category: "Intro", desc: "Crisp arcade-style sweep for creator intros." },
  { id: "whoosh", name: "Air Scene Whoosh", category: "Transition", desc: "Filtered noise sweep for smooth scene transitions." }
];

const VIEW_META = {
  dashboard: ['Production <em class="serif-italic">Headquarters</em>', "Your workspace for writing scripts, generating narration, and preparing video production."],
  projects: ['My <em class="serif-italic">Projects</em>', "Create, organize, archive, and track every voiceover production."],
  tts: ['Script &amp; <em class="serif-italic">Voice Studio</em>', "Choose a voice, write your script, and generate studio-quality voiceovers."],
  generator: ['AI Script <em class="serif-italic">Generator</em>', "Generate structured scripts tailored to your topic, platform, tone, and duration."],
  doctor: ['Script <em class="serif-italic">Doctor</em>', "10-point editorial diagnosis with scores, issues, and actionable fixes."],
  factcheck: ['Fact <em class="serif-italic">Checker</em>', "Extract factual claims and verify dates, names, and stats against real sources."],
  pronunciation: ['Pronunciation <em class="serif-italic">Library</em>', "Reusable phonetic dictionary for Ghanaian names, footballers, and brands."],
  voicestudio: ['Voice <em class="serif-italic">Studio</em>', "Multi-speaker paragraph narration, per-section regeneration, and WAV assembly."],
  scenes: ['Scene <em class="serif-italic">Breakdown</em>', "10-field visual production plan with image/video prompts, camera, lighting, SFX, and transitions."],
  exports: ['Export <em class="serif-italic">Centre</em>', "Download TXT, DOCX, PDF, SRT, CSV, audio, or a complete project package locally."],
  voices: ['Voice <em class="serif-italic">Library</em>', "Discover authentic African and global studio voices."],
  history: ['Projects &amp; <em class="serif-italic">History</em>', "Manage your scripts, versions, and generated audio."],
  transcribe: ['Audio <em class="serif-italic">Transcription</em>', "Dictate live with your microphone or transcribe uploaded audio recordings."],
  translate: ['Script <em class="serif-italic">Translation</em>', "Translate scripts and generate multilingual neural voiceovers."],
  clone: ['Voice <em class="serif-italic">Cloning</em>', "Create custom voice profiles from clean audio or video samples."],
  images: ['Image <em class="serif-italic">Studio</em>', "Generate custom cover art, podcast thumbnails, and scene visuals."],
  extractor: ['Audio <em class="serif-italic">Extractor</em>', "Extract clean WAV audio tracks from any video file locally in your browser."],
  sfx: ['Sound <em class="serif-italic">Effects</em>', "Preview, export, and attach production sound cues."],
  settings: ['Settings &amp; <em class="serif-italic">Providers</em>', "Configure voice providers, API keys, and fallback engines."]
};

const STORAGE_KEYS = {
  projects: "berrylab_projects_v3",
  activeProject: "berrylab_active_project_v3",
  history: "elevenvoice_history_v1",
  rules: "berrylab_rules_v3",
  favorites: "berrylab_favorites_v1",
  sfxFavorites: "berrylab_sfx_favs_v1",
  cloned: "berrylab_cloned_voices_v1",
  theme: "berrylab_theme_mode"
};

const TARGET_LANG_VOICES = {
  fr: "fr-FR-DeniseNeural",
  es: "es-ES-ElviraNeural",
  pt: "pt-BR-FranciscaNeural",
  sw: "sw-KE-RafikiNeural",
  yo: "en-NG-AbeoNeural",
  ig: "en-NG-EzinneNeural",
  ha: "en-NG-AbeoNeural",
  ar: "ar-SA-ZariyahNeural",
  de: "de-DE-KatjaNeural",
  hi: "hi-IN-SwaraNeural",
  en: "en-US-AvaMultilingualNeural"
};

const sharedAudio = new Audio();
sharedAudio.playsInline = true;
const SILENT_WAV = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

const state = {
  projects: loadJson(STORAGE_KEYS.projects, null) || [
    {
      id: "proj-default",
      name: "Untitled Voiceover",
      voiceId: "abeo",
      editorMode: "simple",
      script: "For centuries, storytellers carried history through voice alone. [SHORT PAUSE] Today, authentic African and global voices bring every script to life.",
      scenes: [{ id: "sc-1", voiceId: "abeo", text: "For centuries, storytellers carried history through voice alone." }],
      versions: [],
      attachedSfx: {},
      favorite: false,
      updatedAt: new Date().toLocaleDateString()
    }
  ],
  activeProjectId: localStorage.getItem(STORAGE_KEYS.activeProject) || "proj-default",
  selectedPersonaId: "abeo",
  editorMode: "simple",
  systemVoices: [],
  personaVoiceMap: {},
  providers: { msedge: { configured: true }, yarngpt: { configured: false }, elevenlabs: { configured: false } },
  neuralServerReady: false,
  filter: "all",
  search: "",
  sfxCategory: "all",
  sfxSearch: "",
  favorites: new Set(loadJson(STORAGE_KEYS.favorites, [])),
  sfxFavorites: new Set(loadJson(STORAGE_KEYS.sfxFavorites, [])),
  compareIds: [],
  history: loadJson(STORAGE_KEYS.history, []),
  exportsLog: loadJson("berrylab_exports_v1", []),
  workspaceBytes: 0,
  rules: loadJson(STORAGE_KEYS.rules, [{ from: "BerryLab", to: "Berry Lab", scope: "global" }]),
  sessionAudioUrls: {},
  lastBlob: null,
  lastAudioUrl: null,
  isSpeaking: false,
  activeAbortController: null,
  playbackRates: [1.0, 1.25, 1.5, 0.75],
  playbackRateIdx: 0,
  currentStep: 2
};

const $ = (id) => document.getElementById(id);

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

function escapeHtml(str) {
  return String(str).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function getPersona(id) {
  return VOICE_PERSONAS.find((v) => v.id === id) || VOICE_PERSONAS[0];
}

function getVoiceAvatar(v) {
  if (!v) return "assets/logo.jpg";
  if (v.avatar) return v.avatar;
  return String(v.id).startsWith("clone-") ? "assets/logo.jpg" : `assets/${v.id}.jpg`;
}

function getActiveProject() {
  return state.projects.find((p) => p.id === state.activeProjectId) || state.projects[0];
}

function applyTheme(mode) {
  const chosen = mode || "system";
  localStorage.setItem(STORAGE_KEYS.theme, chosen);
  const resolved = chosen === "system"
    ? window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
    : chosen;
  document.documentElement.setAttribute("data-theme", resolved);
  $("themeSwitcher")?.querySelectorAll("[data-theme-mode]").forEach((b) => {
    b.classList.toggle("active", b.dataset.themeMode === chosen);
  });
}

function setWorkflowStep(stepNum) {
  state.currentStep = stepNum;
  $("workflowStepper")?.querySelectorAll(".step-item").forEach((el) => {
    const n = Number(el.dataset.step);
    el.classList.toggle("active", n === stepNum);
    el.classList.toggle("completed", n < stepNum);
  });
}

function buildWaveform() {
  const wf = $("waveform");
  wf.innerHTML = "";
  for (let i = 0; i < 36; i++) {
    const bar = document.createElement("span");
    bar.className = "wave-bar";
    bar.style.animationDelay = `${(i % 7) * 0.08}s`;
    wf.appendChild(bar);
  }
}

function getStudioFilteredVoices() {
  const acc = $("studioAccentFilter")?.value || "all";
  const gen = $("studioGenderFilter")?.value || "all";
  const sty = $("studioStyleFilter")?.value || "all";
  return VOICE_PERSONAS.filter((v) =>
    (acc === "all" || v.accent === acc) &&
    (gen === "all" || v.gender === gen) &&
    (sty === "all" || v.style === sty)
  );
}

function populateStudioFilterDropdowns() {
  const accents = ["all", ...new Set(VOICE_PERSONAS.map((v) => v.accent))];
  const styles = ["all", ...new Set(VOICE_PERSONAS.map((v) => v.style))];
  $("studioAccentFilter").innerHTML = accents.map((a) => `<option value="${a}">${a === "all" ? "All Accents" : a}</option>`).join("");
  $("studioStyleFilter").innerHTML = styles.map((s) => `<option value="${s}">${s === "all" ? "All Styles" : s}</option>`).join("");
}

function renderCarouselDots() {
  const list = getStudioFilteredVoices();
  $("voiceCarouselDots").innerHTML = list
    .map((v) => `<button type="button" class="carousel-dot ${v.id === state.selectedPersonaId ? "active" : ""}" data-carousel-id="${v.id}" aria-label="Select ${v.name}"></button>`)
    .join("");
}

function applyPersona(id, syncProject = true) {
  const p = getPersona(id);
  state.selectedPersonaId = p.id;
  $("rateSlider").value = String(p.rate);
  $("pitchSlider").value = String(p.pitch);
  updateDeliveryLabels();

  $("selectedVoiceAvatar").src = getVoiceAvatar(p);
  $("headerAvatar").src = getVoiceAvatar(p);
  $("playerAvatarImg").src = getVoiceAvatar(p);
  $("selectedVoiceName").textContent = p.name;
  $("selectedVoiceRegion").textContent = `${p.region} • ${p.accent}`;
  $("selectedVoiceStyle").textContent = p.personality;
  $("favSelectedBtn").textContent = state.favorites.has(p.id) ? "♥" : "♡";

  if (!state.isSpeaking) {
    $("playerTitle").textContent = `Preview: ${p.name}`;
    $("playerSub").textContent = `${p.region} • ${p.accent}`;
  }

  if (state.personaVoiceMap[p.id] !== undefined) {
    $("systemVoiceSelect").value = String(state.personaVoiceMap[p.id]);
  }
  if (syncProject) {
    getActiveProject().voiceId = p.id;
    autosaveProject();
  }
  renderCarouselDots();
  renderVoiceGrid();
}

function htmlToPlainLines(el) {
  if (!el) return "";
  const clone = el.cloneNode(true);
  clone.querySelectorAll("br").forEach((br) => br.replaceWith("\n"));
  clone.querySelectorAll("div, p, li").forEach((blk) => blk.prepend("\n"));
  return (clone.textContent || "").replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}

function getEditorText() {
  if (state.editorMode === "scenes") {
    return getActiveProject().scenes.map((s) => s.text.trim()).filter(Boolean).join("\n\n");
  }
  return htmlToPlainLines($("scriptEditor"));
}

function setEditorText(txt) {
  $("scriptEditor").innerText = txt || "";
  updateMetrics();
}

function updateMetrics() {
  const raw = getEditorText();
  const clean = raw.replace(/\[(SHORT|LONG)\s+PAUSE\]/gi, " ");
  const words = clean.trim() ? clean.trim().split(/\s+/).length : 0;
  const chars = raw.length;
  const wpm = Math.max(70, Math.min(260, Number($("customWpmInput")?.value) || 150));
  const bufferPct = Math.max(0, Math.min(40, Number($("pauseAllowanceInput")?.value) || 8));
  const pauseSecs = (raw.match(/\[SHORT PAUSE\]/gi) || []).length * 0.6 + (raw.match(/\[LONG PAUSE\]/gi) || []).length * 1.4;
  const baseSecs = (words / wpm) * 60;
  const secs = Math.max(0, Math.round(baseSecs * (1 + bufferPct / 100) + pauseSecs));
  const fmt = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
  $("editorStatsText").textContent = `${words} words • ${chars} chars • ~${fmt}`;

  if ($("sdWords")) $("sdWords").textContent = String(words);
  if ($("sdEstimated")) $("sdEstimated").textContent = fmt;
  const targetSecs = Math.max(10, Number($("targetDurationInput")?.value) || 60);
  const diff = secs - targetSecs;
  if ($("sdDelta")) $("sdDelta").textContent = `${diff >= 0 ? "+" : ""}${diff}s`;
  const badge = $("durationDiffBadge");
  const sug = $("sdSuggestion");
  if (badge && sug) {
    const absDiff = Math.abs(diff);
    const wordDiff = Math.max(1, Math.round((absDiff / 60) * wpm));
    if (words === 0) {
      badge.textContent = "Empty";
      badge.className = "status-badge";
      sug.textContent = "Write or generate a script to see pacing guidance.";
    } else if (absDiff <= 5) {
      badge.textContent = "On target";
      badge.className = "status-badge status-completed";
      sug.textContent = `Pacing matches your ${targetSecs}s target at ${wpm} WPM.`;
    } else if (diff > 0) {
      badge.textContent = `+${diff}s over`;
      badge.className = "status-badge status-ready-voiceover";
      sug.textContent = `Trim ~${wordDiff} words (or raise pace) to hit ${targetSecs}s.`;
    } else {
      badge.textContent = `${diff}s under`;
      badge.className = "status-badge status-in-progress";
      sug.textContent = `Add ~${wordDiff} words to reach your ${targetSecs}s target.`;
    }
  }
}

function updateDeliveryLabels() {
  $("rateValue").textContent = `${Number($("rateSlider").value).toFixed(1)}x`;
  const p = Number($("pitchSlider").value);
  $("pitchValue").textContent = Math.abs(p - 1.0) < 0.01 ? "Neutral" : p.toFixed(2);
  $("volumeValue").textContent = `${Math.round(Number($("volumeSlider").value) * 100)}%`;
  updateMetrics();
}

let saveTimer = null;
function autosaveProject() {
  const proj = getActiveProject();
  proj.name = $("projectTitleInput").value.trim() || "Untitled Voiceover";
  proj.script = getEditorText();
  proj.voiceId = state.selectedPersonaId;
  proj.editorMode = state.editorMode;
  proj.updatedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  $("autosaveStatus").innerHTML = `<span>Saving…</span>`;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveJson(STORAGE_KEYS.projects, state.projects);
    syncWorkspaceToServer();
    $("autosaveStatus").innerHTML = `
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="20 6 9 17 4 12"/></svg>
      <span>Auto-saved</span>`;
    renderProjects();
    renderMyProjects();
    renderDashboard();
  }, 250);
}

function syncProjectUI() {
  const proj = getActiveProject();
  state.activeProjectId = proj.id;
  localStorage.setItem(STORAGE_KEYS.activeProject, proj.id);
  $("projectTitleInput").value = proj.name || "Untitled Voiceover";
  setEditorText(proj.script || "");
  setEditorMode(proj.editorMode || "simple", false);
  applyPersona(proj.voiceId || "abeo", false);
  renderScenes();
  renderProjects();
  renderRules();
}

function setEditorMode(mode, save = true) {
  state.editorMode = mode;
  document.querySelectorAll("[data-editor-mode]").forEach((b) => {
    const active = b.dataset.editorMode === mode;
    b.classList.toggle("active", active);
    b.setAttribute("aria-selected", String(active));
  });
  $("simpleEditorWrap").classList.toggle("hidden", mode !== "simple");
  $("sceneEditorWrap").classList.toggle("hidden", mode !== "scenes");
  if (save) autosaveProject();
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function prepareSpokenText(raw) {
  let out = raw
    .replace(/\[SHORT PAUSE\]/gi, " ... ")
    .replace(/\[LONG PAUSE\]/gi, " ... ... ")
    .replace(/\*([^*]+)\*/g, "$1");
  state.rules
    .filter((r) => r.scope !== "project" || r.projectId === state.activeProjectId)
    .forEach((r) => {
      if (!r.from) return;
      const esc = r.from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      out = out.replace(new RegExp(`\\b${esc}\\b`, "gi"), r.to);
    });
  return out.trim();
}

function unlockMobileAudio() {
  sharedAudio.src = SILENT_WAV;
  sharedAudio.play().then(() => sharedAudio.pause()).catch(() => {});
}

function setGeneratingUI(active, stage = "", sub = "") {
  $("generationBanner").classList.toggle("hidden", !active);
  $("generateBtn").disabled = active;
  $("generateBtnLabel").textContent = active ? "Generating…" : "Generate Voiceover →";
  if (active) {
    $("genStageLabel").textContent = stage;
    $("genSubLabel").textContent = sub;
    $("playerState").textContent = "Generating";
  }
}

function setPlayerUI(statusText, playing) {
  $("playerState").textContent = statusText;
  $("waveform").classList.toggle("playing", playing);
  $("playerPlayBtn").textContent = playing ? "❚❚" : "▶";
}

async function fetchProviderStatus() {
  try {
    const [health, prov] = await Promise.all([fetch("/api/health"), fetch("/api/providers")]);
    state.neuralServerReady = health.ok;
    if (prov.ok) {
      state.providers = await prov.json();
      updateProviderUI();
    }
  } catch {
    state.neuralServerReady = false;
  }
}

function updateProviderUI() {
  $("providerCardsGrid")?.classList.toggle("hidden", !state.providers?.isOwner);
  const badge = $("studioEnginesBadge");
  if (badge) {
    badge.textContent = state.currentUser ? "Built-in AI Ready" : "Sign in for Built-in AI";
  }
  const msPill = $("msedgeStatusPill");
  msPill.textContent = state.neuralServerReady ? "Connected" : "Offline";
  msPill.classList.toggle("connected", state.neuralServerReady);

  const yPill = $("yarnStatusPill");
  yPill.textContent = state.providers.yarngpt?.configured ? `Configured (${state.providers.yarngpt.masked})` : "Not configured";
  yPill.classList.toggle("connected", Boolean(state.providers.yarngpt?.configured));

  const ePill = $("elevenStatusPill");
  ePill.textContent = state.providers.elevenlabs?.configured ? `Configured (${state.providers.elevenlabs.masked})` : "Not configured";
  ePill.classList.toggle("connected", Boolean(state.providers.elevenlabs?.configured));

  const cPill = $("cloneProviderPill");
  if (cPill) {
    cPill.textContent = state.providers.elevenlabs?.configured ? "ElevenLabs Ready" : "Requires ElevenLabs Key";
    cPill.classList.toggle("connected", Boolean(state.providers.elevenlabs?.configured));
  }

  const hfPill = $("hfStatusPill");
  if (hfPill) {
    hfPill.textContent = state.providers.huggingface?.configured ? `Configured (${state.providers.huggingface.masked})` : "Not configured";
    hfPill.classList.toggle("connected", Boolean(state.providers.huggingface?.configured));
  }

  const gPill = $("geminiStatusPill");
  if (gPill) {
    gPill.textContent = state.providers.gemini?.configured ? `Configured (${state.providers.gemini.masked})` : "Not configured";
    gPill.classList.toggle("connected", Boolean(state.providers.gemini?.configured));
  }

  const cfPill = $("cfStatusPill");
  if (cfPill) {
    cfPill.textContent = state.providers.cloudflare?.configured ? `Configured (${state.providers.cloudflare.masked})` : "Not configured";
    cfPill.classList.toggle("connected", Boolean(state.providers.cloudflare?.configured));
  }
}

function loadSystemVoices() {
  if (!("speechSynthesis" in window)) return;
  const voices = window.speechSynthesis.getVoices();
  state.systemVoices = voices;
  if (!voices.length) return;
  $("systemVoiceSelect").innerHTML = voices.map((v, i) => `<option value="${i}">${v.name} (${v.lang})</option>`).join("");
  const used = new Set();
  VOICE_PERSONAS.forEach((p) => {
    let idx = voices.findIndex((v, i) => !used.has(i) && p.preferredVoices.some((kw) => v.name.toLowerCase().includes(kw)));
    if (idx < 0) idx = voices.findIndex((v) => v.lang.toLowerCase().startsWith("en"));
    if (idx < 0) idx = 0;
    state.personaVoiceMap[p.id] = idx;
    used.add(idx);
  });
  applyPersona(state.selectedPersonaId, false);
}

async function playBlobAudio(blob, persona, saveToHistory, displayText, providerLabel, applyRate = false) {
  state.lastBlob = blob;
  if (state.lastAudioUrl) URL.revokeObjectURL(state.lastAudioUrl);
  const url = URL.createObjectURL(blob);
  state.lastAudioUrl = url;

  $("downloadMp3Btn").href = url;
  $("downloadMp3Btn").download = `${persona.id}-berrylab.mp3`;
  $("downloadMp3Btn").style.display = "inline-flex";
  $("downloadWavBtn").style.display = "inline-flex";

  sharedAudio.pause();
  sharedAudio.src = url;
  sharedAudio.volume = Number($("volumeSlider").value);
  sharedAudio.playbackRate = applyRate ? Number($("rateSlider").value) : state.playbackRates[state.playbackRateIdx];

  sharedAudio.onloadedmetadata = () => {
    const dur = formatTime(sharedAudio.duration);
    $("durationTimeLabel").textContent = dur;
    if (saveToHistory && state.history[0]) {
      state.history[0].duration = dur;
      saveJson(STORAGE_KEYS.history, state.history);
      renderHistory();
    }
  };
  sharedAudio.ontimeupdate = () => {
    if (sharedAudio.duration) $("audioScrubber").value = String((sharedAudio.currentTime / sharedAudio.duration) * 100);
    $("currentTimeLabel").textContent = formatTime(sharedAudio.currentTime);
  };
  sharedAudio.onplay = () => { state.isSpeaking = true; setPlayerUI("Playing", true); };
  sharedAudio.onended = () => {
    state.isSpeaking = false;
    $("audioScrubber").value = "100";
    setPlayerUI("Completed", false);
  };

  if (saveToHistory) {
    const id = Date.now();
    state.sessionAudioUrls[id] = url;
    const proj = getActiveProject();
    proj.versions = [{ id, text: displayText, createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }, ...(proj.versions || [])].slice(0, 15);
    saveJson(STORAGE_KEYS.projects, state.projects);

    state.history.unshift({
      id,
      projectId: proj.id,
      projectTitle: proj.name,
      personaId: persona.id,
      personaName: providerLabel ? `${persona.name} (${providerLabel})` : persona.name,
      text: displayText,
      rate: Number($("rateSlider").value),
      createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    });
    state.history = state.history.slice(0, 25);
    saveJson(STORAGE_KEYS.history, state.history);
    renderHistory();
  }

  await sharedAudio.play();
}

async function generateSpeech(rawText, personaId = state.selectedPersonaId, saveToHistory = true) {
  const trimmed = rawText.trim();
  if (!trimmed) return alert("Write or paste a script first.");
  stopSpeech();
  unlockMobileAudio();
  setWorkflowStep(4);

  const persona = getPersona(personaId);
  const spokenText = prepareSpokenText(trimmed);
  const controller = new AbortController();
  state.activeAbortController = controller;

  $("playerAvatarImg").src = getVoiceAvatar(persona);
  $("playerTitle").textContent = `Preview: ${persona.name}`;
  $("playerSub").textContent = `${persona.region} • ${persona.accent}`;

  try {
    setGeneratingUI(true, "Generating voiceover…", "Preparing script and applying pronunciation rules");
    let res;
    let label = "Studio";
    let applyRate = false;

    if (state.providers.yarngpt?.configured && persona.category === "African" && state.neuralServerReady) {
      setGeneratingUI(true, "Processing West African voice…", `Rendering with ${persona.name} via YarnGPT`);
      res = await fetch("/api/yarngpt", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: spokenText, voice: persona.yarnVoice || "idera" })
      });
      label = "YarnGPT";
      applyRate = true;
    } else if (state.providers.elevenlabs?.configured && state.neuralServerReady && (persona.category !== "African" || persona.preferElevenLabs)) {
      setGeneratingUI(true, "Processing ElevenLabs voice…", `Rendering with ${persona.name}`);
      res = await fetch("/api/elevenlabs", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: spokenText, voiceId: persona.elevenId })
      });
      label = "ElevenLabs";
      applyRate = true;
    } else if (state.neuralServerReady) {
      setGeneratingUI(true, "Processing studio voice…", `Rendering with ${persona.name} (${persona.accent})`);
      res = await fetch("/api/tts", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: spokenText,
          voice: persona.neuralVoice,
          rate: Number($("rateSlider").value),
          pitch: Number($("pitchSlider").value)
        })
      });
      label = "Edge Neural";
    } else {
      setGeneratingUI(false);
      speakFallbackBrowser(spokenText);
      return;
    }

    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      throw new Error(errJson.error || `Request failed (${res.status})`);
    }
    const blob = await res.blob();
    setGeneratingUI(false);
    await playBlobAudio(blob, persona, saveToHistory, trimmed, label, applyRate);
  } catch (err) {
    setGeneratingUI(false);
    if (err.name === "AbortError") setPlayerUI("Cancelled", false);
    else {
      setPlayerUI("Failed", false);
      alert(`Generation failed: ${err.message}`);
    }
  } finally {
    state.activeAbortController = null;
  }
}

function speakFallbackBrowser(spokenText) {
  if (!("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(spokenText);
  u.rate = Number($("rateSlider").value);
  u.pitch = Number($("pitchSlider").value);
  u.volume = Number($("volumeSlider").value);
  const idx = Number($("systemVoiceSelect").value);
  if (state.systemVoices[idx]) u.voice = state.systemVoices[idx];
  u.onstart = () => { state.isSpeaking = true; setPlayerUI("Playing", true); };
  u.onend = () => { state.isSpeaking = false; setPlayerUI("Completed", false); };
  window.speechSynthesis.speak(u);
}

function stopSpeech() {
  sharedAudio.pause();
  sharedAudio.currentTime = 0;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  state.isSpeaking = false;
  setPlayerUI("Ready", false);
}

/* AI Paragraph-Level Script Helper Actions */
function getTargetParagraphSlice() {
  const full = getEditorText();
  const sel = window.getSelection();
  const ed = $("scriptEditor");
  if (sel && sel.rangeCount > 0 && ed.contains(sel.anchorNode)) {
    const selectedText = sel.toString().trim();
    if (selectedText && full.includes(selectedText)) {
      const start = full.indexOf(selectedText);
      return { full, target: selectedText, start, end: start + selectedText.length, mode: "selection" };
    }
  }
  const paragraphs = full.split(/\n{2,}/);
  const first = (paragraphs[0] || full).trim();
  const start = full.indexOf(first);
  return { full, target: first, start: Math.max(0, start), end: Math.max(0, start) + first.length, mode: "paragraph" };
}

async function transformScript(action) {
  const full = getEditorText().trim();
  if (!full) {
    showToast("Write or paste a script first.", "warning");
    return;
  }
  const slice = getTargetParagraphSlice();
  if (!slice.target) return;

  const instructions = {
    rewrite: "Rewrite this passage with sharper, natural spoken-word clarity while keeping the exact meaning.",
    improve: "Improve the flow, rhythm, and punch of this passage for voiceover narration.",
    expand: "Expand this passage by ~40% with vivid, concrete detail suitable for spoken narration.",
    shorten: "Tighten and shorten this passage by ~35% without losing the core point.",
    simplify: "Simplify the wording so it sounds effortless and clear when spoken aloud.",
    conversational: "Make this passage sound natural, warm, and conversational for a human narrator.",
    emotion: "Increase emotional resonance and dramatic weight while keeping it grounded.",
    cinematic: "Give this passage a cinematic, documentary-grade tone with strong visual imagery.",
    hook: "Rewrite this as a compelling opening hook that grabs attention in the first 3 seconds.",
    transitions: "Smooth the transitions into and out of this passage for seamless narration.",
    alternatives: "Provide exactly 3 distinct spoken-word alternative versions of this passage, separated by '---'."
  };

  showToast(`Running AI ${action} on ${slice.mode}…`, "info");
  try {
    const res = await fetch("/api/ai/text", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system: "You are a senior voiceover script editor. Return ONLY the edited passage (no preamble, no markdown fences, no commentary). Preserve any [SHORT PAUSE] or [LONG PAUSE] markers when appropriate.",
        prompt: `${instructions[action] || instructions.improve}\n\nPASSAGE:\n${slice.target}`,
        temperature: 0.65,
        maxTokens: 900
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "AI editing failed");

    if (action === "alternatives") {
      const alts = String(data.text || "").split(/\n?---+\n?/).map((s) => s.trim()).filter(Boolean).slice(0, 3);
      const box = $("aiAlternativesBox");
      const list = $("aiAlternativesList");
      if (box && list && alts.length) {
        list.innerHTML = alts.map((alt, idx) => `
          <div class="dash-list-row" data-alt-idx="${idx}">
            <div>
              <strong>Option ${idx + 1}</strong>
              <small style="white-space:normal;">${escapeHtml(alt)}</small>
            </div>
            <button type="button" class="btn-emerald btn-sm">Use</button>
          </div>`).join("");
        box.classList.remove("hidden");
        list.onclick = (e) => {
          const row = e.target.closest("[data-alt-idx]");
          if (!row) return;
          const chosen = alts[Number(row.dataset.altIdx)];
          const updated = slice.full.slice(0, slice.start) + chosen + slice.full.slice(slice.end);
          setEditorText(updated);
          autosaveProject();
          box.classList.add("hidden");
          showToast("Applied alternative (rest of script preserved)", "success");
        };
      }
      return;
    }

    const updated = slice.full.slice(0, slice.start) + data.text.trim() + slice.full.slice(slice.end);
    setEditorText(updated);
    autosaveProject();
    showToast(`Updated ${slice.mode} via ${data.provider} (rest of script preserved)`, "success");
  } catch (err) {
    showToast(err.message || "AI editing failed", "error");
  }
}

/* WAV Export & Refinement */
function audioBufferToWavBlob(buffer) {
  const numCh = buffer.numberOfChannels;
  const len = buffer.length * numCh * 2;
  const wav = new ArrayBuffer(44 + len);
  const view = new DataView(wav);
  const ws = (o, s) => { for (let i = 0; i < s.length; i++) view.setUint8(o + i, s.charCodeAt(i)); };
  ws(0, "RIFF"); view.setUint32(4, 36 + len, true); ws(8, "WAVE"); ws(12, "fmt ");
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, numCh, true);
  view.setUint32(24, buffer.sampleRate, true); view.setUint32(28, buffer.sampleRate * numCh * 2, true);
  view.setUint16(32, numCh * 2, true); view.setUint16(34, 16, true); ws(36, "data"); view.setUint32(40, len, true);
  let off = 44;
  for (let i = 0; i < buffer.length; i++) {
    for (let ch = 0; ch < numCh; ch++) {
      const s = Math.max(-1, Math.min(1, buffer.getChannelData(ch)[i]));
      view.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      off += 2;
    }
  }
  return new Blob([wav], { type: "audio/wav" });
}

async function exportRefinedWav(downloadOnly) {
  if (!state.lastBlob) return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const ctx = new AudioCtx();
  const dec = await ctx.decodeAudioData(await state.lastBlob.arrayBuffer());
  const sr = dec.sampleRate;
  let start = Math.floor(Number($("trimStartInput").value || 0) * sr);
  let end = dec.length - Math.floor(Number($("trimEndInput").value || 0) * sr);
  if ($("trimSilenceCheck").checked) {
    const c0 = dec.getChannelData(0);
    while (start < end && Math.abs(c0[start]) < 0.01) start++;
    while (end > start && Math.abs(c0[end - 1]) < 0.01) end--;
  }
  if (end <= start) { start = 0; end = dec.length; }
  const outLen = end - start;
  const outBuf = ctx.createBuffer(dec.numberOfChannels, outLen, sr);
  const fi = Math.floor(Number($("fadeInInput").value || 0) * sr);
  const fo = Math.floor(Number($("fadeOutInput").value || 0) * sr);
  let peak = 0;
  for (let ch = 0; ch < dec.numberOfChannels; ch++) {
    const src = dec.getChannelData(ch);
    const dst = outBuf.getChannelData(ch);
    for (let i = 0; i < outLen; i++) {
      let v = src[start + i];
      if (fi > 0 && i < fi) v *= i / fi;
      if (fo > 0 && i > outLen - fo) v *= (outLen - i) / fo;
      dst[i] = v;
      if (Math.abs(v) > peak) peak = Math.abs(v);
    }
  }
  if ($("normalizeCheck").checked && peak > 0.01) {
    const g = 0.92 / peak;
    for (let ch = 0; ch < outBuf.numberOfChannels; ch++) {
      const dst = outBuf.getChannelData(ch);
      for (let i = 0; i < outLen; i++) dst[i] *= g;
    }
  }
  const url = URL.createObjectURL(audioBufferToWavBlob(outBuf));
  if (downloadOnly) {
    const a = document.createElement("a");
    a.href = url;
    a.download = `${state.selectedPersonaId}-berrylab.wav`;
    a.click();
  } else {
    sharedAudio.pause();
    sharedAudio.src = url;
    await sharedAudio.play();
  }
}

/* Views Renderers */
function renderVoiceGrid() {
  const q = state.search.toLowerCase();
  const filtered = VOICE_PERSONAS.filter((v) => {
    const f = state.filter === "all" || (state.filter === "Favorites" ? state.favorites.has(v.id) : v.tags.includes(state.filter));
    const s = !q || v.name.toLowerCase().includes(q) || v.region.toLowerCase().includes(q) || v.accent.toLowerCase().includes(q) || v.style.toLowerCase().includes(q);
    return f && s;
  });
  $("voiceGrid").innerHTML = filtered
    .map((v) => `
      <article class="voice-card ${v.id === state.selectedPersonaId ? "is-selected" : ""}">
        <div class="voice-card-top">
          <img src="${getVoiceAvatar(v)}" alt="${v.name}" class="sv-avatar" loading="lazy" decoding="async" onerror="this.src='assets/logo.jpg'" />
          <div>
            <strong>${v.name}</strong>
            <div class="muted-small">${v.region} • ${v.accent}</div>
            <div class="muted-small">${v.personality}</div>
          </div>
        </div>
        <p class="muted-small">${v.description}</p>
        <div class="voice-card-actions">
          <button type="button" class="btn-secondary btn-sm" data-preview="${v.id}">▶ Preview</button>
          <button type="button" class="btn-secondary btn-sm" data-compare="${v.id}">${state.compareIds.includes(v.id) ? "✓ Compare" : "+ Compare"}</button>
          <button type="button" class="icon-btn-sm" data-fav="${v.id}" aria-label="Favorite ${v.name}">${state.favorites.has(v.id) ? "♥" : "♡"}</button>
          <button type="button" class="btn-emerald btn-sm" data-use="${v.id}">Use Voice</button>
        </div>
      </article>`)
    .join("");
}

function renderCompareTray() {
  $("compareCount").textContent = String(state.compareIds.length);
  $("compareTray").classList.toggle("hidden", state.compareIds.length === 0);
  $("compareGrid").innerHTML = state.compareIds
    .map((id) => {
      const v = getPersona(id);
      return `
      <div class="compare-item">
        <div><strong>${v.name}</strong><div class="muted-small">${v.accent} • ${v.style}</div></div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="btn-secondary btn-sm" data-compare-play="${v.id}">▶</button>
          <button type="button" class="btn-emerald btn-sm" data-use="${v.id}">Use</button>
        </div>
      </div>`;
    })
    .join("");
}

function renderScenes() {
  const proj = getActiveProject();
  if (!proj.scenes?.length) proj.scenes = [{ id: "sc-1", voiceId: state.selectedPersonaId, text: "" }];
  $("sceneList").innerHTML = proj.scenes
    .map((sc, i) => `
      <div class="scene-block">
        <div class="scene-head">
          <strong>Scene ${i + 1}</strong>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <select class="studio-select" style="width:auto;" data-scene-voice="${i}">
              ${VOICE_PERSONAS.map((v) => `<option value="${v.id}" ${v.id === sc.voiceId ? "selected" : ""}>${v.name} (${v.region})</option>`).join("")}
            </select>
            <button type="button" class="tb-btn" data-scene-play="${i}">▶ Play</button>
            <button type="button" class="tb-btn" data-scene-up="${i}">↑</button>
            <button type="button" class="tb-btn" data-scene-dup="${i}">Duplicate</button>
            <button type="button" class="tb-btn" data-scene-del="${i}">×</button>
          </div>
        </div>
        <textarea class="scene-textarea" data-scene-text="${i}" placeholder="Write scene dialogue...">${escapeHtml(sc.text)}</textarea>
      </div>`)
    .join("");
}

function renderProjects() {
  const q = ($("projectSearchInput")?.value || "").toLowerCase();
  const sort = $("projectSortSelect")?.value || "recent";
  let list = state.projects.filter((p) => !q || p.name.toLowerCase().includes(q));
  if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  $("projectList").innerHTML = list
    .map((p) => `
      <div class="list-row">
        <div>
          <strong>${escapeHtml(p.name)}</strong>
          <div class="muted-small">${getPersona(p.voiceId).name} • Edited ${p.updatedAt || "today"}</div>
        </div>
        <div class="row-actions">
          <button type="button" class="btn-secondary btn-sm" data-proj-open="${p.id}">Open</button>
          <button type="button" class="btn-secondary btn-sm" data-proj-rename="${p.id}">Rename</button>
          <button type="button" class="btn-secondary btn-sm" data-proj-dup="${p.id}">Duplicate</button>
          <button type="button" class="btn-secondary btn-sm" data-proj-del="${p.id}">Delete</button>
        </div>
      </div>`)
    .join("");
}

function renderHistory() {
  const q = ($("projectSearchInput")?.value || "").toLowerCase();
  const list = state.history.filter((h) => !q || h.text.toLowerCase().includes(q) || (h.projectTitle || "").toLowerCase().includes(q));
  $("historyList").innerHTML = list.length
    ? list
        .map((item) => {
          const url = state.sessionAudioUrls[item.id];
          return `
          <div class="list-row">
            <div>
              <strong>${escapeHtml(item.projectTitle || "Voiceover")}</strong>
              <div class="muted-small">${escapeHtml(item.personaName)} • ${item.createdAt}${item.duration ? ` • ${item.duration}` : ""}</div>
              <div class="muted-small">${escapeHtml(item.text.slice(0, 72))}${item.text.length > 72 ? "…" : ""}</div>
            </div>
            <div class="row-actions">
              <button type="button" class="btn-secondary btn-sm" data-replay="${item.id}">▶ Play</button>
              ${url ? `<a class="btn-secondary btn-sm" style="text-decoration:none;" href="${url}" download="${item.personaId}-take.mp3">MP3</a>` : ""}
              <button type="button" class="btn-secondary btn-sm" data-edit-clip="${item.id}">Edit</button>
            </div>
          </div>`;
        })
        .join("")
    : `<p class="muted-small">No generated audio clips yet.</p>`;
}

function renderRules() {
  const q = ($("dictSearchInput")?.value || "").toLowerCase();
  const visible = state.rules.filter((r) => (r.scope !== "project" || r.projectId === state.activeProjectId) && (!q || r.from.toLowerCase().includes(q) || r.to.toLowerCase().includes(q)));
  $("ruleCountBadge").textContent = String(visible.length);
  $("pronunciationList").innerHTML = visible.length
    ? visible
        .map((r) => {
          const idx = state.rules.indexOf(r);
          return `
          <div class="list-row">
            <div>
              <strong>${escapeHtml(r.from)} → ${escapeHtml(r.to)}</strong>
              <div class="muted-small">${r.scope === "project" ? "This project only" : "Reusable (all projects)"}</div>
            </div>
            <div class="row-actions">
              <button type="button" class="btn-secondary btn-sm" data-test-rule="${idx}">▶ Test</button>
              <button type="button" class="btn-secondary btn-sm" data-del-rule="${idx}">Delete</button>
            </div>
          </div>`;
        })
        .join("")
    : `<p class="muted-small">No pronunciation entries yet.</p>`;
}

function renderSfxGrid() {
  const q = state.sfxSearch.toLowerCase();
  const list = SFX_ITEMS.filter((s) => (state.sfxCategory === "all" || s.category === state.sfxCategory) && (!q || s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q)));
  $("sfxGrid").innerHTML = list
    .map((s) => `
      <article class="sfx-card">
        <div class="card-head" style="margin-bottom:0;">
          <strong>${s.name}</strong>
          <button type="button" class="icon-btn-sm" data-sfx-fav="${s.id}" aria-label="Favorite ${s.name}">${state.sfxFavorites.has(s.id) ? "♥" : "♡"}</button>
        </div>
        <div class="muted-small">${s.category}</div>
        <p class="muted-small">${s.desc}</p>
        <div class="voice-card-actions">
          <button type="button" class="btn-secondary btn-sm" data-sfx-play="${s.id}">▶ Play</button>
          <button type="button" class="btn-secondary btn-sm" data-sfx-wav="${s.id}">⬇ WAV</button>
          <button type="button" class="btn-emerald btn-sm" data-sfx-attach="${s.id}">+ Project</button>
        </div>
      </article>`)
    .join("");
}

async function synthesizeSfx(id, download = false) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const dur = id === "boom" || id === "bell" ? 1.2 : 0.6;
  const ctx = download && OfflineCtx ? new OfflineCtx(1, Math.floor(44100 * dur), 44100) : new AudioCtx();
  const now = ctx.currentTime;
  if (id === "chime") {
    [587.33, 880].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.setValueAtTime(f, now + i * 0.1);
      g.gain.setValueAtTime(0.22, now + i * 0.1);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.4);
      o.connect(g).connect(ctx.destination);
      o.start(now + i * 0.1); o.stop(now + i * 0.1 + 0.42);
    });
  } else if (id === "boom") {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(140, now); o.frequency.exponentialRampToValueAtTime(34, now + 0.9);
    g.gain.setValueAtTime(0.6, now); g.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
    o.connect(g).connect(ctx.destination); o.start(now); o.stop(now + 1.05);
  } else if (id === "success") {
    [523.25, 659.25, 783.99].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "triangle"; o.frequency.setValueAtTime(f, now + i * 0.08);
      g.gain.setValueAtTime(0.2, now + i * 0.08); g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.35);
      o.connect(g).connect(ctx.destination); o.start(now + i * 0.08); o.stop(now + i * 0.08 + 0.38);
    });
  } else if (id === "bell") {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(1046.5, now); g.gain.setValueAtTime(0.25, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 1.1);
    o.connect(g).connect(ctx.destination); o.start(now); o.stop(now + 1.15);
  } else if (id === "retro") {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "square"; o.frequency.setValueAtTime(320, now); o.frequency.exponentialRampToValueAtTime(960, now + 0.18);
    g.gain.setValueAtTime(0.14, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    o.connect(g).connect(ctx.destination); o.start(now); o.stop(now + 0.24);
  } else {
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.5), ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const n = ctx.createBufferSource(); n.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = "bandpass";
    f.frequency.setValueAtTime(220, now); f.frequency.exponentialRampToValueAtTime(1800, now + 0.25);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.01, now); g.gain.linearRampToValueAtTime(0.3, now + 0.2);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    n.connect(f).connect(g).connect(ctx.destination); n.start(now);
  }
  if (download && ctx.startRendering) {
    const rendered = await ctx.startRendering();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(audioBufferToWavBlob(rendered));
    a.download = `${id}-sfx.wav`;
    a.click();
  }
}

function switchView(viewId) {
  document.querySelectorAll(".sidebar .nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === viewId));
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${viewId}`));
  const [title, sub] = VIEW_META[viewId] || VIEW_META.tts;
  $("pageTitle").innerHTML = title;
  $("pageSubtitle").textContent = sub;
  $("appSidebar").classList.remove("open");
  $("sidebarBackdrop").classList.add("hidden");
}

function insertMarker(text) {
  const ed = $("scriptEditor");
  ed.focus();
  document.execCommand("insertText", false, text);
  updateMetrics();
  autosaveProject();
}

function bindEvents() {
  document.querySelectorAll(".sidebar .nav-item").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.view)));
  $("openSidebarBtn").addEventListener("click", () => {
    $("appSidebar").classList.add("open");
    $("sidebarBackdrop").classList.remove("hidden");
  });
  const closeDrawer = () => {
    $("appSidebar").classList.remove("open");
    $("sidebarBackdrop").classList.add("hidden");
  };
  $("closeSidebarBtn").addEventListener("click", closeDrawer);
  $("sidebarBackdrop").addEventListener("click", closeDrawer);

  $("themeSwitcher").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-theme-mode]");
    if (btn) applyTheme(btn.dataset.themeMode);
  });

  $("globalSearchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderVoiceGrid();
  });
  $("globalSearchInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.value.trim()) switchView("voices");
  });

  $("browseAllVoicesBtn").addEventListener("click", () => switchView("voices"));
  $("seeAllPresetsBtn").addEventListener("click", () => switchView("voices"));

  $("prevVoiceBtn").addEventListener("click", () => {
    const list = getStudioFilteredVoices();
    const idx = Math.max(0, list.findIndex((v) => v.id === state.selectedPersonaId));
    applyPersona(list[(idx - 1 + list.length) % list.length].id, true);
  });
  $("nextVoiceBtn").addEventListener("click", () => {
    const list = getStudioFilteredVoices();
    const idx = Math.max(0, list.findIndex((v) => v.id === state.selectedPersonaId));
    applyPersona(list[(idx + 1) % list.length].id, true);
  });
  $("voiceCarouselDots").addEventListener("click", (e) => {
    const dot = e.target.closest("[data-carousel-id]");
    if (dot) applyPersona(dot.dataset.carouselId, true);
  });
  ["studioAccentFilter", "studioGenderFilter", "studioStyleFilter"].forEach((id) => {
    $(id).addEventListener("change", () => {
      const list = getStudioFilteredVoices();
      if (list.length && !list.some((v) => v.id === state.selectedPersonaId)) applyPersona(list[0].id, true);
      else renderCarouselDots();
    });
  });

  $("previewSelectedBtn").addEventListener("click", () => {
    const p = getPersona(state.selectedPersonaId);
    generateSpeech(p.sample, p.id, false);
  });
  $("favSelectedBtn").addEventListener("click", () => {
    const id = state.selectedPersonaId;
    if (state.favorites.has(id)) state.favorites.delete(id);
    else state.favorites.add(id);
    saveJson(STORAGE_KEYS.favorites, [...state.favorites]);
    applyPersona(id, false);
  });

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = PRODUCTION_PRESETS[btn.dataset.preset];
      if (!preset) return;
      document.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      $("rateSlider").value = String(preset.rate);
      $("pitchSlider").value = String(preset.pitch);
      updateDeliveryLabels();
      if (!getEditorText().trim() || confirm("Load this preset sample script into the editor?")) {
        setEditorText(preset.script);
        autosaveProject();
      }
      setWorkflowStep(2);
    });
  });

  $("projectTitleInput").addEventListener("input", autosaveProject);
  $("scriptEditor").addEventListener("input", () => {
    updateMetrics();
    autosaveProject();
    setWorkflowStep(2);
  });
  $("undoBtn").addEventListener("click", () => document.execCommand("undo"));
  $("redoBtn").addEventListener("click", () => document.execCommand("redo"));
  document.querySelectorAll("[data-cmd]").forEach((btn) =>
    btn.addEventListener("click", () => {
      $("scriptEditor").focus();
      document.execCommand(btn.dataset.cmd);
    })
  );
  $("pauseShortBtn").addEventListener("click", () => insertMarker(" [SHORT PAUSE] "));
  $("pauseLongBtn").addEventListener("click", () => insertMarker("\n[LONG PAUSE]\n"));
  document.querySelectorAll("[data-editor-mode]").forEach((b) => b.addEventListener("click", () => setEditorMode(b.dataset.editorMode)));
  document.querySelectorAll("[data-ai-action]").forEach((b) => b.addEventListener("click", () => transformScript(b.dataset.aiAction)));
  const clearForNewScript = () => {
    if (state.editorMode === "scenes") {
      getActiveProject().scenes = [{ id: `sc-${Date.now()}`, voiceId: state.selectedPersonaId, text: "" }];
      renderScenes();
      const firstScene = $("sceneList").querySelector("textarea");
      firstScene?.focus();
    } else {
      setEditorText("");
      $("scriptEditor").focus();
    }
    updateMetrics();
    autosaveProject();
    setWorkflowStep(2);
    switchView("tts");
  };
  $("newScriptBtn").addEventListener("click", clearForNewScript);
  $("playerNewScriptBtn").addEventListener("click", clearForNewScript);

  $("loadSampleBtn").addEventListener("click", () => {
    setEditorText(PRODUCTION_PRESETS.doc.script);
    autosaveProject();
    setWorkflowStep(2);
  });
  $("previewSectionBtn").addEventListener("click", () => {
    const sel = window.getSelection()?.toString().trim();
    const txt = sel || getEditorText().split(/(?<=[.!?])\s+/)[0] || getEditorText().slice(0, 140);
    generateSpeech(txt, state.selectedPersonaId, false);
  });
  $("exportTxtBtn").addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([getEditorText()], { type: "text/plain;charset=utf-8" }));
    a.download = `${getActiveProject().name.toLowerCase().replace(/\s+/g, "-")}.txt`;
    a.click();
  });

  ["rateSlider", "pitchSlider", "volumeSlider"].forEach((id) => {
    $(id).addEventListener("input", () => {
      updateDeliveryLabels();
      setWorkflowStep(3);
    });
  });
  $("resetSettingsBtn").addEventListener("click", () => {
    $("volumeSlider").value = "1.0";
    applyPersona(state.selectedPersonaId, false);
  });

  /* Dictionary & Version Modals */
  $("openDictionaryBtn").addEventListener("click", () => $("dictionaryModal").classList.remove("hidden"));
  $("closeDictionaryBtn").addEventListener("click", () => $("dictionaryModal").classList.add("hidden"));
  $("dictSearchInput").addEventListener("input", renderRules);
  $("addRuleBtn").addEventListener("click", () => {
    const from = $("ruleFrom").value.trim(), to = $("ruleTo").value.trim();
    if (!from || !to) return;
    state.rules.push({ from, to, scope: $("ruleScopeSelect").value, projectId: state.activeProjectId });
    saveJson(STORAGE_KEYS.rules, state.rules);
    renderRules();
    $("ruleFrom").value = ""; $("ruleTo").value = "";
  });
  $("pronunciationList").addEventListener("click", (e) => {
    const del = e.target.closest("[data-del-rule]");
    const test = e.target.closest("[data-test-rule]");
    if (del) {
      state.rules.splice(Number(del.dataset.delRule), 1);
      saveJson(STORAGE_KEYS.rules, state.rules);
      renderRules();
    } else if (test) {
      const r = state.rules[Number(test.dataset.testRule)];
      if (r) generateSpeech(r.to, state.selectedPersonaId, false);
    }
  });

  $("openVersionsBtn").addEventListener("click", () => {
    const versions = getActiveProject().versions || [];
    $("versionsList").innerHTML = versions.length
      ? versions.map((v, i) => `
          <div class="list-row">
            <div><strong>Version ${versions.length - i}</strong><div class="muted-small">${v.createdAt} • ${escapeHtml(v.text.slice(0, 60))}…</div></div>
            <button type="button" class="btn-secondary btn-sm" data-restore-ver="${i}">Restore</button>
          </div>`).join("")
      : `<p class="muted-small">Versions are saved automatically each time you generate a voiceover.</p>`;
    $("versionsModal").classList.remove("hidden");
  });
  $("closeVersionsBtn").addEventListener("click", () => $("versionsModal").classList.add("hidden"));
  $("versionsList").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-restore-ver]");
    if (!btn) return;
    const v = getActiveProject().versions[Number(btn.dataset.restoreVer)];
    if (v) { setEditorText(v.text); autosaveProject(); $("versionsModal").classList.add("hidden"); }
  });

  /* Scenes */
  $("addSceneBtn").addEventListener("click", () => {
    getActiveProject().scenes.push({ id: `sc-${Date.now()}`, voiceId: state.selectedPersonaId, text: "" });
    renderScenes(); autosaveProject();
  });
  $("sceneList").addEventListener("input", (e) => {
    if (e.target.dataset.sceneText !== undefined) {
      getActiveProject().scenes[Number(e.target.dataset.sceneText)].text = e.target.value;
      updateMetrics(); autosaveProject();
    }
  });
  $("sceneList").addEventListener("change", (e) => {
    if (e.target.dataset.sceneVoice !== undefined) {
      getActiveProject().scenes[Number(e.target.dataset.sceneVoice)].voiceId = e.target.value;
      autosaveProject();
    }
  });
  $("sceneList").addEventListener("click", (e) => {
    const proj = getActiveProject();
    const play = e.target.closest("[data-scene-play]");
    const up = e.target.closest("[data-scene-up]");
    const dup = e.target.closest("[data-scene-dup]");
    const del = e.target.closest("[data-scene-del]");
    if (play) { const sc = proj.scenes[Number(play.dataset.scenePlay)]; generateSpeech(sc.text, sc.voiceId, false); }
    else if (up) {
      const idx = Number(up.dataset.sceneUp);
      if (idx > 0) { [proj.scenes[idx - 1], proj.scenes[idx]] = [proj.scenes[idx], proj.scenes[idx - 1]]; renderScenes(); autosaveProject(); }
    } else if (dup) {
      const idx = Number(dup.dataset.sceneDup);
      proj.scenes.splice(idx + 1, 0, { ...proj.scenes[idx], id: `sc-${Date.now()}` }); renderScenes(); autosaveProject();
    } else if (del && proj.scenes.length > 1) {
      proj.scenes.splice(Number(del.dataset.sceneDel), 1); renderScenes(); autosaveProject();
    }
  });

  /* Player & Generate */
  $("generateBtn").addEventListener("click", () => generateSpeech(getEditorText(), state.selectedPersonaId, true));
  $("cancelGenBtn").addEventListener("click", () => state.activeAbortController?.abort());
  $("playerPlayBtn").addEventListener("click", () => {
    if (sharedAudio.src && sharedAudio.src !== SILENT_WAV) {
      if (sharedAudio.paused) { sharedAudio.play(); setPlayerUI("Playing", true); }
      else { sharedAudio.pause(); setPlayerUI("Paused", false); }
    } else {
      const p = getPersona(state.selectedPersonaId);
      generateSpeech(p.sample, p.id, false);
    }
  });
  $("playerStopBtn").addEventListener("click", stopSpeech);
  $("playbackSpeedBtn").addEventListener("click", () => {
    state.playbackRateIdx = (state.playbackRateIdx + 1) % state.playbackRates.length;
    const spd = state.playbackRates[state.playbackRateIdx];
    $("playbackSpeedBtn").textContent = `${spd}x`;
    sharedAudio.playbackRate = spd;
  });
  $("audioScrubber").addEventListener("input", () => {
    if (sharedAudio.duration) sharedAudio.currentTime = (Number($("audioScrubber").value) / 100) * sharedAudio.duration;
  });
  $("toggleRefineBtn").addEventListener("click", () => $("refineBar").classList.toggle("hidden"));
  $("applyRefineBtn").addEventListener("click", () => exportRefinedWav(false));
  $("downloadWavBtn").addEventListener("click", () => exportRefinedWav(true));
  $("copyShareBtn").addEventListener("click", async () => {
    await navigator.clipboard.writeText(window.location.href);
    $("copyShareBtn").textContent = "Copied!";
    setTimeout(() => ($("copyShareBtn").textContent = "Share Link"), 1500);
  });

  /* Voice Library */
  $("voiceSearch").addEventListener("input", (e) => { state.search = e.target.value; renderVoiceGrid(); });
  $("voiceFilters").addEventListener("click", (e) => {
    const c = e.target.closest("[data-filter]");
    if (!c) return;
    state.filter = c.dataset.filter;
    $("voiceFilters").querySelectorAll(".chip").forEach((x) => x.classList.remove("active"));
    c.classList.add("active");
    renderVoiceGrid();
  });
  $("voiceGrid").addEventListener("click", (e) => {
    const prev = e.target.closest("[data-preview]");
    const use = e.target.closest("[data-use]");
    const fav = e.target.closest("[data-fav]");
    const cmp = e.target.closest("[data-compare]");
    if (prev) generateSpeech($("libraryPreviewInput").value.trim() || getPersona(prev.dataset.preview).sample, prev.dataset.preview, false);
    else if (use) { applyPersona(use.dataset.use, true); switchView("tts"); }
    else if (fav) {
      const id = fav.dataset.fav;
      if (state.favorites.has(id)) state.favorites.delete(id); else state.favorites.add(id);
      saveJson(STORAGE_KEYS.favorites, [...state.favorites]);
      renderVoiceGrid();
    } else if (cmp) {
      const id = cmp.dataset.compare;
      if (state.compareIds.includes(id)) state.compareIds = state.compareIds.filter((x) => x !== id);
      else if (state.compareIds.length < 3) state.compareIds.push(id);
      else alert("Compare up to 3 voices at once.");
      renderCompareTray(); renderVoiceGrid();
    }
  });
  $("compareGrid").addEventListener("click", (e) => {
    const p = e.target.closest("[data-compare-play]");
    const u = e.target.closest("[data-use]");
    if (p) generateSpeech($("libraryPreviewInput").value.trim() || getPersona(p.dataset.comparePlay).sample, p.dataset.comparePlay, false);
    else if (u) { applyPersona(u.dataset.use, true); switchView("tts"); }
  });
  $("clearCompareBtn").addEventListener("click", () => { state.compareIds = []; renderCompareTray(); renderVoiceGrid(); });
  $("playCustomPreviewBtn").addEventListener("click", () => generateSpeech($("libraryPreviewInput").value.trim() || getPersona(state.selectedPersonaId).sample, state.selectedPersonaId, false));
  $("usePreviewVoiceBtn").addEventListener("click", () => switchView("tts"));

  /* Projects & History */
  const createProj = () => {
    const name = prompt("New project name:", `Voiceover ${state.projects.length + 1}`);
    if (!name || !name.trim()) return;
    const p = { id: `proj-${Date.now()}`, name: name.trim(), voiceId: state.selectedPersonaId, editorMode: "simple", script: "", scenes: [{ id: `sc-${Date.now()}`, voiceId: state.selectedPersonaId, text: "" }], versions: [], updatedAt: "Just now" };
    state.projects.unshift(p);
    state.activeProjectId = p.id;
    saveJson(STORAGE_KEYS.projects, state.projects);
    syncProjectUI();
    switchView("tts");
  };
  $("newProjectBtn").addEventListener("click", createProj);
  $("createProjectBtn").addEventListener("click", createProj);
  $("projectSearchInput").addEventListener("input", () => { renderProjects(); renderHistory(); });
  $("projectSortSelect").addEventListener("change", renderProjects);
  $("projectList").addEventListener("click", (e) => {
    const open = e.target.closest("[data-proj-open]");
    const ren = e.target.closest("[data-proj-rename]");
    const dup = e.target.closest("[data-proj-dup]");
    const del = e.target.closest("[data-proj-del]");
    if (open) { state.activeProjectId = open.dataset.projOpen; syncProjectUI(); switchView("tts"); }
    else if (ren) {
      const p = state.projects.find((x) => x.id === ren.dataset.projRename);
      const n = prompt("Rename project:", p.name);
      if (n && n.trim()) { p.name = n.trim(); saveJson(STORAGE_KEYS.projects, state.projects); syncProjectUI(); }
    } else if (dup) {
      const p = state.projects.find((x) => x.id === dup.dataset.projDup);
      state.projects.unshift({ ...p, id: `proj-${Date.now()}`, name: `${p.name} (Copy)` });
      saveJson(STORAGE_KEYS.projects, state.projects); syncProjectUI();
    } else if (del) {
      if (state.projects.length === 1) return alert("Keep at least one project.");
      if (confirm("Delete this project? This cannot be undone.")) {
        state.projects = state.projects.filter((x) => x.id !== del.dataset.projDel);
        state.activeProjectId = state.projects[0].id;
        saveJson(STORAGE_KEYS.projects, state.projects); syncProjectUI();
      }
    }
  });
  $("historyList").addEventListener("click", (e) => {
    const rep = e.target.closest("[data-replay]");
    const ed = e.target.closest("[data-edit-clip]");
    if (rep) { const item = state.history.find((h) => String(h.id) === rep.dataset.replay); if (item) generateSpeech(item.text, item.personaId, false); }
    else if (ed) {
      const item = state.history.find((h) => String(h.id) === ed.dataset.editClip);
      if (item) { setEditorText(item.text); applyPersona(item.personaId, true); switchView("tts"); }
    }
  });
  $("clearHistoryBtn").addEventListener("click", () => {
    if (confirm("Clear generated audio history?")) { state.history = []; saveJson(STORAGE_KEYS.history, state.history); renderHistory(); }
  });

  /* Sound Effects */
  $("sfxSearchInput").addEventListener("input", (e) => { state.sfxSearch = e.target.value; renderSfxGrid(); });
  $("sfxFilters").addEventListener("click", (e) => {
    const c = e.target.closest("[data-sfx-cat]");
    if (!c) return;
    state.sfxCategory = c.dataset.sfxCat;
    $("sfxFilters").querySelectorAll(".chip").forEach((x) => x.classList.remove("active"));
    c.classList.add("active");
    renderSfxGrid();
  });
  $("sfxGrid").addEventListener("click", (e) => {
    const play = e.target.closest("[data-sfx-play]");
    const wav = e.target.closest("[data-sfx-wav]");
    const fav = e.target.closest("[data-sfx-fav]");
    const att = e.target.closest("[data-sfx-attach]");
    if (play) synthesizeSfx(play.dataset.sfxPlay, false);
    else if (wav) synthesizeSfx(wav.dataset.sfxWav, true);
    else if (fav) {
      const id = fav.dataset.sfxFav;
      if (state.sfxFavorites.has(id)) state.sfxFavorites.delete(id); else state.sfxFavorites.add(id);
      saveJson(STORAGE_KEYS.sfxFavorites, [...state.sfxFavorites]);
      renderSfxGrid();
    } else if (att) {
      const sfx = SFX_ITEMS.find((s) => s.id === att.dataset.sfxAttach);
      if (sfx) {
        const proj = getActiveProject();
        proj.attachedSfx = proj.attachedSfx || {};
        proj.attachedSfx[sfx.category] = sfx.name;
        saveJson(STORAGE_KEYS.projects, state.projects);
        alert(`Attached "${sfx.name}" (${sfx.category}) to "${proj.name}".`);
      }
    }
  });

  /* Settings & Providers (Server-side storage & real test) */
  const providerInputId = (p) => (p === "yarngpt" ? "yarnApiKey" : p === "elevenlabs" ? "elevenApiKey" : p === "huggingface" ? "hfApiKey" : p === "gemini" ? "geminiApiKey" : "cfApiKey");
  const providerMsgId = (p) => (p === "msedge" ? "msedgeStatusDetail" : p === "yarngpt" ? "yarnTestMsg" : p === "elevenlabs" ? "elevenTestMsg" : p === "huggingface" ? "hfTestMsg" : p === "gemini" ? "geminiTestMsg" : "cfTestMsg");

  document.querySelectorAll("[data-save-provider]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const provider = btn.dataset.saveProvider;
      const input = $(providerInputId(provider));
      const msgEl = $(providerMsgId(provider));
      const payload = { provider, apiKey: input.value.trim() };
      if (provider === "cloudflare") payload.accountId = $("cfAccountId").value.trim();
      const r = await fetch("/api/providers/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await r.json();
      input.value = "";
      msgEl.textContent = data.ok ? "Key saved securely on server." : (data.error || "Save failed");
      fetchProviderStatus();
    });
  });

  document.querySelectorAll("[data-disconnect-provider]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const provider = btn.dataset.disconnectProvider;
      const msgEl = $(providerMsgId(provider));
      await fetch("/api/providers/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider, apiKey: "" })
      });
      msgEl.textContent = "Disconnected.";
      fetchProviderStatus();
    });
  });

  document.querySelectorAll("[data-test-provider]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const provider = btn.dataset.testProvider;
      const msgEl = $(providerMsgId(provider));
      msgEl.textContent = "Testing connection…";
      const r = await fetch("/api/providers/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider })
      });
      const data = await r.json();
      msgEl.textContent = data.message || (data.ok ? "Connected." : "Connection failed.");
    });
  });

  /* Additional Creator Tools: Split Scenes & SRT Export */
  $("splitScenesBtn").addEventListener("click", () => {
    const raw = $("scriptEditor").innerText || "";
    const parts = raw.split(/\n+/).map((s) => s.trim()).filter(Boolean);
    if (!parts.length) return alert("Write a script first.");
    const proj = getActiveProject();
    proj.scenes = parts.map((text, idx) => ({ id: `sc-${Date.now()}-${idx}`, voiceId: state.selectedPersonaId, text }));
    renderScenes();
    setEditorMode("scenes", true);
  });

  $("exportSrtBtn").addEventListener("click", () => {
    const raw = getEditorText().replace(/\[(SHORT|LONG)\s+PAUSE\]/gi, " ").trim();
    if (!raw) return alert("Write a script first.");
    const lines = raw.split(/(?<=[.!?])\s+/).filter(Boolean);
    const fmtSrt = (sec) => {
      const h = String(Math.floor(sec / 3600)).padStart(2, "0");
      const m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
      const s = String(Math.floor(sec % 60)).padStart(2, "0");
      const ms = String(Math.round((sec % 1) * 1000)).padStart(3, "0");
      return `${h}:${m}:${s},${ms}`;
    };
    let t = 0;
    const srt = lines.map((line, idx) => {
      const words = line.trim().split(/\s+/).length;
      const dur = Math.max(1.5, words / 2.5);
      const block = `${idx + 1}\n${fmtSrt(t)} --> ${fmtSrt(t + dur)}\n${line}`;
      t += dur + 0.2;
      return block;
    }).join("\n\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([srt], { type: "text/plain;charset=utf-8" }));
    a.download = `${getActiveProject().name.toLowerCase().replace(/\s+/g, "-")}.srt`;
    a.click();
  });

  /* Transcription Mode */
  let recognition = null;
  $("startMicBtn").addEventListener("click", () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return alert("Live microphone dictation is supported in Chrome and Edge.");
    recognition = new SR();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onresult = (ev) => {
      let text = "";
      for (let i = 0; i < ev.results.length; i++) text += ev.results[i][0].transcript + " ";
      $("transcriptOutput").value = text.trim();
    };
    recognition.onerror = (ev) => {
      $("micStatusPill").textContent = `Error: ${ev.error}`;
      $("startMicBtn").disabled = false;
      $("stopMicBtn").disabled = true;
    };
    recognition.start();
    $("micStatusPill").textContent = "Listening…";
    $("micStatusPill").classList.add("connected");
    $("startMicBtn").disabled = true;
    $("stopMicBtn").disabled = false;
  });

  $("stopMicBtn").addEventListener("click", () => {
    recognition?.stop();
    $("micStatusPill").textContent = "Stopped";
    $("micStatusPill").classList.remove("connected");
    $("startMicBtn").disabled = false;
    $("stopMicBtn").disabled = true;
  });

  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const res = String(reader.result || "");
        const idx = res.indexOf(",");
        resolve(idx >= 0 ? res.slice(idx + 1) : res);
      };
      reader.onerror = () => reject(reader.error || new Error("Failed to read file"));
      reader.readAsDataURL(file);
    });
  }

  $("runTranscribeFileBtn").addEventListener("click", async () => {
    const file = $("transcribeFileInput").files?.[0];
    if (!file) return alert("Select an audio or video file first.");
    $("transcribeStatusMsg").textContent = "Uploading and transcribing media…";
    try {
      const b64 = await fileToBase64(file);
      const r = await fetch("/api/transcribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ audioBase64: b64, mimeType: file.type || "audio/mpeg", fileName: file.name })
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Transcription failed");
      $("transcriptOutput").value = data.text || "";
      $("transcribeStatusMsg").textContent = "Transcription complete.";
    } catch (err) {
      $("transcribeStatusMsg").textContent = err.message;
    }
  });

  $("copyTranscriptBtn").addEventListener("click", async () => {
    await navigator.clipboard.writeText($("transcriptOutput").value);
    $("copyTranscriptBtn").textContent = "Copied!";
    setTimeout(() => ($("copyTranscriptBtn").textContent = "Copy"), 1200);
  });
  $("sendTranscriptToStudioBtn").addEventListener("click", () => {
    setEditorText($("transcriptOutput").value);
    autosaveProject();
    switchView("tts");
  });

  /* Translation Mode */
  $("pullStudioScriptBtn").addEventListener("click", () => {
    $("translateSourceInput").value = getEditorText();
  });
  $("runTranslateBtn").addEventListener("click", async () => {
    const text = $("translateSourceInput").value.trim();
    if (!text) return alert("Enter text to translate.");
    $("translateStatusMsg").textContent = "Translating…";
    try {
      const r = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          sourceLang: $("sourceLangSelect").value,
          targetLang: $("targetLangSelect").value
        })
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Translation failed");
      $("translateOutput").value = data.translatedText;
      $("translateStatusMsg").textContent = "Translation complete.";
    } catch (err) {
      $("translateStatusMsg").textContent = err.message;
    }
  });
  $("copyTranslationBtn").addEventListener("click", async () => {
    await navigator.clipboard.writeText($("translateOutput").value);
    $("copyTranslationBtn").textContent = "Copied!";
    setTimeout(() => ($("copyTranslationBtn").textContent = "Copy"), 1200);
  });
  $("sendTranslationToStudioBtn").addEventListener("click", () => {
    setEditorText($("translateOutput").value);
    autosaveProject();
    switchView("tts");
  });
  $("speakTranslationBtn").addEventListener("click", async () => {
    const text = $("translateOutput").value.trim();
    if (!text) return alert("Translate some text first.");
    const lang = $("targetLangSelect").value;
    const voice = TARGET_LANG_VOICES[lang] || "en-US-AvaMultilingualNeural";
    stopSpeech();
    unlockMobileAudio();
    $("translateStatusMsg").textContent = "Generating translated voiceover…";
    try {
      const r = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, voice, rate: Number($("rateSlider").value), pitch: Number($("pitchSlider").value) })
      });
      if (!r.ok) throw new Error("TTS failed");
      const blob = await r.blob();
      await playBlobAudio(blob, getPersona(state.selectedPersonaId), true, text, lang.toUpperCase(), false);
      $("translateStatusMsg").textContent = "Playing translated voiceover.";
    } catch (err) {
      $("translateStatusMsg").textContent = err.message;
    }
  });

  async function extractAudioForClone(file) {
    const isVideo = file.type.startsWith("video/") || /\.(mp4|mov|webm|mkv|avi)$/i.test(file.name);
    if (!isVideo) {
      return {
        b64: await fileToBase64(file),
        mimeType: file.type || "audio/mpeg",
        fileName: file.name
      };
    }
    $("cloneStatusMsg").textContent = "Extracting voice track from video…";
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const decoded = await ctx.decodeAudioData(await file.arrayBuffer());
    const maxSamples = Math.min(decoded.length, decoded.sampleRate * 60);
    const trimmedBuf = ctx.createBuffer(1, maxSamples, decoded.sampleRate);
    const src = decoded.getChannelData(0);
    const dst = trimmedBuf.getChannelData(0);
    for (let i = 0; i < maxSamples; i++) dst[i] = src[i];
    const wavBlob = audioBufferToWavBlob(trimmedBuf);
    return {
      b64: await fileToBase64(wavBlob),
      mimeType: "audio/wav",
      fileName: file.name.replace(/\.[^.]+$/, "") + ".wav"
    };
  }

  /* Voice Cloning Mode */
  $("createCloneBtn").addEventListener("click", async () => {
    const name = $("cloneNameInput").value.trim();
    const region = $("cloneRegionInput").value.trim() || "Custom";
    const description = $("cloneDescInput").value.trim() || "Custom cloned studio voice.";
    const file = $("cloneFileInput").files?.[0];
    if (!name || !file) return alert("Provide a voice name and an audio or video sample.");
    $("cloneStatusMsg").textContent = "Preparing sample and cloning voice…";
    try {
      const prepared = await extractAudioForClone(file);
      const r = await fetch("/api/voice-clone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description,
          audioBase64: prepared.b64,
          mimeType: prepared.mimeType,
          fileName: prepared.fileName
        })
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Voice cloning failed");
      const cloned = loadJson(STORAGE_KEYS.cloned, []);
      const entry = {
        id: `clone-${Date.now()}`,
        name: data.name,
        gender: "Custom",
        region,
        accent: region,
        category: "Global",
        style: "Custom Clone",
        personality: "Custom • Cloned",
        tags: ["Custom"],
        description,
        rate: 1.0,
        pitch: 1.0,
        neuralVoice: "en-US-AndrewMultilingualNeural",
        elevenId: data.voiceId,
        preferredVoices: [],
        sample: `Hello! This is ${data.name}, ready to narrate your next project in BerryLab.voice.`
      };
      cloned.unshift(entry);
      saveJson(STORAGE_KEYS.cloned, cloned);
      VOICE_PERSONAS.unshift(entry);
      renderClonedVoices();
      renderVoiceGrid();
      $("cloneStatusMsg").textContent = `Cloned "${data.name}" successfully!`;
    } catch (err) {
      $("cloneStatusMsg").textContent = err.message;
    }
  });

  /* Image Generation Studio */
  $("promptFromScriptBtn").addEventListener("click", () => {
    const txt = getEditorText().replace(/\[(SHORT|LONG)\s+PAUSE\]/gi, " ").trim();
    if (!txt) return alert("Write a script in Studio first.");
    $("imagePromptInput").value = `Cinematic editorial illustration for: ${txt.slice(0, 220)}`;
  });

  $("generateImageBtn").addEventListener("click", async () => {
    const prompt = $("imagePromptInput").value.trim();
    if (!prompt) return alert("Enter an image prompt first.");
    const [w, h] = $("imageAspectSelect").value.split("x").map(Number);
    $("imageStatusMsg").textContent = "Generating AI image…";
    $("generateImageBtn").disabled = true;
    try {
      const r = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, width: w, height: h, model: $("imageModelSelect").value })
      });
      if (!r.ok) {
        const err = await r.json().catch(() => ({}));
        throw new Error(err.error || `Image generation failed (${r.status})`);
      }
      const blob = await r.blob();
      const url = URL.createObjectURL(blob);
      const img = $("generatedImagePreview");
      img.src = url;
      img.classList.remove("hidden");
      $("imagePlaceholder").classList.add("hidden");
      $("downloadImageBtn").href = url;
      $("downloadImageBtn").download = `berrylab-${Date.now()}.jpg`;
      $("downloadImageBtn").style.display = "inline-flex";
      $("imageStatusMsg").textContent = "Image generated!";
    } catch (err) {
      $("imageStatusMsg").textContent = err.message;
    } finally {
      $("generateImageBtn").disabled = false;
    }
  });

  /* Audio Extractor (Video to WAV) */
  let lastExtractedWavBlob = null;
  let lastExtractedName = "extracted-audio.wav";
  $("extractAudioBtn").addEventListener("click", async () => {
    const file = $("extractorFileInput").files?.[0];
    if (!file) return alert("Select a video or audio file first.");
    $("extractorStatusMsg").textContent = "Decoding and extracting audio track…";
    $("extractAudioBtn").disabled = true;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const decoded = await ctx.decodeAudioData(await file.arrayBuffer());
      const wavBlob = audioBufferToWavBlob(decoded);
      lastExtractedWavBlob = wavBlob;
      lastExtractedName = file.name.replace(/\.[^.]+$/, "") + ".wav";
      const url = URL.createObjectURL(wavBlob);
      const player = $("extractedAudioPlayer");
      player.src = url;
      player.classList.remove("hidden");
      $("downloadExtractedBtn").href = url;
      $("downloadExtractedBtn").download = lastExtractedName;
      $("downloadExtractedBtn").style.display = "inline-flex";
      $("extractedNextActions").style.display = "flex";
      $("extractedInfoText").textContent = `Extracted ${formatTime(decoded.duration)} (${decoded.sampleRate} Hz) from "${file.name}".`;
      $("extractorStatusMsg").textContent = "Audio extraction complete!";
    } catch (err) {
      $("extractorStatusMsg").textContent = `Extraction failed: ${err.message}`;
    } finally {
      $("extractAudioBtn").disabled = false;
    }
  });

  $("sendExtractedToTranscribeBtn").addEventListener("click", async () => {
    if (!lastExtractedWavBlob) return;
    switchView("transcribe");
    $("transcribeStatusMsg").textContent = "Transcribing extracted audio…";
    try {
      const b64 = await fileToBase64(lastExtractedWavBlob);
      const r = await fetch("/api/transcribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ audioBase64: b64, mimeType: "audio/wav", fileName: lastExtractedName })
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Transcription failed");
      $("transcriptOutput").value = data.text || "";
      $("transcribeStatusMsg").textContent = "Transcription complete.";
    } catch (err) {
      $("transcribeStatusMsg").textContent = err.message;
    }
  });
}

function renderClonedVoices() {
  const cloned = loadJson(STORAGE_KEYS.cloned, []);
  const el = $("clonedVoicesList");
  if (!el) return;
  el.innerHTML = cloned.length
    ? cloned.map((v) => `
      <div class="list-row">
        <div><strong>${escapeHtml(v.name)}</strong><div class="muted-small">${escapeHtml(v.region)} • Custom Clone</div></div>
        <button type="button" class="btn-emerald btn-sm" data-use-clone="${v.id}">Use Voice</button>
      </div>`).join("")
    : `<p class="muted-small">No cloned voices yet.</p>`;
  el.onclick = (e) => {
    const btn = e.target.closest("[data-use-clone]");
    if (btn) { applyPersona(btn.dataset.useClone, true); switchView("tts"); }
  };
}

function init() {
  loadJson(STORAGE_KEYS.cloned, []).forEach((cv) => {
    if (!VOICE_PERSONAS.some((v) => v.id === cv.id)) VOICE_PERSONAS.unshift(cv);
  });
  applyTheme(localStorage.getItem(STORAGE_KEYS.theme) || "dark");
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if ((localStorage.getItem(STORAGE_KEYS.theme) || "dark") === "system") applyTheme("system");
  });
  buildWaveform();
  populateStudioFilterDropdowns();
  syncProjectUI();
  renderVoiceGrid();
  renderCompareTray();
  renderSfxGrid();
  renderHistory();
  renderClonedVoices();
  renderDashboard();
  renderMyProjects();
  fetchProviderStatus();
  loadWorkspaceFromServer();
  loadSystemVoices();
  if ("speechSynthesis" in window) window.speechSynthesis.onvoiceschanged = loadSystemVoices;
  bindEvents();
  bindPhase1Events();
  bindPhase2Events();
  bindPhase3Events();
  bindPhase4Events();
  bindPhase5Events();
  bindAuthEvents();
  bindAppKeysEvents();
  fetchAuthMe();
  renderPronLibrary();
  renderVoiceStudio();
  renderSceneBreakdown();
  renderExportCentre();
  switchView("dashboard");
}


/* ============================================================
   Phase 1: Server Sync, Dashboard, My Projects, Toasts & Confirm
   ============================================================ */

const PROJECT_STATUSES = [
  "Draft",
  "In Progress",
  "Ready for Voiceover",
  "Voiceover Generated",
  "Production Ready",
  "Completed"
];

const QUICK_TEMPLATES = {
  "football-doc": {
    name: "Football Documentary",
    voiceId: "abeo",
    rate: 0.94,
    script: "Under the floodlights of Accra, a single touch can turn an unknown teenager into a national icon. [SHORT PAUSE] Every great football story begins long before the stadium roars."
  },
  "ghana-trending": {
    name: "Ghanaian Trending Story",
    voiceId: "ezinne",
    rate: 1.0,
    script: "Across social media in Ghana today, one story has everyone talking. [SHORT PAUSE] Here is what actually happened—and why it matters."
  },
  "tactical": {
    name: "Football Tactical Analysis",
    voiceId: "luke",
    rate: 1.05,
    script: "Watch the midfield shape closely in the second half. [SHORT PAUSE] By inverting the full-back, the entire pressing trap collapses in three passes."
  },
  "youtube-explainer": {
    name: "YouTube Explainer",
    voiceId: "asilia",
    rate: 1.02,
    script: "Most creators spend hours editing audio that still sounds flat. [SHORT PAUSE] In the next three minutes, you will learn the exact workflow used by top studios."
  }
};

function normalizeProject(p) {
  return {
    status: "Draft",
    archived: false,
    updatedAtIso: new Date().toISOString(),
    ...p
  };
}

function showToast(message, type = "info") {
  const stack = $("toastStack");
  if (!stack) return;
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = message;
  stack.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

function showConfirm({ title = "Confirm Action", message = "Are you sure?", okLabel = "Confirm" }) {
  return new Promise((resolve) => {
    const modal = $("confirmModal");
    if (!modal) return resolve(true);
    $("confirmModalTitle").textContent = title;
    $("confirmModalMessage").textContent = message;
    $("confirmOkBtn").textContent = okLabel;
    modal.classList.remove("hidden");

    const cleanup = (result) => {
      modal.classList.add("hidden");
      $("confirmOkBtn").onclick = null;
      $("confirmCancelBtn").onclick = null;
      resolve(result);
    };
    $("confirmOkBtn").onclick = () => cleanup(true);
    $("confirmCancelBtn").onclick = () => cleanup(false);
  });
}

let serverSyncTimer = null;
function syncWorkspaceToServer() {
  clearTimeout(serverSyncTimer);
  if (!state.currentUser) {
    const syncEl = $("statSyncState");
    if (syncEl) syncEl.textContent = "Local only (Sign in to sync)";
    return;
  }
  serverSyncTimer = setTimeout(async () => {
    try {
      const res = await fetch("/api/workspace", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projects: state.projects.map(normalizeProject),
          activeProjectId: state.activeProjectId,
          rules: state.rules,
          exportsLog: state.exportsLog
        })
      });
      if (res.ok) {
        const data = await res.json();
        state.workspaceBytes = data.storageBytes || 0;
        const syncEl = $("statSyncState");
        if (syncEl) syncEl.textContent = "Synced to server";
        const storeEl = $("statStorage");
        if (storeEl) storeEl.textContent = `${Math.max(1, Math.round(state.workspaceBytes / 1024))} KB`;
      }
    } catch {
      const syncEl = $("statSyncState");
      if (syncEl) syncEl.textContent = "Saved locally";
    }
  }, 450);
}

async function loadWorkspaceFromServer() {
  try {
    const res = await fetch("/api/workspace");
    if (!res.ok) return;
    const data = await res.json();
    state.workspaceBytes = data.storageBytes || 0;
    if (data.guest) {
      renderDashboard();
      renderMyProjects();
      return;
    }
    if (Array.isArray(data.projects) && data.projects.length > 0) {
      state.projects = data.projects.map(normalizeProject);
      if (data.activeProjectId && state.projects.some((p) => p.id === data.activeProjectId)) {
        state.activeProjectId = data.activeProjectId;
      }
      if (Array.isArray(data.rules) && data.rules.length > 0) {
        state.rules = data.rules;
      }
      if (Array.isArray(data.exportsLog)) {
        state.exportsLog = data.exportsLog;
      }
      saveJson(STORAGE_KEYS.projects, state.projects);
      syncProjectUI();
    } else {
      state.projects = [normalizeProject({
        id: `proj-${Date.now()}`,
        name: "Untitled Voiceover",
        voiceId: "abeo",
        editorMode: "simple",
        script: "",
        scenes: [{ id: "sc-1", voiceId: "abeo", text: "" }],
        versions: [],
        attachedSfx: {},
        status: "Draft"
      })];
      state.activeProjectId = state.projects[0].id;
      state.exportsLog = [];
      saveJson(STORAGE_KEYS.projects, state.projects);
      syncProjectUI();
      syncWorkspaceToServer();
    }
    renderDashboard();
    renderMyProjects();
  } catch {
    renderDashboard();
  }
}

function createNewStudioProject(templateKey = null) {
  const tpl = templateKey ? QUICK_TEMPLATES[templateKey] : null;
  const id = `proj-${Date.now()}`;
  const proj = normalizeProject({
    id,
    name: tpl ? tpl.name : `Project ${state.projects.length + 1}`,
    voiceId: tpl ? tpl.voiceId : state.selectedPersonaId || "abeo",
    editorMode: "simple",
    script: tpl ? tpl.script : "",
    scenes: [{ id: `sc-${Date.now()}`, voiceId: tpl ? tpl.voiceId : "abeo", text: tpl ? tpl.script : "" }],
    versions: [],
    attachedSfx: {},
    favorite: false,
    status: "Draft",
    archived: false,
    updatedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    updatedAtIso: new Date().toISOString()
  });
  state.projects.unshift(proj);
  state.activeProjectId = id;
  if (tpl && $("rateSlider")) {
    $("rateSlider").value = String(tpl.rate);
    updateDeliveryLabels();
  }
  saveJson(STORAGE_KEYS.projects, state.projects);
  syncProjectUI();
  syncWorkspaceToServer();
  renderDashboard();
  renderMyProjects();
  showToast(`Created "${proj.name}"`, "success");
  switchView("tts");
}

function renderDashboard() {
  const projects = state.projects.map(normalizeProject);
  const active = projects.filter((p) => !p.archived);
  const totalWords = active.reduce((sum, p) => {
    const w = (p.script || "").trim().split(/\s+/).filter(Boolean).length;
    return sum + w;
  }, 0);
  const estMinutes = Math.max(0, Math.round(totalWords / 150));

  if ($("statProjects")) $("statProjects").textContent = String(projects.length);
  if ($("statActiveProjects")) $("statActiveProjects").textContent = `${active.length} active`;
  if ($("statScripts")) $("statScripts").textContent = String(active.filter((p) => (p.script || "").trim().length > 0).length);
  if ($("statWords")) $("statWords").textContent = `${totalWords.toLocaleString()} words`;
  if ($("statAudio")) $("statAudio").textContent = String(state.history.length);
  if ($("statDuration")) $("statDuration").textContent = `${estMinutes}m`;
  if ($("statStorage")) $("statStorage").textContent = `${Math.max(1, Math.round((state.workspaceBytes || JSON.stringify(projects).length) / 1024))} KB`;

  const recentEl = $("dashRecentProjects");
  if (recentEl) {
    recentEl.innerHTML = active.length
      ? active.slice(0, 5).map((p) => {
          const words = (p.script || "").trim().split(/\s+/).filter(Boolean).length;
          return `
            <div class="dash-list-row" data-dash-open="${escapeHtml(p.id)}">
              <div>
                <strong>${escapeHtml(p.name || "Untitled")}</strong>
                <small>${words} words • Updated ${escapeHtml(p.updatedAt || "recently")}</small>
              </div>
              <span class="status-badge status-${escapeHtml((p.status || "Draft").toLowerCase().replace(/\s+/g, "-"))}">${escapeHtml(p.status || "Draft")}</span>
            </div>`;
        }).join("")
      : `<div class="empty-state"><strong>No active projects yet</strong>Create a project or pick a quick template to begin.</div>`;
  }

  const audioEl = $("dashRecentAudio");
  if (audioEl) {
    audioEl.innerHTML = state.history.length
      ? state.history.slice(0, 4).map((h) => `
          <div class="dash-list-row" data-dash-view="history">
            <div>
              <strong>${escapeHtml(h.voiceName || "Voiceover")}</strong>
              <small>${escapeHtml((h.text || "").slice(0, 68))}${(h.text || "").length > 68 ? "…" : ""}</small>
            </div>
            <span class="status-badge">${escapeHtml(h.provider || "Audio")}</span>
          </div>`).join("")
      : `<div class="empty-state"><strong>No completed voiceovers yet</strong>Generate your first voiceover in Script &amp; Voice Studio.</div>`;
  }

  const expEl = $("dashRecentExports");
  if (expEl) {
    expEl.innerHTML = state.exportsLog.length
      ? state.exportsLog.slice(0, 4).map((ex) => `
          <div class="dash-list-row">
            <div>
              <strong>${escapeHtml(ex.name)}</strong>
              <small>${escapeHtml(ex.format)} • ${escapeHtml(ex.when)}</small>
            </div>
            <span class="status-badge status-completed">Exported</span>
          </div>`).join("")
      : `<div class="empty-state"><strong>No recent exports</strong>Export TXT, SRT, or WAV files from the studio.</div>`;
  }
}

function renderMyProjects() {
  const grid = $("myProjectsGrid");
  if (!grid) return;

  const q = ($("myProjectsSearch")?.value || "").trim().toLowerCase();
  const statusFilter = $("myProjectsStatusFilter")?.value || "active";
  const sortBy = $("myProjectsSort")?.value || "recent";

  let list = state.projects.map(normalizeProject).filter((p) => {
    if (statusFilter === "active" && p.archived) return false;
    if (statusFilter === "archived" && !p.archived) return false;
    if (!["active", "all", "archived"].includes(statusFilter) && (p.archived || p.status !== statusFilter)) return false;
    if (q && !(p.name || "").toLowerCase().includes(q) && !(p.script || "").toLowerCase().includes(q)) return false;
    return true;
  });

  if (sortBy === "title") {
    list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
  } else if (sortBy === "status") {
    list.sort((a, b) => (a.status || "Draft").localeCompare(b.status || "Draft"));
  }

  if (!list.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><strong>No matching projects</strong>Try clearing your search or create a new project.</div>`;
    return;
  }

  grid.innerHTML = list.map((p) => {
    const words = (p.script || "").trim().split(/\s+/).filter(Boolean).length;
    const isActive = p.id === state.activeProjectId;
    const statusClass = (p.status || "Draft").toLowerCase().replace(/\s+/g, "-");
    return `
      <article class="project-card ${isActive ? "active-project" : ""}" data-pid="${escapeHtml(p.id)}">
        <div class="project-card-head">
          <div class="project-card-title">${escapeHtml(p.name || "Untitled Voiceover")}</div>
          <span class="status-badge status-${escapeHtml(statusClass)}">${escapeHtml(p.archived ? "Archived" : (p.status || "Draft"))}</span>
        </div>
        <p class="project-card-excerpt">${escapeHtml((p.script || "").trim() || "Empty script — click Open to start writing.")}</p>
        <div class="project-card-meta">
          <span>${words} words • ${Math.max(0, Math.round((words / 150) * 60))}s est.</span>
          <span>${escapeHtml(p.updatedAt || "Just now")}</span>
        </div>
        <div class="project-card-meta">
          <select class="studio-select" data-proj-status="${escapeHtml(p.id)}" aria-label="Project status" style="padding:4px 8px;font-size:12px;">
            ${PROJECT_STATUSES.map((s) => `<option value="${s}" ${(p.status || "Draft") === s ? "selected" : ""}>${s}</option>`).join("")}
          </select>
        </div>
        <div class="project-card-actions">
          <button type="button" class="btn-emerald btn-sm" data-proj-open="${escapeHtml(p.id)}">Open</button>
          <button type="button" class="btn-secondary btn-sm" data-proj-rename="${escapeHtml(p.id)}">Rename</button>
          <button type="button" class="btn-secondary btn-sm" data-proj-dup="${escapeHtml(p.id)}">Duplicate</button>
          <button type="button" class="btn-secondary btn-sm" data-proj-archive="${escapeHtml(p.id)}">${p.archived ? "Restore" : "Archive"}</button>
          <button type="button" class="btn-secondary btn-sm" data-proj-delete="${escapeHtml(p.id)}" style="color:var(--danger);">Delete</button>
        </div>
      </article>`;
  }).join("");
}

function bindPhase1Events() {
  $("dashOpenStudioBtn")?.addEventListener("click", () => switchView("tts"));
  $("dashNewProjectBtn")?.addEventListener("click", () => createNewStudioProject());
  $("myProjectsNewBtn")?.addEventListener("click", () => createNewStudioProject());
  $("dashSeeAllProjectsBtn")?.addEventListener("click", () => switchView("projects"));
  $("dashSeeAllAudioBtn")?.addEventListener("click", () => switchView("history"));

  $("dashTemplates")?.addEventListener("click", (e) => {
    const card = e.target.closest("[data-template]");
    if (card) createNewStudioProject(card.dataset.template);
  });

  $("dashRecentProjects")?.addEventListener("click", (e) => {
    const row = e.target.closest("[data-dash-open]");
    if (!row) return;
    state.activeProjectId = row.dataset.dashOpen;
    syncProjectUI();
    switchView("tts");
  });

  $("dashRecentAudio")?.addEventListener("click", (e) => {
    const row = e.target.closest("[data-dash-view]");
    if (row) switchView(row.dataset.dashView);
  });

  $("myProjectsSearch")?.addEventListener("input", renderMyProjects);
  $("myProjectsStatusFilter")?.addEventListener("change", renderMyProjects);
  $("myProjectsSort")?.addEventListener("change", renderMyProjects);

  $("myProjectsGrid")?.addEventListener("change", (e) => {
    const sel = e.target.closest("[data-proj-status]");
    if (!sel) return;
    const p = state.projects.find((x) => x.id === sel.dataset.projStatus);
    if (p) {
      p.status = sel.value;
      saveJson(STORAGE_KEYS.projects, state.projects);
      syncWorkspaceToServer();
      renderMyProjects();
      renderDashboard();
      showToast(`Status updated to "${sel.value}"`, "success");
    }
  });

  $("myProjectsGrid")?.addEventListener("click", async (e) => {
    const openBtn = e.target.closest("[data-proj-open]");
    if (openBtn) {
      state.activeProjectId = openBtn.dataset.projOpen;
      syncProjectUI();
      switchView("tts");
      return;
    }
    const renameBtn = e.target.closest("[data-proj-rename]");
    if (renameBtn) {
      const p = state.projects.find((x) => x.id === renameBtn.dataset.projRename);
      if (!p) return;
      const nextName = window.prompt("Rename project:", p.name || "Untitled Voiceover");
      if (nextName && nextName.trim()) {
        p.name = nextName.trim();
        saveJson(STORAGE_KEYS.projects, state.projects);
        if (p.id === state.activeProjectId) $("projectTitleInput").value = p.name;
        syncWorkspaceToServer();
        renderMyProjects();
        renderDashboard();
        showToast("Project renamed", "success");
      }
      return;
    }
    const dupBtn = e.target.closest("[data-proj-dup]");
    if (dupBtn) {
      const p = state.projects.find((x) => x.id === dupBtn.dataset.projDup);
      if (!p) return;
      const copy = normalizeProject({
        ...JSON.parse(JSON.stringify(p)),
        id: `proj-${Date.now()}`,
        name: `${p.name || "Untitled"} (Copy)`,
        archived: false,
        updatedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        updatedAtIso: new Date().toISOString()
      });
      state.projects.unshift(copy);
      saveJson(STORAGE_KEYS.projects, state.projects);
      syncWorkspaceToServer();
      renderMyProjects();
      renderDashboard();
      showToast(`Duplicated "${p.name}"`, "success");
      return;
    }
    const archBtn = e.target.closest("[data-proj-archive]");
    if (archBtn) {
      const p = state.projects.find((x) => x.id === archBtn.dataset.projArchive);
      if (!p) return;
      p.archived = !p.archived;
      saveJson(STORAGE_KEYS.projects, state.projects);
      syncWorkspaceToServer();
      renderMyProjects();
      renderDashboard();
      showToast(p.archived ? "Project archived" : "Project restored", "success");
      return;
    }
    const delBtn = e.target.closest("[data-proj-delete]");
    if (delBtn) {
      const p = state.projects.find((x) => x.id === delBtn.dataset.projDelete);
      if (!p) return;
      const ok = await showConfirm({
        title: "Delete Project?",
        message: `This will permanently delete "${p.name || "Untitled"}". This cannot be undone.`,
        okLabel: "Delete"
      });
      if (!ok) return;
      state.projects = state.projects.filter((x) => x.id !== p.id);
      if (state.projects.length === 0) {
        state.projects.push(normalizeProject({
          id: "proj-default",
          name: "Untitled Voiceover",
          voiceId: "abeo",
          editorMode: "simple",
          script: "",
          scenes: [{ id: "sc-1", voiceId: "abeo", text: "" }],
          versions: [],
          attachedSfx: {},
          status: "Draft"
        }));
      }
      if (state.activeProjectId === p.id) {
        state.activeProjectId = state.projects[0].id;
        syncProjectUI();
      }
      saveJson(STORAGE_KEYS.projects, state.projects);
      syncWorkspaceToServer();
      renderMyProjects();
      renderDashboard();
      showToast("Project deleted", "warning");
    }
  });
}


/* ============================================================
   Phase 2: AI Script Generator, Script Doctor, Fact Checker & Pronunciation
   ============================================================ */

const GHANA_PRON_PRESETS = [
  { from: "Kudus", to: "Koo-doos", notes: "Mohammed Kudus — stress first syllable", scope: "global" },
  { from: "Asamoah Gyan", to: "Ah-sah-mwah Jahn", notes: "Ghanaian football legend", scope: "global" },
  { from: "Abedi Pele", to: "Ah-beh-dee Peh-leh", notes: "Ghanaian football icon", scope: "global" },
  { from: "Accra", to: "Ah-krah", notes: "Capital of Ghana", scope: "global" },
  { from: "Kumasi", to: "Koo-mah-see", notes: "Ashanti Region capital", scope: "global" },
  { from: "Kwame Nkrumah", to: "Kwah-meh En-kroo-mah", notes: "First President of Ghana", scope: "global" },
  { from: "Semenyo", to: "Seh-men-yo", notes: "Antoine Semenyo", scope: "global" },
  { from: "Partey", to: "Par-tay", notes: "Thomas Partey", scope: "global" }
];

function parseJsonSafe(rawText) {
  const cleaned = String(rawText || "").replace(/```json\s*/gi, "").replace(/```/g, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start !== -1 && end > start) {
    return JSON.parse(cleaned.slice(start, end + 1));
  }
  return JSON.parse(cleaned);
}

async function runScriptGenerator() {
  const topic = ($("genTopicInput")?.value || "").trim();
  if (!topic) {
    showToast("Enter a topic or idea first.", "warning");
    return;
  }
  const category = $("genCategorySelect")?.value || "YouTube explainer";
  const platform = $("genPlatformSelect")?.value || "YouTube (16:9)";
  const durationSec = Math.max(15, Number($("genDurationInput")?.value) || 90);
  const targetWords = Math.round((durationSec / 60) * 145);
  const tone = $("genToneSelect")?.value || "Cinematic & authoritative";
  const audience = ($("genAudienceInput")?.value || "").trim() || "General viewers";
  const accent = ($("genAccentInput")?.value || "").trim() || "Natural spoken English";
  const refs = ($("genRefInput")?.value || "").trim();
  const extra = ($("genExtraInput")?.value || "").trim();

  const btn = $("runScriptGenBtn");
  const meta = $("genScriptMeta");
  const out = $("genScriptOutput");
  btn.disabled = true;
  btn.textContent = "Generating Script…";
  meta.textContent = "Contacting AI model…";

  try {
    const prompt = [
      `Write a spoken-word voiceover script for: ${topic}`,
      `Category: ${category}`,
      `Platform: ${platform}`,
      `Target length: ~${targetWords} words (~${durationSec} seconds at 145 WPM)`,
      `Audience: ${audience}`,
      `Tone: ${tone}`,
      `Accent/Language direction: ${accent}`,
      refs ? `Reference facts/material:\n${refs}` : "",
      extra ? `Additional instructions: ${extra}` : "",
      `Structure cleanly with an opening hook, context, main body, development, and strong ending (include a CTA only if appropriate for ${platform}). Use [SHORT PAUSE] sparingly for dramatic beats. Do NOT include stage directions like [B-ROLL] or markdown headers—output clean, natural spoken paragraphs.`
    ].filter(Boolean).join("\n");

    const res = await fetch("/api/ai/text", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system: "You are an elite documentary and creator voiceover scriptwriter. Write vivid, natural, non-generic spoken scripts.",
        prompt,
        temperature: 0.72,
        maxTokens: 1800
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Script generation failed");

    out.value = data.text;
    const words = data.text.trim().split(/\s+/).filter(Boolean).length;
    meta.textContent = `Generated ${words} words via ${data.provider} (${data.model})`;
    $("sendGenToStudioBtn").disabled = false;
    showToast("Script generated!", "success");
  } catch (err) {
    meta.textContent = err.message || "Generation failed";
    showToast(err.message || "Script generation failed", "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Generate Full Script";
  }
}

async function runScriptDoctor() {
  const script = getEditorText().trim();
  if (!script) {
    showToast("Write or load a script in Script & Voice Studio first.", "warning");
    return;
  }
  const btn = $("runScriptDoctorBtn");
  const grid = $("doctorCategoriesGrid");
  const overallCard = $("doctorOverallCard");
  btn.disabled = true;
  btn.textContent = "Analyzing…";
  grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><strong>Diagnosing script…</strong>Evaluating 10 editorial criteria.</div>`;

  try {
    const prompt = `Analyze this voiceover script across 10 exact categories:
1. Opening hook
2. Story structure
3. Clarity
4. Grammar
5. Natural spoken language
6. Repetition
7. Transitions
8. Emotional impact
9. Ending
10. Audience retention

Return ONLY valid JSON with this exact shape:
{
  "overallScore": 0-100,
  "summary": "2-sentence editorial summary",
  "categories": [
    { "name": "Opening hook", "score": 0-100, "why": "specific reason from the text", "fix": "concrete actionable fix" }
  ]
}

SCRIPT:
${script}`;

    const res = await fetch("/api/ai/text", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system: "You are a strict, constructive voiceover script doctor. Return strictly valid JSON only.",
        prompt,
        temperature: 0.3,
        maxTokens: 1800
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Script Doctor failed");

    const parsed = parseJsonSafe(data.text);
    const cats = Array.isArray(parsed.categories) ? parsed.categories : [];
    overallCard.classList.remove("hidden");
    $("doctorOverallScore").textContent = `${parsed.overallScore ?? "—"}/100`;
    $("doctorOverallSummary").textContent = `${parsed.summary || ""} (Analyzed by ${data.provider})`;

    grid.innerHTML = cats.map((c) => {
      const score = Number(c.score) || 0;
      const badgeCls = score >= 80 ? "status-completed" : score >= 60 ? "status-ready-voiceover" : "status-draft";
      return `
        <article class="project-card">
          <div class="project-card-head">
            <div class="project-card-title">${escapeHtml(c.name || "Category")}</div>
            <span class="status-badge ${badgeCls}">${score}/100</span>
          </div>
          <p class="muted-small"><strong>Why:</strong> ${escapeHtml(c.why || "")}</p>
          <p class="muted-small" style="color:var(--text);"><strong>Fix:</strong> ${escapeHtml(c.fix || "")}</p>
        </article>`;
    }).join("");
    showToast("Script Doctor analysis complete", "success");
  } catch (err) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><strong>Analysis could not complete</strong>${escapeHtml(err.message || "Error")}</div>`;
    showToast(err.message || "Script Doctor failed", "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Analyze Script";
  }
}

async function runFactChecker() {
  const script = getEditorText().trim();
  if (!script) {
    showToast("Write or load a script in Script & Voice Studio first.", "warning");
    return;
  }
  const btn = $("runFactCheckBtn");
  const list = $("factClaimsList");
  btn.disabled = true;
  btn.textContent = "Extracting Claims…";
  list.innerHTML = `<div class="empty-state"><strong>Scanning script for factual claims…</strong>Checking dates, names, stats, and assertions.</div>`;

  try {
    const prompt = `Extract every specific factual claim (dates, names, statistics, scores, historical events, quotes) from this script.
Do NOT invent sources or mark claims as verified without an external source. Mark claims as "Needs Verification" or "Speculation / Opinion" or "Potential Contradiction".
Return ONLY valid JSON:
{
  "claims": [
    { "claim": "exact claim", "category": "Date|Name|Statistic|Event|Contradiction", "status": "Needs Verification|Speculation|Contradiction", "note": "what specifically should be checked", "searchQuery": "short Wikipedia search query" }
  ]
}

SCRIPT:
${script}`;

    const res = await fetch("/api/ai/text", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system: "You are a rigorous documentary fact-checker. Never fabricate citations or claim verification without a real source. Return strictly valid JSON.",
        prompt,
        temperature: 0.2,
        maxTokens: 1600
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Fact check failed");

    const parsed = parseJsonSafe(data.text);
    const claims = Array.isArray(parsed.claims) ? parsed.claims : [];
    $("factCountLabel").textContent = `${claims.length} claims`;

    if (!claims.length) {
      list.innerHTML = `<div class="empty-state"><strong>No specific factual claims detected</strong>Your script appears conceptual or opinion-based.</div>`;
      return;
    }

    list.innerHTML = claims.map((c) => `
      <div class="dash-list-row" style="align-items:flex-start;cursor:default;">
        <div style="flex:1;">
          <strong>${escapeHtml(c.claim || "")}</strong>
          <small style="display:block;margin-top:3px;">${escapeHtml(c.category || "Claim")} • ${escapeHtml(c.note || "")}</small>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
          <span class="status-badge status-ready-voiceover">${escapeHtml(c.status || "Needs Verification")}</span>
          <button type="button" class="btn-secondary btn-sm" data-wiki-query="${escapeHtml(c.searchQuery || c.claim || "")}">Verify on Wikipedia</button>
        </div>
      </div>`).join("");
    showToast(`Extracted ${claims.length} claims`, "success");
  } catch (err) {
    list.innerHTML = `<div class="empty-state"><strong>Fact check failed</strong>${escapeHtml(err.message || "Error")}</div>`;
    showToast(err.message || "Fact check failed", "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Extract & Check Claims";
  }
}

async function runWikiLookup(query) {
  const q = String(query || "").trim();
  if (!q) return;
  if ($("wikiSearchInput")) $("wikiSearchInput").value = q;
  const box = $("wikiResultsList");
  box.innerHTML = `<div class="empty-state"><strong>Searching Wikipedia…</strong></div>`;
  try {
    const res = await fetch("/api/research/wiki", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: q })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Lookup failed");
    const results = data.results || [];
    box.innerHTML = results.length
      ? results.map((r) => `
          <div class="dash-list-row" style="cursor:default;align-items:flex-start;">
            <div>
              <strong>${escapeHtml(r.title)}</strong>
              <small style="display:block;margin-top:3px;">${escapeHtml(r.snippet)}…</small>
            </div>
            <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm" style="text-decoration:none;white-space:nowrap;">Open Source ↗</a>
          </div>`).join("")
      : `<div class="empty-state"><strong>No Wikipedia matches</strong>Try a shorter name or topic.</div>`;
  } catch (err) {
    box.innerHTML = `<div class="empty-state"><strong>Source lookup failed</strong>${escapeHtml(err.message)}</div>`;
  }
}

function renderPronLibrary() {
  const list = $("pronLibraryList");
  if (!list) return;
  const q = ($("pronSearchInput")?.value || "").trim().toLowerCase();
  const entries = (state.rules || []).filter((r) =>
    !q || r.from.toLowerCase().includes(q) || r.to.toLowerCase().includes(q) || (r.notes || "").toLowerCase().includes(q)
  );
  if (!entries.length) {
    list.innerHTML = `<div class="empty-state"><strong>No pronunciation rules yet</strong>Add a name or load Ghanaian presets.</div>`;
    return;
  }
  list.innerHTML = entries.map((r, idx) => `
    <div class="dash-list-row" style="cursor:default;">
      <div>
        <strong>${escapeHtml(r.from)} → <span style="color:var(--accent);">${escapeHtml(r.to)}</span></strong>
        <small>${escapeHtml(r.scope === "project" ? "This Project" : "All Projects")}${r.notes ? ` • ${escapeHtml(r.notes)}` : ""}</small>
      </div>
      <div style="display:flex;gap:6px;">
        <button type="button" class="btn-secondary btn-sm" data-pron-preview="${escapeHtml(r.to)}">Preview</button>
        <button type="button" class="btn-secondary btn-sm" data-pron-del="${idx}" style="color:var(--danger);">Remove</button>
      </div>
    </div>`).join("");
}

function bindPhase2Events() {
  $("wpmPresetSelect")?.addEventListener("change", (e) => {
    if ($("customWpmInput")) $("customWpmInput").value = e.target.value;
    updateMetrics();
  });
  $("customWpmInput")?.addEventListener("input", updateMetrics);
  $("targetDurationInput")?.addEventListener("input", updateMetrics);
  $("pauseAllowanceInput")?.addEventListener("input", updateMetrics);

  $("closeAlternativesBtn")?.addEventListener("click", () => $("aiAlternativesBox")?.classList.add("hidden"));
  $("runScriptGenBtn")?.addEventListener("click", runScriptGenerator);
  $("sendGenToStudioBtn")?.addEventListener("click", () => {
    const txt = ($("genScriptOutput")?.value || "").trim();
    if (!txt) return;
    setEditorText(txt);
    autosaveProject();
    switchView("tts");
    showToast("Loaded generated script into Script & Voice Studio", "success");
  });

  $("runScriptDoctorBtn")?.addEventListener("click", runScriptDoctor);
  $("doctorLoadActiveBtn")?.addEventListener("click", () => {
    const words = getEditorText().trim().split(/\s+/).filter(Boolean).length;
    showToast(`Active script ready (${words} words)`, "info");
  });

  $("runFactCheckBtn")?.addEventListener("click", runFactChecker);
  $("wikiSearchBtn")?.addEventListener("click", () => runWikiLookup($("wikiSearchInput")?.value));
  $("factClaimsList")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-wiki-query]");
    if (btn) runWikiLookup(btn.dataset.wikiQuery);
  });

  $("pronSearchInput")?.addEventListener("input", renderPronLibrary);
  $("pronAddBtn")?.addEventListener("click", () => {
    const from = ($("pronWordInput")?.value || "").trim();
    const to = ($("pronPhoneticInput")?.value || "").trim();
    const notes = ($("pronNotesInput")?.value || "").trim();
    const scope = $("pronScopeInput")?.value || "global";
    if (!from || !to) {
      showToast("Enter both the original word and phonetic spelling.", "warning");
      return;
    }
    state.rules.unshift({ from, to, notes, scope });
    saveJson(STORAGE_KEYS.rules, state.rules);
    syncWorkspaceToServer();
    renderRules();
    renderPronLibrary();
    $("pronWordInput").value = "";
    $("pronPhoneticInput").value = "";
    $("pronNotesInput").value = "";
    showToast(`Saved pronunciation for "${from}"`, "success");
  });

  $("pronLoadGhanaPresetsBtn")?.addEventListener("click", () => {
    let added = 0;
    GHANA_PRON_PRESETS.forEach((p) => {
      if (!state.rules.some((r) => r.from.toLowerCase() === p.from.toLowerCase())) {
        state.rules.push({ ...p });
        added++;
      }
    });
    saveJson(STORAGE_KEYS.rules, state.rules);
    syncWorkspaceToServer();
    renderRules();
    renderPronLibrary();
    showToast(added ? `Added ${added} Ghanaian pronunciation presets` : "All Ghanaian presets already loaded", "success");
  });

  $("pronLibraryList")?.addEventListener("click", (e) => {
    const prev = e.target.closest("[data-pron-preview]");
    if (prev) {
      generateSpeech(prev.dataset.pronPreview, state.selectedPersonaId, false);
      return;
    }
    const del = e.target.closest("[data-pron-del]");
    if (del) {
      state.rules.splice(Number(del.dataset.pronDel), 1);
      saveJson(STORAGE_KEYS.rules, state.rules);
      syncWorkspaceToServer();
      renderRules();
      renderPronLibrary();
      showToast("Pronunciation entry removed", "warning");
    }
  });
}


/* ============================================================
   Phase 3: Voice Studio — Paragraph-Level & Multi-Speaker Audio
   ============================================================ */

state.sectionAudio = state.sectionAudio || {};

function syncVoiceStudioFromScript(showNotice = true) {
  const proj = getActiveProject();
  const raw = (getEditorText() || proj.script || "").trim();
  const parts = raw ? raw.split(/\n+/).map((s) => s.trim()).filter(Boolean) : [];
  const prev = Array.isArray(proj.voiceSections) ? proj.voiceSections : [];
  const defaultVoice = $("vsDefaultVoiceSelect")?.value || proj.voiceId || state.selectedPersonaId || "abeo";
  const defaultCat = $("vsCategorySelect")?.value || "Documentary";

  proj.voiceSections = parts.map((text, idx) => {
    const match = prev[idx] && prev[idx].text === text ? prev[idx] : prev.find((x) => x.text === text);
    return {
      id: match?.id || `vs-${Date.now()}-${idx}`,
      text,
      voiceId: match?.voiceId || defaultVoice,
      category: match?.category || defaultCat
    };
  });
  saveJson(STORAGE_KEYS.projects, state.projects);
  syncWorkspaceToServer();
  renderVoiceStudio();
  if (showNotice) showToast(`Synced ${proj.voiceSections.length} paragraph(s) from script`, "success");
}

function renderVoiceStudio() {
  const defSel = $("vsDefaultVoiceSelect");
  if (defSel && defSel.options.length === 0) {
    defSel.innerHTML = VOICE_PERSONAS.map((v) => `<option value="${escapeHtml(v.id)}">${escapeHtml(v.name)} (${escapeHtml(v.accent)})</option>`).join("");
    defSel.value = state.selectedPersonaId || "abeo";
  }

  const badge = $("vsProviderBadge");
  if (badge) {
    const activeProviders = ["Edge TTS (Free)"];
    if (state.providers?.yarngpt?.configured) activeProviders.push("YarnGPT");
    if (state.providers?.elevenlabs?.configured) activeProviders.push("ElevenLabs");
    badge.textContent = activeProviders.join(" • ");
  }

  const list = $("vsParagraphList");
  if (!list) return;
  const proj = getActiveProject();
  const sections = Array.isArray(proj.voiceSections) ? proj.voiceSections : [];
  if (!sections.length) {
    list.innerHTML = `<div class="empty-state"><strong>No paragraphs synced yet</strong>Click <em>Sync from Script</em> to break your active script into narratable sections.</div>`;
    return;
  }

  const categories = ["Documentary", "Conversational", "Cinematic", "Energetic", "Calm", "Emotional", "Professional narration"];
  list.innerHTML = sections.map((sec, idx) => {
    const audio = state.sectionAudio[sec.id];
    const statusText = audio?.generating ? "Generating…" : audio?.error ? "Error" : audio?.url ? `Generated (${audio.provider})` : "Pending";
    const statusCls = audio?.generating ? "status-in-progress" : audio?.error ? "status-ready-voiceover" : audio?.url ? "status-completed" : "status-draft";
    return `
      <article class="project-card" data-sec-idx="${idx}">
        <div class="project-card-head">
          <div class="project-card-title">Paragraph ${idx + 1}</div>
          <span class="status-badge ${statusCls}">${escapeHtml(statusText)}</span>
        </div>
        <p class="muted-small" style="color:var(--text);line-height:1.55;">${escapeHtml(sec.text)}</p>
        <div class="projects-filters">
          <select class="studio-select" data-sec-voice="${idx}" aria-label="Speaker for paragraph ${idx + 1}" style="max-width:240px;padding:6px 10px;font-size:12.5px;">
            ${VOICE_PERSONAS.map((v) => `<option value="${escapeHtml(v.id)}" ${sec.voiceId === v.id ? "selected" : ""}>${escapeHtml(v.name)} (${escapeHtml(v.accent)})</option>`).join("")}
          </select>
          <select class="studio-select" data-sec-cat="${idx}" aria-label="Delivery for paragraph ${idx + 1}" style="max-width:190px;padding:6px 10px;font-size:12.5px;">
            ${categories.map((c) => `<option value="${c}" ${sec.category === c ? "selected" : ""}>${c}</option>`).join("")}
          </select>
        </div>
        ${audio?.error ? `<p class="muted-small" style="color:var(--danger);">${escapeHtml(audio.error)}</p>` : ""}
        <div class="project-card-actions">
          <button type="button" class="btn-emerald btn-sm" data-sec-gen="${idx}" ${audio?.generating ? "disabled" : ""}>${audio?.url ? "Regenerate" : "Generate"}</button>
          <button type="button" class="btn-secondary btn-sm" data-sec-play="${idx}" ${audio?.url ? "" : "disabled"}>Play</button>
          <button type="button" class="btn-secondary btn-sm" data-sec-dl="${idx}" ${audio?.url ? "" : "disabled"}>Download</button>
        </div>
      </article>`;
  }).join("");
}

async function synthesizeSectionBlob(rawText, personaId, rateNum) {
  const persona = getPersona(personaId);
  const spokenText = prepareSpokenText(rawText);
  let res;
  let provider = "Edge TTS";

  if (state.providers.yarngpt?.configured && persona.category === "African" && state.neuralServerReady) {
    provider = "YarnGPT";
    res = await fetch("/api/yarngpt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: spokenText, voice: persona.yarnVoice || "idera" })
    });
  } else if (state.providers.elevenlabs?.configured && state.neuralServerReady && (persona.category !== "African" || persona.preferElevenLabs)) {
    provider = "ElevenLabs";
    res = await fetch("/api/elevenlabs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: spokenText, voiceId: persona.elevenId })
    });
  } else {
    provider = "Edge TTS";
    res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: spokenText,
        voice: persona.neuralVoice || "en-NG-AbeoNeural",
        rate: rateNum || 1.0,
        pitch: 1.0
      })
    });
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `TTS provider returned ${res.status}`);
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  return { blob, url, provider };
}

async function generateVoiceSection(idx) {
  const proj = getActiveProject();
  const sec = proj.voiceSections?.[idx];
  if (!sec) return;

  state.sectionAudio[sec.id] = { generating: true };
  renderVoiceStudio();

  try {
    const rateNum = Number($("vsRateSlider")?.value) || 1.0;
    const out = await synthesizeSectionBlob(sec.text, sec.voiceId, rateNum);
    state.sectionAudio[sec.id] = { ...out, generating: false };
    proj.status = "Voiceover Generated";
    saveJson(STORAGE_KEYS.projects, state.projects);
    syncWorkspaceToServer();
    renderVoiceStudio();
    renderMyProjects();
    renderDashboard();
    showToast(`Paragraph ${idx + 1} ready (${out.provider})`, "success");
  } catch (err) {
    state.sectionAudio[sec.id] = { error: err.message || "Generation failed", generating: false };
    renderVoiceStudio();
    showToast(err.message || "Paragraph generation failed", "error");
  }
}

async function generateAllMissingSections() {
  const proj = getActiveProject();
  if (!proj.voiceSections?.length) syncVoiceStudioFromScript(false);
  const sections = proj.voiceSections || [];
  if (!sections.length) {
    showToast("Write a script first before generating audio.", "warning");
    return;
  }
  for (let i = 0; i < sections.length; i++) {
    if (!state.sectionAudio[sections[i].id]?.url) {
      await generateVoiceSection(i);
    }
  }
}

async function assembleFullWav() {
  const proj = getActiveProject();
  const sections = proj.voiceSections || [];
  const ready = sections.filter((s) => state.sectionAudio[s.id]?.blob);
  if (!ready.length) {
    showToast("Generate at least one paragraph first.", "warning");
    return;
  }

  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  try {
    const decoded = [];
    for (const sec of ready) {
      const ab = await state.sectionAudio[sec.id].blob.arrayBuffer();
      decoded.push(await ctx.decodeAudioData(ab));
    }
    const sampleRate = decoded[0].sampleRate;
    const gapSamples = Math.round(sampleRate * 0.25);
    const totalLen = decoded.reduce((sum, b) => sum + b.length + gapSamples, 0);
    const merged = ctx.createBuffer(1, totalLen, sampleRate);
    const out = merged.getChannelData(0);
    let offset = 0;
    for (const buf of decoded) {
      const ch = buf.getChannelData(0);
      out.set(ch, offset);
      offset += buf.length + gapSamples;
    }
    const wavBlob = audioBufferToWavBlob(merged);
    const url = URL.createObjectURL(wavBlob);
    state.lastBlob = wavBlob;
    state.lastAudioUrl = url;
    sharedAudio.src = url;
    sharedAudio.volume = Number($("vsVolumeSlider")?.value ?? 1);
    await sharedAudio.play();

    const a = document.createElement("a");
    a.href = url;
    a.download = `${(proj.name || "narration").replace(/[^a-z0-9-_]+/gi, "_")}_assembled.wav`;
    a.click();
    showToast(`Assembled ${ready.length} paragraph(s) into WAV`, "success");
  } catch (err) {
    showToast(err.message || "WAV assembly failed", "error");
  } finally {
    ctx.close().catch(() => {});
  }
}

function bindPhase3Events() {
  $("vsSyncScriptBtn")?.addEventListener("click", () => syncVoiceStudioFromScript(true));
  $("vsGenerateAllBtn")?.addEventListener("click", generateAllMissingSections);
  $("vsAssembleWavBtn")?.addEventListener("click", assembleFullWav);
  $("vsRateSlider")?.addEventListener("input", (e) => {
    if ($("vsRateVal")) $("vsRateVal").textContent = `${Number(e.target.value).toFixed(2)}x`;
  });
  $("vsVolumeSlider")?.addEventListener("input", (e) => {
    sharedAudio.volume = Number(e.target.value);
  });

  $("vsParagraphList")?.addEventListener("change", (e) => {
    const proj = getActiveProject();
    const vSel = e.target.closest("[data-sec-voice]");
    if (vSel) {
      const sec = proj.voiceSections?.[Number(vSel.dataset.secVoice)];
      if (sec) {
        sec.voiceId = vSel.value;
        saveJson(STORAGE_KEYS.projects, state.projects);
        syncWorkspaceToServer();
        showToast(`Assigned speaker for Paragraph ${Number(vSel.dataset.secVoice) + 1}`, "success");
      }
      return;
    }
    const cSel = e.target.closest("[data-sec-cat]");
    if (cSel) {
      const sec = proj.voiceSections?.[Number(cSel.dataset.secCat)];
      if (sec) {
        sec.category = cSel.value;
        saveJson(STORAGE_KEYS.projects, state.projects);
        syncWorkspaceToServer();
      }
    }
  });

  $("vsParagraphList")?.addEventListener("click", (e) => {
    const genBtn = e.target.closest("[data-sec-gen]");
    if (genBtn) return generateVoiceSection(Number(genBtn.dataset.secGen));

    const playBtn = e.target.closest("[data-sec-play]");
    if (playBtn) {
      const idx = Number(playBtn.dataset.secPlay);
      const proj = getActiveProject();
      const sec = proj.voiceSections?.[idx];
      const audio = sec ? state.sectionAudio[sec.id] : null;
      if (audio?.url) {
        const persona = getPersona(sec.voiceId);
        $("playerAvatarImg").src = getVoiceAvatar(persona);
        $("playerTitle").textContent = `Paragraph ${idx + 1}: ${persona.name}`;
        $("playerSub").textContent = `${sec.category} • ${audio.provider}`;
        sharedAudio.src = audio.url;
        sharedAudio.volume = Number($("vsVolumeSlider")?.value ?? 1);
        sharedAudio.play().catch(() => {});
      }
      return;
    }

    const dlBtn = e.target.closest("[data-sec-dl]");
    if (dlBtn) {
      const idx = Number(dlBtn.dataset.secDl);
      const proj = getActiveProject();
      const sec = proj.voiceSections?.[idx];
      const audio = sec ? state.sectionAudio[sec.id] : null;
      if (audio?.url) {
        const a = document.createElement("a");
        a.href = audio.url;
        a.download = `paragraph_${idx + 1}_${sec.voiceId}.mp3`;
        a.click();
      }
    }
  });
}


/* ============================================================
   Phase 4: Scene Breakdown Studio (10-Field Production Plan)
   ============================================================ */

function createEmptyStoryboardScene(num, narration = "") {
  return {
    id: `sb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    number: num,
    narration,
    durationSec: Math.max(4, Math.round(((narration.trim().split(/\s+/).filter(Boolean).length || 12) / 150) * 60)),
    visualDescription: "",
    imagePrompt: "",
    videoPrompt: "",
    cameraMovement: "Slow push-in",
    lighting: "Natural cinematic daylight",
    sfx: "Subtle room tone",
    transition: "Cross dissolve"
  };
}

function renderSceneBreakdown() {
  const proj = getActiveProject();
  if ($("sbStyleBibleInput")) $("sbStyleBibleInput").value = proj.styleBible || "";
  if ($("sbCharactersBibleInput")) $("sbCharactersBibleInput").value = proj.charactersBible || "";

  const list = $("sbScenesList");
  if (!list) return;
  const scenes = Array.isArray(proj.storyboard) ? proj.storyboard : [];
  if (!scenes.length) {
    list.innerHTML = `<div class="empty-state"><strong>No scenes created yet</strong>Click <em>Generate Scenes from Script</em> or <em>+ Add Scene</em> to build your storyboard.</div>`;
    return;
  }

  list.innerHTML = scenes.map((sc, idx) => `
    <article class="project-card" data-sb-idx="${idx}">
      <div class="project-card-head">
        <div class="project-card-title">Scene ${idx + 1}</div>
        <div style="display:flex;align-items:center;gap:6px;">
          <span class="status-badge">~${Number(sc.durationSec) || 5}s</span>
          <button type="button" class="btn-secondary btn-sm" data-sb-up="${idx}" ${idx === 0 ? "disabled" : ""} title="Move Up">↑</button>
          <button type="button" class="btn-secondary btn-sm" data-sb-down="${idx}" ${idx === scenes.length - 1 ? "disabled" : ""} title="Move Down">↓</button>
          <button type="button" class="btn-secondary btn-sm" data-sb-del="${idx}" style="color:var(--danger);">Remove</button>
        </div>
      </div>

      <div class="filter-row-2">
        <div class="filter-field">
          <label>Narration</label>
          <textarea class="studio-input" rows="2" data-sb-field="narration" data-sb-i="${idx}">${escapeHtml(sc.narration || "")}</textarea>
        </div>
        <div class="filter-field">
          <label>Visual Description</label>
          <textarea class="studio-input" rows="2" data-sb-field="visualDescription" data-sb-i="${idx}">${escapeHtml(sc.visualDescription || "")}</textarea>
        </div>
      </div>

      <div class="filter-row-2">
        <div class="filter-field">
          <label>Image-Generation Prompt</label>
          <textarea class="studio-input" rows="2" data-sb-field="imagePrompt" data-sb-i="${idx}">${escapeHtml(sc.imagePrompt || "")}</textarea>
        </div>
        <div class="filter-field">
          <label>Video-Generation Prompt</label>
          <textarea class="studio-input" rows="2" data-sb-field="videoPrompt" data-sb-i="${idx}">${escapeHtml(sc.videoPrompt || "")}</textarea>
        </div>
      </div>

      <div class="projects-filters">
        <div class="filter-field" style="flex:1;min-width:130px;">
          <label>Est. Duration (sec)</label>
          <input type="number" class="studio-input" min="1" max="300" data-sb-field="durationSec" data-sb-i="${idx}" value="${Number(sc.durationSec) || 5}" />
        </div>
        <div class="filter-field" style="flex:1;min-width:150px;">
          <label>Camera Movement</label>
          <input type="text" class="studio-input" data-sb-field="cameraMovement" data-sb-i="${idx}" value="${escapeHtml(sc.cameraMovement || "")}" />
        </div>
        <div class="filter-field" style="flex:1;min-width:150px;">
          <label>Lighting</label>
          <input type="text" class="studio-input" data-sb-field="lighting" data-sb-i="${idx}" value="${escapeHtml(sc.lighting || "")}" />
        </div>
        <div class="filter-field" style="flex:1;min-width:140px;">
          <label>Sound Effects</label>
          <input type="text" class="studio-input" data-sb-field="sfx" data-sb-i="${idx}" value="${escapeHtml(sc.sfx || "")}" />
        </div>
        <div class="filter-field" style="flex:1;min-width:140px;">
          <label>Transition</label>
          <input type="text" class="studio-input" data-sb-field="transition" data-sb-i="${idx}" value="${escapeHtml(sc.transition || "")}" />
        </div>
      </div>

      <div class="project-card-actions">
        <button type="button" class="btn-secondary btn-sm" data-sb-regen="${idx}">Regenerate Prompts</button>
        <button type="button" class="btn-emerald btn-sm" data-sb-to-img="${idx}">Send to Image Studio →</button>
      </div>
    </article>`
  ).join("");
}

async function generateSceneBreakdown() {
  const script = (getEditorText() || getActiveProject().script || "").trim();
  if (!script) {
    showToast("Write or generate a script first.", "warning");
    return;
  }
  const proj = getActiveProject();
  const styleBible = ($("sbStyleBibleInput")?.value || "").trim();
  const charBible = ($("sbCharactersBibleInput")?.value || "").trim();
  proj.styleBible = styleBible;
  proj.charactersBible = charBible;

  const btn = $("sbGenerateBtn");
  btn.disabled = true;
  btn.textContent = "Generating Scenes…";

  try {
    const prompt = `Break this voiceover script into 3 to 6 cohesive visual production scenes.
${styleBible ? `Visual Style Bible (apply consistently to every imagePrompt & videoPrompt): ${styleBible}` : ""}
${charBible ? `Consistent Characters & Locations (maintain exact appearance/names across scenes): ${charBible}` : ""}

Return ONLY valid JSON:
{
  "scenes": [
    {
      "narration": "exact spoken lines for this scene",
      "durationSec": 12,
      "visualDescription": "what appears on screen",
      "imagePrompt": "detailed photorealistic still image prompt",
      "videoPrompt": "motion/action prompt for video generation",
      "cameraMovement": "e.g. Slow dolly in",
      "lighting": "e.g. Warm stadium floodlights",
      "sfx": "e.g. Crowd swell, distant whistle",
      "transition": "e.g. Match cut"
    }
  ]
}

SCRIPT:
${script}`;

    const res = await fetch("/api/ai/text", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system: "You are a film director and storyboard supervisor. Return strictly valid JSON only.",
        prompt,
        temperature: 0.5,
        maxTokens: 2000
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Scene generation failed");

    const parsed = parseJsonSafe(data.text);
    const items = Array.isArray(parsed.scenes) ? parsed.scenes : [];
    if (!items.length) throw new Error("No scenes returned by AI");

    proj.storyboard = items.map((s, i) => ({
      id: `sb-${Date.now()}-${i}`,
      number: i + 1,
      narration: s.narration || "",
      durationSec: Number(s.durationSec) || 8,
      visualDescription: s.visualDescription || "",
      imagePrompt: s.imagePrompt || "",
      videoPrompt: s.videoPrompt || "",
      cameraMovement: s.cameraMovement || "Static wide",
      lighting: s.lighting || "Natural daylight",
      sfx: s.sfx || "Ambient room tone",
      transition: s.transition || "Cut"
    }));
    proj.status = "Production Ready";
    saveJson(STORAGE_KEYS.projects, state.projects);
    syncWorkspaceToServer();
    renderSceneBreakdown();
    renderMyProjects();
    renderDashboard();
    showToast(`Generated ${proj.storyboard.length} production scenes via ${data.provider}`, "success");
  } catch (err) {
    showToast(err.message || "Scene breakdown failed", "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Generate Scenes from Script";
  }
}

async function regenerateScenePrompts(idx) {
  const proj = getActiveProject();
  const sc = proj.storyboard?.[idx];
  if (!sc) return;
  showToast(`Regenerating prompts for Scene ${idx + 1}…`, "info");
  try {
    const prompt = `Regenerate fresh visualDescription, imagePrompt, and videoPrompt for this single scene while maintaining consistency.
Style Bible: ${proj.styleBible || "Cinematic photorealistic"}
Characters/Locations: ${proj.charactersBible || "Consistent with narration"}
Narration: ${sc.narration}
Return ONLY valid JSON: { "visualDescription": "...", "imagePrompt": "...", "videoPrompt": "..." }`;

    const res = await fetch("/api/ai/text", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system: "Return strictly valid JSON only.",
        prompt,
        temperature: 0.7,
        maxTokens: 700
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Regeneration failed");
    const parsed = parseJsonSafe(data.text);
    sc.visualDescription = parsed.visualDescription || sc.visualDescription;
    sc.imagePrompt = parsed.imagePrompt || sc.imagePrompt;
    sc.videoPrompt = parsed.videoPrompt || sc.videoPrompt;
    saveJson(STORAGE_KEYS.projects, state.projects);
    syncWorkspaceToServer();
    renderSceneBreakdown();
    showToast(`Regenerated Scene ${idx + 1} prompts`, "success");
  } catch (err) {
    showToast(err.message || "Prompt regeneration failed", "error");
  }
}

function exportStoryboardCsv() {
  const proj = getActiveProject();
  const scenes = proj.storyboard || [];
  if (!scenes.length) {
    showToast("Create or generate scenes first.", "warning");
    return;
  }
  const headers = ["Scene", "Duration (s)", "Narration", "Visual Description", "Image Prompt", "Video Prompt", "Camera", "Lighting", "SFX", "Transition"];
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const rows = [
    headers.join(","),
    ...scenes.map((s, i) => [
      i + 1, s.durationSec, s.narration, s.visualDescription, s.imagePrompt, s.videoPrompt,
      s.cameraMovement, s.lighting, s.sfx, s.transition
    ].map(esc).join(","))
  ];
  const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  const fname = `${(proj.name || "storyboard").replace(/[^a-z0-9-_]+/gi, "_")}_scenes.csv`;
  a.download = fname;
  a.click();

  state.exportsLog = [{ name: fname, format: "CSV", when: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }, ...(state.exportsLog || [])].slice(0, 20);
  saveJson("berrylab_exports_v1", state.exportsLog);
  syncWorkspaceToServer();
  renderDashboard();
  showToast(`Exported ${fname}`, "success");
}

function bindPhase4Events() {
  $("sbGenerateBtn")?.addEventListener("click", generateSceneBreakdown);
  $("sbExportCsvBtn")?.addEventListener("click", exportStoryboardCsv);
  $("sbAddSceneBtn")?.addEventListener("click", () => {
    const proj = getActiveProject();
    proj.storyboard = proj.storyboard || [];
    proj.storyboard.push(createEmptyStoryboardScene(proj.storyboard.length + 1, ""));
    saveJson(STORAGE_KEYS.projects, state.projects);
    syncWorkspaceToServer();
    renderSceneBreakdown();
    showToast("Added new scene", "success");
  });

  $("sbStyleBibleInput")?.addEventListener("input", (e) => {
    getActiveProject().styleBible = e.target.value;
    autosaveProject();
  });
  $("sbCharactersBibleInput")?.addEventListener("input", (e) => {
    getActiveProject().charactersBible = e.target.value;
    autosaveProject();
  });

  $("sbScenesList")?.addEventListener("input", (e) => {
    const el = e.target.closest("[data-sb-field]");
    if (!el) return;
    const proj = getActiveProject();
    const sc = proj.storyboard?.[Number(el.dataset.sbI)];
    if (!sc) return;
    const field = el.dataset.sbField;
    sc[field] = field === "durationSec" ? Number(el.value) || 1 : el.value;
    saveJson(STORAGE_KEYS.projects, state.projects);
    syncWorkspaceToServer();
  });

  $("sbScenesList")?.addEventListener("click", (e) => {
    const proj = getActiveProject();
    const scenes = proj.storyboard || [];

    const up = e.target.closest("[data-sb-up]");
    if (up) {
      const i = Number(up.dataset.sbUp);
      if (i > 0) {
        [scenes[i - 1], scenes[i]] = [scenes[i], scenes[i - 1]];
        saveJson(STORAGE_KEYS.projects, state.projects);
        syncWorkspaceToServer();
        renderSceneBreakdown();
      }
      return;
    }

    const down = e.target.closest("[data-sb-down]");
    if (down) {
      const i = Number(down.dataset.sbDown);
      if (i < scenes.length - 1) {
        [scenes[i], scenes[i + 1]] = [scenes[i + 1], scenes[i]];
        saveJson(STORAGE_KEYS.projects, state.projects);
        syncWorkspaceToServer();
        renderSceneBreakdown();
      }
      return;
    }

    const del = e.target.closest("[data-sb-del]");
    if (del) {
      scenes.splice(Number(del.dataset.sbDel), 1);
      saveJson(STORAGE_KEYS.projects, state.projects);
      syncWorkspaceToServer();
      renderSceneBreakdown();
      showToast("Scene removed", "warning");
      return;
    }

    const regen = e.target.closest("[data-sb-regen]");
    if (regen) return regenerateScenePrompts(Number(regen.dataset.sbRegen));

    const toImg = e.target.closest("[data-sb-to-img]");
    if (toImg) {
      const sc = scenes[Number(toImg.dataset.sbToImg)];
      if (sc && $("imagePromptInput")) {
        $("imagePromptInput").value = sc.imagePrompt || sc.visualDescription || sc.narration || "";
        switchView("images");
        showToast("Loaded scene image prompt into Image Studio", "success");
      }
    }
  });
}


/* ============================================================
   Phase 5: Export Centre (TXT, DOCX, PDF, SRT, CSV, Audio, ZIP)
   ============================================================ */

const CRC32_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[i] = c >>> 0;
  }
  return t;
})();

function crc32Bytes(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC32_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function buildZipBytes(entries) {
  const enc = new TextEncoder();
  const locals = [];
  const centrals = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = enc.encode(entry.name);
    const data = entry.data instanceof Uint8Array ? entry.data : enc.encode(String(entry.data || ""));
    const crc = crc32Bytes(data);

    const lh = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(lh.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lh.set(nameBytes, 30);

    const ch = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(ch.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint32(42, offset, true);
    ch.set(nameBytes, 46);

    locals.push(lh, data);
    centrals.push(ch);
    offset += lh.length + data.length;
  }

  const centralSize = centrals.reduce((s, b) => s + b.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);

  const total = offset + centralSize + eocd.length;
  const out = new Uint8Array(total);
  let pos = 0;
  for (const part of locals) { out.set(part, pos); pos += part.length; }
  for (const part of centrals) { out.set(part, pos); pos += part.length; }
  out.set(eocd, pos);
  return out;
}

function xmlEsc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildDocxBlob(title, script, scenes = []) {
  const paras = [
    `<w:p><w:r><w:rPr><w:b/><w:sz w:val="32"/></w:rPr><w:t>${xmlEsc(title)}</w:t></w:r></w:p>`,
    ...String(script || "").split(/\n+/).map((line) => `<w:p><w:r><w:t xml:space="preserve">${xmlEsc(line)}</w:t></w:r></w:p>`)
  ];
  if (scenes.length) {
    paras.push(`<w:p><w:r><w:rPr><w:b/><w:sz w:val="26"/></w:rPr><w:t>Scene Breakdown</w:t></w:r></w:p>`);
    scenes.forEach((s, i) => {
      paras.push(`<w:p><w:r><w:rPr><w:b/></w:rPr><w:t>Scene ${i + 1} (${Number(s.durationSec) || 5}s)</w:t></w:r></w:p>`);
      paras.push(`<w:p><w:r><w:t xml:space="preserve">Narration: ${xmlEsc(s.narration || "")}</w:t></w:r></w:p>`);
      paras.push(`<w:p><w:r><w:t xml:space="preserve">Visual: ${xmlEsc(s.visualDescription || "")}</w:t></w:r></w:p>`);
      paras.push(`<w:p><w:r><w:t xml:space="preserve">Image Prompt: ${xmlEsc(s.imagePrompt || "")}</w:t></w:r></w:p>`);
    });
  }

  const docXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>${paras.join("")}</w:body>
</w:document>`;

  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

  const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

  const zip = buildZipBytes([
    { name: "[Content_Types].xml", data: contentTypes },
    { name: "_rels/.rels", data: rels },
    { name: "word/document.xml", data: docXml }
  ]);
  return new Blob([zip], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
}

function pdfAscii(str) {
  return String(str || "")
    .replace(/[^\x20-\x7e]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapLines(text, maxChars = 88) {
  const out = [];
  for (const rawLine of String(text || "").split(/\r?\n/)) {
    if (!rawLine.trim()) { out.push(""); continue; }
    const words = rawLine.trim().split(/\s+/);
    let cur = "";
    for (const w of words) {
      if ((cur + " " + w).trim().length > maxChars) {
        if (cur) out.push(cur);
        cur = w;
      } else {
        cur = cur ? `${cur} ${w}` : w;
      }
    }
    if (cur) out.push(cur);
  }
  return out;
}

function buildPdfBlob(title, script, scenes = []) {
  const allLines = [
    title.toUpperCase(),
    `Generated by BerryLab.voice Studio - ${new Date().toLocaleDateString()}`,
    "",
    ...wrapLines(script || "(Empty script)"),
    ...(scenes.length ? ["", "SCENE BREAKDOWN", ...scenes.flatMap((s, i) => [
      "",
      `Scene ${i + 1} (~${Number(s.durationSec) || 5}s) - ${s.cameraMovement || ""}`,
      ...wrapLines(`Narration: ${s.narration || ""}`),
      ...wrapLines(`Visual: ${s.visualDescription || ""}`),
      ...wrapLines(`Image Prompt: ${s.imagePrompt || ""}`)
    ])] : [])
  ];

  const linesPerPage = 44;
  const pages = [];
  for (let i = 0; i < allLines.length; i += linesPerPage) {
    pages.push(allLines.slice(i, i + linesPerPage));
  }
  if (!pages.length) pages.push([title]);

  // Objects: 1=Catalog, 2=Pages, 3=Font, then per page: contentObj + pageObj
  const objs = ["", "", ""];
  const pageRefs = [];
  pages.forEach((pgLines) => {
    const streamLines = ["BT", "/F1 11 Tf", "50 750 Td", "15 TL"];
    pgLines.forEach((ln, idx) => {
      if (idx === 0) streamLines.push(`(${pdfAscii(ln)}) Tj`);
      else streamLines.push(`T* (${pdfAscii(ln)}) Tj`);
    });
    streamLines.push("ET");
    const streamStr = streamLines.join("\n");
    const contentId = objs.length + 1;
    objs.push(`<< /Length ${streamStr.length} >>\nstream\n${streamStr}\nendstream`);
    const pageId = objs.length + 1;
    objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R >> >> /Contents ${contentId} 0 R >>`);
    pageRefs.push(`${pageId} 0 R`);
  });

  objs[0] = `<< /Type /Catalog /Pages 2 0 R >>`;
  objs[1] = `<< /Type /Pages /Kids [${pageRefs.join(" ")}] /Count ${pageRefs.length} >>`;
  objs[2] = `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>`;

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objs.forEach((body, idx) => {
    offsets.push(pdf.length);
    pdf += `${idx + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

function formatSrtTime(totalSec) {
  const ms = Math.round((totalSec % 1) * 1000);
  const s = Math.floor(totalSec) % 60;
  const m = Math.floor(totalSec / 60) % 60;
  const h = Math.floor(totalSec / 3600);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")},${String(ms).padStart(3, "0")}`;
}

function buildSrtText(script, wpm = 150) {
  const clean = String(script || "").replace(/\[(SHORT|LONG)\s+PAUSE\]/gi, " ").trim();
  if (!clean) return "";
  const words = clean.split(/\s+/);
  const cues = [];
  let t = 0;
  let idx = 1;
  for (let i = 0; i < words.length; i += 12) {
    const chunk = words.slice(i, i + 12);
    const dur = Math.max(1.5, (chunk.length / wpm) * 60);
    cues.push(`${idx}\n${formatSrtTime(t)} --> ${formatSrtTime(t + dur)}\n${chunk.join(" ")}`);
    t += dur + 0.15;
    idx++;
  }
  return cues.join("\n\n") + "\n";
}

function buildStoryboardCsvText(scenes) {
  const headers = ["Scene", "Duration (s)", "Narration", "Visual Description", "Image Prompt", "Video Prompt", "Camera", "Lighting", "SFX", "Transition"];
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  return [
    headers.join(","),
    ...(scenes || []).map((s, i) => [
      i + 1, s.durationSec, s.narration, s.visualDescription, s.imagePrompt, s.videoPrompt,
      s.cameraMovement, s.lighting, s.sfx, s.transition
    ].map(esc).join(","))
  ].join("\n");
}

function recordExport(name, format) {
  state.exportsLog = [{ name, format, when: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }, ...(state.exportsLog || [])].slice(0, 25);
  saveJson("berrylab_exports_v1", state.exportsLog);
  syncWorkspaceToServer();
  renderDashboard();
}

function triggerBlobDownload(blob, filename, formatLabel) {
  if (!state.currentUser) {
    $("authModal")?.classList.remove("hidden");
    showToast("Please sign in to export or download files.", "warning");
    return;
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  recordExport(filename, formatLabel);
  showToast(`Exported ${filename}`, "success");
}

function renderExportCentre() {
  const proj = getActiveProject();
  if ($("expActiveProjectLabel")) {
    $("expActiveProjectLabel").textContent = proj?.name || "Active Project";
  }
}

function bindPhase5Events() {
  const slug = () => (getActiveProject().name || "project").replace(/[^a-z0-9-_]+/gi, "_");
  const getScript = () => (getEditorText() || getActiveProject().script || "").trim();

  $("expTxtBtn")?.addEventListener("click", () => {
    const s = getScript();
    if (!s) return showToast("Script is empty.", "warning");
    triggerBlobDownload(new Blob([s], { type: "text/plain;charset=utf-8" }), `${slug()}_script.txt`, "TXT");
  });

  $("expDocxBtn")?.addEventListener("click", () => {
    const proj = getActiveProject();
    const s = getScript();
    if (!s) return showToast("Script is empty.", "warning");
    triggerBlobDownload(buildDocxBlob(proj.name || "Untitled", s, proj.storyboard || []), `${slug()}_script.docx`, "DOCX");
  });

  $("expPdfBtn")?.addEventListener("click", () => {
    const proj = getActiveProject();
    const s = getScript();
    if (!s) return showToast("Script is empty.", "warning");
    triggerBlobDownload(buildPdfBlob(proj.name || "Untitled", s, proj.storyboard || []), `${slug()}_script.pdf`, "PDF");
  });

  $("expSrtBtn")?.addEventListener("click", () => {
    const s = getScript();
    if (!s) return showToast("Script is empty.", "warning");
    const wpm = Number($("customWpmInput")?.value) || 150;
    triggerBlobDownload(new Blob([buildSrtText(s, wpm)], { type: "text/plain;charset=utf-8" }), `${slug()}_subtitles.srt`, "SRT");
  });

  $("expCsvBtn")?.addEventListener("click", exportStoryboardCsv);

  $("expAudioBtn")?.addEventListener("click", () => {
    if (!state.lastBlob) return showToast("Generate or assemble audio first.", "warning");
    const ext = (state.lastBlob.type || "").includes("wav") ? "wav" : "mp3";
    triggerBlobDownload(state.lastBlob, `${slug()}_audio.${ext}`, ext.toUpperCase());
  });

  $("expPackageZipBtn")?.addEventListener("click", async () => {
    const proj = getActiveProject();
    const s = getScript();
    const entries = [];
    const wpm = Number($("customWpmInput")?.value) || 150;

    if ($("expIncScript")?.checked && s) {
      entries.push({ name: "script.txt", data: s });
      entries.push({ name: "script.docx", data: new Uint8Array(await buildDocxBlob(proj.name || "Untitled", s, proj.storyboard || []).arrayBuffer()) });
      entries.push({ name: "script.pdf", data: new Uint8Array(await buildPdfBlob(proj.name || "Untitled", s, proj.storyboard || []).arrayBuffer()) });
    }
    if ($("expIncSrt")?.checked && s) {
      entries.push({ name: "subtitles.srt", data: buildSrtText(s, wpm) });
    }
    if ($("expIncScenes")?.checked && (proj.storyboard || []).length) {
      entries.push({ name: "scenes.csv", data: buildStoryboardCsvText(proj.storyboard) });
    }
    if ($("expIncMeta")?.checked) {
      entries.push({ name: "project.json", data: JSON.stringify({ project: proj, pronunciationRules: state.rules }, null, 2) });
    }
    if ($("expIncAudio")?.checked && state.lastBlob) {
      const ext = (state.lastBlob.type || "").includes("wav") ? "wav" : "mp3";
      entries.push({ name: `narration.${ext}`, data: new Uint8Array(await state.lastBlob.arrayBuffer()) });
    }

    if (!entries.length) return showToast("Select at least one component with content to package.", "warning");
    const zipBytes = buildZipBytes(entries);
    triggerBlobDownload(new Blob([zipBytes], { type: "application/zip" }), `${slug()}_package.zip`, "ZIP");
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      autosaveProject();
      showToast("Project saved", "success");
    }
  });
}


/* ============================================================
   Multi-User Auth & BYOK Account Isolation
   ============================================================ */

state.currentUser = null;
state.hasOwner = true;
state.authMode = "login";

function updateAuthUI() {
  const btn = $("authHeaderBtn");
  if (btn) {
    btn.textContent = state.currentUser ? `${state.currentUser.name}` : "Sign In";
  }
  const closeBtn = $("closeAuthModalBtn");
  if (closeBtn) {
    closeBtn.classList.toggle("hidden", !state.currentUser);
  }
  const backLink = $("authBackLandingLink");
  if (backLink) {
    backLink.classList.toggle("hidden", Boolean(state.currentUser));
  }
  const signedInBox = $("authSignedInBox");
  const formBox = $("authFormBox");
  if (signedInBox && formBox) {
    signedInBox.classList.toggle("hidden", !state.currentUser);
    formBox.classList.toggle("hidden", Boolean(state.currentUser));
  }
  if (state.currentUser) {
    if ($("authUserNameDisplay")) $("authUserNameDisplay").textContent = state.currentUser.name || "Creator";
    if ($("authUserEmailDisplay")) $("authUserEmailDisplay").textContent = state.currentUser.email || "";
    if ($("authUserRoleBadge")) $("authUserRoleBadge").textContent = state.currentUser.role === "owner" ? "Owner" : "Creator";
  }
  const hint = $("authModalHint");
  if (hint && !state.currentUser) {
    hint.textContent = state.hasOwner
      ? "Sign in or create a free account to keep your projects and API keys private."
      : "Create the first Owner account to claim your existing projects and API keys securely.";
  }
}

async function fetchAuthMe() {
  try {
    const res = await fetch("/api/auth/me");
    if (!res.ok) return;
    const data = await res.json();
    state.currentUser = data.user || null;
    state.hasOwner = Boolean(data.hasOwner);
    updateAuthUI();
    loadAppKeys();
    if (!state.currentUser) {
      const syncEl = $("statSyncState");
      if (syncEl) syncEl.textContent = "Sign in required";
      setAuthModalMode(!state.hasOwner ? "register" : "login");
      $("authModal")?.classList.remove("hidden");
    } else {
      $("authModal")?.classList.add("hidden");
    }
  } catch {}
}

function setAuthModalMode(mode) {
  state.authMode = mode;
  $("authTabLogin")?.classList.toggle("active", mode === "login");
  $("authTabRegister")?.classList.toggle("active", mode === "register");
  $("authNameWrap")?.classList.toggle("hidden", mode !== "register");
  if ($("authSubmitBtn")) $("authSubmitBtn").textContent = mode === "register" ? "Create Free Account" : "Sign In";
  $("authErrorMsg")?.classList.add("hidden");
}

function bindAuthEvents() {
  $("authHeaderBtn")?.addEventListener("click", () => {
    updateAuthUI();
    setAuthModalMode(!state.hasOwner ? "register" : "login");
    $("authModal")?.classList.remove("hidden");
  });
  $("closeAuthModalBtn")?.addEventListener("click", () => $("authModal")?.classList.add("hidden"));
  $("authTabLogin")?.addEventListener("click", () => setAuthModalMode("login"));
  $("authTabRegister")?.addEventListener("click", () => setAuthModalMode("register"));

  $("authSubmitBtn")?.addEventListener("click", async () => {
    const name = ($("authNameInput")?.value || "").trim();
    const email = ($("authEmailInput")?.value || "").trim();
    const password = $("authPasswordInput")?.value || "";
    const errEl = $("authErrorMsg");
    errEl?.classList.add("hidden");

    const url = state.authMode === "register" ? "/api/auth/register" : "/api/auth/login";
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Authentication failed");
      state.currentUser = data.user;
      state.hasOwner = true;
      updateAuthUI();
      $("authModal")?.classList.add("hidden");
      await fetchProviderStatus();
      await loadWorkspaceFromServer();
      await loadAppKeys();
      showToast(`Signed in as ${data.user.name}`, "success");
    } catch (err) {
      if (errEl) {
        errEl.textContent = err.message || "Authentication failed";
        errEl.classList.remove("hidden");
      }
    }
  });

  $("authLogoutBtn")?.addEventListener("click", async () => {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    state.currentUser = null;
    state.projects = [normalizeProject({
      id: `proj-${Date.now()}`,
      name: "Untitled Voiceover",
      voiceId: "abeo",
      editorMode: "simple",
      script: "",
      scenes: [{ id: "sc-1", voiceId: "abeo", text: "" }],
      versions: [],
      attachedSfx: {},
      status: "Draft"
    })];
    state.activeProjectId = state.projects[0].id;
    state.exportsLog = [];
    saveJson(STORAGE_KEYS.projects, state.projects);
    syncProjectUI();
    renderDashboard();
    renderMyProjects();
    renderSceneBreakdown();
    renderVoiceStudio();
    await fetchProviderStatus();
    updateAuthUI();
    loadAppKeys();
    setAuthModalMode("login");
    $("authModal")?.classList.remove("hidden");
    showToast("Signed out — sign in again to continue in Studio", "info");
  });

  $("authDeleteAccountBtn")?.addEventListener("click", async () => {
    const ok = await showConfirm({
      title: "Delete Account Permanently?",
      message: "This permanently deletes your account, all saved projects, and your App API keys. This cannot be undone.",
      okLabel: "Delete Account"
    });
    if (!ok) return;
    const res = await fetch("/api/auth/account", { method: "DELETE" });
    if (res.ok) {
      state.currentUser = null;
      localStorage.removeItem(STORAGE_KEYS.projects);
      state.projects = [normalizeProject({
        id: `proj-${Date.now()}`,
        name: "Untitled Voiceover",
        voiceId: "abeo",
        editorMode: "simple",
        script: "",
        scenes: [{ id: "sc-1", voiceId: "abeo", text: "" }],
        versions: [],
        attachedSfx: {},
        status: "Draft"
      })];
      state.activeProjectId = state.projects[0].id;
      syncProjectUI();
      await fetchProviderStatus();
      updateAuthUI();
      setAuthModalMode("register");
      $("authModal")?.classList.remove("hidden");
      showToast("Account deleted", "warning");
    }
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
}


/* ============================================================
   BerryLab App API Keys (blv_...) Management
   ============================================================ */

async function loadAppKeys() {
  const list = $("appKeysList");
  if (!list) return;
  if (!state.currentUser) {
    list.innerHTML = `<div class="empty-state"><strong>Sign in to create App API keys</strong>Your generated <code>blv_...</code> keys let you call <code>/api/v1/tts</code>, <code>/api/v1/ai/text</code>, and <code>/api/v1/generate-image</code> without third-party keys.</div>`;
    return;
  }
  try {
    const res = await fetch("/api/app-keys");
    if (!res.ok) return;
    const data = await res.json();
    const keys = data.keys || [];
    if (!keys.length) {
      list.innerHTML = `<div class="empty-state"><strong>No App API keys yet</strong>Create a key above to connect external apps or scripts to BerryLab AI models.</div>`;
      return;
    }
    list.innerHTML = keys.map((k) => `
      <div class="dash-list-row" style="cursor:default;">
        <div>
          <strong>${escapeHtml(k.name)}</strong>
          <small style="font-family:monospace;">${escapeHtml(k.prefix)} • Created ${new Date(k.createdAt).toLocaleDateString()}</small>
        </div>
        <button type="button" class="btn-secondary btn-sm" data-revoke-app-key="${escapeHtml(k.id)}" style="color:var(--danger);">Revoke</button>
      </div>`).join("");
  } catch {}
}

function bindAppKeysEvents() {
  $("createAppKeyBtn")?.addEventListener("click", async () => {
    if (!state.currentUser) {
      $("authHeaderBtn")?.click();
      showToast("Sign in first to create your App API key", "warning");
      return;
    }
    const name = ($("newAppKeyNameInput")?.value || "").trim() || "My App Key";
    try {
      const res = await fetch("/api/app-keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create API key");
      if ($("newAppKeyReveal") && $("newAppKeyValue")) {
        $("newAppKeyValue").textContent = data.apiKey;
        $("newAppKeyReveal").classList.remove("hidden");
      }
      if ($("newAppKeyNameInput")) $("newAppKeyNameInput").value = "";
      await loadAppKeys();
      showToast("Created App API key!", "success");
    } catch (err) {
      showToast(err.message || "Failed to create API key", "error");
    }
  });

  $("copyNewAppKeyBtn")?.addEventListener("click", () => {
    const val = $("newAppKeyValue")?.textContent || "";
    if (!val) return;
    navigator.clipboard?.writeText(val).then(() => showToast("Copied API key", "success")).catch(() => {});
  });

  $("appKeysList")?.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-revoke-app-key]");
    if (!btn) return;
    const id = btn.dataset.revokeAppKey;
    const res = await fetch("/api/app-keys", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
    if (res.ok) {
      await loadAppKeys();
      showToast("App API key revoked", "warning");
    }
  });
}

init();
