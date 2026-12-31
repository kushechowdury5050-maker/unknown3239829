TARPONIX App (Phone + PC) v4.0
==============================
Download page: https://tarponix-bot.netlify.app/
- Install for Windows = TARPONIX-Launcher-Setup.exe (PC launcher install)
- Mobile Install = TARPONIX.apk (phone app)
- YouTube = HFX channel https://www.youtube.com/@hfx0.7

Dashboard: shudhu server owner server e !dashboard dile DM e Server ID +
8-digit code pabe (1 hour valid, prottek server er code alada). Admin/mod
code pabe na, warning pabe. App er Dashboard section e code boshaile
sob feature/channel/text edit kora jabe. Channel chip er cross = ekta
remove, plus = channel add, Shob Remove = shob remove, auto save hobe.
Level Up channel max 10ta, baki prottek feature channel max 5ta.
Auto Roles max 100ta; admin/mod permission wala ba bot er role er upore
thaka role Auto Roles/shop e deya jabe na (bot dite parbe na bole).
Features Edit e AI Chat ar Welcome Message toggle-o ache, ON = lal.
Notun server e Command System default OFF thake, server owner/admin
!commandsystem on dile ba owner dashboard theke ON korle chalu hobe.
Dashboard khulle Lock Dashboard button diye code/panel lock kora jabe.
Code expire howar 2 minute age warning asbe, expire hole dashboard
nijei lock hoye jabe, tokhon server e !dashboard diye notun code niye
abar boshaite hobe.

v4.0 e ja change hoise:
- Arekta golden + black royal design: boro gol gold-ring logo,
  serif golden title, gold divider line, premium pill button,
  center hero + stats strip. Toggle ON lal, OFF dark.

v3.7/v3.8 e ja thik kora hoise:
- Full check fix: dashboard payload validate kore khulbe, vul data
  hole lock hoye jabe; known feature toggle (Command System OFF
  default, baki ON) sobsomoy dekhabe.
- Channel picker: singular ar plural-only (*_channels) dutai kaj
  korbe, duplicate channel thakbe na, chip/Shob Remove/auto save thik.
- Ticket field type onujayi: text, ON/OFF toggle, number input.
- API host pin: shudhu geography-lyricism-substance.ngrok-free.dev.
- Update flow safe: version.json e binary flag (false = reload auto
  update, true = platform download), hosted page e relative
  version.json/app.html, embedded shell e Netlify theke update.
- Mobile e update banner version label er upore, Truth/Dare
  aria-live, reduced-motion e transition off, emoji icon sorano.
- YouTube link sob jaygay https://www.youtube.com/@hfx0.7,
  command category "Server Owner".

v3.6 e ja change hoise:
- App home interesting: Join Server, YouTube, TikTok button.
- Features showcase (antinuke, automod, verification, level, giveaway, economy, dashboard owner code).
- Truth/Dare mini game app er bhitore (30+ truth, 30+ dare, Random + Next).

v3.5 e ja change hoise:
- Download page theke Open Launcher button sorano hoise; ekhon
  shudhu Install for Windows, Mobile Install ar YouTube ache.

v3.4 e ja thik kora hoise:
- Add Bot permission thik kora: Manage Roles, Manage Nicknames ar
  Manage Guild shoho pura permission (1101088025846) niye bot add hobe,
  tai autorole/reaction role/nickname feature kaj korbe.
- Dashboard code expire er 2 minute age warning, expire hole auto lock.
- Server kichu change/drop korle unsaved edit hariye na giye, save
  sesh hole screen sync hobe.
- AI Chat ar Welcome Message toggle Features Edit e add.
- Auto Roles max 100, unsafe role filter, shop er deleted role
  chupchap clear hobe na.
- Command list e unquarantine, autorole, reactionrole, temprole,
  tagrole, autonick, aichat off, ailanguage, addcoins, removecoins,
  customlist shoho aro command add; permission label thik kora.
- Offline cache ar update flow aro safe: notun version ready na hole
  purano tai cholbe, update dismiss korle 1 din por abar offer hobe,
  unsaved edit thakle update er age warning asbe.

DEPLOY (Netlify):
**WARNING: Shudhu app folder deploy korle hobe na — pura ZIP file tai
deploy korte hobe, karon TARPONIX.apk ar TARPONIX-Launcher-Setup.exe
(binaries) zip er bhitore thake. Folder alada deploy korle Install for
Windows / Mobile Install button kaj korbe na, download venge jabe.**
Notun feature dite version bariye (nicher checklist) pura zip Netlify
deploy korlei shobar app e auto chole jabe.

VERSION BUMP CHECKLIST (proti notun version e sob gula):
[ ] app.html: APP_VERSION = "X.Y" (exact ei format, update verify
    ei string tai khuje), footer foot-version label, niche bam
    pasher .app-version label — tin tai notun version.
[ ] index.html: APP_VERSION ar .app-version label notun version.
    Download page e shudhu Install for Windows, Mobile Install ar
    YouTube thakbe, ar kichu na.
[ ] sw.js: CACHE = 'tarponix-app-vXY' (jemon v40) ar uporer comment.
[ ] version.json: "version", "mobile.version", "pc.version" — tin
    tai notun version; notes tin jaygay-i notun version er kotha;
    "api" exact pin host geography-lyricism-substance.ngrok-free.dev;
    "binary": false (shudhu APK/EXE binary bodlale true, tokhon
    mobile/pc url diye install korte hobe).
[ ] README-BANGLA.txt: title e notun version + changelog entry.
[ ] Golden+black theme thik ache kina: background #050505, accent #d4af37,
    version label niche bam pashe.
[ ] Link check: discord.gg/55SP4KngY, youtube.com/@hfx0.7,
    tiktok.com/@hfx878.
[ ] Dashboard test: owner code diye khule, Features Edit toggle,
    channel chip cross/plus/Shob Remove, auto save — sob kaj kore.
[ ] Truth/Dare game test: Truth, Dare, Random, Next.
[ ] Script check: app.html/index.html er script ar sw.js
    node --check pass, version.json valid JSON.
[ ] Deploy: **pura ZIP (APK + EXE binaries shoho) Netlify deploy**,
    folder na. Deploy er por download page khule 3ta button ar
    version label nije check koro.

AUTO UPDATE:
App khulle server theke latest content load hoy. Notun version ashle
"Update available" lekha uthbe, Update click korlei auto update hobe,
abar install lagbe na. Offline hole embedded version cholbe.
Mobile APK note: phone online thakle app latest content-i dekhabe;
offline hole APK er bhitore embedded purano version cholte pare.
Update banner e Update click korle latest version chole asbe, notun
APK install lagbe na. Shudhu version.json e "binary": true thakle
Update button platform download (APK/EXE) e niye jabe, tokhon
install korte hobe; "binary": false thakle reload auto update hobe.
