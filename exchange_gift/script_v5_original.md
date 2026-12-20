# "₱100 ang Budget, iPhone ang Wishlist" – Production Script v5

> **Version:** v5 (upgrade ng `ninong-kapre/script.md` v4)
> **Format:** 9:16 vertical, **58 seconds** (master cut). Ginawa para sa **YouTube Shorts** at **Facebook Reels** (may TikTok cut din)
> **Series:** *Badong Chronicles Universe* – **Episode 3** (sinagot ang cliffhanger ng Ep 2: "Exchange Gift: ₱100 ang budget, iPhone ang wishlist")
> **Studio standard:** sumusunod sa `/mnt/project-files/studio-playbook.md`
> **Release window:** Dec 20–23, 2026 (peak ng office at school Christmas parties)
> **Storyboard preview:** `exchange-gift/storyboard.html` (buksan sa browser)

---

## 0. Production Brief

**Logline:** Sa Christmas party ng BPO ni Badong, ₱100 na lang ang exchange gift dahil "cost-cutting," pero ang nabunot niya ay si Sir Rodel, ang Team Lead na ang wishlist ay "iPhone 17 Pro Max (any color) 😊." Kasama ang bago nilang night-shift security guard na si Ninong Kaloy (Kapre), at si **Siento**, isang ₱100 bill na may sariling buhay at unti-unting nasisira habang lumalala ang gabi.

**Trend na isinabay (na-check Dec 20, 2026):**
| Trend | Paano ginamit |
|---|---|
| **"In this town everybody goes out partying except me"** (isa sa top TikTok/Reels formats ngayong linggo, Peaking) | Hook B at Scene 4: si Kaloy, naka-duty, nakatingin sa party mula sa labas ng salamin. OST: *"In this office everybody goes to the party except me."* |
| **Pinoys na gustong i-scrap ang Christmas party kapalit ng cash** (viral na usapan mula Oct 2026, dahil sa taas ng bilihin) | Setup: memo ng HR na "Cost-cutting: ₱100 na lang ang exchange gift, BYOB (Bring Your Own Baon)" |
| **Hollow block bilang exchange gift** (viral na kwento ng Grade 7 student, at taunang "pangkabuhayan" gift meme) | Comedy #3: regalo ni Kaloy kay Badong |
| **"Bring me" party game** (taunang staple ng Pinoy Christmas party) | Comedy #2, rule of three |
| **Mariah Carey "It's Time" transition** (holiday trend) | Pwedeng gawing sound sa TikTok cut ng Scene 1→2 (opsyonal, gamitin lang ang official sound ng platform) |
| **Mistletoe / Last Christmas** (top 10 PH TikTok songs ngayong linggo) | Pang-background sa party, gamit lang ang official sound sa app (hindi ilalagay sa master file) |

**Ano ang bago sa v5 (vs. v4 ni Ninong Kaloy):**
| Upgrade | Bakit |
|---|---|
| **Siento, ang ₱100 bill na may mukha**, bilang running gag at mascot | Mas personal kaysa HP bar o wanted stars. May mukha, kaya may emosyon. Nakikita kahit naka-mute. Pwede pang gawing sticker o profile pic ng page |
| **Platform Cut Plan** (YT Shorts / FB Reels / TikTok) | Hiniling mismo para sa YT Shorts at FB Reels. Iba ang ugali ng viewer sa bawat app, kaya iba ang unang 2 seconds, captions, at CTA |
| **Storyboard thumbnails kada scene** (`storyboard.html`, SVG) | Naka-check na sa playbook. Makikita agad ang komposisyon at kulay bago mag-generate ng AI video |
| **Mas mahigpit na timing: 58s** (vs. 78s ng v4) | Mas mataas ang completion rate sa Shorts at Reels kapag wala pang 60s. Bawat shot may trabaho |
| **Double-punchline structure**: aral → punchline → *pangalawang* punchline sa loop | Dalawang tawa sa dulo imbes na isa, at ang pangalawa ang nagpapa-replay |
| **Comment-to-Part-2 trigger** | May tanong sa dulo na ang sagot ay magiging content ng susunod na video |

> Dala pa rin ang lahat ng v4 standards: Trend Layer, Relatability Check, Evergreen Swaps, hiwalay na IMAGE + MOTION prompt, voice direction table, A/B hook plan, series arc + cliffhanger.

### Relatability Check (kahit hindi ka BPO, ikaw pa rin 'to)
| Eksena | Sino ang makaka-"ako 'to" |
|---|---|
| ₱100 budget, iPhone ang wishlist | Lahat ng nag-exchange gift sa office, school, o barkada |
| Shopee cart na laging lampas dahil sa shipping fee | Lahat ng online shopper |
| "Bring me ₱1,000!" at walang gumalaw | Lahat ng nasa pagitan ng sahod |
| Hollow block na regalo | Lahat ng nakatanggap ng "regalong di mo alam kung joke" |
| Guard na nakatingin lang sa party | Lahat ng naka-duty sa Pasko: nurses, guards, BPO, riders |
| Si Siento na nalulukot | Lahat ng may huling ₱100 sa wallet |

