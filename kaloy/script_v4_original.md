# "Ninong Ka Raw ng 312" – Production Script v4

> **Version:** v4 (upgrade ng `sahod-badong/script.md` v3 Pasko Edition)
> **Format:** 9:16 vertical, 78 seconds, TikTok / Reels / YouTube Shorts
> **Series:** *Badong Chronicles Universe* – Episode 2 (bagong bida, may cameo si Badong at si Pinsan Jomar)
> **Studio standard:** sumusunod sa `/mnt/project-files/studio-playbook.md`
> **Release window:** Dec 18–24, 2026 (peak ng paghahanap ng inaanak sa ninong)

---

## 0. Production Brief

**Logline:** Si Ninong Kaloy, isang 312-taong-gulang na Kapre, ay ninong ng 312 na bata (isa kada taon, hindi siya marunong tumanggi). Ngayong Pasko, giniba na ang balete niya para sa subdivision, kaya napilitan siyang magtago sa loob ng 80-foot na mall Christmas tree. Pero walang taguan na kayang talunin ang inaanak na may GCash QR.

**Trend na isinabay (na-check Dec 18, 2026):**
| Trend | Paano ginamit |
|---|---|
| **"My engineer boyfriend made that"** (Threads → TikTok, Nov 2026) tungkol sa 80-ft mall Christmas tree, at lahat ng netizen ay nagke-claim na boyfriend nila ang gumawa | Sa loob ng higanteng mall tree nagtatago si Kaloy. May couple na nagse-selfie: "Babe, engineer boyfriend ko gumawa niyan." Sagot ng puno: "Hindi. Taguan ko 'to." |
| **Ninong/Ninang na nagtatago sa inaanak** (taunang Pasko meme, lalo na Dec 16–25) | Buong kwento |
| **13th month pay na dumaan lang** (taunang meme, Christmas bonus jokes) | Kwenta: 13th month ÷ 312 inaanak |
| **Simbang Gabi season** (Dec 16–24) | Taguan #2 |
| **Family reunion questions** ("Kailan ka mag-aasawa?") | Mabilis na gag sa Scene 5 |

**Ano ang bago sa v4 (vs. v3 ni Badong):**
| Upgrade | Bakit |
|---|---|
| **WANTED LEVEL stars ★★★★★** (GTA-style) bilang running gag, kapalit ng HP bar | Mas bago, mas memeable, at tumataas habang lumalala ang sitwasyon. Kita kahit naka-mute |
| **Recurring universe**: cameo nina Badong at Pinsan Jomar, at callback sa IOU ng alkansya | Gantimpala sa mga nanood ng Ep 1, at pampa-binge |
| **Hiwalay na IMAGE PROMPT + MOTION PROMPT** kada scene | Mas malinis ang resulta sa image-to-video tools (Kling, Hailuo, Runway) |
| **Voice direction table** (tono, bilis, emosyon kada linya) | Diretso nang magagamit sa ElevenLabs o ibang AI voice, o sa voice actor |
| **A/B hook testing plan** | Dalawang upload, parehong video, ibang unang 3 seconds. Malalaman kung anong hook ang panalo |
| **Folklore + trend fusion**: Kapre na nawalan ng balete dahil sa subdivision | Dagdag na hugot (pabahay, development) pero comedy pa rin |
| **Aral na may twist na punchline** at **cliffhanger** papunta sa Ep 3 | Mas malakas na tawa pagkatapos ng seryoso, at may dahilan para mag-follow |

> Dala pa rin ang mga standard ng v3: **Trend Layer** (table sa itaas), **Relatability Check** (sa ibaba), at **Evergreen Swaps** (Section 9).

### Relatability Check (kahit hindi ka Kapre, ikaw pa rin 'to)
| Eksena | Sino ang makaka-"ako 'to" |
|---|---|
| "Sige po" tuwing may nag-aayang mag-ninong | Lahat ng hindi marunong tumanggi |
| Nagtatago tuwing Disyembre | Lahat ng ninong/ninang, at lahat ng inaanak na naghanap |
| GCash QR ng inaanak | Mga tito/tita, at mga batang inutusan ng magulang |
| ₱18k ÷ 312 | Lahat ng may 13th month na dumaan lang |
| Mga tanong ni Tita sa reunion | Lahat ng single sa Noche Buena |
| Balete na ginawang subdivision | Lahat ng nakakita ng bukid na naging "Phase 2" |

