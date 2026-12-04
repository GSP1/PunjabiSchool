# Guru Nanak Punjabi School: interactive lessons

Fun, clickable lessons that run in a web browser, used like a PowerPoint.

## Getting started
1. Download this whole folder (on GitHub: green **Code** button → **Download ZIP**) and unzip it onto the classroom laptop or a USB stick. Keep the files together in their folders.
2. Double-click **`index.html`**. It opens the lesson library in Chrome or Edge.
3. Pick a lesson. Inside the lesson, press **F** (or the square button at the top right) to go full screen. The home button at the top left goes back to the library.

```
index.html                  ← the lesson library (start here)
lessons/
  days-of-the-week.html     ← one file per lesson
  new-year.html
  thumbnails/               ← the pictures shown in the library
```

## Adding a new lesson
1. Put the lesson file in `lessons/`, with a home button linking to `../index.html` like the existing lesson has.
2. Add a 16:9 picture for it in `lessons/thumbnails/` (a screenshot of its title slide works well).
3. Open `index.html` in a text editor and copy the block in the `LESSONS` list near the bottom, then change the title, year, date, picture and description. Lessons are grouped into a row per year (Year R, Year 1, …). The newest lesson is featured at the top, and lessons from the last 30 days get a NEW badge.

## ਹਫ਼ਤੇ ਦੇ ਦਿਨ (Days of the Week) · Year R

File: `lessons/days-of-the-week.html`

No internet is needed. If the computer is online, it uses a rounder, friendlier Punjabi font. Offline it uses the computer's own Punjabi font, and everything still works.

### On a phone or tablet
- Turn the phone sideways (landscape). In portrait the slide is very small, so the page asks you to rotate.
- **Android (Chrome):** tap the square full-screen button at the top right. The browser bars disappear and the screen stays in landscape.
- **iPhone:** web pages can't go fully full screen on iPhone, so the full-screen button is hidden there. Turning the phone sideways still gives a good view.

### Moving through the slides
- Big yellow arrows at the bottom, or the **→ / ←** keys.
- A presentation clicker works too (it sends Page Down / Page Up).
- On a touch screen or interactive whiteboard you can tap everything and swipe left or right.
- The dots at the bottom jump straight to any slide.

### What is in the lesson (16 slides)
| # | Slide | What the children do |
|---|-------|----------------------|
| 1 | ਹਫ਼ਤੇ ਦੇ ਦਿਨ | The seven day cards circle a big ੭ ਦਿਨ. Tap a card to hear its day. Press ਚੱਲੋ! to start. |
| 2 | ਹਫ਼ਤੇ ਵਿੱਚ ਕਿੰਨੇ ਦਿਨ? | Tap the clouds one by one to count ੧ to ੭ in Punjabi. |
| 3–9 | One slide per day | Each day is a smiling calendar card in its own rainbow colour, with its number (੧–੭) on top. Tap it to hear the word, **Clap it** to clap the syllables (ਐਤ · ਵਾਰ), and see which day of the week it is (ਪਹਿਲਾ ਦਿਨ, ਦੂਜਾ ਦਿਨ …). Today's day is marked ਅੱਜ. |
| 10 | ਕੀ ਇੱਕੋ ਜਿਹਾ ਹੈ? | Press **Show me**: every day lights up its ending, ਵਾਰ. |
| 11 | ਆਓ ਗਾਈਏ! | A sing-along. A gold star bounces from day to day in order. Slow or fast, with repeat. |
| 12 | ਲੱਭੋ! (game) | Hear or see a day and tap the right day card. 5 rounds. Tap **Hide word** for a listening-only challenge. |
| 13 | ਕਿਹੜਾ ਦਿਨ ਗੁਆਚ ਗਿਆ? (game) | One day is missing from the week. Pick it from three. |
| 14 | ਹਫ਼ਤਾ ਬਣਾਓ! (game) | Tap the days in the right order to build the week. A hint glows after two wrong taps. |
| 15 | ਅੱਜ ਕਿਹੜਾ ਦਿਨ ਹੈ? | Spin the wheel. **Today** lands on today's real day. **Spin** lands anywhere so the class can guess before you press **Tell me**. |
| 16 | ਸ਼ਾਬਾਸ਼! | Celebration, with the number of stars the class won. |

Right answers send a gold star flying up to the class star counter at the top.

### Teacher settings (gear button, or press **T**)
- **Saturday:** choose ਸ਼ਨਿੱਚਰਵਾਰ or ਸ਼ਨੀਵਾਰ.
- **Week starts on:** ਐਤਵਾਰ (Sunday) or ਸੋਮਵਾਰ (Monday).
- **Show or hide English** and the sounds-like spelling (e.g. "Aitvaar").
- **Record your own voice** for every word (each day, the numbers ੧ to ੭, and a few phrases). Your recordings are saved in that browser and play whenever a child taps. You can also **Upload** a sound clip recorded on your phone.
- **Reset stars** at the start of each lesson.

#### About the voice
Recording your own voice gives the best result, and it only takes a few minutes. If you haven't recorded a word, the slides use the computer's Punjabi voice if it has one. Otherwise they use a Hindi voice reading the word, which sounds close. If the computer has neither, you just say the words yourself and everything else still works. The settings panel tells you which one is in use.

Recordings and settings are kept in the browser on that computer. If you use a different laptop at school, record there once (or upload the same clips).