---

## 1. Character Sheet

### BADONG (bida, galing Ep 1)
- **Trabaho:** Customer service agent sa BPO, night shift.
- **Itsura:** bilog na ulo, malaking mata na may **eye bags** (signature), mustard hoodie, ID lace na may 5 keychain, laging may hawak na kape sa tumbler na may sticker na "Sana All."
- **Personality:** mabait, laging gipit, hindi marunong magpakitang-gipit. Gusto laging "presentable" ang regalo.
- **Signature expressions:**
  1. **"Loading Face"**: buffering na bilog sa noo kapag nag-iisip ng pera
  2. **"Ngiting Pang-Customer"**: pilit na ngiti na may kumikinang na ngipin, kapag kausap ang boss
  3. **"Kaluluwang Lumalabas"**: lumalabas ang maliit na multo sa bibig niya kapag talo
- **Boses:** paos, pagod, pero mabilis magsalita kapag kinakabahan.

### SIENTO (bagong running gag at mascot)
- Isang **₱100 bill na may malalaking mata at maliit na braso't binti**, kulay violet. Nakatira sa wallet ni Badong. Walang dialogue, puro reaksyon at maliliit na tunog ("eep!").
- **Condition meter (running gag, kita kahit naka-mute):**
  1. 💜 **Bagong-bago**, plantsado, proud (Scene 1–2)
  2. 😰 **Pinagpapawisan** (Scene 3)
  3. 🫠 **Nalukot** (Scene 4)
  4. 🩹 **May scotch tape** (Scene 5)
  5. 🪙 **Naging barya** (Scene 7 loop), tapos bumalik sa bagong-bago (loop)
- **Bawal ilagay ang mukha ng tunay na tao sa bill.** Generic na violet bill lang na may "100" at mukha ni Siento mismo.

### NINONG KALOY (galing Ep 2)
- 312-taong-gulang na Kapre, ngayon ay **night-shift security guard sa building ng BPO** ni Badong (dito siya napadpad matapos ang mall). Parehong design: dilaw na mata, bigote na parang walis tingting, maliit na santa hat, tabako na may usok na nag-iibang hugis.
- **Bago:** may suot na guard cap na maliit din, at may logbook.

### SIR RODEL (bagong karakter, Team Lead)
- Payat, naka-polo na nakatuck in, laging may lanyard na may "TL" na badge, laging naka-earphone sa isang tenga. Laging naka-smile emoji ang pananalita. Hindi masamang tao, *unaware* lang.

### PINSAN JOMAR (post-credits cameo)
- Parehong design. Messenger lang ang presensya.

**Color palette:**
| Gamit | Kulay | Hex |
|---|---|---|
| Background (party, masaya) | Pastel mint | `#BFE6D6` |
| Background (gastos / tensyon) | Pastel coral | `#F5B7A8` |
| Background (gipit / talo) | Dusty lilac | `#C9C1E3` |
| Background (aral) | Muted midnight navy | `#26304D` |
| Hoodie ni Badong | Mustard | `#D9A93B` |
| Siento | Violet | `#A98BD9` |
| Balat ni Kaloy | Kape | `#7A5236` |
| Mata ni Kaloy | Glowing yellow | `#FFD84D` |
| Christmas lights accent | Warm gold | `#F6C453` |
| Outline | Halos itim | `#1E1E24` (4–6 px) |

**Base AI style prompt (idikit sa simula ng bawat IMAGE PROMPT):**
`flat 2D cartoon, thick black outlines, muted pastel background, simple shapes, big expressive eyes with heavy eye bags, Filipino office worker in mustard hoodie, Gumball-style exaggerated expressions, small sentient violet 100-peso-style bill with big cartoon eyes (no real person's portrait), BPO office Christmas party decor, clean vector look, 9:16 vertical`

---

## 2. Tatlong HOOK Options + A/B Plan

| # | Hook (unang 0–2s) | Bakit gumagana |
|---|---|---|
| **A (recommended)** | Close-up ng office whiteboard: **"EXCHANGE GIFT 🎁 Budget: ₱100"** at sa ilalim, papel na nabunot: **"Sir Rodel – Wishlist: iPhone 17 Pro Max (any color) 😊"**. Hard cut sa mukha ni Badong, walang kurap. Sa bulsa niya, sumilip si Siento, at nahimatay. | Ang contrast (₱100 vs iPhone) ay naiintindihan agad kahit naka-mute, at may visual na tawa sa unang 2 seconds |
| B | Trend format. Si Kaloy, naka-guard uniform, nakatingin sa party sa likod ng salamin, malungkot ang tabako. **OST:** *"In this office everybody goes to the Christmas party except me."* Tapos biglang may kumatok sa salamin: si Badong, umiiyak, may hawak na ₱100. | Sumasakay sa format na peaking ngayong linggo. Kilala ng algorithm ang pattern |
| C | **OST:** *"Comment mo yung pinaka-walang kwentang regalong natanggap mo sa exchange gift 👇"* habang binubuksan ni Badong ang kahon na may hollow block | Engagement bait. Lahat may kwento nito |