---

## 1. Character Sheet

### NINONG KALOY (bida)
- **Edad / trabaho:** 312 taong gulang na Kapre. Dating nakatira sa balete sa Bulacan. Ngayon: security guard sa night shift ng isang mall (kaya alam niya ang pasikot-sikot ng Christmas tree).
- **Itsura:** matangkad (3x ng normal na tao), payat, kulay kape ang balat, mahabang bigote at balbas na parang walis tingting, **malalaking dilaw na mata** na kumikinang sa dilim, laging may **tabako** (usok na hugis "?" o "₱" depende sa eksena), naka-sando at puting security guard polo na bukas, may suot na **santa hat na sobrang liit** para sa ulo niya.
- **Personality:** mabait, hindi marunong tumanggi (kaya 312 ang inaanak), conflict-avoidant, matipid pero mahal ang mga bata.
- **Signature expressions:**
  1. **"Tree Eyes"**: dalawang dilaw na mata lang na kumukurap sa dilim ng mga dahon (ginagamit sa loop)
  2. **"Usok ng Pag-aalala"**: nagiging hugis "₱" na lumilipad palayo ang usok ng tabako kapag may humihingi ng pera
  3. **"Kapre Freeze"**: nagiging estatwa, nanginginig lang ang bigote, kapag may tumawag ng "Ninong!"
- **Boses:** malalim, mabagal, parang radio DJ ng 90s na pagod na. Biglang tumataas at pumipiyok kapag natatakot.

### SUPPORTING CAST
- **Ising (6):** pinakamaliit na inaanak. Malaking mata, pigtails, pulang bestida. Siya ang aral at ang punchline.
- **Ang Inaanak Horde (311):** parang zombie horde pero cute. Iisang boses: "NINOOOONG!"
- **Pinsan Jomar** *(galing Ep 1)*: kaparehong design. Naka-Messenger pa rin.
- **Badong** *(galing Ep 1, cameo sa post-credits)*: mustard hoodie, eye bags, may hawak na sobre. Sa Ep 1, 14 lang ang inaanak niya, kaya OA na contrast ang 312 ni Kaloy.

**Color palette:**
| Gamit | Kulay | Hex |
|---|---|---|
| Background (Pasko, masaya) | Pastel pine green | `#C7E3C2` |
| Background (taguan / tensyon) | Pastel cranberry | `#F2B8B5` |
| Background (gipit) | Dusty lavender | `#CBBFE0` |
| Background (aral) | Muted midnight navy | `#26304D` |
| Balat ni Kaloy | Kape | `#7A5236` |
| Mata ni Kaloy | Glowing yellow | `#FFD84D` |
| Christmas lights accent | Warm gold | `#F6C453` |
| Outline | Halos itim | `#1E1E24` (4–6 px) |
| Wanted stars | Gold kapag naka-on, gray kapag off | `#FFC83D` / `#9A9A9A` |

**Base AI style prompt (idikit sa simula ng bawat IMAGE PROMPT):**
`flat 2D cartoon, thick black outlines, muted pastel background, simple shapes, big expressive glowing yellow eyes, tall skinny Filipino Kapre giant with long mustache, brown skin, smoking a cigar, tiny Santa hat, open white security guard polo, Gumball-style exaggerated expressions, Christmas lights, clean vector look, 9:16 vertical`

---

## 2. Tatlong HOOK Options + A/B Plan

