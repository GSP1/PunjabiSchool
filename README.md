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
  chaar-sahibzade.html
  new-year.html
  thumbnails/               ← the pictures shown in the library
tools/writing/              ← the shared end-of-lesson activity, and the script that builds it into each lesson
```

## Adding a new lesson
1. Put the lesson file in `lessons/`, with a home button linking to `../index.html` like the existing lesson has.
2. Add a 16:9 picture for it in `lessons/thumbnails/` (a screenshot of its title slide works well).
3. To give it the end-of-lesson activity, copy the `ACTIVITY` block and `sMake` slide from another lesson, add the two `WRITING ACTIVITY` marker pairs, and run `tools/writing/build.py`.
4. Open `index.html` in a text editor and copy the block in the `LESSONS` list near the bottom, then change the title, year, date, picture and description. Lessons are grouped into a row per year (Year R, Year 1, …). The newest lesson is featured at the top, and lessons from the last 30 days get a NEW badge.

## The activity at the end of every lesson
Every lesson ends with an **ਆਓ ਬਣਾਈਏ! (Activity time)** slide, just before ਸ਼ਾਬਾਸ਼. It uses only what is already in the classroom: paper, pencils, colouring pencils, scissors and glue.

- **Left side:** what you need (tap a picture to hear its Punjabi name: ਕਾਗ਼ਜ਼, ਪੈਨਸਿਲ, ਰੰਗ, ਕੈਂਚੀ, ਗੂੰਦ) and the steps, numbered ੧ ੨ ੩ ੪ (ਕੱਟੋ, ਰੰਗ ਭਰੋ, ਲਿਖੋ …). Tap a step to hear it. The teacher tip at the bottom is in English.
- **Right side:** the words for the children to copy, each on handwriting lines like a handwriting book. The red frame, blue headline and base lines and the dotted middle line show exactly where each letter sits.
- **Tap a word** to see how to write it. The word appears faintly on big handwriting lines, then writes itself one letter or vowel sign at a time, in order. The newest part is shown in orange and its name is said (ਰਾਰਾ, ਸੱਸਾ, ਹੋੜਾ, ਈੜੀ ਬਿਹਾਰੀ …). The numbered boxes underneath show each part on its own, in the order to write it. Tap a box to jump to that part.
- While a word is open, the clicker, the big arrows and the → ← keys move one letter at a time. At the end of the word, the next press goes back to all the words, and the press after that goes to ਸ਼ਾਬਾਸ਼. Each word finished wins a star.

Leave the activity slide on the board while the children work, so they can copy the words.

The letters are drawn from the lessons' own font (Baloo Paaji 2), so they look the same with or without internet. If you change a word in a lesson's `ACTIVITY` list in Notepad, the new word still appears on the lines, written in the computer's font, but it is not written letter by letter. To get that back, someone with Python runs the build script in `tools/writing/build.py` (instructions at the top of that file). The same script copies the shared activity code from `tools/writing/` into every lesson.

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

### What is in the lesson (17 slides)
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
| 16 | ਦਿਨਾਂ ਦੀ ਲੜੀ (activity) | Make a paper chain of the week: cut 7 strips, colour each in its day's colour, write ੧ to ੭ (and the day name, for confident writers) and glue them into a chain in order. The board shows ੧ ਐਤਵਾਰ … in the order and spelling chosen in the settings. |
| 17 | ਸ਼ਾਬਾਸ਼! | Celebration, with the number of stars the class won. |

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
- **Things in the house:** ਸੋਫ਼ਾ, ਘੜੀ, ਦਰਵਾਜ਼ਾ, ਤਵਾ, ਮੇਜ਼, ਕੁਰਸੀ, ਮੰਜਾ, ਸਿਰਹਾਣਾ, ਖਿੜਕੀ, ਬਾਲਟੀ, ਸਾਬਣ, ਤੌਲੀਆ, ਪੀਂਘ, ਫੁੱਲ
- **Places nearby:** ਸਕੂਲ, ਦੁਕਾਨ, ਪਾਰਕ, ਗੁਰਦੁਆਰਾ, ਹਸਪਤਾਲ, ਡਾਕਖ਼ਾਨਾ
- **Letters:** every word shows its first letter in gold, with the letter's name in a gold bubble (ਕ ਕੱਕਾ, ਬ ਬੱਬਾ …). Tap the bubble to hear the letter name, then the word.
- **Speaking:** short sentences to say together: ਇਹ ਰਸੋਈ ਹੈ। (This is the kitchen.) and ਮੇਰੇ ਘਰ ਦੇ ਕੋਲ ਸਕੂਲ ਹੈ। (There is a school near my house.) Tap the white sentence to hear it.

### The pink “ਤੁਸੀਂ ਬੋਲੋ / Your turn” button
It says the word, then the button turns red with a microphone and counts three dots while the class says it back. The first time for each word on a slide, the class wins a star. In the teacher settings you can switch on the **parrot echo**: the computer records the class during those three seconds and plays them straight back in a squeaky parrot voice. Nothing is saved. The parrot needs the browser to be allowed to use the microphone.

### What is in the lesson (15 slides)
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
| 14 | ਮੇਰਾ ਘਰ ਬਣਾਓ! (activity) | Draw your house and its rooms, or a map of your street, colour it in and copy the Punjabi words into the right places. Two sets of words: **ਮੇਰਾ ਘਰ** (ਘਰ, ਬੈਠਕ, ਰਸੋਈ, ਬਗੀਚਾ, ਦਰਵਾਜ਼ਾ, ਖਿੜਕੀ, ਮੇਜ਼, ਮੰਜਾ) and **ਮੇਰਾ ਆਂਢ-ਗੁਆਂਢ** (ਘਰ, ਸਕੂਲ, ਦੁਕਾਨ, ਪਾਰਕ, ਗੁਰਦੁਆਰਾ, ਹਸਪਤਾਲ, ਡਾਕਖ਼ਾਨਾ). Then tell a friend: ਇਹ ਰਸੋਈ ਹੈ। |
| 15 | ਸ਼ਾਬਾਸ਼! | Celebration, with the number of stars the class won. |

### Teacher settings (gear button, or press **T**)
- **Bathroom:** choose ਗੁਸਲਖ਼ਾਨਾ or ਬਾਥਰੂਮ.
- **Show or hide English** and the sounds-like spelling (e.g. “Rasoi”).
- **Parrot echo** on or off.
- **Record your own voice** for every word, every letter name and a few phrases, or upload clips. This works the same as in Days of the Week, and recordings for this lesson are kept separately.
- **Reset stars.**

### Changing the words
The words are at the top of the `<script>` section in `lessons/my-house.html`, under **LESSON CONTENT**.

## ਚਾਰ ਸਾਹਿਬਜ਼ਾਦੇ (The Chaar Sahibzade) · Year R

File: `lessons/chaar-sahibzade.html`

A Sikh history lesson about the four sons of Guru Gobind Singh Ji: who they were, their family, and their story, told gently for 4 and 5 year olds. It works the same way as the days of the week lesson (arrows, clicker, swipe, full screen, class stars, teacher settings with **T**).

Each person is a friendly cartoon portrait drawn inside the lesson file (no picture files needed). The elder two brothers wear armour, the younger two wear blue dastaars with a white plume, Guru Gobind Singh Ji has his kalgi, and the Matas wear chunnis. The four brothers also carry their number, ੧ for the eldest to ੪ for the youngest. Their names are always given in full with **ਬਾਬਾ** in front, e.g. ਬਾਬਾ ਅਜੀਤ ਸਿੰਘ ਜੀ.

### What is in the lesson (20 slides)
| # | Slide | What the children do |
|---|-------|----------------------|
| 1 | ਚਾਰ ਸਾਹਿਬਜ਼ਾਦੇ | The four brothers circle a big ੪ ਚਾਰ. Tap one to hear his name. |
| 2 | ਕਿੰਨੇ ਸਾਹਿਬਜ਼ਾਦੇ? | Tap the clouds to count ੧ to ੪ and find each brother. *Chaar* = four, *Sahibzade* = sons of the Guru. |
| 3 | ਪਰਿਵਾਰ | The family tree grows by itself: the four sons, then Papa and the two mothers, then Dada ji and Dadi ji. Tap anyone to hear who they are, or press **ਕੌਣ ਕੌਣ ਹੈ? Who's who?** to go round everyone in turn. |
| 4 | ਦਾਦਾ ਜੀ | Guru Tegh Bahadur Ji, the 9th Guru: Papa's papa. |
| 5 | ਦਾਦੀ ਜੀ | Mata Gujri Ji: Papa's mummy, who looked after the little Sahibzade. |
| 6 | ਪਿਤਾ ਜੀ | Guru Gobind Singh Ji, the 10th Guru, with his white hawk and blue horse. |
| 7 | ਮਾਤਾ ਜੀ | Mata Sundari Ji (mother of Baba Ajit Singh Ji) and Mata Jito Ji (mother of the other three). |
| 8–11 | One slide per brother | His full name in big letters (ਬਾਬਾ … ਸਿੰਘ ਜੀ), **Clap it** to clap the syllables, what his name means, one fact, and his age. |
| 12 | ਕੀ ਇੱਕੋ ਜਿਹਾ ਹੈ? | **Show me** lights up ਸਿੰਘ in every name. ਸਿੰਘ means lion! |
| 13 | ਵੱਡੇ ਜਾਂ ਛੋਟੇ? (game) | Is each brother one of the big Sahibzade (with Papa at Chamkaur) or the little Sahibzade (with Dadi ji at Sirhind)? |
| 14 | ਕਹਾਣੀ ਸੁਣੋ | A 7-page picture story: Anandpur Sahib, the Sarsa river, Chamkaur, the Thanda Burj, Baba Moti Ram Mehra Ji's warm milk, “Waheguru Ji Ki Fateh!”, and how we remember them at Fatehgarh Sahib. The next arrow or clicker turns the pages first. |
| 15 | ਜ਼ੋਰ ਨਾਲ ਬੋਲੋ! | Call and answer: the Fateh, and the jaikara *Bole So Nihal, Sat Sri Akal*. **How loud?** uses the microphone and sets off fireworks when the class shouts loudly enough. |
| 16 | ਅਸੀਂ ਕੀ ਸਿੱਖਦੇ ਹਾਂ? | Flip four cards: ਬਹਾਦਰ (brave), ਸੱਚ (truth), ਦਇਆ (kindness), ਮਾਣ (pride). |
| 17 | ਇਹ ਕੌਣ ਹੈ? (game) | Six questions such as “Who is the youngest?” or “Who is their Dadi ji?”. Tap the right person. |
| 18 | ਵੱਡੇ ਤੋਂ ਛੋਟੇ ਤੱਕ (game) | Line the brothers up from the oldest to the youngest. A hint glows after two wrong taps. |
| 19 | ਚਾਰ ਸਾਹਿਬਜ਼ਾਦੇ (activity) | Fold the paper into 4 boxes, draw one Sahibzada in each from the eldest to the youngest, write his number ੧ ੨ ੩ ੪ and ਸਿੰਘ underneath, and colour them in. A second set of words for early finishers: ਬਹਾਦਰ, ਸੱਚ, ਦਇਆ, ਮਾਣ. |
| 20 | ਸ਼ਾਬਾਸ਼! | Celebration, with the number of stars the class won. |

### Notes for the teacher
- The story says the Sahibzade **became shaheed** (gave their lives standing up for what is right) but does not describe how. Add or leave out detail as suits your class.
- **Mothers:** the lesson follows the most common account (Baba Ajit Singh Ji: Mata Sundari Ji; the other three: Mata Jito Ji).
- **Ages:** sources differ by a year or so. The lesson uses the most commonly taught ages, 18, 14, 9 and 6. Hide them in the teacher settings, or change them at the top of the `<script>` section under **LESSON CONTENT** (the `age:` values).
- All names, facts, story pages and quiz questions are in that same **LESSON CONTENT** section, so you can change any wording in Notepad.
- You can record your own voice for every name, Dada ji / Dadi ji / Pita ji, the Fateh and the jaikara.

## ਨਵਾਂ ਸਾਲ ਮੁਬਾਰਕ (Celebrating the New Year) · Year R

File: `lessons/new-year.html`

It works the same way as Days of the Week: the same arrows, keys, clicker, full-screen button, class stars, voice recording and phone support.

### What is in the lesson (14 slides)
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
| 13 | ਨਵੇਂ ਸਾਲ ਦਾ ਕਾਰਡ (activity) | Fold the paper into a card, draw fireworks and the new year on the front, write the greeting and who it is for inside, and give it to the family. The greeting and the year follow the teacher settings. |
| 14 | ਸ਼ਾਬਾਸ਼! | Celebration with the family, fireworks and the class stars. |

### Teacher settings (gear button, or press **T**)
- **The new year:** type it in or use − and +. It starts at **2027** (so the lesson shows 2026 → 2027). The old year is always one before. Every slide, game and the countdown use it.
- **Show years as** Gurmukhi numbers (੨੦੨੭) or 2027.
- **Happy New Year:** ਨਵਾਂ ਸਾਲ ਮੁਬਾਰਕ! or ਨਵੇਂ ਸਾਲ ਦੀਆਂ ਵਧਾਈਆਂ!
- **Thanking Vaheguru:** ਵਾਹਿਗੁਰੂ ਜੀ, ਤੇਰਾ ਸ਼ੁਕਰ ਹੈ! or ਸ਼ੁਕਰ ਹੈ ਵਾਹਿਗੁਰੂ ਜੀ! or ਵਾਹਿਗੁਰੂ ਜੀ ਦਾ ਧੰਨਵਾਦ!
- **Countdown starts from** ੧੦ or ੫.
- Show or hide English and the sounds-like spelling, record your own voice for every word (grouped by topic), and reset stars.

The computer voice can say years from 2020 to 2040 (ਦੋ ਹਜ਼ਾਰ ਸਤਾਈ). For a year outside that, record it yourself in the settings. Each year has its own recording, so next year you only need to record the new one.

All the words are near the top of the `<script>` section in `lessons/new-year.html`, under **LESSON CONTENT**.