**A/B test plan:**
1. **YT Shorts:** Hook A (mas malinaw ang "kwento" para sa YT audience na mas nakikinig sa narrative).
2. **FB Reels:** Hook A rin, pero sa loob ng 24 oras mag-post ng **Hook C** version sa page para sa comments (mahilig mag-comment ang FB audience ng sariling kwento).
3. **TikTok:** Hook B (trend format, mas malakas sa FYP ng TikTok).
4. Pagkatapos ng 48 oras, ikumpara: **3-second hold**, **average watch time**, at **comments per 1k views**. Ang panalo ang default hook format ng Ep 4.

---

## 3. Full Shot List & Script

> **Legend:** **SHOT** = camera framing · **ACTION** = galaw · **VO/DLG** = dialogue · **OST** = on-screen text · **SIENTO** = condition ni Siento · **SFX/MUS** = tunog · **TRANS** = transition · **IMAGE PROMPT** = unang frame · **MOTION PROMPT** = galaw sa image-to-video
>
> **Siento** ay laging nakasilip sa bulsa o wallet ni Badong, kanang-baba ng karakter (pero **hindi** sa ilalim na 20% ng screen), maliban sa Scene 6.

---

### SCENE 1: HOOK (0:00–0:02)
- **SHOT:** Mabilis na tilt-down mula sa whiteboard papunta sa mukha ni Badong (whip pan, 0.3s).
- **ACTION:** Whiteboard: *EXCHANGE GIFT 🎁 Budget: ₱100.* Nakadikit ang nabunot na papel: *"Sir Rodel – Wishlist: iPhone 17 Pro Max (any color) 😊"*. Cut sa mukha ni Badong: nanlaki ang mata, lumabas ang **Loading Face**. Sumilip si Siento sa bulsa ng hoodie, nakita ang papel, at **nahimatay paatras**.
- **VO/DLG:** wala (text lang, para gumana kahit naka-mute, lalo sa FB)
- **OST:** *Budget: ₱100* (kaliwa) · *Wishlist: iPhone* (kanan) · may malaking **"VS"** sa gitna na parang fighting game
- **SIENTO:** 💜 bagong-bago → nahimatay
- **SFX/MUS:** Fighting game "ROUND 1... FIGHT!" style na announcer sting (sariling recording o royalty-free) · maliit na "eep!" ni Siento
- **TRANS:** Smash cut
- **IMAGE PROMPT:** `[BASE] office whiteboard reading "EXCHANGE GIFT Budget: 100" with a drawn name slip "Sir Rodel - Wishlist: iPhone", fighting-game VS layout, tired Filipino guy in mustard hoodie staring wide-eyed, tiny violet bill character peeking from hoodie pocket, pastel mint background`
- **MOTION PROMPT:** `fast whip tilt down from whiteboard to the man's face, his eyes widen, loading circle appears on forehead, small bill character faints backward into the pocket`

---

### SCENE 2: SETUP, "Ang Memo" (0:02–0:09)
- **SHOT:** Medium shot ng Badong sa cubicle, tapos insert ng email sa monitor.
- **ACTION:**
  1. Email sa monitor mula sa HR: *"Due to cost-cutting, this year's party: ₱100 exchange gift, BYOB (Bring Your Own Baon), and 'Pa-raffle' is now 'Pa-ramdam.' Merry Christmas! 🎄"*
  2. Sa tabi ni Badong, si **Sir Rodel** dumaan, naka-earphone sa isang tenga, nag-thumbs up: "Excited na 'ko sa gift ko ha! 😊"
  3. Binuksan ni Badong ang wallet. Si Siento lang ang laman. Nagkatinginan sila. Sumaludo si Siento, parang sundalong handa sa giyera.
- **VO/DLG (Badong, sa camera, pabulong):** "Si Siento lang ang natira sa 13th month ko. Siya na ang huling pag-asa ng pamilya."
- **OST:** *Memo ng HR: "Pa-raffle" → "Pa-ramdam"* · *Natira sa 13th month: 1 Siento*
- **SIENTO:** 💜 sumasaludo
- **SFX/MUS:** Outlook "ding," upbeat office ukulele Christmas loop (110 BPM), military drumroll sa saludo ni Siento
- **TRANS:** Ang drumroll ay nagiging "add to cart" click
- **IMAGE PROMPT:** `[BASE] cubicle with monitor showing HR email about cost-cutting Christmas party, team lead in tucked polo giving thumbs up while wearing one earbud, tired guy opening a wallet containing only a small violet bill character saluting, pastel mint background`
- **MOTION PROMPT:** `team lead walks past giving thumbs up, wallet opens, bill character stands up and salutes, man nods solemnly`

---