### Changing the words
All the words are near the top of the `<script>` section in `lessons/days-of-the-week.html`, under **LESSON CONTENT**. You can open the file in Notepad, change a word, and save.

## ਨਵਾਂ ਸਾਲ ਮੁਬਾਰਕ (Celebrating the New Year) · Year R

File: `lessons/new-year.html`

It works the same way as Days of the Week: the same arrows, keys, clicker, full-screen button, class stars, voice recording and phone support.

### What is in the lesson (13 slides)
| # | Slide | What the children do |
|---|-------|----------------------|
| 1 | ਨਵਾਂ ਸਾਲ ਮੁਬਾਰਕ! | The old year's calendar card turns over into the new year, with fireworks. Tap it to turn it back and forth. |
| 2 | ਪੁਰਾਣਾ ਸਾਲ, ਨਵਾਂ ਸਾਲ | Press **ਅਲਵਿਦਾ!** to wave goodbye to the sleepy old year, then **ਜੀ ਆਇਆਂ ਨੂੰ!** to welcome the new one. Word chips for ਸਾਲ, ਪੁਰਾਣਾ and ਨਵਾਂ. |
| 3 | ਆਓ ਕਹੀਏ! | Tap the boy to say ਨਵਾਂ ਸਾਲ ਮੁਬਾਰਕ! and the girl answers ਤੁਹਾਨੂੰ ਵੀ! **Clap it** claps the syllables. **All together** counts ੩ ੨ ੧ and the whole class shouts it. |
| 4 | ਵਾਹਿਗੁਰੂ ਜੀ ਦਾ ਸ਼ੁਕਰ | Tap six things we are thankful for (family, friends, home, food, water, school). Each flies into the folded hands. When all six are in, everyone says ਵਾਹਿਗੁਰੂ ਜੀ, ਤੇਰਾ ਸ਼ੁਕਰ ਹੈ! |
| 5 | ਨਵਾਂ ਸਾਲ ਕਿਵੇਂ ਮਨਾਉਂਦੇ ਹਾਂ? | Three ways to celebrate: Gurdwara, fireworks, home with family. Count a show of hands with the **+** buttons. |
| 6 | ਗੁਰੂ ਅਤੇ ਸੰਗਤ ਨਾਲ | A Gurdwara at night lights up with deepmala. Tap the Nishan Sahib, and the cards for ਸੰਗਤ, ਕੀਰਤਨ, ਅਰਦਾਸ and ਕੜਾਹ ਪ੍ਰਸ਼ਾਦ. |
| 7 | ਆਤਿਸ਼ਬਾਜ਼ੀ! | Tap the sky to launch a firework. Its colour is said and written in Punjabi (ਲਾਲ, ਪੀਲਾ, ਹਰਾ …). Pick a colour, or press **Big show**. Includes a "watch from far away" reminder. |
| 8 | ਪਰਿਵਾਰ ਨਾਲ ਘਰ | Open the curtains of six windows to meet ਦਾਦਾ ਜੀ, ਦਾਦੀ ਜੀ, ਪਾਪਾ, ਮੰਮੀ, ਭੈਣ and ਭਰਾ. |
| 9 | ਉਲਟੀ ਗਿਣਤੀ! | The mock countdown. Press **Start**: big Punjabi numbers count down from ੧੦ while the clock ticks to midnight, then the year turns over with fireworks. Switch to **Children count** to turn the voice off so the class shouts the numbers. |
| 10 | ਲੱਭੋ! (game) | Hear a word and tap the right picture. 5 rounds. |
| 11 | ਨਵਾਂ ਸਾਲ ਬਣਾਓ! (game) | Pop the number balloons in the right order to build the new year (੨ ੦ ੨ ੭). |
| 12 | ਕੀ ਕਹੀਏ? (game) | What do we say? At midnight, when a friend says Happy New Year, at Ardas, to the old year and to the new year. Pick the right speech bubble. |
| 13 | ਸ਼ਾਬਾਸ਼! | Celebration with the family, fireworks and the class stars. |

### Teacher settings (gear button, or press **T**)
- **The new year:** type it in or use − and +. It starts at **2027** (so the lesson shows 2026 → 2027). The old year is always one before. Every slide, game and the countdown use it.
- **Show years as** Gurmukhi numbers (੨੦੨੭) or 2027.
- **Happy New Year:** ਨਵਾਂ ਸਾਲ ਮੁਬਾਰਕ! or ਨਵੇਂ ਸਾਲ ਦੀਆਂ ਵਧਾਈਆਂ!
- **Thanking Vaheguru:** ਵਾਹਿਗੁਰੂ ਜੀ, ਤੇਰਾ ਸ਼ੁਕਰ ਹੈ! or ਸ਼ੁਕਰ ਹੈ ਵਾਹਿਗੁਰੂ ਜੀ! or ਵਾਹਿਗੁਰੂ ਜੀ ਦਾ ਧੰਨਵਾਦ!
- **Countdown starts from** ੧੦ or ੫.
- Show or hide English and the sounds-like spelling, record your own voice for every word (grouped by topic), and reset stars.

The computer voice can say years from 2020 to 2040 (ਦੋ ਹਜ਼ਾਰ ਸਤਾਈ). For a year outside that, record it yourself in the settings. Each year has its own recording, so next year you only need to record the new one.

All the words are near the top of the `<script>` section in `lessons/new-year.html`, under **LESSON CONTENT**.