| # | Hook (unang 0–3s) | Bakit gumagana |
|---|---|---|
| **A (recommended)** | Wide shot ng higanteng mall Christmas tree. **OST:** *"Hindi engineer boyfriend ang gumawa nito."* Zoom sa gitna ng puno, dalawang dilaw na mata ang kumurap. **OST:** *"Taguan 'yan ng ninong."* | Sumasakay sa trend sa unang 1 second, at may visual mystery (sino 'yan?) |
| B | Close-up ng phone: *"312 unread messages: Merry Christmas Ninong! 🎄"* Nanginginig ang kamay. **VO:** "POV: Kapre ka. Disyembre na. At hindi ka marunong tumanggi sa binyag." | Relatable agad sa lahat ng ninong at ninang |
| C | **OST:** *"Ninong ka ng ilan? Comment mo. Ako, 312."* habang kumukurap ang mata sa puno | Engagement bait. Magko-comment ang tao ng bilang ng inaanak nila |

**A/B test plan:**
1. I-upload ang **Hook A** version sa TikTok, 7–9 PM (peak).
2. Pagkalipas ng 24 oras, i-upload ang **Hook B** version sa Reels (o bilang pangalawang post sa TikTok).
3. Ikumpara ang **3-second hold rate** at **average watch time**. Kung sino ang mas mataas, iyon ang format ng hook sa Ep 3.

---

## 3. Full Shot List & Script

> **Legend:** **SHOT** = camera framing · **ACTION** = galaw · **VO/DLG** = dialogue · **OST** = on-screen text · **SFX/MUS** = tunog · **TRANS** = transition · **IMAGE PROMPT** = para sa unang frame · **MOTION PROMPT** = para sa galaw sa image-to-video
>
> **Wanted level** ay laging nasa kanang-taas na sulok (sa loob ng safe zone), maliban sa Scene 6.

---

### SCENE 1: HOOK (0:00–0:03)
- **SHOT:** Low-angle wide shot ng 80-ft mall Christmas tree, mabilis na push-in papunta sa gitna ng mga dahon.
- **ACTION:** Kumikislap ang mga ilaw. Sa gitna ng dilim ng dahon, **dalawang dilaw na mata ang kumurap** ("Tree Eyes"). May kaunting usok ng tabako na lumabas sa pagitan ng mga parol.
- **VO/DLG:** wala (text lang, para gumana kahit naka-mute)
- **OST:** *Hindi engineer boyfriend ang gumawa nito.* (0:00–0:01.5) → *Taguan 'yan ng ninong.* (0:01.5–0:03)
- **WANTED:** ☆☆☆☆☆
- **SFX/MUS:** Isang "ting!" ng sleigh bell na sakto sa kurap ng mata. Mahinang mall Christmas muzak sa background.
- **TRANS:** Smash cut
- **IMAGE PROMPT:** `[BASE] low angle view of a giant 80-foot indoor mall Christmas tree with warm gold lights, two glowing yellow eyes peeking from inside the dark branches, thin cigar smoke, pastel pine green background`
- **MOTION PROMPT:** `fast camera push-in toward the center of the tree, eyes blink once slowly, lights twinkle, smoke drifts upward`

---

### SCENE 2: SETUP, "Ang Ninong na Hindi Marunong Tumanggi" (0:03–0:12)
- **SHOT:** Mabilisang flashback montage, parang lumang photo album (sepia → kulay). 3 frames, tig-1.5s, tapos medium shot ng kasalukuyan.
- **ACTION:**
  1. **1714**: Binyag sa lumang simbahan. Kaloy sa likod, nakayuko para kasya sa pinto. Pari: "Ninong?" Kaloy: "...Sige po."
  2. **1898**: Parehong eksena, naka-barong na. "...Sige po."
  3. **2019**: Parehong eksena, may selfie stick ang lahat. "...Sige po." Sa likod, si **Pinsan Jomar** nakikipag-selfie.
  4. **Kasalukuyan:** Dec 1. Notif sa phone: *"13th Month Pay: ₱18,000.00 received."* Proud na tango si Kaloy, naglalabas ng usok na hugis puso.
  5. **Dec 16, 12:00 AM.** Sunod-sunod na notif hanggang mapuno ang screen: *"Merry Christmas Ninong! 🎄"* ×312. Lumabas ang counter: **INAANAK: 312**.
- **VO/DLG (Kaloy, sa camera, kalmado pa):** "312 years na 'ko. 312 din inaanak ko. Hindi ako marunong tumanggi... sa binyag."
- **OST:** *1714 · 1898 · 2019* (sa bawat frame) → *Inaanak: 312* (malaking counter)
- **WANTED:** ☆☆☆☆☆ → ★☆☆☆☆ (sa huling notif)
- **SFX/MUS:** Kampana ng simbahan sa bawat flashback (pare-pareho, pang-comedy repetition) → Messenger pop na pabilis nang pabilis hanggang maging iisang tuloy-tuloy na "BRRRRT"
- **TRANS:** Ang "BRRRRT" ay nagiging tunog ng GTA-style na **wanted star "DING"**
- **IMAGE PROMPT:** `[BASE] three-panel vintage photo album montage of the same tall Kapre giant ducking inside a church at baptisms in 1714, 1898 and 2019, then modern phone flooding with Christmas messages`
- **MOTION PROMPT:** `photo album pages flip quickly, sepia fades to color, phone notifications stack rapidly until the screen overflows`

---

### SCENE 3: COMEDY #1, "Ang Tatlong Taguan" (0:12–0:27)
- **SHOT:** 3 mabilis na mini-scene, may label na parang level select ng video game: **TAGUAN 1/3 · 2/3 · 3/3**.
- **ACTION + DLG (pataas ang absurdity):**
  1. **Ang Balete.** Tumakbo si Kaloy sa dati niyang balete... pero wala na. Ang nandoon: tarpaulin na *"BALETE HEIGHTS Phase 2 – Pre-selling na! 5% DP lang!"* Nakatayo si Kaloy, hawak ang dulo ng tabako na nalalaglag ang abo.
     **Kaloy (deadpan):** "Na-gentrify na pala ako." · **WANTED ★★☆☆☆**
  2. **Simbang Gabi.** Nagpanggap siyang **poste ng Meralco** sa labas ng simbahan, nakataas ang dalawang braso, may nakasabit pang kable sa kanya. Isang batang naka-hoodie ang tumingala, sumisinghot.
     **Bata:** "Ninong... amoy tabako po kayo." · **Kaloy (hindi gumagalaw, bulong):** "Ako'y poste. Ako'y poste lamang." · **WANTED ★★★☆☆**
  3. **Ang 80-ft Mall Tree.** Pumasok siya sa loob ng higanteng mall Christmas tree, nakaposisyon na parang palamuti, may parol sa ulo. Sa baba, isang couple ang nagse-selfie.
     **Girl:** "Babe, engineer boyfriend ko gumawa niyan." · **Boyfriend (tumango, proud):** "Ako 'yan." · **Puno (malalim na boses):** "Hindi." · Napatigil ang couple. **Kaloy (sa sarili):** "...Ayoko na sa mga engineer boyfriend." · **WANTED ★★★★☆**
- **OST:** *TAGUAN 1/3: ❌ GINAWANG SUBDIVISION* · *TAGUAN 2/3: ❌ NAAMOY* · *TAGUAN 3/3: ✅ ...for now*
- **SFX/MUS:** Retro 8-bit "level start" jingle sa bawat taguan, kuliglig sa balete, simbahan na Pasko carol (mahina) sa Simbang Gabi, mall muzak sa tree. Wanted "DING" sa bawat dagdag na star.
- **TRANS:** Zoom out mula sa puno hanggang makita ang buong mall... at ang **311 na batang paparating** sa escalator
- **IMAGE PROMPT:** `[BASE] three game-style mini scenes: Kapre standing at an empty lot with a subdivision pre-selling tarpaulin; Kapre pretending to be an electric post outside a church at dawn with a small child sniffing; Kapre hidden inside a giant mall Christmas tree while a couple takes a selfie below, pastel cranberry background`
- **MOTION PROMPT:** `quick cuts between scenes, cigar ash falls, child sniffs and tilts head, couple freezes mid-selfie and looks up at the tree`

---

### SCENE 4: COMEDY #2, "INAANAK RAID" (0:27–0:42)
- **SHOT:** Wide shot mula sa itaas ng puno. Parang zombie movie sa mall, pero cute.
- **ACTION:**
  - **OST:** *⚠️ WANTED LEVEL: MAX ⚠️* · **WANTED ★★★★★** (kumikislap, may sirena)
  - Dumagsa ang 311 inaanak, sabay-sabay na nakataas ang kamay para mag-**"mano po"**, kaya parang dagat ng kamay na umaabot sa puno.
  - Rule of three ng QR codes:
    1. Isang bata, may hawak na GCash QR sa karton na parang placard sa rally: **"GCASH LANG PO NINONG 🙏"**
    2. Isang teenager, naka-ring light, nagla-live: **"Ninong, shout out kita pag ₱500 pataas."**
    3. Isang **baby sa stroller**, may hawak na laminated na QR **at** printed na invoice: *"PAMASKO FY2026 · Payment Terms: Net 30 · Late fee: tampo"*
  - Tumunog ang Messenger. Chat bubble galing kay **Pinsan Jomar** *(callback sa Ep 1)*:
    > *"Kaloy!! Ninong ka rin pala ng anak ko 🥰"*
    > *"Di ko maalala kailan, pero sure ako ninong ka."*
    > *(typing...)*
    > *"Tsaka pahiram na rin pala 2k, sa 30 😊"*
  - **Kapre Freeze.** Ang usok ng tabako ay naging hugis **"₱"** at lumipad palayo.
- **VO/DLG (Kaloy, pabulong, nanginginig):** "Hindi ito Pasko. Ito'y... audit."
- **OST:** *Jomar: Season 5* (callback sa "Season 4" ng Ep 1)
- **SFX/MUS:** Zombie horde na boses pero cute ("NINOOOONG!"), sirena ng GTA wanted, Messenger pops, at isang dramatic na choir version ng "Jingle Bells"
- **TRANS:** Hard cut sa katahimikan at kulay lavender
- **IMAGE PROMPT:** `[BASE] top-down view of hundreds of cute cartoon children surrounding a giant mall Christmas tree, all raising hands to bless, kids holding GCash QR code signs like protest placards, baby in stroller holding laminated QR and invoice, Kapre frozen inside tree, cigar smoke shaped like peso sign`
- **MOTION PROMPT:** `crowd of children surges toward the tree like a wave, hands reach upward, QR signs bob up and down, peso-shaped smoke floats away`

---

### SCENE 5: COMEDY #3, "Ang Kwentahan" (0:42–0:55)
- **SHOT:** Overhead shot. Nakaupo si Kaloy sa tuktok ng puno, katabi ng bituin, may 312 na pulang sobre na nakapila.
- **ACTION (rule of three ulit):**
  1. Calculator: **₱18,000 ÷ 312 = ₱57.69**. Nag-zoom ang calculator screen, lumabas ang text: *"= 1 Yakult + ½ Chuckie"*.
  2. Mabilisang Tita interruption (pop-up bubble mula sa baba ng puno, parang notif): *"Kaloy! 312 ka na, wala ka pang asawa?"* · *"Pumayat ka! Puro ka puyat?"* · *"Bakit 'di ka na lang maging engineer boyfriend?"* Tinakpan ni Kaloy ang tenga gamit ang dalawang parol.
  3. Isa-isang nilagyan ng ₱50 ang sobre. Sa ika-312 na sobre, wala nang pera. Kumuha siya ng papel at sumulat: *"IOU ₱50 – Ninong Kaloy (Pasko 2027)"*. Napatigil siya, napatingin sa papel. **Callback sa alkansya ni Badong sa Ep 1.**
- **VO/DLG (Kaloy, deadpan, sa camera):** "312 years na 'ko. Ngayon ko lang naintindihan ang tunay na kahulugan ng Pasko. ...Ang Pasko ay utang."
- **OST:** *Natira: ₱0.00 · Tabako: 1 (huling stick)*
- **WANTED:** ★★★★★ → nag-flicker
- **SFX/MUS:** Calculator beeps, isang malungkot na kazoo version ng "Ang Pasko ay Sumapit" (public domain melody, i-arrange mo nang sarili), tunog ng papel na sinusulatan
- **TRANS:** **Record scratch**, tapos biglang tahimik
- **IMAGE PROMPT:** `[BASE] overhead shot of Kapre sitting at the top of a giant Christmas tree beside the star, rows of red envelopes, calculator showing division, small paper IOU note in his hand, dusty lavender background, deadpan stare`
- **MOTION PROMPT:** `Kapre slowly stuffs envelopes one by one, pauses on the last one, writes a note, stares at camera without blinking`

---

### SCENE 6: ARAL (0:55–1:03)
- **SHOT:** Mabagal na push-in. Walang wanted stars. Walang OA.
- **ACTION:** Muted navy ang background. Tahimik. Dahan-dahang umakyat si **Ising**, ang pinakamaliit na inaanak, sa puno. Inabot niya kay Kaloy ang isang **drawing**: si Kaloy at si Ising, magkahawak-kamay, may nakasulat na *"Ninong ko"*. Tumingin si Kaloy sa drawing. Nabitawan niya ang tabako. Isang luha lang.
- **DLG (Ising, mahina):** "Ninong, okay lang po kahit wala. Gusto ko lang po kayo makita."
- **VO (Kaloy, mahinahon, walang biro):**
  "Hindi mo kailangang maging mayaman para maging mabuting ninong.
  Ang pinaka-naaalala ng bata...
  ay kung sino ang dumating."
- **OST:** mga salita lang ng VO, isa-isang lumalabas, puti sa navy
- **SFX/MUS:** Total silence sa unang 1 second, tapos isang mahinang music box na may 3 nota lang
- **TRANS:** Slow dissolve
- **IMAGE PROMPT:** `[BASE] small girl in red dress with pigtails handing a crayon drawing to a tall Kapre sitting atop a Christmas tree, the drawing shows them holding hands, single tear on Kapre's cheek, muted midnight navy background, soft warm rim light from Christmas lights, no UI`
- **MOTION PROMPT:** `very slow camera push-in, girl extends drawing, Kapre's cigar slowly falls, one tear rolls down, lights glow softly`

---

### SCENE 7: PUNCHLINE + LOOP (1:03–1:13)
- **SHOT:** Close-up kay Ising, tapos medium shot kay Kaloy. Bumalik ang pastel green.
- **ACTION:**
  1. Ngumiti si Ising. Tapos, walang pagbabago sa mukha, inilabas niya mula sa likod ang **laminated na GCash QR**.
     **Ising (sweet pa rin):** "...Pero kung meron po, GCash na lang."
  2. Biglang bumalik ang **WANTED ★★★★★** na may sirena. Sa baba, narinig ang 311: **"NINOOOONG!"**
  3. **Kapre Freeze**, tapos dahan-dahang umatras si Kaloy papasok sa loob ng puno. Dilim ng dahon. **Dalawang dilaw na mata na kumukurap** – parehong frame ng Scene 1. **(LOOP POINT)**
- **VO/DLG (Kaloy, bulong mula sa loob ng puno):** "...Wala tayong nakita."
- **OST:** *Hindi engineer boyfriend ang gumawa nito.* (lumalabas ulit, kaparehong font at posisyon ng Scene 1, para seamless ang loop)
- **SFX/MUS:** Music box → biglang GTA sirena → "NINOOOONG!" → katahimikan → sleigh bell "ting!" (parehong SFX ng Scene 1)
- **TRANS:** Hard cut pabalik sa Scene 1 kapag naka-loop
- **IMAGE PROMPT:** `[BASE] close-up of small girl smiling sweetly while holding up a laminated GCash QR code, then Kapre slowly retreating backward into dark Christmas tree branches until only glowing yellow eyes remain, pastel pine green background`
- **MOTION PROMPT:** `girl reveals QR card from behind her back, Kapre freezes then slides backward into the branches, only eyes remain, eyes blink once`

---

### SCENE 8: CTA + POST-CREDITS + CLIFFHANGER (1:13–1:18)
- **SHOT:** Kaloy, nakasilip lang ang kalahati ng mukha mula sa puno, hawak ang phone na may "FOLLOW" button.
- **VO/DLG (Kaloy):** "I-follow mo 'ko. Ninong mo na 'ko sa FYP. 'Yan lang ang kaya kong pamasko ngayong taon."
- **OST:** *I-tag mo si Ninong. Alam namin kung saan siya nagtatago 🎄👀*
- **POST-CREDITS (huling 2s):**
  - Sa loob ng puno, may kaluskos. Lumingon si Kaloy. Nandoon din si **Badong** (mustard hoodie, eye bags), nakasiksik, may hawak na sobre.
  - **Badong:** "Pre... 14 lang inaanak ko, pero ninong din ako ni Junjun."
  - Sabay silang napatingin pababa. Ulo ni **Jomar** na sumisilip mula sa ibaba ng puno: **"COUZ! 🥰"**
  - Cut to black. **OST:** *NEXT: Ep 3 – "Exchange Gift: ₱100 ang budget, iPhone ang wishlist"*
- **SFX/MUS:** Messenger pop + "dun dun DUN" + sad trombone "wah-wah" (callback sa Ep 1 ending)

---

## 4. Voice Direction (para sa AI voice o voice actor)

| Scene | Karakter | Linya | Tono | Bilis | Emosyon / Direksyon |
|---|---|---|---|---|---|
| 2 | Kaloy | "312 years na 'ko. 312 din inaanak ko..." | Malalim, kalmado | Mabagal | Parang nagkukwento sa radio. Pause bago ang "...sa binyag." |
| 3.1 | Kaloy | "Na-gentrify na pala ako." | Flat | Normal | Walang emosyon. Ang deadpan ang joke |
| 3.2 | Kaloy | "Ako'y poste. Ako'y poste lamang." | Bulong | Mabilis | Nanginginig, pilit na hindi gumagalaw ang bibig |
| 3.3 | Puno / Kaloy | "Hindi." | Napakalalim, may reverb | Mabagal | Parang boses ng diyos. Isang salita lang |
| 3.3 | Kaloy | "...Ayoko na sa mga engineer boyfriend." | Mahina, inis | Normal | Bulong sa sarili, parang tito na napagod |
| 4 | Kaloy | "Hindi ito Pasko. Ito'y... audit." | Bulong | Mabagal | Takot na takot, pumipiyok sa "audit" |
| 5 | Kaloy | "...Ang Pasko ay utang." | Deadpan | Mabagal | Diretso sa camera, walang kurap |
| 6 | Ising | "Ninong, okay lang po kahit wala..." | Mahina, inosente | Mabagal | Totoo, walang pa-cute. Huwag OA |
| 6 | Kaloy (VO) | "Hindi mo kailangang maging mayaman..." | Mahinahon, mainit | Napakabagal | Parang tatay na nagsasalita sa gabi. Walang biro |
| 7 | Ising | "...Pero kung meron po, GCash na lang." | Sweet pa rin | Normal | **Parehong tono ng linya niya sa Scene 6.** Doon ang tawa |
| 7 | Kaloy | "...Wala tayong nakita." | Bulong | Mabilis | Parang nagtatago sa horror movie |
| 8 | Badong | "Pre... 14 lang inaanak ko, pero ninong din ako ni Junjun." | Paos, pagod | Mabagal | Parehong boses ng Ep 1 |

**ElevenLabs tip:** para kay Kaloy, gumamit ng malalim na male voice, Stability ~35% (para may emosyon), Style ~40%. Para kay Ising, mataas na Stability (~70%) para pareho ang tono sa Scene 6 at 7.

---

## 5. Title + Caption Options

| # | Title | Caption | Hashtags |
|---|---|---|---|
| 1 | **Hindi engineer boyfriend ang gumawa nito 🎄** | Taguan 'yan ng mga ninong. Ninong/ninang ka ng ilan? Comment mo 👇 | #engineerboyfriend #ninong #pasko2026 #pinoyhumor #fyp #pinoytiktok |
| 2 | **POV: Ninong ka ng 312 at ₱18k lang 13th month mo** | ₱57.69 per inaanak. 1 Yakult + ½ Chuckie. Sorry na mga anak 😭 | #13thmonthpay #inaanak #christmasph #relatable #animation #fypシ |
| 3 | **Ang inaanak na may GCash QR 💀** | Akala ko aral na, GCash pala 😭 Tag mo yung ninong mong nagtatago tuwing Disyembre. | #ninang #pamasko #simbanggabi #pinoymemes #taglish #fyp |

**Pinned comment idea:** *"Ilan ang inaanak mo at magkano ang budget mo per bata? Pinakamababa, may shoutout sa Ep 3 👇"*

**Duet / stitch bait:** Sa dulo, sabihin sa caption: *"Stitch mo 'to kung ikaw yung inaanak na may QR 😂"*

---

## 6. Music & Sound Design Map

| Timecode | Music | Key SFX |
|---|---|---|
| 0:00–0:03 | Mahinang mall Christmas muzak | Sleigh bell "ting!" sa kurap ng mata |
| 0:03–0:12 | Upbeat ukulele Christmas loop, 110 BPM | Kampana ng simbahan ×3, Messenger pops na pabilis, "BRRRRT" |
| 0:12–0:27 | 8-bit chiptune Christmas, 125 BPM | Level-start jingle ×3, kuliglig, wanted star "DING" |
| 0:27–0:42 | Dramatic choir "Jingle Bells" (public domain) + trap beat | Sirena, "NINOOOONG!", Messenger pops |
| 0:42–0:55 | Malungkot na kazoo ng Pasko melody | Calculator beeps, papel, record scratch |
| 0:55–1:03 | **SILENCE**, tapos 3-note music box | Wala |
| 1:03–1:13 | Music box → GTA sirena → katahimikan | "NINOOOONG!", sleigh bell "ting!" (callback sa Scene 1) |
| 1:13–1:18 | Outro jingle | Messenger pop, "dun dun DUN", sad trombone |

**Royalty-free na mapagkukunan:** TikTok/CapCut commercial music library, YouTube Audio Library, Pixabay Music. Ang "Jingle Bells" at mga lumang Christmas melody ay public domain, pero gumamit ng **sariling arrangement o royalty-free recording**, hindi ng sikat na recording ng ibang artist.

---

## 7. Editing & Retention Notes

- **Unang 1 second:** may malaking text na sumasakay sa "engineer boyfriend" trend, at gumagalaw na ang camera. Walang logo o intro.
- **Walang shot na lalagpas ng 2.5 seconds** sa Scenes 2–5. Ang Scene 6 lang ang mabagal.
- **Burned-in captions** sa lahat ng dialogue (puting text, makapal na itim na outline, Montserrat ExtraBold o katulad).
- **Wanted stars laging nakikita** maliban sa Scene 6. Ang biglang pagbalik nito sa Scene 7 ang trigger ng tawa.
- **Ising's line sa Scene 7:** huwag lagyan ng music sting bago ang "GCash na lang." Ang katahimikan ang setup.
- **Loop check:** ang huling frame ng Scene 7 (mata sa puno + parehong OST) ay dapat kapareho ng unang frame ng Scene 1. Parehong SFX ("ting!").
- **Safe zone:** iwasang maglagay ng text sa pinakababang 20% at kanang 15% ng screen. Ang wanted stars ay nasa kanang-taas pero **sa loob** ng 15% margin.
- **Timing ng post:** Dec 18–24, 7–9 PM. Pagkatapos ng Pasko, mabilis mamatay ang ninong content.

---

## 8. Series Arc (Badong Chronicles Universe)

| Ep | Bida | Topic | Status |
|---|---|---|---|
| 1 | Badong | Sahod / 13th month na dumaan lang (Pasko Edition) | Tapos (`sahod-badong/script.md`) |
| **2** | **Ninong Kaloy (Kapre)** | **Ninong na nagtatago sa inaanak** | **Ito** |
| 3 | Badong + Kaloy | Exchange gift sa opisina (₱100 budget, iPhone ang wishlist) | Teased sa post-credits |
| Recurring | Pinsan Jomar | Laging may "pahiram, sa 30" | Season 5 na |

---

## 9. Evergreen Swaps (para magamit pagkatapos ng Pasko)

| Pasko version | Evergreen version |
|---|---|
| Hook A ("Hindi engineer boyfriend ang gumawa nito") | "POV: Kapre ka at may nag-aya ulit mag-ninong sa binyag" |
| 80-ft mall Christmas tree | Ordinaryong puno sa park / acacia sa tabi ng barangay hall |
| 13th month ÷ 312 | Sahod ÷ 312 (birthday ng inaanak buong taon) |
| Simbang Gabi na taguan | Taguan sa fiesta ng barangay |
| Pamasko QR | "Ninong, pang-graduation gift po" QR |
| Tita sa Noche Buena | Tita sa binyag ng ika-313 na inaanak |

---

*Trend sources (checked Dec 18, 2026):* [Daily Tribune – Glorietta "engineer boyfriend" Christmas tree](https://tribune.net.ph/2026/11/27/gloriettas-engineer-boyfriend-christmas-tree-takes-over-social-media) · [Cebu Daily News – Christmas bonus jokes](https://cebudailynews.inquirer.net/784164/decoding-christmas-bonus-jokes) · [Manila Bulletin – inaanak/exchange gift issues](https://mb.com.ph/2025/12/23/potluck-exchange-gifts-inaanak-obligations-marcos-shares-thoughts-on-frequent-christmas-issues)
