(function(){
  'use strict';

  /* ================= visuels prédéfinis ================= */
  var IMAGES = [
    { id:'sapin',     theme:'noel',     name:'Sapin féerique',        src:'assets/noel-sapin.jpg' },
    { id:'village',   theme:'noel',     name:'Village sous la neige', src:'assets/noel-village.jpg' },
    { id:'bonhomme',  theme:'noel',     name:'Bonhomme de neige',     src:'assets/noel-bonhomme.svg' },
    { id:'cadeaux',   theme:'noel',     name:'Cadeaux de Noël',       src:'assets/noel-cadeaux.svg' },
    { id:'feux',      theme:'nouvelan', name:"Feux d'artifice",       src:'assets/nouvelan-feux.svg' },
    { id:'champagne', theme:'nouvelan', name:'Champagne & confettis', src:'assets/nouvelan-champagne.svg' }
  ];
  var THEMES = {
    noel:     { label:'Noël',         title:'Joyeux Noël !',   emoji:'🎄' },
    nouvelan: { label:'Bonne Année',  title:'Bonne Année !',   emoji:'🎆' }
  };

  /* ================= musiques de Noël (courtes mélodies jouées par le site) ================= */
  var MUSIC = {
    none:    { label:'Sans musique', emoji:'🔕', desc:'Une carte silencieuse', notes:'' },
    vent:    { label:'Vive le Vent', emoji:'🛷', desc:'Mélodie joyeuse et rythmée', beat:0.34, bell:true,
               notes:'E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:0.5 E4:4 F4:1 F4:1 F4:1.5 F4:0.5 F4:1 E4:1 E4:1 E4:0.5 E4:0.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2 R:1' },
    sapin:   { label:'Mon Beau Sapin', emoji:'🎄', desc:'Douce et traditionnelle', beat:0.42,
               notes:'G3:1 C4:1.5 C4:0.5 C4:0.5 C4:0.5 D4:1 E4:2 E4:0.5 E4:0.5 D4:1 C4:1 D4:1 E4:2 D4:1 C4:1 C4:1 D4:1 E4:2 D4:1 C4:1 C4:2 R:1' },
    douce:   { label:'Douce Nuit', emoji:'🌙', desc:'Calme et apaisante', beat:0.5,
               notes:'G4:1.5 A4:0.5 G4:1 E4:3 G4:1.5 A4:0.5 G4:1 E4:3 D5:1.5 D5:0.5 B4:1 C5:3 C5:1.5 C5:0.5 G4:1 A4:3 A4:1.5 A4:0.5 C5:1 B4:3 G4:1.5 A4:0.5 G4:1 E4:3 A4:1.5 A4:0.5 C5:1 B4:3 G4:1.5 A4:0.5 G4:1 E4:3 R:1' },
    joyeux:  { label:'Un joyeux Noël', emoji:'🎅', desc:'Festive et entraînante', beat:0.4, bell:true,
               notes:'D4:1 G4:1 G4:1 A4:1 G4:1 F#4:1 E4:2 D4:1 G4:1 G4:1 A4:1 G4:1 F#4:1 E4:2 D4:1 G4:1 G4:1 A4:1 G4:1 F#4:1 E4:1 G4:1 G4:1 F#4:1 E4:1 D4:1 D4:1 G4:1 G4:1 A4:1 G4:1 F#4:1 E4:3 R:1' }
  };
  var MUSIC_ORDER = ['none','vent','sapin','douce','joyeux'];

  /* ================= idées de messages ================= */
  var TEMPLATES = {
    noel: [
      "🎄 En cette fête de Noël, je te souhaite de tout cœur une merveilleuse journée, entouré(e) de ceux que tu aimes. Que tous tes vœux se réalisent !",
      "✨ Que la magie de Noël apporte joie, santé et bonheur dans ta maison. Passe de belles fêtes !",
      "🎅 Noël est le moment parfait pour dire merci d'être là. Je te souhaite un Joyeux Noël plein de douceur et de rires.",
      "🔔 Que la chaleur de Noël réchauffe ton cœur et que chaque cadeau t'apporte un peu de bonheur. Joyeux Noël !"
    ],
    nouvelan: [
      "🎆 Je te souhaite une merveilleuse année, pleine de joie, de réussite et de beaux moments. Bonne année !",
      "🥂 Que cette nouvelle année t'apporte tout ce que tu désires : santé, bonheur et réussite. Meilleurs vœux !",
      "✨ On laisse derrière nous tout ce qui pèse et on garde le meilleur. Je te souhaite une année lumineuse et pleine de surprises.",
      "🎉 Merci d'être une si belle personne. Que cette nouvelle année te réserve mille bonheurs. Bonne année !"
    ]
  };

  var DEFAULT_IMG = IMAGES[0];
  var state = { imgId: DEFAULT_IMG.id, customTheme:'noel', photo:null, to:'', from:'', msg:'', music:'none', sigData:null, voice:null, group:false };
  var Rec = { mr:null, stream:null, chunks:[], timer:null, startedAt:0, mime:'' };

  function $(id){ return document.getElementById(id); }
  function chosenImage(){ return IMAGES.filter(function(i){return i.id===state.imgId;})[0] || null; }
  function chosenThemeKey(){
    var img = chosenImage();
    if (img) return img.theme;
    return state.customTheme === 'nouvelan' ? 'nouvelan' : 'noel';
  }
  function themeOf(key){ return THEMES[key] || THEMES.noel; }
  function escapeHtml(s){
    return String(s).replace(/[&<>"']/g, function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; });
  }

  /* ================= lecture des mélodies (Web Audio) ================= */
  var NOTE_IDX = { C:0, D:2, E:4, F:5, G:7, A:9, B:11 };
  function freqOf(name){
    var m = /^([A-G])(#|b)?(\d)$/.exec(name);
    if (!m) return 440;
    var idx = NOTE_IDX[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
    var midi = 12 * (parseInt(m[3], 10) + 1) + idx;
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  var Audio_ = {
    ctx:null, master:null, timer:null, playing:null, gen:0, nodes:[],
    ensure:function(){
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!this.ctx) {
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0;
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') { try { this.ctx.resume(); } catch(e){} }
      return this.ctx;
    },
    stop:function(){
      this.gen++;
      if (this.timer) { clearInterval(this.timer); this.timer = null; }
      var ctx = this.ctx;
      if (this.master && ctx) {
        try {
          this.master.gain.cancelScheduledValues(ctx.currentTime);
          this.master.gain.setTargetAtTime(0, ctx.currentTime, 0.02);
        } catch(e){}
      }
      var stopAt = ctx ? ctx.currentTime + 0.08 : 0;
      var list = this.nodes;
      this.nodes = [];
      for (var i = 0; i < list.length; i++) {
        try { list[i].o.stop(stopAt); } catch(e){}
      }
      this.playing = null;
      notifyMusicState();
    },
    play:function(id){
      var track = MUSIC[id];
      if (!track || !track.notes) return;
      var ctx = this.ensure();
      if (!ctx) return;
      if (this.playing === id) return;
      var va = document.getElementById('cvVoiceAudio');
      if (va && !va.paused) { try { va.pause(); } catch(e){} }
      this.stop();
      var myGen = this.gen;
      var self = this;
      var beat = track.beat || 0.4;
      var seq = [];
      var total = 0;
      track.notes.split(' ').forEach(function(tok){
        var p = tok.split(':');
        var d = parseFloat(p[1]) * beat;
        if (p[0] !== 'R') seq.push({ f:freqOf(p[0]), at:total, dur:d, bell: !!track.bell && d >= beat * 0.9 });
        total += d;
      });
      if (!seq.length || total <= 0) { notifyMusicState(); return; }
      this.playing = id;

      var now = ctx.currentTime;
      try {
        self.master.gain.cancelScheduledValues(now);
        self.master.gain.setValueAtTime(0, now + 0.09);
        self.master.gain.linearRampToValueAtTime(0.26, now + 0.45);
      } catch(e){}

      var nextLoop = now + 0.18;
      function scheduleLoop(start){
        for (var i = 0; i < seq.length; i++) {
          var n = seq[i];
          self.note(n.f, start + n.at, n.dur);
          if (n.bell) self.bell(start + n.at);
        }
      }
      function tick(){
        if (myGen !== self.gen) return;
        // l'onglet a dormi : on reprend maintenant, sans rattraper le retard
        if (nextLoop < ctx.currentTime - 0.5) nextLoop = ctx.currentTime + 0.15;
        while (nextLoop < ctx.currentTime + 2.0) {
          scheduleLoop(nextLoop);
          nextLoop += total;
        }
        // on oublie les notes déjà terminées
        var cutoff = ctx.currentTime - 0.5;
        self.nodes = self.nodes.filter(function(x){ return x.end > cutoff; });
      }
      // plusieurs tours d'avance pour un démarrage immédiat
      for (var k = 0; k < 6; k++) tick();
      this.timer = setInterval(tick, 400);
      notifyMusicState();
    },
    note:function(f, t, dur){
      var ctx = this.ctx;
      var g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.85, t + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0008, t + Math.max(0.25, dur * 1.75));
      var o1 = ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = f;
      var o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.value = f * 2;
      var g2 = ctx.createGain(); g2.gain.value = 0.14;
      o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(this.master);
      var end = t + Math.max(0.3, dur * 1.9);
      o1.start(t); o2.start(t);
      o1.stop(end); o2.stop(end);
      this.nodes.push({ o:o1, end:end }, { o:o2, end:end });
    },
    bell:function(t){
      try {
        var ctx = this.ctx;
        var len = Math.floor(ctx.sampleRate * 0.05);
        var buf = ctx.createBuffer(1, len, ctx.sampleRate);
        var d = buf.getChannelData(0);
        for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
        var src = ctx.createBufferSource(); src.buffer = buf;
        var hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 5000;
        var g = ctx.createGain(); g.gain.value = 0.07;
        src.connect(hp); hp.connect(g); g.connect(this.master);
        src.start(t);
      } catch(e){}
    }
  };

  function notifyMusicState(){
    var playing = Audio_.playing;
    Array.prototype.forEach.call(document.querySelectorAll('.play-btn'), function(b){
      var id = b.getAttribute('data-music-play');
      var on = playing === id;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.textContent = on ? '⏸ Arrêter' : '▶ Écouter';
    });
    var fab = $('musicFab');
    if (fab) {
      var onFab = !!playing;
      fab.setAttribute('data-playing', onFab ? '1' : '0');
      fab.textContent = onFab ? '🔊' : '🔇';
      fab.title = onFab ? 'Couper la musique' : 'Écouter la musique';
      fab.setAttribute('aria-label', onFab ? 'Couper la musique' : 'Écouter la musique');
    }
  }

  /* ================= encodage du message dans le lien ================= */
  function bytesToB64u(bytes){
    var s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64uToBytes(str){
    str = str.replace(/-/g, '+').replace(/_/g, '/');
    while (str.length % 4) str += '=';
    var bin = atob(str);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  async function encodeData(obj){
    var bytes = new TextEncoder().encode(JSON.stringify(obj));
    if (typeof CompressionStream !== 'undefined') {
      try {
        var cs = new CompressionStream('deflate-raw');
        var w = cs.writable.getWriter();
        w.write(bytes); w.close();
        var buf = await new Response(cs.readable).arrayBuffer();
        return 'z' + bytesToB64u(new Uint8Array(buf));
      } catch(e){ /* sans compression */ }
    }
    return 'p' + bytesToB64u(bytes);
  }
  async function decodeData(code){
    if (!code || code.length < 2) throw new Error('lien vide');
    var kind = code.charAt(0);
    var bytes = b64uToBytes(code.slice(1));
    if (kind === 'z') {
      var ds = new DecompressionStream('deflate-raw');
      var w = ds.writable.getWriter();
      w.write(bytes); w.close();
      bytes = new Uint8Array(await new Response(ds.readable).arrayBuffer());
    } else if (kind !== 'p') {
      throw new Error('format inconnu');
    }
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  /* ================= remplissage d'une carte ================= */
  // Adresse d'un fichier stocké : URL Vercel Blob, ou identifiant court (R2 / aperçu)
  function assetSrc(ref, kind){
    if (!ref) return null;
    return /^https:\/\//.test(ref) ? ref : 'api/' + kind + '/' + encodeURIComponent(ref);
  }
  function resolveCard(data, localPhotoUrl){
    var isCustom = !!localPhotoUrl || !!data.photo || data.imgId === 'custom';
    if (isCustom) {
      var themeKey = data.theme === 'nouvelan' ? 'nouvelan' : 'noel';
      var photoSrc;
      if (localPhotoUrl) photoSrc = localPhotoUrl;
      else photoSrc = assetSrc(data.photo, 'photo');
      return {
        src: photoSrc,
        alt: 'Photo de la carte de vœux',
        themeKey: themeKey,
        theme: themeOf(themeKey),
        fallback: DEFAULT_IMG.src,
        fallbackCaption: true
      };
    }
    var img = IMAGES.filter(function(i){ return i.id === data.imgId; })[0] || DEFAULT_IMG;
    return { src: img.src, alt: 'Carte de vœux — ' + img.name, themeKey: img.theme, theme: themeOf(img.theme), fallback: null };
  }

  function fillCard(prefix, data, localPhotoUrl, localSig, localVoice){
    var r = resolveCard(data, localPhotoUrl);
    var imgEl = $(prefix + 'Img');
    imgEl.onerror = function(){
      if (r.fallback && imgEl.getAttribute('src') !== r.fallback) {
        imgEl.onerror = null;
        imgEl.src = r.fallback;
      }
    };
    imgEl.src = r.src;
    imgEl.alt = r.alt;
    $(prefix + 'Ribbon').textContent = r.theme.emoji + ' ' + r.theme.label;

    var to = (data.to || '').trim();
    var from = (data.from || '').trim();
    var msg = (data.msg || '').trim();
    $(prefix + 'To').textContent = 'À ' + (to || '…');
    $(prefix + 'Title').textContent = r.theme.title;

    var msgEl = $(prefix + 'Msg');
    if (prefix === 'pv') {
      msgEl.textContent = msg || 'Votre message apparaîtra ici…';
      msgEl.classList.toggle('placeholder', !msg);
    } else {
      msgEl.textContent = msg || r.theme.title;
      msgEl.classList.remove('placeholder');
    }
    $(prefix + 'From').innerHTML = from ? 'Avec affection,<br><strong>' + escapeHtml(from) + ' ' + r.theme.emoji + '</strong>' : '';

    var mEl = $(prefix + 'Music');
    var track = MUSIC[data.music];
    if (mEl) {
      if (track && track.notes) {
        mEl.hidden = false;
        mEl.textContent = track.emoji + ' ' + track.label;
      } else {
        mEl.hidden = true;
        mEl.textContent = '';
      }
    }

    // signature au doigt
    var sigEl = $(prefix + 'Sig');
    if (sigEl) {
      var sigSrc = localSig || assetSrc(data.sig, 'photo');
      if (sigSrc) { sigEl.src = sigSrc; sigEl.hidden = false; }
      else { sigEl.hidden = true; sigEl.removeAttribute('src'); }
    }

    // message vocal
    var voiceEl = $(prefix + 'Voice');
    var vAudio = $(prefix + 'VoiceAudio');
    if (voiceEl) {
      var vSrc = localVoice || assetSrc(data.voice, 'voice');
      if (vSrc) { voiceEl.hidden = false; if (vAudio) vAudio.src = vSrc; }
      else { voiceEl.hidden = true; if (vAudio) vAudio.removeAttribute('src'); }
    }
  }

  /* ================= vue création ================= */
  function initCreator(){
    $('createView').hidden = false;
    $('siteFooter').hidden = false;

    var gallery = $('gallery');
    IMAGES.forEach(function(img){
      var th = themeOf(img.theme);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'thumb' + (img.id === state.imgId ? ' selected' : '');
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', img.id === state.imgId ? 'true' : 'false');
      b.setAttribute('aria-label', img.name + ' (' + th.label + ')');
      b.dataset.id = img.id;
      b.innerHTML = '<img src="' + img.src + '" alt="" loading="lazy">' +
        '<span class="tag ' + img.theme + '">' + th.emoji + ' ' + th.label + '</span>' +
        '<span class="name">' + escapeHtml(img.name) + '</span>' +
        '<span class="check" aria-hidden="true">✓</span>';
      b.addEventListener('click', function(){ selectImage(img.id); });
      gallery.appendChild(b);
    });

    // tuile « Ma photo »
    var custom = document.createElement('button');
    custom.type = 'button';
    custom.className = 'thumb custom';
    custom.id = 'customTile';
    custom.dataset.id = 'custom';
    custom.setAttribute('role', 'radio');
    custom.setAttribute('aria-checked', 'false');
    custom.setAttribute('aria-label', 'Utiliser ma photo depuis mon téléphone');
    custom.addEventListener('click', function(){ $('photoInput').click(); });
    gallery.appendChild(custom);
    renderCustomTile();

    // choix de photo
    $('photoInput').addEventListener('change', function(e){
      var f = e.target.files && e.target.files[0];
      if (f) handlePhoto(f);
      e.target.value = '';
    });
    $('changePhotoBtn').addEventListener('click', function(){ $('photoInput').click(); });
    Array.prototype.forEach.call(document.querySelectorAll('#themeToggle button[data-theme]'), function(b){
      b.addEventListener('click', function(){
        state.customTheme = b.getAttribute('data-theme');
        renderThemeToggle();
        renderPreview();
      });
    });

    // champs
    $('to').addEventListener('input', function(e){ state.to = e.target.value; renderPreview(); });
    $('from').addEventListener('input', function(e){ state.from = e.target.value; renderPreview(); });
    $('msg').addEventListener('input', function(e){ state.msg = e.target.value; updateCount(); renderPreview(); });
    $('genBtn').addEventListener('click', generate);
    $('copyBtn').addEventListener('click', copyLink);
    $('copySignBtn').addEventListener('click', function(){ copyTextFrom($('signLinkInput'), 'Lien pour les proches copié !'); });
    $('copyFinalBtn').addEventListener('click', function(){ copyTextFrom($('finalLinkInput'), 'Lien final copié !'); });
    $('signCopyBtn').addEventListener('click', function(){ copyTextFrom($('signFinalInput'), 'Lien de la carte copié !'); });
    $('openBtn').addEventListener('click', function(e){
      if (!this.getAttribute('href') || this.getAttribute('href') === '#') e.preventDefault();
    });

    initSignaturePad();
    initRecorder();
    $('groupChk').addEventListener('change', function(e){ state.group = !!e.target.checked; });

    renderMusicList();
    renderCustomTile();
    renderThemeToggle();
    renderChips();
    renderPreview();
    updateCount();
  }

  function renderCustomTile(){
    var tile = $('customTile');
    if (!tile) return;
    var on = state.imgId === 'custom';
    tile.classList.toggle('selected', on);
    tile.setAttribute('aria-checked', on ? 'true' : 'false');
    if (state.photo) {
      tile.innerHTML = '<img src="' + state.photo.dataUrl + '" alt="">' +
        '<span class="tag noel" style="z-index:2">📷 Ma photo</span>' +
        '<span class="nb">Ma photo</span>' +
        '<span class="check" aria-hidden="true">✓</span>';
    } else {
      tile.innerHTML = '<span class="plus">📷</span>' +
        '<span class="cta">Ajouter ma photo</span>' +
        '<span class="cta" style="opacity:.65;font-size:.68rem">depuis votre téléphone</span>' +
        '<span class="check" aria-hidden="true">✓</span>';
    }
  }

  function renderThemeToggle(){
    var box = $('themeToggle');
    if (!box) return;
    box.hidden = state.imgId !== 'custom';
    Array.prototype.forEach.call(box.querySelectorAll('button[data-theme]'), function(b){
      b.classList.toggle('on', b.getAttribute('data-theme') === state.customTheme);
    });
  }

  async function handlePhoto(file){
    if (!/^image\//.test(file.type || '')) { toast('Choisissez une image (photo JPEG, PNG…).'); return; }
    toast('Préparation de la photo…');
    try {
      var res = await compressImage(file);
      state.photo = res;
      state.imgId = 'custom';
      Array.prototype.forEach.call(document.querySelectorAll('.thumb'), function(el){
        var on = el.dataset.id === 'custom';
        el.classList.toggle('selected', on);
        el.setAttribute('aria-checked', on ? 'true' : 'false');
      });
      renderCustomTile();
      renderThemeToggle();
      renderChips();
      renderPreview();
      toast('Photo ajoutée ! Choisissez l\'ambiance et écrivez vos vœux.');
      var tg = $('themeToggle');
      if (tg && tg.scrollIntoView) tg.scrollIntoView({ behavior:'smooth', block:'nearest' });
    } catch(e){
      toast('Photo non reconnue. Essayez une autre image (JPEG ou PNG).');
    }
  }

  function compressImage(file){
    return new Promise(function(resolve, reject){
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function(){
        try {
          var MAX = 1280;
          var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
          if (!w || !h) throw new Error('image');
          var scale = Math.min(1, MAX / Math.max(w, h));
          var cw = Math.round(w * scale), ch = Math.round(h * scale);
          var c = document.createElement('canvas'); c.width = cw; c.height = ch;
          var g = c.getContext('2d');
          g.fillStyle = '#ffffff'; g.fillRect(0, 0, cw, ch);
          g.drawImage(img, 0, 0, cw, ch);
          URL.revokeObjectURL(url);
          c.toBlob(function(blob){
            if (!blob) { reject(new Error('blob')); return; }
            var fr = new FileReader();
            fr.onload = function(){ resolve({ blob:blob, dataUrl:fr.result }); };
            fr.onerror = function(){ reject(new Error('read')); };
            fr.readAsDataURL(blob);
          }, 'image/jpeg', 0.82);
        } catch(e){ URL.revokeObjectURL(url); reject(e); }
      };
      img.onerror = function(){ URL.revokeObjectURL(url); reject(new Error('load')); };
      img.src = url;
    });
  }

  async function uploadPhoto(blob){
    var res = await fetch('api/photo', { method:'POST', headers:{ 'Content-Type': blob.type || 'image/jpeg' }, body: blob });
    if (!res.ok) throw new Error('upload ' + res.status);
    var data = await res.json();
    if (!data || !data.id) throw new Error('no id');
    return data.id;
  }

  function selectImage(id){
    state.imgId = id;
    Array.prototype.forEach.call(document.querySelectorAll('.thumb'), function(el){
      var on = el.dataset.id === id;
      el.classList.toggle('selected', on);
      el.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    renderThemeToggle();
    renderChips();
    renderPreview();
  }

  function renderChips(){
    var themeKey = chosenThemeKey();
    var box = $('chips');
    box.innerHTML = '';
    var title = document.createElement('span');
    title.style.cssText = 'font-size:.78rem;color:#aab2dd;align-self:center;margin-right:2px';
    title.textContent = 'Idées :';
    box.appendChild(title);
    (TEMPLATES[themeKey] || TEMPLATES.noel).forEach(function(txt, idx){
      var c = document.createElement('button');
      c.type = 'button';
      c.className = 'chip';
      c.textContent = 'Proposition ' + (idx + 1);
      c.title = txt;
      c.addEventListener('click', function(){
        var ta = $('msg');
        var cur = ta.value;
        ta.value = cur.trim() ? (cur.replace(/\s+$/, '') + '\n\n' + txt) : txt;
        state.msg = ta.value;
        updateCount();
        renderPreview();
        ta.focus();
        ta.scrollTop = ta.scrollHeight;
      });
      box.appendChild(c);
    });
  }

  function renderMusicList(){
    var box = $('musicList');
    box.innerHTML = '';
    MUSIC_ORDER.forEach(function(id){
      var track = MUSIC[id];
      var row = document.createElement('div');
      row.className = 'music-opt' + (state.music === id ? ' selected' : '');
      row.setAttribute('role', 'radio');
      row.setAttribute('aria-checked', state.music === id ? 'true' : 'false');
      row.dataset.music = id;

      var pick = document.createElement('button');
      pick.type = 'button';
      pick.className = 'music-pick';
      pick.innerHTML = '<span class="dot" aria-hidden="true"></span><span><strong>' + track.emoji + ' ' + escapeHtml(track.label) + '</strong><small>' + escapeHtml(track.desc) + '</small></span>';
      pick.addEventListener('click', function(){ selectMusic(id); });
      row.appendChild(pick);

      if (track.notes) {
        var pb = document.createElement('button');
        pb.type = 'button';
        pb.className = 'play-btn';
        pb.setAttribute('data-music-play', id);
        pb.setAttribute('aria-pressed', 'false');
        pb.textContent = '▶ Écouter';
        pb.addEventListener('click', function(ev){
          ev.stopPropagation();
          if (Audio_.playing === id) Audio_.stop();
          else Audio_.play(id);
        });
        row.appendChild(pb);
      }
      box.appendChild(row);
    });
  }

  function selectMusic(id){
    state.music = id;
    Array.prototype.forEach.call(document.querySelectorAll('.music-opt'), function(el){
      var on = el.dataset.music === id;
      el.classList.toggle('selected', on);
      el.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    renderPreview();
    if (MUSIC[id] && MUSIC[id].notes) Audio_.play(id);
    else Audio_.stop();
  }

  function toggleMusic(){
    var fab = $('musicFab');
    var id = fab ? fab.getAttribute('data-music-id') : null;
    if (!id) return;
    if (Audio_.playing) Audio_.stop();
    else Audio_.play(id);
  }

  function updateCount(){
    var n = state.msg.length;
    $('msgInfo').textContent = n + ' caractère' + (n > 1 ? 's' : '') + ' — aucune limite';
    var len = 0;
    try { len = new TextEncoder().encode(JSON.stringify({ v:2, i:state.imgId, t:state.to, f:state.from, m:state.msg })).length; } catch(e){}
    $('msgWarn').textContent = len > 60000 ? '⚠ Message très long : le lien sera très long.' : '';
  }

  function renderPreview(){
    var data = { imgId:state.imgId, theme:state.customTheme, to:state.to, from:state.from, msg:state.msg, music:state.music, photo: state.photo ? 'local' : null };
    fillCard('pv', data, state.photo ? state.photo.dataUrl : null, state.sigData, state.voice ? state.voice.url : null);
    updateVoiceUI();
  }

  function toast(msg){
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function(){ t.classList.remove('show'); }, 2400);
  }

  function setShare(wa, sms, mail, subject, text){
    wa.href = 'https://wa.me/?text=' + encodeURIComponent(text);
    sms.href = 'sms:?&body=' + encodeURIComponent(text);
    mail.href = 'mailto:?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
  }

  function showGroupResult(gid, to, from, base){
    var signLink = base + '#s=' + gid;
    var finalLink = base + '#g=' + gid;
    $('resultTitle').textContent = 'Votre carte à plusieurs est prête !';
    $('resultIntro').innerHTML = 'Partagez le premier lien avec les personnes qui doivent signer la carte' + (to ? ' pour <strong>' + escapeHtml(to) + '</strong>' : '') + '. Quand tout le monde a signé, envoyez le second lien au destinataire.';
    $('singleBlock').hidden = true;
    $('groupBlock').hidden = false;
    $('signLinkInput').value = signLink;
    $('finalLinkInput').value = finalLink;
    $('signOpenBtn').href = signLink;
    $('finalOpenBtn').href = finalLink;
    var inviteText = '🎁 ' + (from || 'Quelqu\'un') + ' vous invite à signer une carte de vœux' + (to ? ' pour ' + to : '') + '.\nAjoutez votre message ici : ' + signLink;
    setShare($('signWaBtn'), $('signSmsBtn'), $('signMailBtn'), 'Signez une carte de vœux 🎁', inviteText);
    var finalText = '🎁 ' + (to || 'Vous avez un message surprise') + ' : une carte de vœux signée par plusieurs proches vous attend !\nOuvrez-la ici : ' + finalLink;
    $('finalWaBtn').href = 'https://wa.me/?text=' + encodeURIComponent(finalText);
    Audio_.stop();
    $('result').hidden = false;
    $('result').scrollIntoView({ behavior:'smooth', block:'nearest' });
    toast('Votre carte à plusieurs est prête ! 🎉');
  }

  async function generate(){
    var to = $('to').value.trim();
    var from = $('from').value.trim();
    var msg = $('msg').value.trim();
    if (!msg && !to) {
      toast('Écrivez au moins votre message ou le prénom ✍️');
      $('msg').focus();
      return;
    }
    var btn = $('genBtn');
    var oldLabel = btn.textContent;
    function busy(txt){ btn.disabled = true; btn.textContent = txt; }
    function idle(){ btn.disabled = false; btn.textContent = oldLabel; }

    if (state.imgId === 'custom' && !state.photo) { toast('Ajoutez d\'abord votre photo 📷'); $('photoInput').click(); return; }

    var photoId = null, sigId = null, voiceId = null;
    if (state.imgId === 'custom') {
      busy('⏳ Envoi de la photo…');
      try { photoId = await uploadPhoto(state.photo.blob); }
      catch(e){ idle(); toast('L\'envoi de la photo a échoué. Vérifiez votre connexion et réessayez.'); return; }
    }
    if (state.sigData) {
      busy('⏳ Envoi de la signature…');
      try { sigId = await uploadPhoto(dataUrlToBlob(state.sigData)); }
      catch(e){ idle(); toast('L\'envoi de la signature a échoué. Vérifiez votre connexion et réessayez.'); return; }
    }
    if (state.voice) {
      busy('⏳ Envoi du message vocal…');
      try { voiceId = await uploadVoice(state.voice.blob, state.voice.type); }
      catch(e){ idle(); toast('L\'envoi du message vocal a échoué. Vérifiez votre connexion et réessayez.'); return; }
    }
    idle();

    var data = { v:3, imgId: state.imgId, theme: chosenThemeKey(), to:to, from:from, msg:msg, music:state.music, photo:photoId };
    if (sigId) data.sig = sigId;
    if (voiceId) data.voice = voiceId;
    var base = location.origin + location.pathname;

    // carte à plusieurs : stockée côté serveur pour que chacun ajoute son message
    if (state.group) {
      busy('⏳ Création de la carte à plusieurs…');
      var gid = null;
      try {
        var gres = await fetch('api/group', { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify({ op:'create', card:data }) });
        if (!gres.ok) throw new Error('group ' + gres.status);
        var gjson = await gres.json();
        if (!gjson || !/^[a-f0-9]{20}$/.test(gjson.id || '')) throw new Error('group id');
        gid = gjson.id;
      } catch(e){ idle(); toast('La création de la carte à plusieurs a échoué. Réessayez.'); return; }
      idle();
      showGroupResult(gid, to, from, base);
      return;
    }

    var code;
    try { code = await encodeData(data); }
    catch(e){ toast('Impossible de créer le lien. Réessayez.'); return; }

    var link = base + '#c=' + code;
    $('resultTitle').textContent = 'Votre lien est prêt !';
    $('resultIntro').innerHTML = 'Envoyez ce lien à <strong>' + escapeHtml(to || 'votre destinataire') + '</strong>. En l\'ouvrant, il découvrira sa carte surprise.';
    $('singleBlock').hidden = false;
    $('groupBlock').hidden = true;
    $('linkInput').value = link;
    $('openBtn').href = link;
    setShare($('waBtn'), $('smsBtn'), $('mailBtn'), (to ? to + ' — ' : '') + 'Une carte de vœux pour vous 🎁',
      '🎁 ' + (to || 'Vous avez un message surprise') + ' vous a envoyé une carte de vœux !\nOuvrez-la ici : ' + link);

    Audio_.stop();
    $('result').hidden = false;
    $('result').scrollIntoView({ behavior:'smooth', block:'nearest' });
    toast('Votre lien est prêt ! 🎉');
  }

  function copyLink(){ copyTextFrom($('linkInput'), 'Lien copié ! Collez-le dans WhatsApp, SMS ou e-mail.'); }

  async function copyTextFrom(input, okMsg){
    var text = input.value;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        input.select(); document.execCommand('copy');
      }
      toast(okMsg);
    } catch(e){
      input.select(); toast('Sélectionnez le lien puis copiez-le.');
    }
  }

  /* ================= vue carte reçue ================= */
  function bindCardActions(trackId){
    var va = $('cvVoiceAudio');
    if (va) va.addEventListener('play', function(){ Audio_.stop(); });
    var fab = $('musicFab');
    if (trackId && fab) {
      fab.hidden = false;
      fab.setAttribute('data-music-id', trackId);
      notifyMusicState();
    }
    $('openCardBtn').addEventListener('click', function(){
      $('openScene').hidden = true;
      $('reveal').hidden = false;
      burst();
      if (trackId) Audio_.play(trackId);
      window.scrollTo({ top:0, behavior:'smooth' });
    });
    $('replayBtn').addEventListener('click', function(){
      Audio_.stop();
      if (va) { try { va.pause(); } catch(e){} }
      $('reveal').hidden = true;
      $('openScene').hidden = false;
      window.scrollTo({ top:0, behavior:'smooth' });
    });
  }

  async function initCard(code){
    $('cardView').hidden = false;
    $('siteFooter').hidden = false;
    var data;
    try { data = await decodeData(code); } catch(e){ data = null; }
    if (!data || (!data.msg && !data.to && !data.photo && !data.voice)) {
      $('openScene').hidden = true;
      $('errorBox').hidden = false;
      return;
    }
    if (!data.msg) data.msg = data.to ? '' : '';
    var r = resolveCard(data, null);
    var to = (data.to || '').trim();
    var from = (data.from || '').trim();

    $('sceneTo').textContent = to || 'vous';
    $('sceneSub').innerHTML = (from ? '<strong style="color:#fff">' + escapeHtml(from) + '</strong> vous a envoyé' : 'Vous avez reçu') +
      ' une carte de vœux ' + r.theme.emoji + '.<br>Elle n\'attend plus que vous !';

    fillCard('cv', data, null);

    var trackId = (data.music && MUSIC[data.music] && MUSIC[data.music].notes) ? data.music : null;
    bindCardActions(trackId);
    document.title = (to ? to + ', ' : '') + 'vous avez reçu une carte de vœux 🎁';
  }

  /* ================= carte à plusieurs : vue destinataire ================= */
  function renderGroupEntries(entries){
    var box = $('cvGroup');
    if (!box) return;
    box.innerHTML = '';
    if (!entries || !entries.length) { box.hidden = true; return; }
    box.hidden = false;
    var h = document.createElement('h4');
    h.textContent = '✍️ Les messages de vos proches';
    box.appendChild(h);
    entries.forEach(function(en){
      var it = document.createElement('div');
      it.className = 'g-item';
      var nm = document.createElement('p');
      nm.className = 'g-name';
      nm.textContent = '✍️ ' + (en.name || '');
      var ms = document.createElement('p');
      ms.className = 'g-msg';
      ms.textContent = en.msg || '';
      it.appendChild(nm); it.appendChild(ms);
      box.appendChild(it);
    });
  }

  async function fetchGroup(id){
    var res = await fetch('api/group?id=' + encodeURIComponent(id), { cache:'no-store' });
    if (!res.ok) throw new Error('group ' + res.status);
    return res.json();
  }

  async function initGroupCard(id){
    $('cardView').hidden = false;
    $('siteFooter').hidden = false;
    var g;
    try { g = await fetchGroup(id); } catch(e){ g = null; }
    if (!g || !g.card) {
      $('openScene').hidden = true;
      $('errorBox').hidden = false;
      return;
    }
    var data = g.card;
    var entries = Array.isArray(g.entries) ? g.entries : [];
    var r = resolveCard(data, null);
    var to = (data.to || '').trim();
    var from = (data.from || '').trim();

    $('sceneTo').textContent = to || 'vous';
    var who = from ? '<strong style="color:#fff">' + escapeHtml(from) + '</strong>' : '';
    if (from && entries.length) who += ' et ' + (entries.length === 1 ? 'un proche' : entries.length + ' proches');
    else if (!from && entries.length) who = entries.length === 1 ? 'Un proche' : entries.length + ' proches';
    var verb = (from && !entries.length) || (!from && entries.length === 1) ? ' vous a envoyé' : ' vous ont envoyé';
    $('sceneSub').innerHTML = (who ? who + verb : 'Vous avez reçu') +
      ' une carte de vœux ' + r.theme.emoji + '.<br>Elle n\'attend plus que vous !';

    fillCard('cv', data, null);
    renderGroupEntries(entries);

    var trackId = (data.music && MUSIC[data.music] && MUSIC[data.music].notes) ? data.music : null;
    bindCardActions(trackId);
    document.title = (to ? to + ', ' : '') + 'vous avez reçu une carte de vœux 🎁';
  }

  /* ================= carte à plusieurs : vue signature ================= */
  async function initSign(id){
    $('signView').hidden = false;
    $('siteFooter').hidden = false;
    var g;
    try { g = await fetchGroup(id); } catch(e){ g = null; }
    if (!g || !g.card) { $('signError').hidden = false; return; }
    var card = g.card;
    var to = (card.to || '').trim(), from = (card.from || '').trim();
    fillCard('sg', card, null);
    $('signSub').innerHTML = (from ? '<strong style="color:#fff">' + escapeHtml(from) + '</strong> vous invite' : 'Vous êtes invité') +
      ' à ajouter votre message à cette carte' + (to ? ' pour <strong style="color:#fff">' + escapeHtml(to) + '</strong>' : '') + ' 🎄';
    $('signContent').hidden = false;
    document.title = 'Signez la carte' + (to ? ' pour ' + to : '') + ' 🎁';

    var finalLink = location.origin + location.pathname + '#g=' + id;
    $('signAddBtn').addEventListener('click', function(){
      $('signMsg').value = ''; $('signName').value = '';
      $('signOk').hidden = true; $('signForm').hidden = false;
      $('signName').focus();
    });
    $('signBtn').addEventListener('click', async function(){
      var b = $('signBtn');
      var name = $('signName').value.trim();
      var msg = $('signMsg').value.trim();
      if (!name) { toast('Écrivez votre prénom ✍️'); $('signName').focus(); return; }
      if (!msg) { toast('Écrivez votre message ✍️'); $('signMsg').focus(); return; }
      var old = b.textContent;
      b.disabled = true; b.textContent = '⏳ Envoi…';
      try {
        var res = await fetch('api/group', { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify({ op:'sign', id:id, name:name, msg:msg }) });
        if (!res.ok) throw new Error('sign ' + res.status);
        $('signFinalInput').value = finalLink;
        $('signViewBtn').href = finalLink;
        $('signForm').hidden = true;
        $('signOk').hidden = false;
        if ($('signOk').scrollIntoView) $('signOk').scrollIntoView({ behavior:'smooth', block:'nearest' });
        toast('Merci ' + name + ' ! Votre message est ajouté 🎉');
      } catch(e){
        toast('L\'envoi a échoué. Vérifiez votre connexion et réessayez.');
      }
      b.disabled = false; b.textContent = old;
    });
  }

  /* ================= signature au doigt ================= */
  function initSignaturePad(){
    var canvas = $('sigPad'), wrap = $('sigWrap'), clearBtn = $('sigClear'), note = $('sigNote');
    if (!canvas || !canvas.getContext) return;
    var g = canvas.getContext('2d');
    var drawing = false, last = null, dirty = false;
    function pos(e){
      var r = canvas.getBoundingClientRect();
      return { x:(e.clientX - r.left) * (canvas.width / r.width), y:(e.clientY - r.top) * (canvas.height / r.height) };
    }
    function start(e){
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      drawing = true; last = pos(e);
      try { canvas.setPointerCapture(e.pointerId); } catch(err){}
    }
    function move(e){
      if (!drawing) return;
      e.preventDefault();
      var p = pos(e);
      g.strokeStyle = '#1b1b3a'; g.lineWidth = 4.2; g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath(); g.moveTo(last.x, last.y); g.lineTo(p.x, p.y); g.stroke();
      last = p; dirty = true;
      wrap.classList.add('has-ink');
    }
    function end(){
      if (!drawing) return;
      drawing = false;
      if (dirty) {
        state.sigData = canvas.toDataURL('image/png');
        clearBtn.hidden = false;
        note.textContent = 'Signature ajoutée à votre carte.';
        renderPreview();
      }
    }
    canvas.addEventListener('pointerdown', start);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('pointerleave', function(){ if (drawing) end(); });
    clearBtn.addEventListener('click', function(){
      g.clearRect(0, 0, canvas.width, canvas.height);
      dirty = false; state.sigData = null;
      wrap.classList.remove('has-ink');
      clearBtn.hidden = true; note.textContent = '';
      renderPreview();
    });
  }

  function dataUrlToBlob(dataUrl){
    var parts = dataUrl.split(',');
    var mime = (parts[0].match(/:(.*?);/) || [])[1] || 'image/png';
    var bin = atob(parts[1]);
    var arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime });
  }

  /* ================= message vocal ================= */
  function setRecNote(txt){ var el = $('recNote'); if (el) el.textContent = txt; }

  function updateVoiceUI(){
    var row = $('voiceRow'), prev = $('voicePreview'), au = $('voiceAudio');
    if (!row || !prev || !au) return;
    var has = !!state.voice;
    row.hidden = has;
    prev.hidden = !has;
    if (has) {
      if (au.getAttribute('src') !== state.voice.url) au.src = state.voice.url;
    } else {
      try { au.pause(); } catch(e){}
      au.removeAttribute('src');
    }
  }

  function initRecorder(){
    var btn = $('recBtn');
    if (!btn) return;
    btn.addEventListener('click', function(){
      if (Rec.mr) stopRecording();
      else startRecording();
    });
    $('voiceDel').addEventListener('click', function(){
      stopRecording();
      if (state.voice && state.voice.url) URL.revokeObjectURL(state.voice.url);
      state.voice = null;
      setRecNote('Dites quelques mots de votre voix.');
      updateVoiceUI();
      renderPreview();
    });
  }

  async function startRecording(){
    var btn = $('recBtn');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      toast('Votre navigateur ne permet pas l\'enregistrement vocal. Vous pouvez continuer sans.');
      return;
    }
    var stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio:true }); }
    catch(e){ toast('Micro non autorisé. Autorisez le micro ou continuez sans message vocal.'); return; }
    var mime = '';
    var choices = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
    for (var i = 0; i < choices.length; i++) {
      try { if (!MediaRecorder.isTypeSupported || MediaRecorder.isTypeSupported(choices[i])) { mime = choices[i]; break; } } catch(e){}
    }
    var mr = null;
    try { mr = mime ? new MediaRecorder(stream, { mimeType: mime, audioBitsPerSecond: 32000 }) : new MediaRecorder(stream); }
    catch(e){
      try { mr = new MediaRecorder(stream); } catch(e2){
        stream.getTracks().forEach(function(t){ t.stop(); });
        toast('Enregistrement impossible sur ce navigateur.');
        return;
      }
    }
    Rec.stream = stream; Rec.mr = mr; Rec.chunks = []; Rec.startedAt = Date.now(); Rec.mime = mime;
    Audio_.stop();
    mr.ondataavailable = function(ev){ if (ev.data && ev.data.size) Rec.chunks.push(ev.data); };
    mr.onstop = function(){
      var type = ((mr.mimeType || mime || 'audio/webm').split(';')[0] || 'audio/webm').trim();
      var blob = new Blob(Rec.chunks, { type: type });
      Rec.chunks = [];
      if (Rec.stream) { Rec.stream.getTracks().forEach(function(t){ t.stop(); }); }
      Rec.stream = null; Rec.mr = null;
      clearInterval(Rec.timer); Rec.timer = null;
      btn.textContent = '🎙 Enregistrer'; btn.classList.remove('rec');
      if (blob.size > 0 && blob.size <= 2 * 1024 * 1024) {
        if (state.voice && state.voice.url) URL.revokeObjectURL(state.voice.url);
        state.voice = { blob: blob, url: URL.createObjectURL(blob), type: type };
        setRecNote('');
        updateVoiceUI();
        renderPreview();
        toast('Message vocal enregistré ! 🎤');
      } else {
        setRecNote('Enregistrement trop court ou trop long. Réessayez.');
      }
    };
    try { mr.start(); } catch(e){
      Rec.mr = null; Rec.stream = null;
      stream.getTracks().forEach(function(t){ t.stop(); });
      toast('Enregistrement impossible sur ce navigateur.');
      return;
    }
    btn.textContent = '⏹ Arrêter'; btn.classList.add('rec');
    setRecNote('● Enregistrement… 0 s / 15 s');
    Rec.timer = setInterval(function(){
      var s = Math.floor((Date.now() - Rec.startedAt) / 1000);
      if (s >= 15) { stopRecording(); return; }
      setRecNote('● Enregistrement… ' + s + ' s / 15 s');
    }, 200);
  }

  function stopRecording(){
    if (Rec.mr) { try { if (Rec.mr.state !== 'inactive') Rec.mr.stop(); } catch(e){} }
    if (Rec.timer) { clearInterval(Rec.timer); Rec.timer = null; }
    if (!Rec.mr && Rec.stream) { Rec.stream.getTracks().forEach(function(t){ t.stop(); }); Rec.stream = null; }
  }

  async function uploadVoice(blob, type){
    var res = await fetch('api/voice', { method:'POST', headers:{ 'Content-Type': type || blob.type || 'audio/webm' }, body: blob });
    if (!res.ok) throw new Error('upload ' + res.status);
    var data = await res.json();
    if (!data || !data.id) throw new Error('no id');
    return data.id;
  }

  /* ================= flocons ================= */
  function snow(){
    var f = $('snowfield');
    var n = window.innerWidth < 600 ? 22 : 38;
    for (var i = 0; i < n; i++) {
      var s = document.createElement('i');
      var size = 3 + Math.random() * 6;
      s.style.left = (Math.random() * 100) + '%';
      s.style.width = size + 'px';
      s.style.height = size + 'px';
      s.style.opacity = (0.25 + Math.random() * 0.5).toFixed(2);
      s.style.animationDuration = (7 + Math.random() * 11).toFixed(1) + 's';
      s.style.animationDelay = (-Math.random() * 18).toFixed(1) + 's';
      s.style.setProperty('--drift', ((Math.random() * 120) - 60).toFixed(0) + 'px');
      f.appendChild(s);
    }
  }

  /* ================= confettis à l'ouverture ================= */
  function burst(){
    var colors = ['#ffd45e','#ff6f9c','#6be0ff','#8dffb0','#ffffff','#f04444'];
    var layer = document.createElement('div');
    layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:60';
    document.body.appendChild(layer);
    for (var i = 0; i < 46; i++) {
      var p = document.createElement('span');
      var size = 6 + Math.random() * 7;
      p.style.cssText = 'position:absolute;top:-20px;left:' + (Math.random() * 100) + 'vw;width:' + size + 'px;height:' + (size * (Math.random() > .5 ? 1 : .5)) + 'px;' +
        'background:' + colors[Math.floor(Math.random() * colors.length)] + ';border-radius:' + (Math.random() > .5 ? '50%' : '2px') + ';' +
        'animation:fall ' + (2.6 + Math.random() * 2.2).toFixed(1) + 's linear ' + (Math.random() * 0.6).toFixed(2) + 's forwards;' +
        '--drift:' + ((Math.random() * 160) - 80).toFixed(0) + 'px';
      layer.appendChild(p);
    }
    setTimeout(function(){ layer.remove(); }, 5600);
  }

  /* ================= démarrage ================= */
  function boot(){
    snow();
    $('musicFab').addEventListener('click', toggleMusic);
    // pas de musique en arrière-plan : on coupe dès que l'onglet passe en veille
    document.addEventListener('visibilitychange', function(){ if (document.hidden) Audio_.stop(); });
    window.addEventListener('pagehide', function(){ Audio_.stop(); });
    var hash = location.hash || '';
    var mc = hash.match(/^#c=(.+)$/);
    var mg = hash.match(/^#g=([a-f0-9]{20})$/);
    var ms = hash.match(/^#s=([a-f0-9]{20})$/);
    if (mc) initCard(decodeURIComponent(mc[1]));
    else if (mg) initGroupCard(mg[1]);
    else if (ms) initSign(ms[1]);
    else initCreator();
  }
  window.addEventListener('hashchange', function(){ location.reload(); });
  boot();
})();