### SCENE 3: COMEDY #1, "Ang Shopee Cart ng Pag-asa" (0:09–0:19)
- **SHOT:** Phone screen POV (Shopee-style app, **generic na orange app, walang tunay na logo**), may maliit na Badong sa kanto ng screen na nagre-react. Tig-~3s ang bawat item.
- **ACTION (rule of three, pataas ang OA):**
  1. Search: *"iPhone 17 Pro Max."* Result: **iPhone case lang, ₱99**. Add to cart. *Shipping fee: ₱45.* **Total: ₱144 ❌** · Si Siento, nag-sign of the cross.
  2. Search: *"iPhone murang-mura."* Result: **iPhone na laruan, may ilaw at tumutugtog ng "Jingle Bells," ₱89.** Free shipping! Pero sa review: *"⭐ Nag-ring habang natutulog anak ko, 3AM, 'Happy Birthday' ang kanta."* Badong: "...Pwede na." **❌** dahil biglang naging ₱101 sa checkout (voucher expired).
  3. Search: *"kahit ano basta Apple."* Result: **Isang kilong mansanas (apple), ₱98.** Badong, nag-isip nang malalim. Lumabas ang Loading Face. Tapos tumango. Final: **screen protector na pang-iPhone 17 Pro Max, ₱100 exactly**.
     **Badong (seryoso, sa camera):** "Wala akong mabibigay na iPhone. Pero kaya kong protektahan ang pangarap niya."
- **OST:** *Attempt 1/3: ❌ Shipping fee* · *Attempt 2/3: ❌ Voucher expired* · *Attempt 3/3: ✅ Protektado ang pangarap*
- **SIENTO:** 😰 pinagpapawisan nang todo, nakatingin sa total
- **SFX/MUS:** "Add to cart" click ×3, cash register "ka-ching" na biglang nag-pitch down (sa ❌), laruan na "Jingle Bells" na sintunado (sariling arrangement, public domain melody)
- **TRANS:** Swipe-up na parang closing ng app → party lights
- **IMAGE PROMPT:** `[BASE] smartphone screen showing a generic orange shopping app with a phone case product and total price, small inset of tired man reacting, sweating violet bill character on his shoulder, pastel coral background`
- **MOTION PROMPT:** `screen scrolls through three products quickly, red X stamps appear twice, final green check, bill character wipes sweat from forehead`

---

### SCENE 4: COMEDY #2, "Bring Me" (0:19–0:31)
- **SHOT:** Wide shot ng party sa pantry ng BPO (may tarpaulin na *"HAPPY HOLIDAYS TEAM ALPHA – Christmas Party 2026"*, pancit sa styro, isang bandehado ng spaghetti para sa 40 tao). **Opening shot:** sa labas ng glass door, si **Kaloy**, naka-guard uniform, hawak ang logbook, nakatingin sa loob. **OST:** *"In this office everybody goes to the party except me."* Usok ng tabako na hugis 🥲.
- **ACTION:** Host (si Sir Rodel, may mic na pang-karaoke): "Okay team! BRING ME!" (rule of three)
  1. **"Bring me: ballpen!"** → 40 ballpen agad na itinaas. Ang mabilis! (BPO kasi.)
  2. **"Bring me: lipstick!"** → Lahat ng babae, pati si Kaloy sa labas ng salamin, nag-angat ng lipstick. Nagkatinginan ang lahat. Kaloy: "...Pang-guard lang 'yan, pang-pirma sa logbook." (Nakasulat sa logbook: puro kiss mark)
  3. **"Bring me: ₱1,000 cash!"** → **TOTAL SILENCE.** Huminto ang music. 40 tao, hindi gumagalaw. May kuliglig sa aircon. Isang tao lang ang nagtaas ng kamay, si Badong, may hawak na **IOU** (callback Ep 1 & 2): *"IOU ₱1,000 – Badong (Sahod sa 30)."* Si Siento, nagtago sa ilalim ng hoodie.
- **VO/DLG (Badong, nanginginig):** "Sir... pwede po bang installment ang Bring Me?"
- **OST:** *Ballpen: 40 · Lipstick: 12 (+1 Kapre) · ₱1,000 cash: 0 · IOU: 1*
- **SIENTO:** 🫠 nalukot sa kaba
- **SFX/MUS:** Party Christmas trap beat (royalty-free) → **record scratch** sa ₱1,000 → kuliglig → isang "pop" ng Messenger (wala, si Siento lang pala natumba)
- **TRANS:** Spotlight sa Sir Rodel: "OKAY! OPENING OF GIFTS!" → zoom sa regalo
- **IMAGE PROMPT:** `[BASE] BPO office pantry Christmas party with tarpaulin, styrofoam food, team lead with karaoke mic, coworkers frozen silent, tired man raising a handwritten IOU paper, tall skinny Kapre security guard with glowing yellow eyes and tiny Santa hat watching from outside a glass door, pastel coral background`
- **MOTION PROMPT:** `crowd raises ballpens fast, then freezes completely, man slowly raises an IOU paper, Kapre presses face against glass door, cigar smoke shaped like a sad emoji`

