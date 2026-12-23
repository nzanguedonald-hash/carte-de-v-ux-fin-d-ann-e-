(function(){
  'use strict';

  /* ================= langue (français / anglais) ================= */
  var I18N = {
    fr: {
      metaDesc: "Créez une carte de vœux de Noël ou de Nouvelle Année avec l'image et le message de votre choix, puis partagez-la par lien.",
      docTitle: "Ma Carte de Vœux — Noël & Bonne Année",
      brandSub: "Noël & Bonne Année",
      kicker: "Un message surprise en un lien",
      heroTitle: "Offrez des vœux qui <em>font plaisir</em> à ouvrir",
      heroP: "Choisissez une image de Noël ou du Nouvel An, écrivez votre message librement, puis partagez le lien. Votre destinataire découvrira sa carte en cliquant.",
      step1: "Choisissez une image",
      hint1: "Huit ambiances prédéfinies : cinq pour Noël, trois pour le Nouvel An. Ou choisissez « Ma photo » pour utiliser une image de votre téléphone.",
      themeNoel: "Ambiance Noël",
      themeNouvelan: "Ambiance Bonne Année",
      themeShortNoel: "Noël",
      themeShortNouvelan: "Bonne Année",
      changePhoto: "Changer la photo",
      addPhoto: "Ajouter ma photo",
      addPhotoSub: "depuis votre téléphone",
      myPhoto: "Ma photo",
      customAria: "Utiliser ma photo depuis mon téléphone",
      img_sapin: "Sapin féerique",
      img_village: "Village sous la neige",
      img_dessin: "Noël dessin animé",
      img_bonhomme: "Bonhomme de neige",
      img_cadeaux: "Cadeaux de Noël",
      img_feux: "Feux d'artifice",
      img_ville: "Ville en fête",
      img_champagne: "Champagne & confettis",
      imgAlt: "Carte de vœux — {name}",
      imgAltPhoto: "Photo de la carte de vœux",
      step2: "Écrivez vos vœux",
      toLabel: "Pour qui ?",
      toSmall: "(prénom du destinataire)",
      toPh: "Armelle",
      msgLabel: "Votre message",
      msgSmall: "(illimité, retours à la ligne acceptés)",
      msgPh: "Écrivez ici vos vœux les plus chaleureux…",
      fromLabel: "De la part de",
      fromSmall: "(votre prénom)",
      fromPh: "Votre prénom",
      msgCountOne: "1 caractère — aucune limite",
      msgCount: "{n} caractères — aucune limite",
      msgWarnLong: "Message très long : le lien sera très long.",
      chipIdeas: "Idées :",
      chipLabel: "Proposition {n}",
      chipRefresh: "Nouvelles idées",
      chipLoading: "Recherche d'idées…",
      step3: "Ajoutez une touche unique",
      step3small: "(facultatif)",
      hint3: "Ces options sont au choix : vous pouvez n'en prendre aucune, une seule ou toutes.",
      voiceTitle: "Message vocal",
      voiceSmall: "· 15 secondes maximum",
      voiceNote: "Dites quelques mots de votre voix.",
      voiceDel: "Supprimer",
      recIdle: "Enregistrer",
      recStop: "Arrêter",
      recWorking: "Enregistrement… {s} s / 15 s",
      recSaved: "Message vocal enregistré !",
      recTooShort: "Enregistrement trop court ou trop long. Réessayez.",
      recDenied: "Micro non autorisé. Autorisez le micro ou continuez sans message vocal.",
      recUnsupported: "Votre navigateur ne permet pas l'enregistrement vocal. Vous pouvez continuer sans.",
      recImpossible: "Enregistrement impossible sur ce navigateur.",
      groupTitle: "Carte à plusieurs",
      groupDesc: "Plusieurs personnes ajoutent chacune leur message, à tour de rôle. Vous partagez un lien pour signer, puis le lien final au destinataire.",
      step4: "Choisissez une musique",
      hint4: "Une courte mélodie de Noël accompagnera votre carte à l'ouverture. Cliquez sur Écouter pour l'entendre avant d'envoyer.",
      music_none: "Sans musique",
      musicdesc_none: "Une carte silencieuse",
      music_vent: "Vive le Vent",
      musicdesc_vent: "Mélodie joyeuse et rythmée",
      music_sapin: "Mon Beau Sapin",
      musicdesc_sapin: "Douce et traditionnelle",
      music_douce: "Douce Nuit",
      musicdesc_douce: "Calme et apaisante",
      music_joyeux: "Un joyeux Noël",
      musicdesc_joyeux: "Festive et entraînante",
      music_anges: "Les Anges dans nos campagnes",
      musicdesc_anges: "Le célèbre Gloria",
      music_ne: "Il est né le divin enfant",
      musicdesc_ne: "Douce et joyeuse",
      music_rois: "La Marche des Rois",
      musicdesc_rois: "Solennelle et majestueuse",
      play: "Écouter",
      stop: "Arrêter",
      genBtn: "Créer ma carte et mon lien",
      genPhoto: "Envoi de la photo…",
      genVoice: "Envoi du message vocal…",
      genGroup: "Création de la carte à plusieurs…",
      copy: "Copier",
      openCard: "Voir ma carte",
      openPage: "Ouvrir",
      email: "E-mail",
      qrCode: "QR code",
      opens: "Ouvertures",
      resTitleSingle: "Votre lien est prêt !",
      resIntroSingle: "Envoyez ce lien à <strong>{to}</strong>. En l'ouvrant, il découvrira sa carte surprise.",
      resTitleGroup: "Votre carte à plusieurs est prête !",
      resIntroGroup: "Partagez le premier lien avec les personnes qui doivent signer la carte. Quand tout le monde a signé, envoyez le second lien au destinataire.",
      resIntroGroupTo: "Partagez le premier lien avec les personnes qui doivent signer la carte pour <strong>{to}</strong>. Quand tout le monde a signé, envoyez le second lien au destinataire.",
      resLab1: "1. Lien à envoyer à vos proches pour qu'ils signent la carte :",
      resLab2: "2. Quand tout le monde a signé, envoyez ce lien au destinataire :",
      groupNote: "La carte finale contient votre message et ceux de tous vos proches.",
      qrCaption: "Scannez ce code avec l'appareil photo d'un téléphone pour ouvrir la carte.",
      pvLabel: "Aperçu en direct",
      pvTo: "À …",
      pvMsg: "Votre message apparaîtra ici…",
      pvVoice: "Message vocal inclus",
      dlPreviewBtn: "Télécharger cette carte",
      menuBtn: "Personnaliser",
      menuTitle: "Personnaliser ma carte",
      menuHint: "Touchez une étape pour y aller directement.",
      drOptions: "Options",
      drCreateHint: "Créer le lien de la carte",
      drEmpty: "Message vide",
      drNone: "Aucune",
      sceneKicker: "Un message surprise vous attend",
      forLabel: "Pour",
      you: "vous",
      cardTo: "À {to}",
      cardFrom: "Avec affection,",
      sceneFrom: "<strong>{who}</strong> vous a envoyé",
      sceneFromPlural: "<strong>{who}</strong> vous ont envoyé",
      sceneYouGot: "Vous avez reçu",
      sceneCardTail: " une carte de vœux",
      sceneWait: "<br>Elle n'attend plus que vous !",
      sceneAnd: " et ",
      sceneOneLoved: "un proche",
      sceneNLoved: "{n} proches",
      sceneAnonOne: "Un proche",
      sceneAnonMany: "{n} proches",
      openCardBtn: "Ouvrir ma carte",
      replayBtn: "Rouvrir le cadeau",
      dlCardBtn: "Télécharger ma carte",
      createMine: "Créer ma carte",
      afterA: "Vous avez aimé ?",
      afterLink: "À votre tour d'envoyer un message surprise",
      errorTitle: "Oups…",
      errorP: "Ce lien de carte est incomplet ou abîmé. Demandez à l'expéditeur de vous renvoyer son lien.",
      groupHead: "Les messages de vos proches",
      voiceAria: "Message vocal de l'expéditeur",
      signKicker: "Carte à plusieurs",
      signTitle: "Ajoutez votre message",
      signSubFromTo: "<strong>{from}</strong> vous invite à ajouter votre message à cette carte pour <strong>{to}</strong>.",
      signSubFrom: "<strong>{from}</strong> vous invite à ajouter votre message à cette carte.",
      signSubTo: "Vous êtes invité à ajouter votre message à cette carte pour <strong>{to}</strong>.",
      signSubPlain: "Vous êtes invité à ajouter votre message à cette carte.",
      signFormTitle: "Votre message",
      signHint: "Votre prénom et votre message rejoindront la carte.",
      signNameLabel: "Votre prénom",
      signNamePh: "Votre prénom",
      signMsgLabel: "Votre message",
      signMsgPh: "Écrivez votre message…",
      signBtn: "Signer la carte",
      signBusy: "Envoi…",
      signNeedName: "Écrivez votre prénom.",
      signNeedMsg: "Écrivez votre message.",
      signThanks: "Merci {name} ! Votre message est ajouté.",
      signFail: "L'envoi a échoué. Vérifiez votre connexion et réessayez.",
      signOkTitle: "Merci, votre message est ajouté !",
      signOkP: "La carte complète s'affiche avec votre message. L'organisateur enverra ensuite le lien final au destinataire.",
      signViewBtn: "Voir la carte complète",
      signAddBtn: "Ajouter un autre message",
      signErrP: "Cette carte à plusieurs n'existe pas ou le lien est abîmé. Demandez à l'organisateur de vous renvoyer son lien.",
      statsKicker: "Suivi de ma carte",
      statsH1: "Votre carte a été ouverte",
      statsTimeOne: "fois",
      statsTimes: "fois",
      statsNote: "Le compteur augmente quand le destinataire clique sur « Ouvrir ma carte ». Rechargez cette page pour voir le nombre à jour.",
      statsErrP: "Ce suivi n'existe pas ou le lien est abîmé.",
      footer: "Ma Carte de Vœux · Vos vœux voyagent dans le lien. Seuls les fichiers choisis (photo, message vocal) et les cartes à plusieurs sont stockés pour s'afficher.",
      close: "Fermer",
      musicOn: "Couper la musique",
      musicOff: "Écouter la musique",
      tNeedInput: "Écrivez au moins votre message ou le prénom.",
      tNeedPhoto: "Ajoutez d'abord votre photo.",
      tPhotoPrep: "Préparation de la photo…",
      tPhotoAdded: "Photo ajoutée ! Choisissez l'ambiance et écrivez vos vœux.",
      tPhotoBad: "Photo non reconnue. Essayez une autre image (JPEG ou PNG).",
      tPhotoFail: "L'envoi de la photo a échoué. Vérifiez votre connexion et réessayez.",
      tVoiceFail: "L'envoi du message vocal a échoué. Vérifiez votre connexion et réessayez.",
      tLinkFail: "Impossible de créer le lien. Réessayez.",
      tLinkReady: "Votre lien est prêt !",
      tGroupFail: "La création de la carte à plusieurs a échoué. Réessayez.",
      tGroupReady: "Votre carte à plusieurs est prête !",
      tCopyLink: "Lien copié ! Collez-le dans WhatsApp, SMS ou e-mail.",
      tCopySign: "Lien pour les proches copié !",
      tCopyFinal: "Lien final copié !",
      tCopyCard: "Lien de la carte copié !",
      tCopySelect: "Sélectionnez le lien puis copiez-le.",
      someone: "Quelqu'un",
      shareSingle: "{to} vous a envoyé une carte de vœux !\nOuvrez-la ici : {link}",
      shareSingleNoTo: "Vous avez un message surprise !\nOuvrez-le ici : {link}",
      shareSubject: "{to} — Une carte de vœux pour vous",
      shareSubjectNoTo: "Une carte de vœux pour vous",
      inviteTextTo: "{from} vous invite à signer une carte de vœux pour {to}.\nAjoutez votre message ici : {link}",
      inviteText: "{from} vous invite à signer une carte de vœux.\nAjoutez votre message ici : {link}",
      inviteSubject: "Signez une carte de vœux",
      finalText: "{to} : une carte de vœux signée par plusieurs proches vous attend !\nOuvrez-la ici : {link}",
      finalTextNoTo: "Une carte de vœux signée par plusieurs proches vous attend !\nOuvrez-la ici : {link}",
      docReceived: "{to}vous a envoyé une carte de vœux",
      docSign: "Signez la carte",
      docStats: "Suivi de ma carte",
      qrUnavailable: "QR code indisponible sur ce navigateur.",
      qrTooLong: "Lien trop long pour un QR code.",
      qrFail: "Impossible de créer le QR code.",
      dlNone: "Aucune carte à télécharger.",
      dlPrep: "Préparation de l'image…",
      dlFail: "Le téléchargement a échoué. Réessayez.",
      dlDone: "Image de votre carte téléchargée !",
      dlVoice: "Message vocal inclus",
      dlGroupHead: "Les messages de vos proches",
      dlFooter: "Ma Carte de Vœux",
      tplTitle: "x"
    },
    en: {
      metaDesc: "Create a Christmas or New Year greeting card with the picture and message you like, then share it with a link.",
      docTitle: "My Greeting Card — Christmas & New Year",
      brandSub: "Christmas & New Year",
      kicker: "A surprise message in one link",
      heroTitle: "Send wishes that <em>bring joy</em> to open",
      heroP: "Pick a Christmas or New Year picture, write your message freely, then share the link. The person you send it to will discover the card with one click.",
      step1: "Choose a picture",
      hint1: "Eight preset designs: five for Christmas, three for New Year. Or choose “My photo” to use a picture from your phone.",
      themeNoel: "Christmas mood",
      themeNouvelan: "New Year mood",
      themeShortNoel: "Christmas",
      themeShortNouvelan: "New Year",
      changePhoto: "Change photo",
      addPhoto: "Add my photo",
      addPhotoSub: "from your phone",
      myPhoto: "My photo",
      customAria: "Use my photo from my phone",
      img_sapin: "Magic Christmas tree",
      img_village: "Snowy village",
      img_dessin: "Cartoon Christmas",
      img_bonhomme: "Snowman",
      img_cadeaux: "Christmas gifts",
      img_feux: "Fireworks",
      img_ville: "Festive city",
      img_champagne: "Champagne & confetti",
      imgAlt: "Greeting card — {name}",
      imgAltPhoto: "Photo on the greeting card",
      step2: "Write your wishes",
      toLabel: "For whom?",
      toSmall: "(recipient's first name)",
      toPh: "Alex",
      msgLabel: "Your message",
      msgSmall: "(unlimited, line breaks allowed)",
      msgPh: "Write your warmest wishes here…",
      fromLabel: "From",
      fromSmall: "(your first name)",
      fromPh: "Your first name",
      msgCountOne: "1 character — no limit",
      msgCount: "{n} characters — no limit",
      msgWarnLong: "Very long message: the link will be very long.",
      chipIdeas: "Ideas:",
      chipLabel: "Suggestion {n}",
      chipRefresh: "New ideas",
      chipLoading: "Finding ideas…",
      step3: "Add a personal touch",
      step3small: "(optional)",
      hint3: "These options are optional: pick none, one or all of them.",
      voiceTitle: "Voice message",
      voiceSmall: "· 15 seconds max",
      voiceNote: "Say a few words in your own voice.",
      voiceDel: "Delete",
      recIdle: "Record",
      recStop: "Stop",
      recWorking: "Recording… {s} s / 15 s",
      recSaved: "Voice message recorded!",
      recTooShort: "Recording too short or too long. Try again.",
      recDenied: "Microphone not allowed. Allow the microphone or continue without a voice message.",
      recUnsupported: "Your browser cannot record voice. You can continue without it.",
      recImpossible: "Recording is not possible in this browser.",
      groupTitle: "Group card",
      groupDesc: "Several people each add their message, one after another. You share a link to sign, then the final link to the recipient.",
      step4: "Choose a music",
      hint4: "A short Christmas melody will play when your card opens. Click Listen to hear it before sending.",
      music_none: "No music",
      musicdesc_none: "A silent card",
      music_vent: "Jingle Bells",
      musicdesc_vent: "Joyful and lively tune",
      music_sapin: "O Christmas Tree",
      musicdesc_sapin: "Soft and traditional",
      music_douce: "Silent Night",
      musicdesc_douce: "Calm and soothing",
      music_joyeux: "We Wish You a Merry Christmas",
      musicdesc_joyeux: "Festive and cheerful",
      music_anges: "Angels We Have Heard on High",
      musicdesc_anges: "The famous Gloria",
      music_ne: "He Is Born",
      musicdesc_ne: "Soft and joyful",
      music_rois: "March of the Kings",
      musicdesc_rois: "Majestic and stately",
      play: "Listen",
      stop: "Stop",
      genBtn: "Create my card and link",
      genPhoto: "Sending photo…",
      genVoice: "Sending voice message…",
      genGroup: "Creating the group card…",
      copy: "Copy",
      openCard: "See my card",
      openPage: "Open",
      email: "E-mail",
      qrCode: "QR code",
      opens: "Opens",
      resTitleSingle: "Your link is ready!",
      resIntroSingle: "Send this link to <strong>{to}</strong>. When they open it, they will discover their surprise card.",
      resTitleGroup: "Your group card is ready!",
      resIntroGroup: "Share the first link with the people who should sign the card. When everyone has signed, send the second link to the recipient.",
      resIntroGroupTo: "Share the first link with the people who should sign the card for <strong>{to}</strong>. When everyone has signed, send the second link to the recipient.",
      resLab1: "1. Link to send to your loved ones so they sign the card:",
      resLab2: "2. When everyone has signed, send this link to the recipient:",
      groupNote: "The final card holds your message and the messages of all your loved ones.",
      qrCaption: "Scan this code with a phone camera to open the card.",
      pvLabel: "Live preview",
      pvTo: "To …",
      pvMsg: "Your message will appear here…",
      pvVoice: "Voice message included",
      dlPreviewBtn: "Download this card",
      menuBtn: "Customise",
      menuTitle: "Customise my card",
      menuHint: "Tap a step to go straight to it.",
      drOptions: "Options",
      drCreateHint: "Create the card link",
      drEmpty: "Empty message",
      drNone: "None",
      sceneKicker: "A surprise message is waiting for you",
      forLabel: "For",
      you: "you",
      cardTo: "To {to}",
      cardFrom: "With love,",
      sceneFrom: "<strong>{who}</strong> sent you",
      sceneFromPlural: "<strong>{who}</strong> sent you",
      sceneYouGot: "You received",
      sceneCardTail: " a greeting card",
      sceneWait: "<br>It is waiting just for you!",
      sceneAnd: " and ",
      sceneOneLoved: "a loved one",
      sceneNLoved: "{n} loved ones",
      sceneAnonOne: "A loved one",
      sceneAnonMany: "{n} loved ones",
      openCardBtn: "Open my card",
      replayBtn: "Reopen the gift",
      dlCardBtn: "Download my card",
      createMine: "Create my card",
      afterA: "Did you like it?",
      afterLink: "Now send your own surprise message",
      errorTitle: "Oops…",
      errorP: "This card link is incomplete or damaged. Ask the sender to send the link again.",
      groupHead: "Messages from your loved ones",
      voiceAria: "Voice message from the sender",
      signKicker: "Group card",
      signTitle: "Add your message",
      signSubFromTo: "<strong>{from}</strong> invites you to add your message to this card for <strong>{to}</strong>.",
      signSubFrom: "<strong>{from}</strong> invites you to add your message to this card.",
      signSubTo: "You are invited to add your message to this card for <strong>{to}</strong>.",
      signSubPlain: "You are invited to add your message to this card.",
      signFormTitle: "Your message",
      signHint: "Your first name and message will be added to the card.",
      signNameLabel: "Your first name",
      signNamePh: "Your first name",
      signMsgLabel: "Your message",
      signMsgPh: "Write your message…",
      signBtn: "Sign the card",
      signBusy: "Sending…",
      signNeedName: "Write your first name.",
      signNeedMsg: "Write your message.",
      signThanks: "Thank you {name}! Your message is added.",
      signFail: "Sending failed. Check your connection and try again.",
      signOkTitle: "Thank you, your message is added!",
      signOkP: "The full card now shows your message. The organiser will then send the final link to the recipient.",
      signViewBtn: "See the full card",
      signAddBtn: "Add another message",
      signErrP: "This group card does not exist or the link is damaged. Ask the organiser to send the link again.",
      statsKicker: "My card opens",
      statsH1: "Your card has been opened",
      statsTimeOne: "time",
      statsTimes: "times",
      statsNote: "The counter goes up when the recipient clicks “Open my card”. Reload this page to see the latest number.",
      statsErrP: "This tracking page does not exist or the link is damaged.",
      footer: "My Greeting Card · Your wishes travel in the link. Only the chosen files (photo, voice message) and group cards are stored for display.",
      close: "Close",
      musicOn: "Turn music off",
      musicOff: "Play the music",
      tNeedInput: "Write at least your message or the first name.",
      tNeedPhoto: "Add your photo first.",
      tPhotoPrep: "Preparing the photo…",
      tPhotoAdded: "Photo added! Choose the mood and write your wishes.",
      tPhotoBad: "Photo not recognised. Try another image (JPEG or PNG).",
      tPhotoFail: "Sending the photo failed. Check your connection and try again.",
      tVoiceFail: "Sending the voice message failed. Check your connection and try again.",
      tLinkFail: "Could not create the link. Try again.",
      tLinkReady: "Your link is ready!",
      tGroupFail: "Creating the group card failed. Try again.",
      tGroupReady: "Your group card is ready!",
      tCopyLink: "Link copied! Paste it in WhatsApp, SMS or e-mail.",
      tCopySign: "Link for your loved ones copied!",
      tCopyFinal: "Final link copied!",
      tCopyCard: "Card link copied!",
      tCopySelect: "Select the link and copy it.",
      someone: "Someone",
      shareSingle: "{to} sent you a greeting card!\nOpen it here: {link}",
      shareSingleNoTo: "You have a surprise message!\nOpen it here: {link}",
      shareSubject: "{to} — A greeting card for you",
      shareSubjectNoTo: "A greeting card for you",
      inviteTextTo: "{from} invites you to sign a greeting card for {to}.\nAdd your message here: {link}",
      inviteText: "{from} invites you to sign a greeting card.\nAdd your message here: {link}",
      inviteSubject: "Sign a greeting card",
      finalText: "{to}: a greeting card signed by several loved ones is waiting for you!\nOpen it here: {link}",
      finalTextNoTo: "A greeting card signed by several loved ones is waiting for you!\nOpen it here: {link}",
      docReceived: "{to}you received a greeting card",
      docSign: "Sign the card",
      docStats: "My card opens",
      qrUnavailable: "QR code not available on this browser.",
      qrTooLong: "Link too long for a QR code.",
      qrFail: "Could not create the QR code.",
      dlNone: "No card to download.",
      dlPrep: "Preparing the image…",
      dlFail: "The download failed. Try again.",
      dlDone: "Your card image is downloaded!",
      dlVoice: "Voice message included",
      dlGroupHead: "Messages from your loved ones",
      dlFooter: "My Greeting Card",
      tplTitle: "x"
    }
  };

  var LANG = (function(){
    try {
      var s = localStorage.getItem('cv_lang');
      if (s === 'fr' || s === 'en') return s;
    } catch(e){}
    var nav = (navigator.language || 'fr').toLowerCase();
    return nav.indexOf('en') === 0 ? 'en' : 'fr';
  })();

  function t(key, vars){
    var s = (I18N[LANG] && I18N[LANG][key]);
    if (s === undefined) s = I18N.fr[key];
    if (s === undefined) s = key;
    if (vars) {
      s = String(s).replace(/\{(\w+)\}/g, function(_, n){ return vars[n] !== undefined ? vars[n] : ''; });
    }
    return String(s);
  }
  function setLang(l){
    if (l !== 'fr' && l !== 'en') return;
    if (l === LANG) return;
    LANG = l;
    try { localStorage.setItem('cv_lang', l); } catch(e){}
    location.reload();
  }
  function ic(name, cls){
    return '<svg class="ico' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  }
  function applyLang(){
    document.documentElement.lang = LANG;
    document.title = t('docTitle');
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t('metaDesc'));
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function(el){ el.textContent = t(el.getAttribute('data-i18n')); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-html]'), function(el){ el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-ph]'), function(el){ el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    Array.prototype.forEach.call(document.querySelectorAll('.lang-switch button[data-lang]'), function(b){ b.classList.toggle('on', b.getAttribute('data-lang') === LANG); });
  }
  function mountLangSwitch(){
    Array.prototype.forEach.call(document.querySelectorAll('.lang-switch button[data-lang]'), function(b){
      b.addEventListener('click', function(){ setLang(b.getAttribute('data-lang')); });
    });
  }
  function floatingLangSwitch(){
    var box = document.createElement('div');
    box.className = 'lang-switch floating';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Langue / Language');
    box.style.cssText = 'position:fixed; top:14px; right:14px; z-index:46; box-shadow:0 8px 22px rgba(0,0,0,.35)';
    box.innerHTML = '<button type="button" data-lang="fr"' + (LANG === 'fr' ? ' class="on"' : '') + '>FR</button>' +
      '<button type="button" data-lang="en"' + (LANG === 'en' ? ' class="on"' : '') + '>EN</button>';
    Array.prototype.forEach.call(box.querySelectorAll('button[data-lang]'), function(b){
      b.addEventListener('click', function(){ setLang(b.getAttribute('data-lang')); });
    });
    document.body.appendChild(box);
  }

  /* ================= visuels prédéfinis ================= */
  var IMAGES = [
    { id:'sapin',     theme:'noel',     src:'assets/noel-sapin.jpg' },
    { id:'village',   theme:'noel',     src:'assets/noel-village.jpg' },
    { id:'dessin',    theme:'noel',     src:'assets/noel-dessin.jpg' },
    { id:'bonhomme',  theme:'noel',     src:'assets/noel-bonhomme.svg' },
    { id:'cadeaux',   theme:'noel',     src:'assets/noel-cadeaux.svg' },
    { id:'feux',      theme:'nouvelan', src:'assets/nouvelan-feux.svg' },
    { id:'ville',     theme:'nouvelan', src:'assets/nouvelan-ville.jpg' },
    { id:'champagne', theme:'nouvelan', src:'assets/nouvelan-champagne.svg' }
  ];
  var THEMES = {
    noel:     { labelKey:'themeShortNoel',     titleKey:'xmasTitle',    icon:'tree' },
    nouvelan: { labelKey:'themeShortNouvelan', titleKey:'newyearTitle', icon:'sparkles' }
  };
  I18N.fr.xmasTitle = "Joyeux Noël !";
  I18N.fr.newyearTitle = "Bonne Année !";
  I18N.en.xmasTitle = "Merry Christmas!";
  I18N.en.newyearTitle = "Happy New Year!";

  function imgName(img){ return t('img_' + img.id); }
  function themeOf(key){ return THEMES[key] || THEMES.noel; }
  function themeLabel(key){ return t(themeOf(key).labelKey); }
  function themeTitle(key){ return t(themeOf(key).titleKey); }

  /* ================= musiques (courtes mélodies jouées par le site) ================= */
  var MUSIC = {
    none:  { icon:'mute',    notes:'' },
    vent:  { icon:'bell',    beat:0.34, bell:true,
             notes:'E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:0.5 E4:4 F4:1 F4:1 F4:1.5 F4:0.5 F4:1 E4:1 E4:1 E4:0.5 E4:0.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2 R:1' },
    sapin: { icon:'tree',    beat:0.42,
             notes:'G3:1 C4:1.5 C4:0.5 C4:0.5 C4:0.5 D4:1 E4:2 E4:0.5 E4:0.5 D4:1 C4:1 D4:1 E4:2 D4:1 C4:1 C4:1 D4:1 E4:2 D4:1 C4:1 C4:2 R:1' },
    douce: { icon:'moon',    beat:0.5,
             notes:'G4:1.5 A4:0.5 G4:1 E4:3 G4:1.5 A4:0.5 G4:1 E4:3 D5:1.5 D5:0.5 B4:1 C5:3 C5:1.5 C5:0.5 G4:1 A4:3 A4:1.5 A4:0.5 C5:1 B4:3 G4:1.5 A4:0.5 G4:1 E4:3 A4:1.5 A4:0.5 C5:1 B4:3 G4:1.5 A4:0.5 G4:1 E4:3 R:1' },
    joyeux:{ icon:'star',    beat:0.4, bell:true,
             notes:'D4:1 G4:1 G4:1 A4:1 G4:1 F#4:1 E4:2 D4:1 G4:1 G4:1 A4:1 G4:1 F#4:1 E4:2 D4:1 G4:1 G4:1 A4:1 G4:1 F#4:1 E4:1 G4:1 G4:1 F#4:1 E4:1 D4:1 D4:1 G4:1 G4:1 A4:1 G4:1 F#4:1 E4:3 R:1' },
    anges: { icon:'sparkles', beat:0.36, bell:true,
             notes:'G4:1 G4:1 A4:1 B4:1 B4:1 A4:1 G4:2 D4:1 G4:1 A4:1 B4:1 C5:1 B4:1 A4:2 B4:1 B4:1 A4:1 G4:1 A4:1 G4:1 F#4:2 G4:1 G4:1 A4:1 B4:1 B4:1 A4:1 G4:2 B4:1 A4:1 G4:1.5 A4:0.5 B4:1 A4:1 G4:3 R:1' },
    ne:    { icon:'heart',   beat:0.38, bell:true,
             notes:'D4:1 D4:1 E4:1 D4:1 B3:1 D4:1 G4:2 G4:1 F#4:1 E4:1 D4:1 E4:1 F#4:1 G4:2 D4:1 D4:1 E4:1 D4:1 B3:1 D4:1 G4:1.5 F#4:0.5 E4:1 D4:1 C4:1 B3:1 A3:1 B3:1 G3:3 R:1' },
    rois:  { icon:'crown',   beat:0.42,
             notes:'D4:2 D4:1 E4:1 F4:2 E4:1 D4:1 C#4:2 D4:2 A3:2 D4:1 E4:1 F4:2 G4:1 F4:1 E4:2 D4:2 D4:1 C#4:1 D4:2 E4:1 F4:1 G4:2 F4:1 E4:1 D4:4 R:1' }
  };
  var MUSIC_ORDER = ['none','vent','sapin','douce','joyeux','anges','ne','rois'];
  function musicLabel(id){ return t('music_' + id); }
  function musicDesc(id){ return t('musicdesc_' + id); }

  /* ================= idées de messages ================= */
  var TEMPLATES = {
    fr: {
      noel: [
        "En cette fête de Noël, je te souhaite de tout cœur une merveilleuse journée, entouré(e) de ceux que tu aimes. Que tous tes vœux se réalisent !",
        "Que la magie de Noël apporte joie, santé et bonheur dans ta maison. Passe de belles fêtes !",
        "Noël est le moment parfait pour dire merci d'être là. Je te souhaite un Joyeux Noël plein de douceur et de rires.",
        "Que la chaleur de Noël réchauffe ton cœur et que chaque cadeau t'apporte un peu de bonheur. Joyeux Noël !",
        "Un petit mot pour te dire combien ta présence compte pour moi. Je te souhaite un Noël chaleureux, plein de rires et de tendresse.",
        "Que cette nuit de Noël t'apporte la paix, la joie et tout l'amour que tu mérites. Passe une merveilleuse fête !",
        "Sous le sapin, il y a des cadeaux ; dans mon cœur, il y a toute mon amitié pour toi. Joyeux Noël !",
        "Je te souhaite un Noël simple et vrai, près de ceux qui t'aiment. Que la nouvelle année qui arrive soit douce et généreuse."
      ],
      nouvelan: [
        "Je te souhaite une merveilleuse année, pleine de joie, de réussite et de beaux moments. Bonne année !",
        "Que cette nouvelle année t'apporte tout ce que tu désires : santé, bonheur et réussite. Meilleurs vœux !",
        "On laisse derrière nous tout ce qui pèse et on garde le meilleur. Je te souhaite une année lumineuse et pleine de surprises.",
        "Merci d'être une si belle personne. Que cette nouvelle année te réserve mille bonheurs. Bonne année !",
        "Nouvelle année, nouveau départ : je te souhaite du courage, de la joie et de belles rencontres tout au long de l'année.",
        "Que chaque mois de cette année t'apporte une raison de sourire. Bonne et heureuse année !",
        "Je lève mon verre à ta santé et à tous tes projets. Que cette année soit la tienne !",
        "Une année se termine, une autre commence, et je tenais à être parmi les premiers à te souhaiter une très belle année."
      ]
    },
    en: {
      noel: [
        "This Christmas, I wish you with all my heart a wonderful day surrounded by the people you love. May all your wishes come true!",
        "May the magic of Christmas bring joy, health and happiness into your home. Have a lovely holiday!",
        "Christmas is the perfect time to say thank you for being there. I wish you a Merry Christmas full of warmth and laughter.",
        "May the warmth of Christmas fill your heart and every gift bring you a little happiness. Merry Christmas!",
        "A little note to tell you how much you matter to me. I wish you a warm Christmas full of laughter and tenderness.",
        "May this Christmas night bring you peace, joy and all the love you deserve. Have a wonderful holiday!",
        "Under the tree there are gifts; in my heart there is all my friendship for you. Merry Christmas!",
        "I wish you a simple, true Christmas close to the people who love you. May the coming year be gentle and generous."
      ],
      nouvelan: [
        "I wish you a wonderful year, full of joy, success and beautiful moments. Happy New Year!",
        "May this new year bring you everything you wish for: health, happiness and success. Best wishes!",
        "We leave behind what weighs us down and keep the best. I wish you a bright year full of surprises.",
        "Thank you for being such a wonderful person. May this new year bring you a thousand joys. Happy New Year!",
        "New year, new start: I wish you courage, joy and lovely encounters all year long.",
        "May every month of this year give you a reason to smile. Happy New Year!",
        "I raise a glass to your health and to all your plans. May this year be yours!",
        "One year ends, another begins, and I wanted to be among the first to wish you a very happy new year."
      ]
    }
  };

  var DEFAULT_IMG = IMAGES[0];
  var state = { imgId: DEFAULT_IMG.id, customTheme:'noel', photo:null, to:'', from:'', msg:'', music:'none', voice:null, group:false };
  var Rec = { mr:null, stream:null, chunks:[], timer:null, startedAt:0, mime:'' };
  var currentCard = null;

  function $(id){ return document.getElementById(id); }
  function chosenImage(){ return IMAGES.filter(function(i){ return i.id === state.imgId; })[0] || null; }
  function chosenThemeKey(){
    var img = chosenImage();
    if (img) return img.theme;
    return state.customTheme === 'nouvelan' ? 'nouvelan' : 'noel';
  }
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
        if (nextLoop < ctx.currentTime - 0.5) nextLoop = ctx.currentTime + 0.15;
        while (nextLoop < ctx.currentTime + 2.0) {
          scheduleLoop(nextLoop);
          nextLoop += total;
        }
        var cutoff = ctx.currentTime - 0.5;
        self.nodes = self.nodes.filter(function(x){ return x.end > cutoff; });
      }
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
      var o3 = ctx.createOscillator(); o3.type = 'sine'; o3.frequency.value = f / 2;
      var g3 = ctx.createGain(); g3.gain.value = 0.26;
      o1.connect(g); o2.connect(g2); g2.connect(g); o3.connect(g3); g3.connect(g); g.connect(this.master);
      var end = t + Math.max(0.3, dur * 1.9);
      o1.start(t); o2.start(t); o3.start(t);
      o1.stop(end); o2.stop(end); o3.stop(end);
      this.nodes.push({ o:o1, end:end }, { o:o2, end:end }, { o:o3, end:end });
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

  /* ================= effets sonores à l'ouverture du cadeau ================= */
  var Sfx = {
    open:function(){
      var ctx = Audio_.ensure();
      if (!ctx) return;
      try {
        var t0 = ctx.currentTime + 0.02;
        var len = Math.floor(ctx.sampleRate * 0.42);
        var buf = ctx.createBuffer(1, len, ctx.sampleRate);
        var d = buf.getChannelData(0);
        for (var i = 0; i < len; i++) {
          var p = i / len;
          var crackle = 0.4 + 0.6 * Math.abs(Math.sin(p * 74) * Math.sin(p * 23));
          d[i] = (Math.random() * 2 - 1) * Math.pow(1 - p, 1.4) * crackle;
        }
        var src = ctx.createBufferSource(); src.buffer = buf;
        var bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.1;
        bp.frequency.setValueAtTime(2600, t0);
        bp.frequency.exponentialRampToValueAtTime(900, t0 + 0.42);
        var g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.5, t0 + 0.03); g.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.42);
        src.connect(bp); bp.connect(g); g.connect(ctx.destination);
        src.start(t0); src.stop(t0 + 0.45);
        var freqs = [1318.5, 1568, 1760, 2093, 2637];
        for (var k = 0; k < 14; k++) {
          this.jingle(freqs[k % freqs.length], t0 + 0.36 + k * 0.052, 0.5 - k * 0.02);
        }
      } catch(e){}
    },
    jingle:function(f, t, vol){
      var ctx = Audio_.ctx;
      if (!ctx) return;
      var len = Math.floor(ctx.sampleRate * 0.16);
      var buf = ctx.createBuffer(1, len, ctx.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) { var p = i / len; d[i] = (Math.random() * 2 - 1) * Math.pow(1 - p, 2.2); }
      var src = ctx.createBufferSource(); src.buffer = buf;
      var hp = ctx.createBiquadFilter(); hp.type = 'bandpass'; hp.frequency.value = f; hp.Q.value = 6;
      var g = ctx.createGain(); g.gain.value = (vol || 0.4) * 0.5;
      src.connect(hp); hp.connect(g); g.connect(ctx.destination);
      src.start(t);
    }
  };

  function notifyMusicState(){
    var playing = Audio_.playing;
    Array.prototype.forEach.call(document.querySelectorAll('.play-btn'), function(b){
      var id = b.getAttribute('data-music-play');
      var on = playing === id;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.innerHTML = ic(on ? 'stop' : 'play') + '<span>' + escapeHtml(on ? t('stop') : t('play')) + '</span>';
    });
    var fab = $('musicFab');
    if (fab) {
      var onFab = !!playing;
      fab.setAttribute('data-playing', onFab ? '1' : '0');
      fab.innerHTML = ic(onFab ? 'sound' : 'mute');
      fab.title = onFab ? t('musicOn') : t('musicOff');
      fab.setAttribute('aria-label', onFab ? t('musicOn') : t('musicOff'));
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
      } catch(e){}
    }
    return 'p' + bytesToB64u(bytes);
  }
  async function decodeData(code){
    if (!code || code.length < 2) throw new Error('empty link');
    var kind = code.charAt(0);
    var bytes = b64uToBytes(code.slice(1));
    if (kind === 'z') {
      var ds = new DecompressionStream('deflate-raw');
      var w = ds.writable.getWriter();
      w.write(bytes); w.close();
      bytes = new Uint8Array(await new Response(ds.readable).arrayBuffer());
    } else if (kind !== 'p') {
      throw new Error('unknown format');
    }
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  /* ================= remplissage d'une carte ================= */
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
        alt: t('imgAltPhoto'),
        themeKey: themeKey,
        theme: themeOf(themeKey),
        label: themeLabel(themeKey),
        title: themeTitle(themeKey),
        fallback: DEFAULT_IMG.src,
        fallbackCaption: true
      };
    }
    var img = IMAGES.filter(function(i){ return i.id === data.imgId; })[0] || DEFAULT_IMG;
    return { src: img.src, alt: t('imgAlt', { name: imgName(img) }), themeKey: img.theme, theme: themeOf(img.theme), label: themeLabel(img.theme), title: themeTitle(img.theme), fallback: null };
  }

  function fillCard(prefix, data, localPhotoUrl, localVoice){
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
    $(prefix + 'Ribbon').innerHTML = ic(r.theme.icon) + '<span>' + escapeHtml(r.label) + '</span>';

    // animation sur l'image : neige qui tombe (Noël) ou étoiles qui scintillent (Nouvel An)
    var wrap = imgEl.parentNode;
    if (wrap && wrap.classList && wrap.classList.contains('imgwrap')) {
      var oldFx = wrap.querySelector('.fx');
      if (oldFx) oldFx.remove();
      if (prefix !== 'sg') {
        var spark = r.themeKey === 'nouvelan';
        var fx = document.createElement('div');
        fx.className = 'fx' + (spark ? ' spark' : '');
        fx.setAttribute('aria-hidden', 'true');
        var nDots = spark ? 12 : 15;
        for (var k = 0; k < nDots; k++) {
          var dot = document.createElement('i');
          var sz = (3 + Math.random() * 4).toFixed(1);
          dot.style.width = dot.style.height = sz + 'px';
          if (spark) {
            dot.style.left = (6 + Math.random() * 88).toFixed(1) + '%';
            dot.style.top = (8 + Math.random() * 70).toFixed(1) + '%';
            dot.style.animationDelay = (-Math.random() * 2.4).toFixed(2) + 's';
          } else {
            dot.style.left = (Math.random() * 100).toFixed(1) + '%';
            dot.style.animationDuration = (5 + Math.random() * 6).toFixed(1) + 's';
            dot.style.animationDelay = (-Math.random() * 10).toFixed(1) + 's';
            dot.style.setProperty('--d', ((Math.random() * 40) - 20).toFixed(0) + 'px');
          }
          fx.appendChild(dot);
        }
        wrap.appendChild(fx);
      }
    }

    var to = (data.to || '').trim();
    var from = (data.from || '').trim();
    var msg = (data.msg || '').trim();
    $(prefix + 'To').textContent = to ? t('cardTo', { to: to }) : t('pvTo');
    $(prefix + 'Title').textContent = r.title;

    var msgEl = $(prefix + 'Msg');
    if (prefix === 'pv') {
      msgEl.textContent = msg || t('pvMsg');
      msgEl.classList.toggle('placeholder', !msg);
    } else {
      msgEl.textContent = msg || r.title;
      msgEl.classList.remove('placeholder');
    }
    $(prefix + 'From').innerHTML = from ? escapeHtml(t('cardFrom')) + '<br><strong>' + escapeHtml(from) + '</strong>' : '';

    var mEl = $(prefix + 'Music');
    var track = MUSIC[data.music];
    if (mEl) {
      if (track && track.notes) {
        mEl.hidden = false;
        mEl.innerHTML = ic(track.icon) + '<span>' + escapeHtml(musicLabel(data.music)) + '</span>';
      } else {
        mEl.hidden = true;
        mEl.innerHTML = '';
      }
    }

    var voiceEl = $(prefix + 'Voice');
    var vAudio = $(prefix + 'VoiceAudio');
    if (voiceEl) {
      var vSrc = localVoice || (data.voice ? assetSrc(data.voice, 'voice') : null);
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
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'thumb' + (img.id === state.imgId ? ' selected' : '');
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', img.id === state.imgId ? 'true' : 'false');
      b.setAttribute('aria-label', imgName(img) + ' (' + themeLabel(img.theme) + ')');
      b.dataset.id = img.id;
      b.innerHTML = '<img src="' + img.src + '" alt="" loading="lazy">' +
        '<span class="tag ' + img.theme + '">' + ic(themeOf(img.theme).icon) + '<span>' + escapeHtml(themeLabel(img.theme)) + '</span></span>' +
        '<span class="name">' + escapeHtml(imgName(img)) + '</span>' +
        '<span class="check" aria-hidden="true">' + ic('check') + '</span>';
      b.addEventListener('click', function(){ selectImage(img.id); });
      gallery.appendChild(b);
    });

    var custom = document.createElement('button');
    custom.type = 'button';
    custom.className = 'thumb custom';
    custom.id = 'customTile';
    custom.dataset.id = 'custom';
    custom.setAttribute('role', 'radio');
    custom.setAttribute('aria-checked', 'false');
    custom.setAttribute('aria-label', t('customAria'));
    custom.addEventListener('click', function(){ $('photoInput').click(); });
    gallery.appendChild(custom);
    renderCustomTile();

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
        renderChips();
        renderPreview();
      });
    });

    $('to').addEventListener('input', function(e){ state.to = e.target.value; renderPreview(); onRecipientChanged(); });
    $('from').addEventListener('input', function(e){ state.from = e.target.value; renderPreview(); });
    $('msg').addEventListener('input', function(e){ state.msg = e.target.value; updateCount(); renderPreview(); });
    $('genBtn').addEventListener('click', generate);
    $('copyBtn').addEventListener('click', copyLink);
    $('copySignBtn').addEventListener('click', function(){ copyTextFrom($('signLinkInput'), t('tCopySign')); });
    $('copyFinalBtn').addEventListener('click', function(){ copyTextFrom($('finalLinkInput'), t('tCopyFinal')); });
    $('signCopyBtn').addEventListener('click', function(){ copyTextFrom($('signFinalInput'), t('tCopyCard')); });
    $('qrBtn').addEventListener('click', function(e){ e.preventDefault(); showQr($('linkInput').value, $('qrBox')); });
    $('finalQrBtn').addEventListener('click', function(e){ e.preventDefault(); showQr($('finalLinkInput').value, $('qrBox')); });
    $('dlPreviewBtn').addEventListener('click', previewDownload);
    $('openBtn').addEventListener('click', function(e){
      if (!this.getAttribute('href') || this.getAttribute('href') === '#') e.preventDefault();
    });

    initRecorder();
    $('groupChk').addEventListener('change', function(e){ state.group = !!e.target.checked; updateDrawerSubs(); });
    initDrawer();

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
        '<span class="tag noel">' + ic('camera') + '<span>' + escapeHtml(t('myPhoto')) + '</span></span>' +
        '<span class="nb">' + escapeHtml(t('myPhoto')) + '</span>' +
        '<span class="check" aria-hidden="true">' + ic('check') + '</span>';
    } else {
      tile.innerHTML = '<span class="plus">' + ic('camera') + '</span>' +
        '<span class="cta">' + escapeHtml(t('addPhoto')) + '</span>' +
        '<span class="cta" style="opacity:.65;font-size:.68rem">' + escapeHtml(t('addPhotoSub')) + '</span>' +
        '<span class="check" aria-hidden="true">' + ic('check') + '</span>';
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
    if (!/^image\//.test(file.type || '')) { toast(t('tPhotoBad')); return; }
    toast(t('tPhotoPrep'));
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
      toast(t('tPhotoAdded'));
      var tg = $('themeToggle');
      if (tg && tg.scrollIntoView) tg.scrollIntoView({ behavior:'smooth', block:'nearest' });
    } catch(e){
      toast(t('tPhotoBad'));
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

  /* ================= idées de messages (IA + secours local) ================= */
  var IDEA = { key:'', list:[], poolOffset:4, loading:false, ai:false, aiOff:false, tried:{}, seen:[], who:'', pending:false };
  var whoTimer = null;

  function ideaPool(){
    return (TEMPLATES[LANG] && TEMPLATES[LANG][chosenThemeKey()]) || TEMPLATES.fr.noel;
  }
  function rememberIdeas(list){
    for (var i = 0; i < list.length; i++) {
      if (IDEA.seen.indexOf(list[i]) === -1) IDEA.seen.push(list[i]);
    }
    if (IDEA.seen.length > 24) IDEA.seen = IDEA.seen.slice(-24);
  }
  function rotateIdeas(){
    var pool = ideaPool();
    var out = [];
    for (var i = 0; i < 4 && i < pool.length; i++) out.push(pool[(IDEA.poolOffset + i) % pool.length]);
    IDEA.poolOffset = (IDEA.poolOffset + 4) % pool.length;
    IDEA.list = out;
    rememberIdeas(out);
  }
  function useIdea(txt){
    var ta = $('msg');
    var cur = ta.value;
    ta.value = cur.trim() ? (cur.replace(/\s+$/, '') + '\n\n' + txt) : txt;
    state.msg = ta.value;
    updateCount();
    renderPreview();
    ta.focus();
    ta.scrollTop = ta.scrollHeight;
  }

  function renderChips(){
    var box = $('chips');
    if (!box) return;
    var key = LANG + '|' + chosenThemeKey();
    if (IDEA.key !== key) {
      IDEA.key = key;
      IDEA.poolOffset = 4;
      IDEA.ai = false;
      IDEA.who = (state.to || '').trim().slice(0, 40);
      IDEA.list = ideaPool().slice(0, 4);
      rememberIdeas(IDEA.list);
      if (!IDEA.tried[key] && !IDEA.aiOff) fetchIdeas(false);
    }
    drawChips();
  }

  // Quand le prénom change, on redemande des idées qui le mentionnent.
  function onRecipientChanged(){
    clearTimeout(whoTimer);
    whoTimer = setTimeout(function(){
      var who = (state.to || '').trim().slice(0, 40);
      if (who === IDEA.who || !IDEA.key) return;
      IDEA.who = who;
      if (!IDEA.aiOff) fetchIdeas(false, true);
    }, 900);
  }

  function fetchIdeas(manual, force){
    if (IDEA.loading) { if (manual || force) IDEA.pending = true; return; }
    var key = IDEA.key;
    if (!manual && !force && IDEA.tried[key]) return;
    IDEA.tried[key] = true;
    IDEA.loading = true;
    drawChips();
    var payload = JSON.stringify({
      lang: LANG,
      theme: chosenThemeKey(),
      to: (state.to || '').trim().slice(0, 40),
      count: 4,
      avoid: IDEA.seen.slice(-12)
    });
    function finish(list, off){
      IDEA.loading = false;
      if (IDEA.key === key) {
        if (list && list.length) { IDEA.list = list.slice(0, 4); IDEA.ai = true; rememberIdeas(IDEA.list); }
        else { IDEA.ai = false; if (off) IDEA.aiOff = true; if (manual) rotateIdeas(); }
        drawChips();
      } else if (!IDEA.tried[IDEA.key] && !IDEA.aiOff) {
        fetchIdeas(false);
      }
      if (IDEA.pending) { IDEA.pending = false; fetchIdeas(false, true); }
    }
    fetch('api/ideas', { method:'POST', headers:{ 'Content-Type':'application/json' }, body: payload })
      .then(function(res){
        var ct = res.headers.get('content-type') || '';
        if (!res.ok || ct.indexOf('json') === -1) {
          if (res.status === 404 || res.status === 503) return { off:true };
          return {};
        }
        return res.json();
      })
      .then(function(data){
        var list = (data && Array.isArray(data.ideas)) ? data.ideas.filter(function(s){ return typeof s === 'string' && s.trim().length >= 20 && s.trim().length <= 500; }) : [];
        finish(list, !!(data && data.off));
      })
      .catch(function(){ finish(null, false); });
  }

  function ideaShort(txt, idx){
    var s = String(txt || '').replace(/\s+/g, ' ').trim();
    var max = 52;
    if (s.length > max) {
      s = s.slice(0, max);
      var sp = s.lastIndexOf(' ');
      if (sp > 24) s = s.slice(0, sp);
      s = s.replace(/[\s,;:.!?]+$/, '') + '…';
    }
    return s || t('chipLabel', { n: idx + 1 });
  }

  function drawChips(){
    var box = $('chips');
    if (!box) return;
    box.innerHTML = '';
    var title = document.createElement('span');
    title.style.cssText = 'font-size:.78rem;color:#aab2dd;align-self:center;margin-right:2px';
    title.textContent = t('chipIdeas');
    box.appendChild(title);
    IDEA.list.forEach(function(txt, idx){
      var c = document.createElement('button');
      c.type = 'button';
      c.className = 'chip';
      c.textContent = ideaShort(txt, idx);
      c.title = txt;
      c.setAttribute('aria-label', t('chipLabel', { n: idx + 1 }) + ' : ' + txt);
      c.addEventListener('click', function(){ useIdea(txt); });
      box.appendChild(c);
    });
    var more = document.createElement('button');
    more.type = 'button';
    more.className = 'chip chip-more' + (IDEA.loading ? ' loading' : '');
    more.disabled = IDEA.loading;
    more.innerHTML = ic('refresh', IDEA.loading ? 'spin' : '') + '<span>' + escapeHtml(t(IDEA.loading ? 'chipLoading' : 'chipRefresh')) + '</span>';
    more.addEventListener('click', function(){ fetchIdeas(true); });
    box.appendChild(more);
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
      pick.innerHTML = '<span class="m-ico" aria-hidden="true">' + ic(track.icon) + '</span><span class="m-txt"><strong>' + escapeHtml(musicLabel(id)) + '</strong><small>' + escapeHtml(musicDesc(id)) + '</small></span>';
      pick.addEventListener('click', function(){ selectMusic(id); });
      row.appendChild(pick);

      if (track.notes) {
        var pb = document.createElement('button');
        pb.type = 'button';
        pb.className = 'play-btn';
        pb.setAttribute('data-music-play', id);
        pb.setAttribute('aria-pressed', 'false');
        pb.innerHTML = ic('play') + '<span>' + escapeHtml(t('play')) + '</span>';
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
    $('msgInfo').textContent = n === 1 ? t('msgCountOne') : t('msgCount', { n: n });
    var len = 0;
    try { len = new TextEncoder().encode(JSON.stringify({ v:3, i:state.imgId, t:state.to, f:state.from, m:state.msg })).length; } catch(e){}
    $('msgWarn').textContent = len > 60000 ? t('msgWarnLong') : '';
  }

  function renderPreview(){
    var data = { imgId:state.imgId, theme:state.customTheme, to:state.to, from:state.from, msg:state.msg, music:state.music, photo: state.photo ? 'local' : null };
    fillCard('pv', data, state.photo ? state.photo.dataUrl : null, state.voice ? state.voice.url : null);
    updateVoiceUI();
    updateDrawerSubs();
  }

  function toast(msg){
    var el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function(){ el.classList.remove('show'); }, 2600);
  }

  function copyLink(){ copyTextFrom($('linkInput'), t('tCopyLink')); }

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
      input.select(); toast(t('tCopySelect'));
    }
  }

  function setShare(wa, sms, subject, text){
    wa.href = 'https://wa.me/?text=' + encodeURIComponent(text);
    sms.href = 'sms:?&body=' + encodeURIComponent(text);
    var mail = document.getElementById(wa.id.replace('WaBtn', 'MailBtn'));
    if (mail) mail.href = 'mailto:?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
  }

  function showGroupResult(gid, to, from, base){
    var signLink = base + '#s=' + gid;
    var finalLink = base + '#g=' + gid;
    $('resultTitle').textContent = t('resTitleGroup');
    $('resultIntro').innerHTML = to ? t('resIntroGroupTo', { to: escapeHtml(to) }) : t('resIntroGroup');
    $('singleBlock').hidden = true;
    $('groupBlock').hidden = false;
    $('signLinkInput').value = signLink;
    $('finalLinkInput').value = finalLink;
    $('signOpenBtn').href = signLink;
    $('finalOpenBtn').href = finalLink;
    var inviter = from || t('someone');
    var inviteText = to ? t('inviteTextTo', { from: inviter, to: to, link: signLink }) : t('inviteText', { from: inviter, link: signLink });
    setShare($('signWaBtn'), $('signSmsBtn'), t('inviteSubject'), inviteText);
    var finalText = to ? t('finalText', { to: to, link: finalLink }) : t('finalTextNoTo', { link: finalLink });
    $('finalWaBtn').href = 'https://wa.me/?text=' + encodeURIComponent(finalText);
    $('gStatsLink').href = base + '#t=' + gid;
    $('qrBox').hidden = true;
    Audio_.stop();
    $('result').hidden = false;
    $('result').scrollIntoView({ behavior:'smooth', block:'nearest' });
    toast(t('tGroupReady'));
  }

  async function generate(){
    var to = $('to').value.trim();
    var from = $('from').value.trim();
    var msg = $('msg').value.trim();
    if (!msg && !to) {
      toast(t('tNeedInput'));
      $('msg').focus();
      return;
    }
    var btn = $('genBtn');
    var oldHTML = btn.innerHTML;
    function busy(txt){ btn.disabled = true; btn.innerHTML = ic('refresh') + '<span>' + escapeHtml(txt) + '</span>'; }
    function idle(){ btn.disabled = false; btn.innerHTML = oldHTML; }

    if (state.imgId === 'custom' && !state.photo) { toast(t('tNeedPhoto')); $('photoInput').click(); return; }

    var photoId = null, voiceId = null;
    if (state.imgId === 'custom') {
      busy(t('genPhoto'));
      try { photoId = await uploadPhoto(state.photo.blob); }
      catch(e){ idle(); toast(t('tPhotoFail')); return; }
    }
    if (state.voice) {
      busy(t('genVoice'));
      try { voiceId = await uploadVoice(state.voice.blob, state.voice.type); }
      catch(e){ idle(); toast(t('tVoiceFail')); return; }
    }
    idle();

    var data = { v:3, imgId: state.imgId, theme: chosenThemeKey(), to:to, from:from, msg:msg, music:state.music, photo:photoId };
    if (voiceId) data.voice = voiceId;
    var base = location.origin + location.pathname;

    if (state.group) {
      busy(t('genGroup'));
      var gid = null;
      try {
        var gres = await fetch('api/group', { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify({ op:'create', card:data }) });
        if (!gres.ok) throw new Error('group ' + gres.status);
        var gjson = await gres.json();
        if (!gjson || !/^[a-f0-9]{20}$/.test(gjson.id || '')) throw new Error('group id');
        gid = gjson.id;
      } catch(e){ idle(); toast(t('tGroupFail')); return; }
      idle();
      showGroupResult(gid, to, from, base);
      return;
    }

    var code;
    try { code = await encodeData(data); }
    catch(e){ toast(t('tLinkFail')); return; }

    var tid = null;
    try { tid = await trackCreate(); } catch(e){ tid = null; }
    var link = base + '#c=' + code + (tid ? '&i=' + tid : '');
    $('resultTitle').textContent = t('resTitleSingle');
    $('resultIntro').innerHTML = t('resIntroSingle', { to: escapeHtml(to || (LANG === 'en' ? 'your recipient' : 'votre destinataire')) });
    $('singleBlock').hidden = false;
    $('groupBlock').hidden = true;
    $('linkInput').value = link;
    $('openBtn').href = link;
    $('statsLink').href = tid ? (base + '#t=' + tid) : '#';
    $('statsLink').hidden = !tid;
    $('qrBox').hidden = true;
    var shareText = to ? t('shareSingle', { to: to, link: link }) : t('shareSingleNoTo', { link: link });
    var subject = to ? t('shareSubject', { to: to }) : t('shareSubjectNoTo');
    setShare($('waBtn'), $('smsBtn'), subject, shareText);

    Audio_.stop();
    $('result').hidden = false;
    $('result').scrollIntoView({ behavior:'smooth', block:'nearest' });
    toast(t('tLinkReady'));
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
    updateDrawerSubs();
  }

  function initRecorder(){
    var btn = $('recBtn');
    if (!btn) return;
    $('recBtnTxt').textContent = t('recIdle');
    btn.addEventListener('click', function(){
      if (Rec.mr) stopRecording();
      else startRecording();
    });
    $('voiceDel').addEventListener('click', function(){
      stopRecording();
      if (state.voice && state.voice.url) URL.revokeObjectURL(state.voice.url);
      state.voice = null;
      setRecNote(t('voiceNote'));
      updateVoiceUI();
      renderPreview();
    });
  }

  async function startRecording(){
    var btn = $('recBtn'), txt = $('recBtnTxt');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      toast(t('recUnsupported'));
      return;
    }
    var stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio:true }); }
    catch(e){ toast(t('recDenied')); return; }
    var mime = '';
    var choices = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
    for (var i = 0; i < choices.length; i++) {
      try { if (!MediaRecorder.isTypeSupported || MediaRecorder.isTypeSupported(choices[i])) { mime = choices[i]; break; } } catch(e){}
    }
    var mr = null;
    try { mr = mime ? new MediaRecorder(stream, { mimeType: mime, audioBitsPerSecond: 32000 }) : new MediaRecorder(stream); }
    catch(e){
      try { mr = new MediaRecorder(stream); } catch(e2){
        stream.getTracks().forEach(function(tr){ tr.stop(); });
        toast(t('recImpossible'));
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
      if (Rec.stream) { Rec.stream.getTracks().forEach(function(tr){ tr.stop(); }); }
      Rec.stream = null; Rec.mr = null;
      clearInterval(Rec.timer); Rec.timer = null;
      txt.textContent = t('recIdle'); btn.classList.remove('rec');
      if (blob.size > 0 && blob.size <= 2 * 1024 * 1024) {
        if (state.voice && state.voice.url) URL.revokeObjectURL(state.voice.url);
        state.voice = { blob: blob, url: URL.createObjectURL(blob), type: type };
        setRecNote('');
        updateVoiceUI();
        renderPreview();
        toast(t('recSaved'));
      } else {
        setRecNote(t('recTooShort'));
      }
    };
    try { mr.start(); } catch(e){
      Rec.mr = null; Rec.stream = null;
      stream.getTracks().forEach(function(tr){ tr.stop(); });
      toast(t('recImpossible'));
      return;
    }
    txt.textContent = t('recStop'); btn.classList.add('rec');
    setRecNote(t('recWorking', { s: 0 }));
    Rec.timer = setInterval(function(){
      var s = Math.floor((Date.now() - Rec.startedAt) / 1000);
      if (s >= 15) { stopRecording(); return; }
      setRecNote(t('recWorking', { s: s }));
    }, 200);
  }

  function stopRecording(){
    if (Rec.mr) { try { if (Rec.mr.state !== 'inactive') Rec.mr.stop(); } catch(e){} }
    if (Rec.timer) { clearInterval(Rec.timer); Rec.timer = null; }
    if (!Rec.mr && Rec.stream) { Rec.stream.getTracks().forEach(function(tr){ tr.stop(); }); Rec.stream = null; }
  }

  async function uploadVoice(blob, type){
    var res = await fetch('api/voice', { method:'POST', headers:{ 'Content-Type': type || blob.type || 'audio/webm' }, body: blob });
    if (!res.ok) throw new Error('upload ' + res.status);
    var data = await res.json();
    if (!data || !data.id) throw new Error('no id');
    return data.id;
  }

  /* ================= menu latéral mobile ================= */
  function initDrawer(){
    var drawer = $('drawer'), back = $('drawerBackdrop'), btn = $('menuBtn'), close = $('drawerClose');
    if (!drawer || !btn) return;
    drawer.setAttribute('aria-hidden', 'true');
    if ('inert' in drawer) drawer.inert = true;
    function open(){
      drawer.classList.add('open'); back.classList.add('open');
      document.body.classList.add('drawer-open');
      btn.setAttribute('aria-expanded', 'true');
      drawer.setAttribute('aria-hidden', 'false');
      if ('inert' in drawer) drawer.inert = false;
      $('drawerClose').focus();
    }
    function shut(){
      drawer.classList.remove('open'); back.classList.remove('open');
      document.body.classList.remove('drawer-open');
      btn.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      if ('inert' in drawer) drawer.inert = true;
    }
    btn.addEventListener('click', open);
    close.addEventListener('click', shut);
    back.addEventListener('click', shut);
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && drawer.classList.contains('open')) shut(); });
    Array.prototype.forEach.call(document.querySelectorAll('#drawerList button[data-goto]'), function(b){
      b.addEventListener('click', function(){
        var id = b.getAttribute('data-goto');
        shut();
        var el = $(id);
        if (!el) return;
        var top = el.getBoundingClientRect().top + window.pageYOffset - 14;
        try { window.scrollTo({ top: top, behavior:'smooth' }); } catch(e){ window.scrollTo(0, top); }
        if (el.classList.contains('step')) {
          el.classList.add('flash');
          setTimeout(function(){ el.classList.remove('flash'); }, 1500);
        }
        if (id === 'secMsg') setTimeout(function(){ try { $('msg').focus({ preventScroll:true }); } catch(e){} }, 450);
      });
    });
  }

  function updateDrawerSubs(){
    var img = chosenImage();
    var drImage = $('drImage');
    if (drImage) drImage.textContent = state.imgId === 'custom' ? t('myPhoto') : (img ? imgName(img) : '');
    var drMsg = $('drMsg');
    if (drMsg) {
      var m = (state.msg || '').replace(/\s+/g, ' ').trim();
      drMsg.textContent = m ? (m.length > 38 ? m.slice(0, 38) + '…' : m) : t('drEmpty');
    }
    var drOpts = $('drOpts');
    if (drOpts) {
      var parts = [];
      if (state.voice) parts.push(t('voiceTitle'));
      if (state.group) parts.push(t('groupTitle'));
      drOpts.textContent = parts.length ? parts.join(' · ') : t('drNone');
    }
    var drMusic = $('drMusic');
    if (drMusic) drMusic.textContent = musicLabel(state.music);
  }

  /* ================= carte à plusieurs : vues ================= */
  function bindCardActions(musicId, trackId){
    var va = $('cvVoiceAudio');
    if (va) {
      va.setAttribute('aria-label', t('voiceAria'));
      va.addEventListener('play', function(){ Audio_.stop(); });
    }
    var fab = $('musicFab');
    if (musicId && fab) {
      fab.hidden = false;
      fab.setAttribute('data-music-id', musicId);
      notifyMusicState();
    }
    $('openCardBtn').addEventListener('click', function(){
      $('openScene').hidden = true;
      $('reveal').hidden = false;
      burst();
      Sfx.open();
      if (trackId) trackHit(trackId);
      if (musicId) {
        setTimeout(function(){
          if (!document.hidden && !$('reveal').hidden) Audio_.play(musicId);
        }, 750);
      }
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

  async function initCard(code, trackId){
    $('cardView').hidden = false;
    $('siteFooter').hidden = false;
    var data;
    try { data = await decodeData(code); } catch(e){ data = null; }
    if (!data || (!data.msg && !data.to && !data.photo && !data.voice)) {
      $('openScene').hidden = true;
      $('errorBox').hidden = false;
      return;
    }
    var r = resolveCard(data, null);
    var to = (data.to || '').trim();
    var from = (data.from || '').trim();

    $('sceneTo').textContent = to || t('you');
    $('sceneSub').innerHTML = (from ? t('sceneFrom', { who: escapeHtml(from) }) : t('sceneYouGot')) +
      escapeHtml(t('sceneCardTail')) + ' ' + ic(r.theme.icon) + '.' + t('sceneWait');

    fillCard('cv', data, null);
    currentCard = { data: data, entries: [] };

    var musicId = (data.music && MUSIC[data.music] && MUSIC[data.music].notes) ? data.music : null;
    bindCardActions(musicId, trackId || data.i || null);
    document.title = to
      ? (to + ', ' + (LANG === 'en' ? 'you received a greeting card' : 'vous avez reçu une carte de vœux'))
      : (LANG === 'en' ? 'You received a greeting card' : 'Vous avez reçu une carte de vœux');
  }

  function renderGroupEntries(entries){
    var box = $('cvGroup');
    if (!box) return;
    box.innerHTML = '';
    if (!entries || !entries.length) { box.hidden = true; return; }
    box.hidden = false;
    var h = document.createElement('h4');
    h.innerHTML = ic('pencil') + '<span>' + escapeHtml(t('groupHead')) + '</span>';
    box.appendChild(h);
    entries.forEach(function(en){
      var it = document.createElement('div');
      it.className = 'g-item';
      var nm = document.createElement('p');
      nm.className = 'g-name';
      nm.innerHTML = ic('pencil') + '<span>' + escapeHtml(en.name || '') + '</span>';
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

    $('sceneTo').textContent = to || t('you');
    var tail = escapeHtml(t('sceneCardTail')) + ' ' + ic(r.theme.icon) + '.' + t('sceneWait');
    if (from && entries.length) {
      var loved = entries.length === 1 ? t('sceneOneLoved') : t('sceneNLoved', { n: entries.length });
      $('sceneSub').innerHTML = '<strong style="color:#fff">' + escapeHtml(from) + '</strong>' + escapeHtml(t('sceneAnd')) + loved +
        escapeHtml(LANG === 'en' ? ' sent you' : ' vous ont envoyé') + tail;
    } else if (!from && entries.length) {
      var anon = entries.length === 1 ? t('sceneAnonOne') : t('sceneAnonMany', { n: entries.length });
      $('sceneSub').innerHTML = anon +
        escapeHtml(LANG === 'en' ? ' sent you' : (entries.length === 1 ? ' vous a envoyé' : ' vous ont envoyé')) + tail;
    } else {
      $('sceneSub').innerHTML = (from ? t('sceneFrom', { who: escapeHtml(from) }) : t('sceneYouGot')) + tail;
    }

    fillCard('cv', data, null);
    renderGroupEntries(entries);
    currentCard = { data: data, entries: entries };

    var musicId = (data.music && MUSIC[data.music] && MUSIC[data.music].notes) ? data.music : null;
    bindCardActions(musicId, id);
    document.title = to ? (to + ', ' + (LANG === 'en' ? 'you received a greeting card' : 'vous avez reçu une carte de vœux')) : (LANG === 'en' ? 'You received a greeting card' : 'Vous avez reçu une carte de vœux');
  }

  async function initSign(id){
    $('signView').hidden = false;
    $('siteFooter').hidden = false;
    var g;
    try { g = await fetchGroup(id); } catch(e){ g = null; }
    if (!g || !g.card) { $('signError').hidden = false; return; }
    var card = g.card;
    var to = (card.to || '').trim(), from = (card.from || '').trim();
    fillCard('sg', card, null);
    var subKey = from && to ? 'signSubFromTo' : (from ? 'signSubFrom' : (to ? 'signSubTo' : 'signSubPlain'));
    $('signSub').innerHTML = t(subKey, { from: escapeHtml(from), to: escapeHtml(to) });
    $('signContent').hidden = false;
    document.title = t('docSign') + (to ? (LANG === 'en' ? ' for ' : ' pour ') + to : '');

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
      if (!name) { toast(t('signNeedName')); $('signName').focus(); return; }
      if (!msg) { toast(t('signNeedMsg')); $('signMsg').focus(); return; }
      var oldHTML = b.innerHTML;
      b.disabled = true; b.innerHTML = ic('refresh') + '<span>' + escapeHtml(t('signBusy')) + '</span>';
      try {
        var res = await fetch('api/group', { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify({ op:'sign', id:id, name:name, msg:msg }) });
        if (!res.ok) throw new Error('sign ' + res.status);
        $('signFinalInput').value = finalLink;
        $('signViewBtn').href = finalLink;
        $('signForm').hidden = true;
        $('signOk').hidden = false;
        if ($('signOk').scrollIntoView) $('signOk').scrollIntoView({ behavior:'smooth', block:'nearest' });
        toast(t('signThanks', { name: name }));
      } catch(e){
        toast(t('signFail'));
      }
      b.disabled = false; b.innerHTML = oldHTML;
    });
  }

  async function initStats(id){
    $('statsView').hidden = false;
    $('siteFooter').hidden = false;
    try {
      var res = await fetch('api/track?id=' + encodeURIComponent(id), { cache:'no-store' });
      if (!res.ok) throw new Error('stats ' + res.status);
      var d = await res.json();
      var n = d.n || 0;
      $('statsCount').textContent = String(n);
      $('statsWord').textContent = n === 1 ? t('statsTimeOne') : t('statsTimes');
      $('statsContent').hidden = false;
      document.title = t('docStats');
    } catch(e){
      $('statsError').hidden = false;
    }
  }

  /* ================= suivi, QR code, image souvenir ================= */
  async function trackCreate(){
    var res = await fetch('api/track', { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify({ op:'create' }) });
    if (!res.ok) throw new Error('track ' + res.status);
    var d = await res.json();
    if (!d || !/^[a-f0-9]{20}$/.test(d.id || '')) throw new Error('track id');
    return d.id;
  }
  function trackHit(id){
    if (!id || !/^[a-f0-9]{20}$/.test(id)) return;
    try {
      fetch('api/track', { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify({ op:'hit', id:id }), keepalive:true }).catch(function(){});
    } catch(e){}
  }

  function showQr(text, box){
    if (!box || !text) return;
    if (!box.hidden && box.getAttribute('data-for') === text) { box.hidden = true; return; }
    if (typeof qrcode !== 'function') { toast(t('qrUnavailable')); return; }
    if (text.length > 1500) { toast(t('qrTooLong')); return; }
    try {
      var q = qrcode(0, 'L');
      q.addData(text, 'Byte');
      q.make();
      var n = q.getModuleCount(), cell = 6, margin = 4 * cell, size = n * cell + margin * 2;
      var c = document.createElement('canvas'); c.width = c.height = size;
      var g = c.getContext('2d');
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, size, size);
      g.fillStyle = '#0a1238';
      for (var r = 0; r < n; r++) {
        for (var k = 0; k < n; k++) {
          if (q.isDark(r, k)) g.fillRect(margin + k * cell, margin + r * cell, cell, cell);
        }
      }
      var img = box.querySelector('img');
      if (img) img.src = c.toDataURL('image/png');
      box.setAttribute('data-for', text);
      box.hidden = false;
    } catch(e){ toast(t('qrFail')); }
  }

  function roundRect(g, x, y, w, h, r){
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }
  function loadImage(src){
    return new Promise(function(resolve, reject){
      var img = new Image();
      if (/^https?:\/\//.test(src)) img.crossOrigin = 'anonymous';
      img.onload = function(){ resolve(img); };
      img.onerror = function(){ reject(new Error('img')); };
      img.src = src;
    });
  }
  function wrapLines(g, text, maxW){
    var out = [];
    String(text || '').split('\n').forEach(function(par){
      var words = par.split(/\s+/).filter(function(w){ return w.length; });
      if (!words.length) { out.push(''); return; }
      var line = '';
      words.forEach(function(w){
        var test = line ? line + ' ' + w : w;
        if (g.measureText(test).width > maxW && line) { out.push(line); line = w; }
        else line = test;
      });
      out.push(line);
    });
    return out;
  }

  async function downloadCard(data, entries, localPhotoUrl, localVoice){
    if (!data) { toast(t('dlNone')); return; }
    toast(t('dlPrep'));
    try {
      var r = resolveCard(data, localPhotoUrl);
      var W = 1080, pad = 70, bodyW = W - pad * 2;
      var FONT = '"Poppins", "Segoe UI", Arial, sans-serif';
      var SERIF = '"Playfair Display", Georgia, "Times New Roman", serif';
      var measure = document.createElement('canvas').getContext('2d');
      var to = (data.to || '').trim(), from = (data.from || '').trim(), msg = (data.msg || '').trim();
      var voiceOn = !!(data.voice || localVoice);
      var track = (data.music && MUSIC[data.music] && MUSIC[data.music].notes) ? MUSIC[data.music] : null;

      var photoImg = null;
      try { photoImg = await loadImage(r.src); } catch(e){ photoImg = null; }

      measure.font = '400 34px ' + FONT;
      var lines = wrapLines(measure, msg || r.title, bodyW);
      if (lines.length > 36) { lines = lines.slice(0, 36); lines.push('…'); }
      var entryBlocks = (entries || []).slice(0, 40).map(function(en){
        measure.font = '400 30px ' + FONT;
        var el = wrapLines(measure, en.msg || '', bodyW - 44);
        if (el.length > 12) { el = el.slice(0, 12); el.push('…'); }
        return { name: en.name || '', lines: el };
      });

      var imgH = Math.round(W * 3 / 4);
      var lineH = 52;
      var chips = [];
      if (voiceOn) chips.push(t('dlVoice'));
      if (track) chips.push(musicLabel(data.music));

      var yEnd = imgH + 84 + 84 + 62 + lines.length * lineH + 14;
      if (from) yEnd += 82;
      if (chips.length) yEnd += 80;
      if (entryBlocks.length) {
        yEnd += 70;
        entryBlocks.forEach(function(b){ yEnd += 40 + b.lines.length * 46 + 22; });
      }
      var H = yEnd + 110;
      var c = document.createElement('canvas'); c.width = W; c.height = H;
      var g = c.getContext('2d');
      g.fillStyle = '#fffdf8'; g.fillRect(0, 0, W, H);

      if (photoImg) {
        var iw = photoImg.naturalWidth || photoImg.width, ih = photoImg.naturalHeight || photoImg.height;
        var sc = Math.max(W / iw, imgH / ih), sw = W / sc, sh = imgH / sc;
        g.drawImage(photoImg, (iw - sw) / 2, (ih - sh) / 2, sw, sh, 0, 0, W, imgH);
      } else {
        var bg = g.createLinearGradient(0, 0, W, imgH);
        bg.addColorStop(0, '#0a1238'); bg.addColorStop(1, '#1a2a6b');
        g.fillStyle = bg; g.fillRect(0, 0, W, imgH);
      }
      var shade = g.createLinearGradient(0, imgH - 140, 0, imgH);
      shade.addColorStop(0, 'rgba(10,18,56,0)'); shade.addColorStop(1, 'rgba(10,18,56,.45)');
      g.fillStyle = shade; g.fillRect(0, imgH - 140, W, 140);

      g.fillStyle = 'rgba(7,13,44,.78)';
      roundRect(g, pad, 48, 270, 58, 29); g.fill();
      g.fillStyle = '#ffd45e'; g.font = '600 26px ' + FONT; g.textBaseline = 'middle';
      g.fillText(r.label.toUpperCase(), pad + 28, 78);

      var y = imgH + 84;
      g.textBaseline = 'alphabetic';
      g.fillStyle = '#b8860b'; g.font = '600 26px ' + FONT;
      g.fillText((to ? t('cardTo', { to: to }) : t('pvTo')).toUpperCase(), pad, y); y += 84;
      g.fillStyle = '#1b1b3a'; g.font = '700 66px ' + SERIF;
      g.fillText(r.title, pad, y); y += 62;
      g.fillStyle = '#2c2c48'; g.font = '400 34px ' + FONT;
      lines.forEach(function(ln){ g.fillText(ln, pad, y); y += lineH; });
      y += 14;
      if (from) {
        g.textAlign = 'right';
        g.fillStyle = '#1b1b3a'; g.font = 'italic 600 38px ' + SERIF;
        g.fillText(t('cardFrom'), W - pad, y); y += 48;
        g.fillStyle = '#d92b2b'; g.font = 'italic 700 42px ' + SERIF;
        g.fillText(from, W - pad, y);
        g.textAlign = 'left';
        y += 34;
      }
      if (chips.length) {
        g.font = '500 28px ' + FONT;
        var cx = pad;
        chips.forEach(function(txt){
          var tw = g.measureText(txt).width + 48;
          g.fillStyle = '#fff6da'; g.strokeStyle = '#f1dc9a'; g.lineWidth = 2;
          roundRect(g, cx, y - 6, tw, 54, 27); g.fill(); g.stroke();
          g.fillStyle = '#8a6d1a'; g.textBaseline = 'middle';
          g.fillText(txt, cx + 24, y + 22);
          g.textBaseline = 'alphabetic';
          cx += tw + 16;
        });
        y += 80;
      }
      if (entryBlocks.length) {
        y += 10;
        g.strokeStyle = '#e3d9bf'; g.lineWidth = 2; g.setLineDash([8, 8]);
        g.beginPath(); g.moveTo(pad, y - 40); g.lineTo(W - pad, y - 40); g.stroke();
        g.setLineDash([]);
        g.fillStyle = '#1b1b3a'; g.font = '700 38px ' + SERIF;
        g.fillText(t('dlGroupHead'), pad, y); y += 60;
        entryBlocks.forEach(function(b){
          g.fillStyle = '#b8860b'; g.font = '600 24px ' + FONT;
          g.fillText(b.name.toUpperCase(), pad + 22, y); y += 40;
          g.fillStyle = '#2c2c48'; g.font = '400 30px ' + FONT;
          b.lines.forEach(function(ln){ g.fillText(ln, pad + 22, y); y += 46; });
          y += 22;
        });
      }
      g.fillStyle = '#9a9bb5'; g.font = '500 26px ' + FONT; g.textAlign = 'center';
      g.fillText(t('dlFooter'), W / 2, H - 52);
      g.textAlign = 'left';

      var blob = await new Promise(function(res){ c.toBlob(res, 'image/png'); });
      if (!blob) throw new Error('blob');
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url; a.download = 'ma-carte-de-voeux.png';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function(){ URL.revokeObjectURL(url); }, 5000);
      toast(t('dlDone'));
    } catch(e){
      try { console.warn('DLFAIL', (e && (e.stack || e.message)) || e); } catch(_e){}
      toast(t('dlFail'));
    }
  }

  function previewDownload(){
    var data = { imgId: state.imgId, theme: state.customTheme, to: state.to, from: state.from, msg: state.msg, music: state.music, photo: state.photo ? 'local' : null };
    downloadCard(data, [], state.photo ? state.photo.dataUrl : null, state.voice ? state.voice.url : null);
  }
  function cardDownload(){
    if (!currentCard) { toast(t('dlNone')); return; }
    downloadCard(currentCard.data, currentCard.entries, null, null);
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
    applyLang();
    var hash = location.hash || '';
    var mc = hash.match(/^#c=([^&]+)(?:&i=([a-f0-9]{20}))?$/);
    var mg = hash.match(/^#g=([a-f0-9]{20})$/);
    var ms = hash.match(/^#s=([a-f0-9]{20})$/);
    var mt = hash.match(/^#t=([a-f0-9]{20})$/);

    if (mc || mg || ms || mt) {
      document.body.classList.add('with-lang');
      floatingLangSwitch();
      $('dlCardBtn').addEventListener('click', cardDownload);
    }
    if (mc) initCard(decodeURIComponent(mc[1]), mc[2] || null);
    else if (mg) initGroupCard(mg[1]);
    else if (ms) initSign(ms[1]);
    else if (mt) initStats(mt[1]);
    else {
      mountLangSwitch();
      $('musicFab').addEventListener('click', toggleMusic);
      initCreator();
    }
    // pas de musique en arrière-plan : on coupe dès que l'onglet passe en veille
    document.addEventListener('visibilitychange', function(){ if (document.hidden) Audio_.stop(); });
    window.addEventListener('pagehide', function(){ Audio_.stop(); });
  }
  window.addEventListener('hashchange', function(){ location.reload(); });
  boot();
})();
