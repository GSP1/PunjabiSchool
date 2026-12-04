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
  my-house.html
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

## ਮੇਰਾ ਘਰ ਤੇ ਮੇਰਾ ਆਂਢ-ਗੁਆਂਢ (My House and My Neighbourhood) · Year R

File: `lessons/my-house.html`

It works just like Days of the Week: the same arrows, clicker, keys, full screen, phone tips and class star counter.

### What the children learn
- **Rooms (ਕਮਰੇ):** ਬੈਠਕ (living room), ਰਸੋਈ (kitchen), ਸੌਣ ਵਾਲਾ ਕਮਰਾ (bedroom), ਗੁਸਲਖ਼ਾਨਾ (bathroom), ਬਗੀਚਾ (garden)
- **Things in the house:** ਸੋਫ਼ਾ, ਘੜੀ, ਦਰਵਾਜ਼ਾ, ਤਵਾ, ਮੇਜ਼, ਕੁਰਸੀ, ਪਲੰਘ, ਸਿਰਹਾਣਾ, ਖਿੜਕੀ, ਬਾਲਟੀ, ਸਾਬਣ, ਤੌਲੀਆ, ਝੂਲਾ, ਫੁੱਲ
- **Places nearby:** ਸਕੂਲ, ਦੁਕਾਨ, ਪਾਰਕ, ਗੁਰਦੁਆਰਾ, ਹਸਪਤਾਲ, ਡਾਕਖ਼ਾਨਾ
- **Letters:** every word shows its first letter in gold, with the letter's name in a gold bubble (ਕ ਕੱਕਾ, ਬ ਬੱਬਾ …). Tap the bubble to hear the letter name, then the word.
- **Speaking:** short sentences to say together: ਇਹ ਰਸੋਈ ਹੈ। (This is the kitchen.) and ਮੇਰੇ ਘਰ ਦੇ ਕੋਲ ਸਕੂਲ ਹੈ। (There is a school near my house.) Tap the white sentence to hear it.

### The pink “ਤੁਸੀਂ ਬੋਲੋ / Your turn” button
It says the word, then the button turns red with a microphone and counts three dots while the class says it back. The first time for each word on a slide, the class wins a star. In the teacher settings you can switch on the **parrot echo**: the computer records the class during those three seconds and plays them straight back in a squeaky parrot voice. Nothing is saved. The parrot needs the browser to be allowed to use the microphone.

### What is in the lesson (14 slides)
| # | Slide | What the children do |
|---|-------|----------------------|
| 1 | ਮੇਰਾ ਘਰ | Title. Tap the house to hear ਮੇਰਾ ਘਰ, tap Moti the puppy to hear him bark. |
| 2 | ਬੱਤੀਆਂ ਜਗਾਓ! | A doll's house in the dark. Tap each room to switch its light on and hear its name, counting ੧ to ੫ as you go. |
| 3–7 | One slide per room | The room's word with its first letter, the sentence ਇਹ … ਹੈ, **Listen** and **Your turn**. Then “What is in the room?”: tap the things in the picture to find them all. |
| 8 | ਘਰ ਦੀਆਂ ਚੀਜ਼ਾਂ | All 14 things with their first letters. Tap one to hear its letter name and then the word. |
| 9 | ਅੱਖਰ ਲੱਭੋ! (game) | A letter appears (ਕ ਕੱਕਾ). Tap the picture whose word starts with it. 6 rounds. |
| 10 | ਕਿਹੜੇ ਕਮਰੇ ਵਿੱਚ? (game) | A thing appears. Tap the room it belongs in and it flies in. The rooms fill up as you play. 6 rounds. |
| 11 | ਮੇਰਾ ਆਂਢ-ਗੁਆਂਢ | A street with ਮੇਰਾ ਘਰ in the middle. Tap a place and Moti walks there; its word, letter and sentence appear. A tick marks each place visited. |
| 12 | ਸੁਣੋ ਤੇ ਲੱਭੋ! (game) | Hear a place and tap it. **Hide word** makes it a listening-only challenge. 5 rounds. |
| 13 | ਜਾਦੂ ਦਾ ਡੱਬਾ (game) | Open the magic box: a room, thing or place pops out. The class says what it is (**Your turn**), then **Tell me** shows and says the answer. **Another** closes the box again. |
| 14 | ਸ਼ਾਬਾਸ਼! | Celebration, with the number of stars the class won. |

### Teacher settings (gear button, or press **T**)
- **Bathroom:** choose ਗੁਸਲਖ਼ਾਨਾ or ਬਾਥਰੂਮ.
- **Show or hide English** and the sounds-like spelling (e.g. “Rasoi”).
- **Parrot echo** on or off.
- **Record your own voice** for every word, every letter name and a few phrases, or upload clips. This works the same as in Days of the Week, and recordings for this lesson are kept separately.
- **Reset stars.**

### Changing the words
The words are at the top of the `<script>` section in `lessons/my-house.html`, under **LESSON CONTENT**.