---

### SCENE 5: COMEDY #3, "Opening of Gifts" (0:31–0:41)
- **SHOT:** Mabilis na close-ups sa pagbubukas ng regalo, parang unboxing video (top-down).
- **ACTION (rule of three):**
  1. **Sir Rodel** binuksan ang regalo ni Badong: screen protector. Ngumiti siya. "Wow, salamat Badong! 😊" ...Pause. "...Wala pa 'kong iPhone, pero okay lang. Motivation." Nagkatinginan si Badong at Siento: *nakalusot*.
  2. Si **Badong** naman ang may regalo, galing sa nabunot niyang **Kaloy** (pinapasok na siya ni Sir Rodel sa party, kasi wala raw maglalaro ng "Bring me" na Kapre sa labas). Napakabigat ng kahon, kailangan pang hilahin ng tatlong tao. Binuksan: **isang hollow block** na may ribbon.
  3. **Kaloy (proud, seryoso):** "Para sa pundasyon ng bahay mo. Isa-isa lang. Sa 2089, may bahay ka na." · Tumingin si Badong sa hollow block. Tumingin sa camera. **Kaluluwang Lumalabas.** · Tapos binuksan ni Kaloy ang sarili niyang regalo galing sa isang officemate: **air freshener na "Pine Forest"**. Naiyak si Kaloy: "...Amoy bahay."
- **OST:** *Gift 1: Screen protector (walang phone) · Gift 2: Hollow block (walang bahay) · Gift 3: Amoy-gubat (walang gubat)*
- **SIENTO:** 🩹 may scotch tape na, pero ngumingiti
- **SFX/MUS:** Unboxing "whoosh," mabigat na "THUD" ng hollow block (kasama ang pag-alog ng camera), isang malungkot na harmonica na 2 nota lang para kay Kaloy
- **TRANS:** Ang "THUD" ay nag-echo, tapos dahan-dahang nawala ang lahat ng tunog
- **IMAGE PROMPT:** `[BASE] top-down unboxing close-ups: team lead holding a phone screen protector with a polite smile; tired man opening a heavy gift box containing a single concrete hollow block with a red ribbon; tall Kapre guard with tiny Santa hat holding a pine air freshener with teary glowing eyes, dusty lilac background`
- **MOTION PROMPT:** `three quick unboxing cuts, heavy box lands with a camera shake, man stares at the hollow block, a tiny ghost floats out of his mouth, Kapre sniffs the air freshener and tears up`

---

### SCENE 6: ARAL (0:41–0:48)
- **SHOT:** Mabagal na push-in. Walang Siento sa frame. Walang OST na nakakatawa. Walang music.
- **ACTION:** 3 AM, fire exit ng building, muted navy na background, ilaw lang ng city at isang parol. Magkatabing nakaupo sa hagdan si Badong at Kaloy. Hati sila sa isang pancit canton (walang itlog, callback sa playbook detail). Ang hollow block ang ginawa nilang mesa. Sa malayo, may fireworks na maliit lang.
- **DLG (Badong, mahina):** "Pasensya ka na, Ninong. ₱100 lang talaga kaya ko."
- **VO (Kaloy, mahinahon, walang biro):**
  "Hindi mo kailangang magpanggap na kaya mo lahat.
  Ang ₱100 na galing sa puso,
  hindi kailanman kulang."
- **OST:** mga salita ng VO, isa-isang lumalabas, puti sa navy
- **SFX/MUS:** Total silence sa unang 1 second, tapos mahinang hangin, at isang music box na 3 nota lang (parehong music box ng Ep 2, para pamilyar sa nanood)
- **TRANS:** Slow dissolve sa mint
- **IMAGE PROMPT:** `[BASE] two characters sitting on a fire exit staircase at night, tired man in mustard hoodie and tall Kapre guard sharing one cup of instant pancit canton, using a hollow block as a small table, city lights and a single parol lantern, muted midnight navy background, soft warm rim light, no UI, no text`
- **MOTION PROMPT:** `very slow camera push-in, steam rises from noodles, Kapre gently pats the man's head with a huge hand, small distant fireworks`

---

### SCENE 7: PUNCHLINE ×2 + LOOP (0:48–0:55)
- **SHOT:** Hard cut pabalik sa opisina, mint background, medium shot.
- **ACTION:**
  1. **Punchline 1:** Kinabukasan. Dumating si Sir Rodel, may hawak na **bagong iPhone**, kumikinang. Nakadikit na ang screen protector ni Badong. "Badong! Binili ko na gamit 13th month ko. Bagay sa regalo mo! 😊" Si Badong, **Ngiting Pang-Customer**, tapos tumingin kay Siento. Si Siento, naging **barya** sa kaba (🪙).
  2. **Punchline 2 (loop setup):** Lumapit si Sir Rodel sa whiteboard, binura ang "₱100" at sinulatan ng: **"New Year's Party: ₱100 ulit 😊"**. Dinikitan ng bagong papel: *"Sir Rodel – Wishlist: AirPods Pro (para bagay sa iPhone)."* Nilagay sa harap ni Badong ang fishbowl: "Bunot ka na ulit!" Bumunot si Badong... **"Sir Rodel."**
  3. Cut sa mukha ni Badong: nanlaki ang mata, Loading Face. Si Siento, bumalik sa pagiging bagong ₱100, sumilip sa bulsa, nakita ang papel, **nahimatay paatras**. Parehong frame ng Scene 1. **(LOOP POINT)**
