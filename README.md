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
  chaar-sahibzade.html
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

## ਚਾਰ ਸਾਹਿਬਜ਼ਾਦੇ (The Chaar Sahibzade) · Year R

File: `lessons/chaar-sahibzade.html`

A Sikh history lesson about the four sons of Guru Gobind Singh Ji: who they were, their family, and their story, told gently for 4 and 5 year olds. It works the same way as the days of the week lesson (arrows, clicker, swipe, full screen, class stars, teacher settings with **T**).

Out of respect, the Gurus, Matas and Sahibzade are never drawn with faces. Each person is a round emblem: a dastaar (or a chunni for the Matas) above the first Gurmukhi letter of their name. The four brothers also carry their number, ੧ for the eldest to ੪ for the youngest.

### What is in the lesson (19 slides)
| # | Slide | What the children do |
|---|-------|----------------------|
| 1 | ਚਾਰ ਸਾਹਿਬਜ਼ਾਦੇ | The four brothers circle a big ੪ ਚਾਰ. Tap one to hear his name. |
| 2 | ਕਿੰਨੇ ਸਾਹਿਬਜ਼ਾਦੇ? | Tap the clouds to count ੧ to ੪ and find each brother. *Chaar* = four, *Sahibzade* = sons of the Guru. |
| 3 | ਪਰਿਵਾਰ | Build the family tree: the four sons, then **ਹੋਰ ਵੇਖੋ** brings in Papa and the two mothers, then Dada ji and Dadi ji. Tap anyone to hear who they are. |
| 4 | ਦਾਦਾ ਜੀ | Guru Tegh Bahadur Ji, the 9th Guru: Papa's papa. |
| 5 | ਦਾਦੀ ਜੀ | Mata Gujri Ji: Papa's mummy, who looked after the little Sahibzade. |
| 6 | ਪਿਤਾ ਜੀ | Guru Gobind Singh Ji, the 10th Guru, with his white hawk and blue horse. |
| 7 | ਮਾਤਾ ਜੀ | Mata Sundari Ji (mother of Baba Ajit Singh Ji) and Mata Jito Ji (mother of the other three). |
| 8–11 | One slide per brother | His name in big letters, **Clap it** to clap the syllables, what his name means, one fact, and his age. |
| 12 | ਕੀ ਇੱਕੋ ਜਿਹਾ ਹੈ? | **Show me** lights up ਸਿੰਘ in every name. ਸਿੰਘ means lion! |
| 13 | ਵੱਡੇ ਜਾਂ ਛੋਟੇ? (game) | Is each brother one of the big Sahibzade (with Papa at Chamkaur) or the little Sahibzade (with Dadi ji at Sirhind)? |
| 14 | ਕਹਾਣੀ ਸੁਣੋ | A 7-page picture story: Anandpur Sahib, the Sarsa river, Chamkaur, the Thanda Burj, Baba Moti Ram Mehra Ji's warm milk, “Waheguru Ji Ki Fateh!”, and how we remember them at Fatehgarh Sahib. The next arrow or clicker turns the pages first. |
| 15 | ਜ਼ੋਰ ਨਾਲ ਬੋਲੋ! | Call and answer: the Fateh, and the jaikara *Bole So Nihal, Sat Sri Akal*. **How loud?** uses the microphone and sets off fireworks when the class shouts loudly enough. |
| 16 | ਅਸੀਂ ਕੀ ਸਿੱਖਦੇ ਹਾਂ? | Flip four cards: ਬਹਾਦਰ (brave), ਸੱਚ (truth), ਦਇਆ (kindness), ਮਾਣ (pride). |
| 17 | ਇਹ ਕੌਣ ਹੈ? (game) | Six questions such as “Who is the youngest?” or “Who is their Dadi ji?”. Tap the right person. |
| 18 | ਵੱਡੇ ਤੋਂ ਛੋਟੇ ਤੱਕ (game) | Line the brothers up from the oldest to the youngest. A hint glows after two wrong taps. |
| 19 | ਸ਼ਾਬਾਸ਼! | Celebration, with the number of stars the class won. |

### Notes for the teacher
- The story says the Sahibzade **became shaheed** (gave their lives standing up for what is right) but does not describe how. Add or leave out detail as suits your class.
- **Mothers:** the lesson follows the most common account (Baba Ajit Singh Ji: Mata Sundari Ji; the other three: Mata Jito Ji).
- **Ages:** sources differ by a year or so. The lesson uses the most commonly taught ages, 18, 14, 9 and 6. Hide them in the teacher settings, or change them at the top of the `<script>` section under **LESSON CONTENT** (the `age:` values).
- All names, facts, story pages and quiz questions are in that same **LESSON CONTENT** section, so you can change any wording in Notepad.
- You can record your own voice for every name, Dada ji / Dadi ji / Pita ji, the Fateh and the jaikara.
