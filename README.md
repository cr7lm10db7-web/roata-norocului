# 🌸 Roata Norocului Premium

O aplicație web de tip „Spin the Wheel” dedicată relațiilor la distanță. Oferă premii romantice zilnice (bilete, fotografii, melodii și vouchere) cu restricție de 24 de ore (cooldown) și mascote animate interactive.

---

## ✨ Funcționalități
- **Anul 2026 de referință:** Cooldown-ul se calculează și se blochează zilnic până la miezul nopții în anul 2026.
- **Mascote vectoriale animate:** Un Bichon alb fluffy și o pisică Scottish Fold gri cu urechi pliate. Ambele reacționează când roata se învârte și se oprește.
- **Fără temă maritimă:** Design curat în tonuri de șampanie, crem, auriu rose și finisaje sticlă mată (glassmorphism).
- **Vouchere și Melodii:** Player Spotify încorporat în modalul de premiere și vouchere cadou.

---

## 📝 Personalizare Conținut (`js/data.js`)

Deschide fișierul `js/data.js` pentru a schimba premiile:

### 1. Bilete de Dragoste
Sunt simple mesaje text de întâmpinare:
```javascript
bileteDragoste: [
  "Mesajul tău romantic aici...",
  "Alt mesaj..."
]
```

### 2. Amintiri Foto
Adaugă imagini în folderul `assets/images` sau fă referire la calea proiectului celălalt (cum este acum setat implicit: `../capsula-amintirilor/assets/images/memory1.jpg`):
```javascript
amintiriFoto: [
  { url: "cale_poza.jpg", poveste: "Povestea din spatele fotografiei..." }
]
```

### 3. Melodii Spotify
Copiază ID-ul melodiei Spotify (partea de după `/track/` din link):
```javascript
melodii: [
  { titlu: "Nume Melodie", spotifyId: "TRACK_ID_AICI" }
]
```

### 4. Vouchere
Vouchere cadou pe care ea le poate folosi sau revendica:
```javascript
vouchere: [
  "Voucher: Cină din partea mea... 🥂",
  "Voucher: O sesiune de masaj..."
]
```

---

## 🌐 Deploy pe Netlify (GRATUIT)

1. Deschide [app.netlify.com/drop](https://app.netlify.com/drop) în browser.
2. Trage folderul `roata-norocului` în zona de upload.
3. Obții instant un link securizat gratuit (HTTPS).
4. *Notă:* Pentru ca imaginile din amintiri să se încarce corect dacă faci deploy separat, asigură-te că pui pozele în folderul `roata-norocului/assets/images/` și schimbi căile din `data.js` din `../capsula-amintirilor/assets/images/` în `assets/images/`.

---

Făcut cu dragoste de la depărtare.