- **VO/DLG:** Sir Rodel: "Same budget ha! Kaya 'yan! 😊" · Badong: (walang salita, hininga lang)
- **OST:** *Budget: ₱100* · *Wishlist: AirPods* (kaparehong "VS" layout ng Scene 1, para seamless ang loop kahit iba ang item)
- **SFX/MUS:** Sparkle "✨" sa iPhone, coin drop "ting" kay Siento, marker sa whiteboard, tapos ang **parehong "ROUND 1... FIGHT!" sting** ng Scene 1 → "eep!"
- **TRANS:** Hard cut pabalik sa Scene 1 kapag naka-loop
- **IMAGE PROMPT:** `[BASE] office scene, team lead proudly holding a shiny new smartphone, tired man with forced customer-service smile, small violet bill character turning into a coin, then whiteboard updated with "New Year's Party: 100" and a new wishlist slip, pastel mint background`
- **MOTION PROMPT:** `phone sparkles, bill character turns into a coin with a pop, team lead writes on whiteboard, man draws a slip from a fishbowl, eyes widen, bill faints backward into pocket`

---

### SCENE 8: CTA + POST-CREDITS + CLIFFHANGER (0:55–0:58, + 2s button)
- **SHOT:** Badong at Kaloy, magkatabi, nakatingin sa camera. Hawak ni Badong ang hollow block na parang trophy.
- **VO/DLG (Badong):** "I-follow mo kami. Libre 'yan. ₱0 budget, pero may puso."
- **OST (CTA, iba-iba kada platform, tingnan ang Section 4):** *Comment mo yung pinaka-weird na regalong natanggap mo. Gagawin naming episode ang pinaka-OA 👇*
- **POST-CREDITS (huling 2s):**
  - Messenger pop. Chat ni **Pinsan Jomar** (Season 6 na):
    > *"COUZ! May family Kris Kringle tayo 🥰"*
    > *"Ikaw nabunot ko."*
    > *"Pwede ikaw na muna bumili ng regalo mo? Bayaran kita sa 30 😊"*
  - Tumingin si Badong sa camera. Si Kaloy, dahan-dahang ibinaba ang hollow block sa harap ni Badong, parang sinasabing "para kay Jomar."
  - Cut to black. **OST:** *NEXT: Ep 4 – "Media Noche: Bawal matulog... pero night shift ka"*
- **SFX/MUS:** Messenger pop + "dun dun DUN" + sad trombone "wah-wah" (parehong ending ng Ep 1 at 2, signature ng series)

---

## 4. Platform Cut Plan (BAGO sa v5)

| | **YouTube Shorts** | **Facebook Reels** | **TikTok** |
|---|---|---|---|
| **Haba** | 58s master (wala pang 60s para sa pinakamataas na completion) | 58s master. Opsyonal: 45s "tight cut" (tanggalin ang Attempt 2 ng Scene 3 at ang lipstick ng Scene 4) | 58s master |
| **Hook** | A | A (tapos Hook C bilang 2nd post) | B (trend format) |
| **Unang frame** | Malinaw na "₱100 VS iPhone" (nagsisilbing thumbnail sa Shorts feed) | Parehong frame, pero **mas malaki ang text** (madalas naka-mute at maliit ang screen sa FB) | Kaloy sa likod ng salamin + trend OST |
| **Captions** | Burned-in + i-upload din ang .srt para sa auto-translate | **Burned-in, laging naka-on.** Malaking font. Mas maraming naka-mute na viewer sa FB | Burned-in |
| **Sound** | Original audio lang sa master (para iwas Content ID). Walang copyrighted song | Original audio lang. Pwedeng lagyan ng trending sound gamit ang FB music library (mahina, background lang) | Pwedeng palitan ang party BGM ng official "Mistletoe" o "Last Christmas" sound sa app (mahina, background lang) |
| **CTA** | "Subscribe para sa Ep 4" + **Related Video link** sa Ep 2 (Ninong Kaloy) | "I-share mo sa GC ng office niyo" (FB = share platform, lalo sa group chats) | "Stitch mo 'to kung ikaw ang nakatanggap ng hollow block" |
| **Title / caption** | Title #1 (Section 6) | Caption #2, may tanong sa unang linya | Caption #3 |
| **Best time to post** | 6–8 PM | 12–1 PM (lunch break ng mga empleyado) o 8–10 PM | 7–9 PM |
| **Cover** | Frame ng "VS" (Scene 1) | Frame ng hollow block reveal (Scene 5), may text "₱100 lang daw..." | Auto (first frame) |

