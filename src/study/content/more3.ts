import type { Unit } from '../types'
import { inp, lesson, mc, pair, unit } from './build'

export const MORE3: Record<string, Unit[]> = {
  japanese: [
    unit('ja-more2', 'More Japanese', 'Hiragana rows, days and colours', [
      lesson(
        'ja-t',
        'T-row: たちつてと',
        ['た ta · ち chi · つ tsu · て te · と to', 'ち is "chi" and つ is "tsu", not "ti" and "tu".', 'Now you can read words like たこ (tako, octopus) and とけい (tokei, clock).'],
        [
          mc('How do you read ち?', ['chi', 'ta', 'tsu', 'te'], 'ち = chi.', { say: 'ち' }),
          pair('Match the hiragana to its sound', [['た', 'ta'], ['つ', 'tsu'], ['て', 'te'], ['と', 'to']], 'た ta, つ tsu, て te, と to.'),
          mc('Which one is "to"?', ['と', 'た', 'て', 'つ'], 'と = to.'),
          inp('Type the romaji for つ', ['tsu'], 'つ = tsu.', { say: 'つ' }),
        ],
        { say: 'た ち つ て と' },
      ),
      lesson(
        'ja-n',
        'N-row: なにぬねの',
        ['な na · に ni · ぬ nu · ね ne · の no', 'ねこ (neko) is a cat and いぬ (inu) is a dog.', 'の is also a very common particle meaning "of": わたしの ほん = my book.'],
        [
          mc('How do you read ぬ?', ['nu', 'ni', 'ne', 'no'], 'ぬ = nu.', { say: 'ぬ' }),
          pair('Match the hiragana to its sound', [['な', 'na'], ['に', 'ni'], ['ね', 'ne'], ['の', 'no']], 'な na, に ni, ね ne, の no.'),
          inp('Type the romaji for ねこ (cat)', ['neko'], 'ね ne + こ ko.', { say: 'ねこ' }),
          inp('Type the romaji for いぬ (dog)', ['inu'], 'い i + ぬ nu.', { say: 'いぬ' }),
        ],
        { say: 'な に ぬ ね の' },
      ),
      lesson(
        'ja-days',
        'Days of the week',
        ['にちようび (nichiyōbi) Sunday · げつようび (getsuyōbi) Monday · かようび (kayōbi) Tuesday', 'すいようび (suiyōbi) Wednesday · もくようび (mokuyōbi) Thursday · きんようび (kinyōbi) Friday · どようび (doyōbi) Saturday', 'ようび means "day of the week". The first part comes from sun, moon, fire, water, wood, gold and earth.', 'きょう (kyō) is today and あした (ashita) is tomorrow.'],
        [
          mc('Which day is にちようび?', ['Sunday', 'Monday', 'Friday', 'Saturday'], 'にち = sun.', { say: 'にちようび' }),
          pair('Match the day', [['げつようび', 'Monday'], ['かようび', 'Tuesday'], ['すいようび', 'Wednesday'], ['きんようび', 'Friday']], 'Moon, fire, water, gold.'),
          mc('What does ようび mean?', ['day of the week', 'month', 'today', 'weekend'], 'It is added to each day name.'),
          mc('Which day is もくようび?', ['Thursday', 'Tuesday', 'Wednesday', 'Saturday'], 'もく = tree/wood.', { say: 'もくようび' }),
        ],
        { say: 'にちようび、げつようび、かようび、すいようび、もくようび、きんようび、どようび' },
      ),
      lesson(
        'ja-colours',
        'Colours',
        ['あか (aka) red · あお (ao) blue · しろ (shiro) white', 'くろ (kuro) black · きいろ (kiiro) yellow · みどり (midori) green', 'いろ (iro) means colour. 何色 (nani iro)? What colour?'],
        [
          mc('What does あか mean?', ['red', 'blue', 'white', 'green'], 'あか = red.', { say: 'あか' }),
          pair('Match the colour', [['あお', 'blue'], ['しろ', 'white'], ['くろ', 'black'], ['みどり', 'green']], 'ao, shiro, kuro, midori.'),
          mc('Which word is "yellow"?', ['きいろ', 'あか', 'しろ', 'くろ'], 'きいろ = kiiro.', { say: 'きいろ' }),
          inp('Type the romaji for しろ', ['shiro'], 'し shi + ろ ro.', { say: 'しろ' }),
        ],
        { say: 'あか、あお、しろ、くろ、きいろ、みどり' },
      ),
    ]),
  ],

  korean: [
    unit('ko-more2', 'More Korean', 'Days, colours, family and food', [
      lesson(
        'ko-days',
        'Days of the week',
        ['월요일 (woryoil) Monday · 화요일 (hwayoil) Tuesday · 수요일 (suyoil) Wednesday', '목요일 (mogyoil) Thursday · 금요일 (geumyoil) Friday · 토요일 (toyoil) Saturday · 일요일 (iryoil) Sunday', '요일 means "day of the week". 오늘 (oneul) is today and 내일 (naeil) is tomorrow.'],
        [
          mc('Which day is 월요일?', ['Monday', 'Tuesday', 'Sunday', 'Friday'], '월 = moon, so Monday.', { say: '월요일' }),
          pair('Match the day', [['화요일', 'Tuesday'], ['수요일', 'Wednesday'], ['금요일', 'Friday'], ['일요일', 'Sunday']], 'Fire, water, gold, sun.'),
          mc('What does 요일 mean?', ['day of the week', 'month', 'week', 'today'], 'It follows each day name.'),
          mc('How do you say "tomorrow"?', ['내일', '오늘', '요일', '어제'], '내일 naeil.', { say: '내일' }),
        ],
        { say: '월요일, 화요일, 수요일, 목요일, 금요일, 토요일, 일요일' },
      ),
      lesson(
        'ko-colours',
        'Colours',
        ['빨간색 (ppalgansaek) red · 파란색 (paransaek) blue · 노란색 (noransaek) yellow', '초록색 (choroksaek) green · 검은색 (geomeunsaek) black · 흰색 (huinsaek) white', '색 (saek) means colour.'],
        [
          mc('What does 빨간색 mean?', ['red', 'blue', 'green', 'white'], '빨간색 = red.', { say: '빨간색' }),
          pair('Match the colour', [['파란색', 'blue'], ['노란색', 'yellow'], ['초록색', 'green'], ['흰색', 'white']], 'paran, noran, chorok, huin.'),
          mc('Which word is "black"?', ['검은색', '빨간색', '노란색', '흰색'], '검은색 = black.', { say: '검은색' }),
          mc('What does 색 mean?', ['colour', 'day', 'food', 'family'], 'It ends every colour word.'),
        ],
        { say: '빨간색, 파란색, 노란색, 초록색, 검은색, 흰색' },
      ),
      lesson(
        'ko-family',
        'Family',
        ['가족 (gajok) family · 엄마 (eomma) mom · 아빠 (appa) dad', '할머니 (halmeoni) grandmother · 할아버지 (harabeoji) grandfather', '동생 (dongsaeng) a younger brother or sister.'],
        [
          mc('What does 가족 mean?', ['family', 'friend', 'house', 'school'], '가족 = family.', { say: '가족' }),
          pair('Match the word', [['엄마', 'mom'], ['아빠', 'dad'], ['할머니', 'grandmother'], ['할아버지', 'grandfather']], 'eomma, appa, halmeoni, harabeoji.'),
          mc('Which word means "younger sibling"?', ['동생', '엄마', '아빠', '가족'], '동생 dongsaeng.', { say: '동생' }),
          mc('How do you say "dad"?', ['아빠', '엄마', '동생', '할머니'], '아빠 appa.', { say: '아빠' }),
        ],
        { say: '가족, 엄마, 아빠, 할머니, 할아버지, 동생' },
      ),
      lesson(
        'ko-food',
        'Food and drink',
        ['밥 (bap) rice, or a meal · 물 (mul) water · 빵 (ppang) bread', '고기 (gogi) meat · 우유 (uyu) milk · 사과 (sagwa) apple', '맛있어요 (masisseoyo) means "it is delicious". 물 주세요 = Water, please.'],
        [
          mc('What does 물 mean?', ['water', 'rice', 'milk', 'bread'], '물 = water.', { say: '물' }),
          pair('Match the food', [['밥', 'rice'], ['빵', 'bread'], ['우유', 'milk'], ['사과', 'apple']], 'bap, ppang, uyu, sagwa.'),
          mc('What does 맛있어요 mean?', ['It is delicious', 'I am hungry', 'Thank you', 'Water, please'], '맛있어요 masisseoyo.', { say: '맛있어요' }),
          mc('How do you ask for water politely?', ['물 주세요', '물 아니요', '밥 감사합니다', '물 네'], 'Noun + 주세요.', { say: '물 주세요' }),
        ],
        { say: '밥, 물, 빵, 고기, 우유, 사과' },
      ),
    ]),
  ],

  mandarin: [
    unit('zh-more2', 'More Mandarin', 'Colours, days, bigger numbers and food', [
      lesson(
        'zh-colours',
        'Colours',
        ['红色 (hóngsè) red · 蓝色 (lánsè) blue · 黄色 (huángsè) yellow', '绿色 (lǜsè) green · 黑色 (hēisè) black · 白色 (báisè) white', '颜色 (yánsè) means colour. 色 (sè) ends each colour word.'],
        [
          mc('What does 红色 mean?', ['red', 'blue', 'green', 'white'], '红色 hóngsè = red.', { say: '红色' }),
          pair('Match the colour', [['蓝色', 'blue'], ['黄色', 'yellow'], ['绿色', 'green'], ['白色', 'white']], 'lán, huáng, lǜ, bái.'),
          mc('Which word is "black"?', ['黑色', '红色', '黄色', '白色'], '黑色 hēisè.', { say: '黑色' }),
          mc('What does 颜色 mean?', ['colour', 'colourful', 'paint', 'light'], 'yánsè = colour.', { say: '颜色' }),
        ],
        { say: '红色，蓝色，黄色，绿色，黑色，白色' },
      ),
      lesson(
        'zh-days',
        'Days of the week',
        ['星期一 (xīngqīyī) Monday · 星期二 (èr) Tuesday · 星期三 (sān) Wednesday · 星期四 (sì) Thursday', '星期五 (wǔ) Friday · 星期六 (liù) Saturday · 星期日 or 星期天 (rì, tiān) Sunday', 'The days are just "week" plus the numbers 1 to 6. 今天 (jīntiān) is today and 明天 (míngtiān) is tomorrow.'],
        [
          mc('Which day is 星期三?', ['Wednesday', 'Monday', 'Friday', 'Sunday'], '三 = three, so the third day.', { say: '星期三' }),
          pair('Match the day', [['星期一', 'Monday'], ['星期四', 'Thursday'], ['星期五', 'Friday'], ['星期六', 'Saturday']], 'Use the numbers 1, 4, 5, 6.'),
          mc('How do you say "tomorrow"?', ['明天', '今天', '星期', '昨天'], '明天 míngtiān.', { say: '明天' }),
          mc('What is 星期日?', ['Sunday', 'Saturday', 'Monday', 'Today'], '日 and 天 both mean day or sun here.', { say: '星期日' }),
        ],
        { say: '星期一，星期二，星期三，星期四，星期五，星期六，星期日' },
      ),
      lesson(
        'zh-num2',
        'Numbers 11–100',
        ['十一 (shíyī) 11 · 十二 (shí’èr) 12 · 十九 (shíjiǔ) 19', '二十 (èrshí) 20 · 二十一 (èrshíyī) 21 · 三十 (sānshí) 30', '一百 (yìbǎi) 100. Numbers are built from 1–10: 35 is 三十五 ("three-ten-five").'],
        [
          mc('What number is 十二?', ['12', '2', '20', '10'], '十 + 二 = 12.', { say: '十二' }),
          pair('Match the number', [['二十', '20'], ['三十', '30'], ['十九', '19'], ['一百', '100']], 'èrshí, sānshí, shíjiǔ, yìbǎi.'),
          inp('Type the number for 三十五', ['35'], '三十 (30) + 五 (5) = 35.', { say: '三十五', numeric: true }),
          mc('How do you say 21?', ['二十一', '十二', '二百', '一百'], '二十 + 一.', { say: '二十一' }),
        ],
        { say: '十一，十二，二十，三十，一百' },
      ),
      lesson(
        'zh-food',
        'Food and drink',
        ['水 (shuǐ) water · 茶 (chá) tea · 米饭 (mǐfàn) rice', '面条 (miàntiáo) noodles · 苹果 (píngguǒ) apple · 鸡蛋 (jīdàn) egg', '我想吃…(wǒ xiǎng chī) I want to eat… · 我想喝…(wǒ xiǎng hē) I want to drink…'],
        [
          mc('What does 水 mean?', ['water', 'tea', 'rice', 'egg'], '水 shuǐ = water.', { say: '水' }),
          pair('Match the food', [['茶', 'tea'], ['米饭', 'rice'], ['面条', 'noodles'], ['苹果', 'apple']], 'chá, mǐfàn, miàntiáo, píngguǒ.'),
          mc('How do you say "I want to drink tea"?', ['我想喝茶', '我想吃茶', '我是茶', '茶想我'], '喝 hē = drink, 吃 chī = eat.', { say: '我想喝茶' }),
          mc('What does 鸡蛋 mean?', ['egg', 'chicken', 'noodles', 'milk'], '鸡 = chicken, 蛋 = egg.', { say: '鸡蛋' }),
        ],
        { say: '水，茶，米饭，面条，苹果，鸡蛋' },
      ),
    ]),
  ],

  spanish: [
    unit('es-more2', 'More Spanish', 'Numbers, questions, food and verbs', [
      lesson(
        'es-num2',
        'Numbers 11–20',
        ['once 11 · doce 12 · trece 13 · catorce 14 · quince 15', 'dieciséis 16 · diecisiete 17 · dieciocho 18 · diecinueve 19 · veinte 20', 'From 16 to 19 the number is "diez y" joined into one word: diez + seis = dieciséis.'],
        [
          mc('What is 15 in Spanish?', ['quince', 'catorce', 'trece', 'cinco'], 'quince = 15.', { say: 'quince' }),
          pair('Match the number', [['once', '11'], ['doce', '12'], ['trece', '13'], ['veinte', '20']], 'once, doce, trece, veinte.'),
          mc('What is "dieciocho"?', ['18', '16', '17', '19'], 'diez + ocho.', { say: 'dieciocho' }),
          inp('Type the number for catorce', ['14'], 'catorce = 14.', { say: 'catorce', numeric: true }),
        ],
        { say: 'once, doce, trece, catorce, quince, dieciséis, diecisiete, dieciocho, diecinueve, veinte' },
      ),
      lesson(
        'es-questions',
        'Question words',
        ['¿Qué? What · ¿Quién? Who · ¿Dónde? Where · ¿Cuándo? When', '¿Por qué? Why · ¿Cómo? How · ¿Cuánto? How much', 'Spanish questions start with ¿ and end with ?, and these words carry an accent.'],
        [
          mc('What does ¿Dónde? mean?', ['Where', 'When', 'Who', 'Why'], 'dónde = where.', { say: '¿Dónde?' }),
          pair('Match the question word', [['¿Quién?', 'Who'], ['¿Cuándo?', 'When'], ['¿Cómo?', 'How'], ['¿Por qué?', 'Why']], 'quién, cuándo, cómo, por qué.'),
          mc('How do you ask "Where is the school?"', ['¿Dónde está la escuela?', '¿Cuándo está la escuela?', '¿Quién está la escuela?', '¿Qué es la escuela donde?'], 'Dónde = where.', { say: '¿Dónde está la escuela?' }),
          mc('What does ¿Cuánto cuesta? mean?', ['How much does it cost?', 'What time is it?', 'Where is it?', 'Who is it?'], 'cuánto = how much.', { say: '¿Cuánto cuesta?' }),
        ],
        { say: '¿Qué? ¿Quién? ¿Dónde? ¿Cuándo? ¿Por qué? ¿Cómo? ¿Cuánto?' },
      ),
      lesson(
        'es-food',
        'Food and drink',
        ['el pan bread · el agua water · la leche milk', 'el arroz rice · la manzana apple · el pollo chicken', 'Tengo hambre: I am hungry. Quiero agua, por favor: I want water, please.'],
        [
          mc('What is "el pan"?', ['bread', 'rice', 'milk', 'water'], 'pan = bread.', { say: 'el pan' }),
          pair('Match the food', [['el arroz', 'rice'], ['la leche', 'milk'], ['la manzana', 'apple'], ['el pollo', 'chicken']], 'arroz, leche, manzana, pollo.'),
          mc('How do you say "I am hungry"?', ['Tengo hambre', 'Tengo sed', 'Soy hambre', 'Quiero hambre'], 'Spanish uses "tener" (to have): I have hunger.', { say: 'Tengo hambre' }),
          mc('How do you ask for water politely?', ['Quiero agua, por favor', 'Agua yo soy', 'Tengo agua gracias', 'Dónde agua quién'], 'Quiero = I want.', { say: 'Quiero agua, por favor' }),
        ],
        { say: 'el pan, el agua, la leche, el arroz, la manzana, el pollo' },
      ),
      lesson(
        'es-ar',
        'Regular -ar verbs',
        ['Verbs ending in -ar follow a pattern. For hablar (to speak): yo hablo, tú hablas, él/ella habla, nosotros hablamos, ellos hablan.', 'Remove -ar and add -o, -as, -a, -amos, -an.', 'The same pattern works for estudiar (to study) and trabajar (to work).', 'Yo hablo español: I speak Spanish.'],
        [
          mc('How do you say "I speak"?', ['yo hablo', 'yo hablas', 'yo habla', 'yo hablan'], '-o is the "I" ending.', { say: 'yo hablo' }),
          mc('"Ella estudia" means…', ['She studies', 'I study', 'We study', 'They study'], '-a goes with él/ella.', { say: 'ella estudia' }),
          pair('Match the form of trabajar', [['yo', 'trabajo'], ['tú', 'trabajas'], ['nosotros', 'trabajamos'], ['ellos', 'trabajan']], 'Remove -ar and add the ending.'),
          inp('Type the "we" form of hablar', ['hablamos'], 'nosotros hablamos.', { say: 'hablamos' }),
        ],
        { say: 'yo hablo, tú hablas, ella habla, nosotros hablamos, ellos hablan' },
      ),
    ]),
  ],

  portuguese: [
    unit('pt-more2', 'More Portuguese', 'Numbers, questions, food and verbs', [
      lesson(
        'pt-num2',
        'Numbers 11–20',
        ['onze 11 · doze 12 · treze 13 · catorze 14 · quinze 15', 'dezesseis 16 · dezessete 17 · dezoito 18 · dezenove 19 · vinte 20', 'In Brazilian Portuguese, 16 and 17 are dezesseis and dezessete. In Portugal they are dezasseis and dezassete.'],
        [
          mc('What is 15 in Portuguese?', ['quinze', 'catorze', 'treze', 'cinco'], 'quinze = 15.', { say: 'quinze' }),
          pair('Match the number', [['onze', '11'], ['doze', '12'], ['treze', '13'], ['vinte', '20']], 'onze, doze, treze, vinte.'),
          mc('What is "dezoito"?', ['18', '16', '17', '19'], 'dezoito = 18.', { say: 'dezoito' }),
          inp('Type the number for catorze', ['14'], 'catorze = 14.', { say: 'catorze', numeric: true }),
        ],
        { say: 'onze, doze, treze, catorze, quinze, dezesseis, dezessete, dezoito, dezenove, vinte' },
      ),
      lesson(
        'pt-questions',
        'Question words',
        ['O que? What · Quem? Who · Onde? Where · Quando? When', 'Por que? Why · Como? How · Quanto? How much', 'Portuguese questions end with a question mark but have no upside-down mark at the start.'],
        [
          mc('What does "Onde?" mean?', ['Where', 'When', 'Who', 'Why'], 'onde = where.', { say: 'Onde?' }),
          pair('Match the question word', [['Quem?', 'Who'], ['Quando?', 'When'], ['Como?', 'How'], ['Por que?', 'Why']], 'quem, quando, como, por que.'),
          mc('How do you ask "Where is the school?"', ['Onde fica a escola?', 'Quando fica a escola?', 'Quem fica a escola?', 'Como fica onde escola?'], 'Onde = where.', { say: 'Onde fica a escola?' }),
          mc('What does "Quanto custa?" mean?', ['How much does it cost?', 'What time is it?', 'Where is it?', 'Who is it?'], 'quanto = how much.', { say: 'Quanto custa?' }),
        ],
        { say: 'O que? Quem? Onde? Quando? Por que? Como? Quanto?' },
      ),
      lesson(
        'pt-food',
        'Food and drink',
        ['o pão bread · a água water · o leite milk', 'o arroz rice · a maçã apple · o frango chicken', 'Estou com fome: I am hungry. Eu quero água, por favor: I want water, please.'],
        [
          mc('What is "o pão"?', ['bread', 'rice', 'milk', 'water'], 'pão = bread.', { say: 'o pão' }),
          pair('Match the food', [['o arroz', 'rice'], ['o leite', 'milk'], ['a maçã', 'apple'], ['o frango', 'chicken']], 'arroz, leite, maçã, frango.'),
          mc('How do you say "I am hungry"?', ['Estou com fome', 'Estou com sede', 'Sou fome', 'Quero fome'], 'Literally "I am with hunger".', { say: 'Estou com fome' }),
          mc('How do you ask for water politely?', ['Eu quero água, por favor', 'Água eu sou', 'Estou água obrigado', 'Onde água quem'], 'Quero = I want.', { say: 'Eu quero água, por favor' }),
        ],
        { say: 'o pão, a água, o leite, o arroz, a maçã, o frango' },
      ),
      lesson(
        'pt-ar',
        'Regular -ar verbs',
        ['Verbs ending in -ar follow a pattern. For falar (to speak): eu falo, você fala, nós falamos, eles falam.', 'Remove -ar and add -o, -a, -amos, -am.', 'The same pattern works for estudar (to study) and trabalhar (to work).', 'Eu falo português: I speak Portuguese.'],
        [
          mc('How do you say "I speak"?', ['eu falo', 'eu fala', 'eu falamos', 'eu falam'], '-o is the "I" ending.', { say: 'eu falo' }),
          mc('"Ela estuda" means…', ['She studies', 'I study', 'We study', 'They study'], '-a goes with ele/ela/você.', { say: 'ela estuda' }),
          pair('Match the form of trabalhar', [['eu', 'trabalho'], ['você', 'trabalha'], ['nós', 'trabalhamos'], ['eles', 'trabalham']], 'Remove -ar and add the ending.'),
          inp('Type the "we" form of falar', ['falamos'], 'nós falamos.', { say: 'falamos' }),
        ],
        { say: 'eu falo, você fala, nós falamos, eles falam' },
      ),
    ]),
  ],

  french: [
    unit('fr-more2', 'More French', 'Numbers, questions, food and verbs', [
      lesson(
        'fr-num2',
        'Numbers 11–20',
        ['onze 11 · douze 12 · treize 13 · quatorze 14 · quinze 15 · seize 16', 'dix-sept 17 · dix-huit 18 · dix-neuf 19 · vingt 20', 'From 17 on, the number is built as "ten + seven": dix-sept.'],
        [
          mc('What is 16 in French?', ['seize', 'six', 'treize', 'dix-sept'], 'seize = 16.', { say: 'seize' }),
          pair('Match the number', [['onze', '11'], ['douze', '12'], ['treize', '13'], ['vingt', '20']], 'onze, douze, treize, vingt.'),
          mc('What is "dix-huit"?', ['18', '17', '19', '8'], 'dix + huit.', { say: 'dix-huit' }),
          inp('Type the number for quatorze', ['14'], 'quatorze = 14.', { say: 'quatorze', numeric: true }),
        ],
        { say: 'onze, douze, treize, quatorze, quinze, seize, dix-sept, dix-huit, dix-neuf, vingt' },
      ),
      lesson(
        'fr-questions',
        'Question words',
        ['Qui ? Who · Que ? or Quoi ? What · Où ? Where · Quand ? When', 'Pourquoi ? Why · Comment ? How · Combien ? How much or how many', 'In French, a space goes before the question mark.'],
        [
          mc('What does "Où ?" mean?', ['Where', 'When', 'Who', 'Why'], 'où = where.', { say: 'Où ?' }),
          pair('Match the question word', [['Qui ?', 'Who'], ['Quand ?', 'When'], ['Comment ?', 'How'], ['Pourquoi ?', 'Why']], 'qui, quand, comment, pourquoi.'),
          mc('How do you ask "Where is the school?"', ["Où est l'école ?", "Quand est l'école ?", "Qui est l'école ?", "Comment l'école où ?"], 'Où = where.', { say: "Où est l'école ?" }),
          mc('What does "Combien ça coûte ?" mean?', ['How much does it cost?', 'What time is it?', 'Where is it?', 'Who is it?'], 'combien = how much.', { say: 'Combien ça coûte ?' }),
        ],
        { say: 'Qui ? Que ? Où ? Quand ? Pourquoi ? Comment ? Combien ?' },
      ),
      lesson(
        'fr-food',
        'Food and drink',
        ["le pain bread · l'eau water · le lait milk", 'le riz rice · la pomme apple · le poulet chicken', "J'ai faim : I am hungry. Je voudrais de l'eau : I would like some water."],
        [
          mc('What is "le pain"?', ['bread', 'rice', 'milk', 'water'], 'pain = bread.', { say: 'le pain' }),
          pair('Match the food', [['le riz', 'rice'], ['le lait', 'milk'], ['la pomme', 'apple'], ['le poulet', 'chicken']], 'riz, lait, pomme, poulet.'),
          mc('How do you say "I am hungry"?', ["J'ai faim", "J'ai soif", 'Je suis faim', 'Je veux faim'], 'French uses avoir (to have): I have hunger.', { say: "J'ai faim" }),
          mc('How do you politely ask for water?', ["Je voudrais de l'eau", "L'eau je suis", "J'ai eau merci", 'Où eau qui'], 'Je voudrais = I would like.', { say: "Je voudrais de l'eau" }),
        ],
        { say: "le pain, l'eau, le lait, le riz, la pomme, le poulet" },
      ),
      lesson(
        'fr-er',
        'Regular -er verbs',
        ['Verbs ending in -er follow a pattern. For parler (to speak): je parle, tu parles, il/elle parle, nous parlons, vous parlez, ils parlent.', 'Remove -er and add -e, -es, -e, -ons, -ez, -ent.', 'The same pattern works for aimer (to like or love) and habiter (to live in).', 'Je parle français : I speak French.'],
        [
          mc('How do you say "I speak"?', ['je parle', 'je parles', 'je parlons', 'je parlez'], '-e is the "I" ending.', { say: 'je parle' }),
          mc('"Nous habitons" means…', ['We live', 'I live', 'They live', 'You live'], '-ons goes with nous.', { say: 'nous habitons' }),
          pair('Match the form of aimer', [['j’', 'aime'], ['tu', 'aimes'], ['nous', 'aimons'], ['vous', 'aimez']], 'Remove -er and add the ending.'),
          inp('Type the "we" form of parler', ['parlons', 'nous parlons'], 'nous parlons.', { say: 'nous parlons' }),
        ],
        { say: 'je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent' },
      ),
    ]),
  ],

  hebrew: [
    unit('he-more2', 'More Hebrew', 'Numbers, colours, days and phrases', [
      lesson(
        'he-num2',
        'Numbers 6–10',
        ['שש (shesh) 6 · שבע (sheva) 7 · שמונה (shmone) 8', 'תשע (tesha) 9 · עשר (eser) 10', 'These are the feminine forms, used for counting.'],
        [
          pair('Match the number', [['שש', '6'], ['שבע', '7'], ['שמונה', '8'], ['עשר', '10']], 'shesh, sheva, shmone, eser.'),
          mc('Which number is תשע?', ['9', '6', '8', '10'], 'tesha = 9.', { say: 'תשע' }),
          mc('How do you say 7?', ['שבע', 'שש', 'שמונה', 'עשר'], 'sheva.', { say: 'שבע' }),
          mc('What is עשר?', ['10', '9', '7', '6'], 'eser = 10.', { say: 'עשר' }),
        ],
        { say: 'שש, שבע, שמונה, תשע, עשר' },
      ),
      lesson(
        'he-colours',
        'Colours',
        ['אדום (adom) red · כחול (kachol) blue · ירוק (yarok) green', 'צהוב (tsahov) yellow · שחור (shachor) black · לבן (lavan) white', 'These words change slightly for feminine nouns, but the base words are the same.'],
        [
          mc('What does אדום mean?', ['red', 'blue', 'green', 'white'], 'adom = red.', { say: 'אדום' }),
          pair('Match the colour', [['כחול', 'blue'], ['ירוק', 'green'], ['צהוב', 'yellow'], ['לבן', 'white']], 'kachol, yarok, tsahov, lavan.'),
          mc('Which word is "black"?', ['שחור', 'אדום', 'לבן', 'ירוק'], 'shachor.', { say: 'שחור' }),
          mc('How do you say "white"?', ['לבן', 'שחור', 'צהוב', 'כחול'], 'lavan.', { say: 'לבן' }),
        ],
        { say: 'אדום, כחול, ירוק, צהוב, שחור, לבן' },
      ),
      lesson(
        'he-days',
        'Days of the week',
        ['יום ראשון (yom rishon) Sunday · יום שני (yom sheni) Monday · יום שלישי (yom shlishi) Tuesday', 'יום רביעי (yom revi’i) Wednesday · יום חמישי (yom chamishi) Thursday · יום שישי (yom shishi) Friday', 'שבת (Shabbat) Saturday, the day of rest. The week starts on Sunday: "first day", "second day" and so on.'],
        [
          mc('Which day is יום ראשון?', ['Sunday', 'Monday', 'Friday', 'Saturday'], 'rishon = first.', { say: 'יום ראשון' }),
          pair('Match the day', [['יום שני', 'Monday'], ['יום שלישי', 'Tuesday'], ['יום רביעי', 'Wednesday'], ['יום חמישי', 'Thursday']], 'second, third, fourth, fifth.'),
          mc('What is שבת?', ['Saturday, the day of rest', 'Friday', 'Sunday', 'Monday'], 'Shabbat.', { say: 'שבת' }),
          mc('Which day is יום שישי?', ['Friday', 'Saturday', 'Thursday', 'Sunday'], 'shishi = sixth.', { say: 'יום שישי' }),
        ],
        { say: 'יום ראשון, יום שני, יום שלישי, יום רביעי, יום חמישי, יום שישי, שבת' },
      ),
      lesson(
        'he-phrases',
        'Everyday phrases',
        ['בוקר טוב (boker tov) good morning · ערב טוב (erev tov) good evening · לילה טוב (laila tov) good night', 'מה נשמע? (ma nishma?) How are things? · הכול טוב (hakol tov) All is well.', 'טוב (tov) means good.'],
        [
          mc('What does בוקר טוב mean?', ['Good morning', 'Good night', 'Thank you', 'Goodbye'], 'boker tov.', { say: 'בוקר טוב' }),
          pair('Match the phrase', [['לילה טוב', 'good night'], ['ערב טוב', 'good evening'], ['הכול טוב', 'all is well']], 'laila, erev, hakol tov.'),
          mc('What does טוב mean?', ['good', 'bad', 'morning', 'night'], 'tov = good.', { say: 'טוב' }),
          mc('What is a friendly way to ask "How are things?"', ['מה נשמע?', 'לילה טוב', 'תודה', 'בוקר טוב'], 'ma nishma?', { say: 'מה נשמע?' }),
        ],
        { say: 'בוקר טוב, ערב טוב, לילה טוב, מה נשמע' },
      ),
    ]),
  ],
}