**Safe zone per platform:** Sa YT Shorts, mas mataas ang UI sa baba (title + subscribe), kaya iwasan ang **baba 25%**. Sa FB Reels, iwasan ang kanan 15% (reactions) at baba 20%. Ang Siento at lahat ng OST ay nasa gitnang 60% ng screen para ligtas sa lahat.

---

## 5. Voice Direction (para sa AI voice o voice actor)

| Scene | Karakter | Linya | Tono | Bilis | Emosyon / Direksyon |
|---|---|---|---|---|---|
| 2 | Sir Rodel | "Excited na 'ko sa gift ko ha! 😊" | Masigla, corporate | Mabilis | Parang nasa town hall. Literal na naririnig ang smiley |
| 2 | Badong | "Si Siento lang ang natira sa 13th month ko..." | Pabulong, seryoso | Mabagal | Parang nagkukwento ng giyera. Pause bago ang "pamilya" |
| 3 | Badong | "...Pwede na." | Talo | Normal | Buntong-hininga bago magsalita |
| 3 | Badong | "Pero kaya kong protektahan ang pangarap niya." | Seryoso, heroic | Mabagal | Parang trailer ng pelikula. Ang seryosong tono ang joke |
| 4 | Kaloy | "...Pang-guard lang 'yan, pang-pirma sa logbook." | Malalim, depensibo | Mabilis | Nahuli, nagpapalusot |
| 4 | Badong | "Sir... pwede po bang installment ang Bring Me?" | Nanginginig | Mabagal | Pumipiyok sa "installment" |
| 5 | Sir Rodel | "...Wala pa 'kong iPhone, pero okay lang. Motivation." | Masigla pa rin | Normal | Totoong positive, walang sarcasm. Doon ang tawa |
| 5 | Kaloy | "Para sa pundasyon ng bahay mo... Sa 2089, may bahay ka na." | Malalim, proud | Mabagal | Seryosong ninong. Hindi niya alam na nakakatawa |
| 5 | Kaloy | "...Amoy bahay." | Paos, naiiyak | Napakabagal | Totoong tinamaan. 2 salita lang |
| 6 | Badong | "Pasensya ka na, Ninong. ₱100 lang talaga kaya ko." | Mahina, nahihiya | Mabagal | Walang biro. Parang anak sa tatay |
| 6 | Kaloy (VO) | "Hindi mo kailangang magpanggap na kaya mo lahat..." | Mahinahon, mainit | Napakabagal | Parehong boses ng aral sa Ep 2 |
| 7 | Sir Rodel | "Same budget ha! Kaya 'yan! 😊" | Masigla | Mabilis | Parehong energy ng Scene 2, para ma-callback |
| 8 | Badong | "I-follow mo kami. Libre 'yan..." | Paos pero masaya | Normal | Kaunting ngiti sa boses |

**ElevenLabs tip:** Badong = male voice, Stability ~40%, Style ~45% (para lumabas ang piyok). Sir Rodel = mas mataas na Stability (~70%) para "corporate na laging pareho." Kaloy = parehong settings ng Ep 2.

---

## 6. Title + Caption Options

| # | Title | Caption | Hashtags |
|---|---|---|---|
| 1 (YT Shorts) | **₱100 ang budget, iPhone ang wishlist 💀** | Nabunot ko si boss. Screen protector na lang, para protektado ang pangarap niya 🥲 | #shorts #exchangegift #christmasparty #pinoyhumor #badongchronicles #animation |
| 2 (FB Reels) | **Yung exchange gift sa office niyo, ganito rin ba? 😭** | Bring me ₱1,000 tapos walang gumalaw 💀 I-share mo sa GC ng office niyo, tingnan natin kung sino tatamaan. | #exchangegift #officeparty #pinoymemes #relatable #paskongpinoy #reels |
| 3 (TikTok) | **In this office everybody goes to the party except me 🥲** | Tapos hollow block pa natanggap 😭 Stitch mo 'to kung ikaw rin. | #inthistown #exchangegift #hollowblock #pinoytiktok #fyp #taglish |

**Pinned comment idea:** *"Ano ang pinaka-weird na regalong natanggap mo? 👇 Ang pinaka-OA, gagawin naming susunod na episode (at bibigyan namin ng credit sa video) 🎁"*

**Comment-to-Part-2 trigger (BAGO):** Mag-reply gamit ang **video reply** sa top 3 comments (YT: "Reply with Short," FB: "Reply with Reel," TikTok: "Reply with video"). Si Siento ang magre-react sa regalo ng commenter. 5–8s lang bawat isa, parehong style. Libreng 3 extra posts na may built-in audience.

---

## 7. Music & Sound Design Map

| Timecode | Music | Key SFX |
|---|---|---|
| 0:00–0:02 | Wala | "ROUND 1... FIGHT!" sting, "eep!" ni Siento |
| 0:02–0:09 | Upbeat office ukulele Christmas loop, 110 BPM | Outlook "ding," military drumroll |
| 0:09–0:19 | Parehong loop, mas mabilis (120 BPM) | Add-to-cart click ×3, pitch-down "ka-ching," sintunadong laruan |
| 0:19–0:31 | Christmas trap beat (royalty-free) | **Record scratch**, kuliglig, katahimikan |
| 0:31–0:41 | Bouncy unboxing jingle | Whoosh ×3, mabigat na "THUD," 2-note harmonica |
| 0:41–0:48 | **SILENCE**, tapos 3-note music box (parehong motif ng Ep 2) | Hangin, malayong fireworks |
| 0:48–0:55 | Office loop ulit → biglang hinto | Sparkle, coin "ting," marker, **"ROUND 1... FIGHT!"** (loop callback) |
| 0:55–1:00 | Outro jingle | Messenger pop, "dun dun DUN," sad trombone |

**Royalty-free na mapagkukunan:** YouTube Audio Library, Facebook Sound Collection, Pixabay Music, CapCut commercial library. Ang "Jingle Bells" melody ay public domain pero gumamit ng **sariling arrangement**. Ang trending songs (Mistletoe, Last Christmas) ay gamitin **lang** sa loob ng app gamit ang official sound, hindi i-embed sa master file.

---

## 8. Editing & Retention Notes

- **Unang 0.5 second:** nakikita na ang "₱100 VS iPhone." Walang logo, walang intro, walang "Hi guys."
- **Walang shot na lalagpas ng 2 seconds** sa Scenes 1–5 at 7 (mas mahigpit kaysa 2.5s ng v4). Ang Scene 6 lang ang mabagal.
- **Si Siento ang "pang-mute" na kwento:** kahit walang tunog, ang condition niya (bago → pawis → lukot → tape → barya) ang nagkukwento kung gaano kalala na.
- **Burned-in captions** sa lahat ng dialogue (puting text, makapal na itim na outline, Montserrat ExtraBold o katulad). Mas malaki ng 10% sa FB cut.
- **"Bring me ₱1,000" silence:** hayaan ang **buong 1.5 seconds** na tahimik bago lumabas ang IOU. Huwag madaliin.
- **Sir Rodel ay hindi kontrabida.** Laging totoo ang smile niya. Ang comedy ay sa pagiging *unaware* niya, hindi sa pagiging masama.
- **Loop check:** ang huling frame ng Scene 7 (Badong + Loading Face + nahimatay na Siento + "VS" layout) ay dapat kapareho ng composition ng Scene 1. Parehong sting.
- **Timing ng post:** Dec 20–23. Pagkatapos ng Dec 25, gamitin ang Evergreen version (Section 10).

---

## 9. Series Arc (Badong Chronicles Universe)

| Ep | Bida | Topic | Status |
|---|---|---|---|
| 1 | Badong | Sahod / 13th month na dumaan lang | Tapos (`sahod-badong/script.md`) |
| 2 | Ninong Kaloy (Kapre) | Ninong na nagtatago sa inaanak | Tapos (`ninong-kapre/script.md`) |
| **3** | **Badong + Kaloy + Siento** | **Exchange gift: ₱100 budget, iPhone wishlist** | **Ito** |
| 4 | Badong + Kaloy | Media Noche sa night shift: bawal matulog pero naka-duty | Teased sa post-credits |
| Recurring | Pinsan Jomar | Laging may "sa 30" | Season 6 na |
| Recurring | Siento | ₱100 mascot, babalik bilang "barometro" ng pera ni Badong | Bago |

---

## 10. Evergreen Swaps (para magamit pagkatapos ng Pasko)

| Pasko version | Evergreen version |
|---|---|
| Exchange gift sa Christmas party | **Monito-monita sa birthday ng officemate** o "ambagan sa despedida" |
| ₱100 budget vs iPhone | ₱100 ambag vs "sa Samgyup tayo mag-celebrate" |
| "Bring me" sa party | "Bring me" sa team building |
| Hollow block na regalo | Hollow block bilang housewarming gift |
| HR memo na "cost-cutting party" | HR memo na "cost-cutting: wala nang free coffee" |
| New Year's party sa loop | "Next month, birthday ulit ni Sir Rodel" |

---

*Trend sources (checked Dec 20, 2026):* [Virlo – TikTok trends of December 2026 ("In this town everybody goes out partying except me")](https://virlo.ai/trends/2026-12) · [Tokchart – Trending TikTok songs in the Philippines](https://tokchart.com/tiktok-trending-songs/philippines) · [Interaksyon – Pinoys suggest scrapping Christmas parties for cash bonuses](https://interaksyon.philstar.com/trends-spotlights/2026/10/28/321125/pinoys-suggest-scrapping-christmas-parties-favor-cash-bonuses-rising-costs/) · [PEP – Grade 7 student receives hollow block in exchange gift](https://www.pep.ph/news/local/190206/grade-7-student-heartbroken-hollow-block-exchange-gift-a717-20251222)
