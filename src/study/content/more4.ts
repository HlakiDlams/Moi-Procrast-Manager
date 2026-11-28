import type { Unit } from '../types'
import { inp, lesson, mc, pair, seq, unit } from './build'

export const MORE4: Record<string, Unit[]> = {
  finance: [
    unit('fi-more', 'More money skills', 'Banking, insurance, retirement and side income', [
      lesson(
        'fi-banking',
        'Banking and cards',
        ['A debit card spends money you already have. A credit card spends the bank’s money, which you must pay back, with interest if you do not pay in full.', 'Bank fees (monthly, per transaction, ATM) add up. Compare accounts before you choose one.', 'Never share your PIN, card number or one-time PIN. Cover the keypad when you enter your PIN.', 'An EFT moves money between bank accounts. Check the account number twice before you pay.'],
        [
          mc('A debit card spends…', ['money that is already in your account', 'the bank’s money you must repay', 'only cash', 'nothing'], 'A credit card is a loan; a debit card is your own money.'),
          mc('Why compare bank accounts before choosing one?', ['Fees differ and add up over time', 'All banks charge the same', 'Fees never matter', 'Accounts are all free'], 'Small monthly fees cost a lot over years.'),
          mc('You get a call asking for your PIN "to protect your account". You should…', ['refuse and hang up', 'give the PIN', 'give half the PIN', 'send it by SMS'], 'No real bank asks for your PIN.'),
          mc('If you pay a credit card in full each month by the due date, you usually pay…', ['no interest on purchases', 'double interest', 'a fine every time', 'nothing and keep the money'], 'Interest is charged on what you do not repay.'),
          mc('Before an EFT you should…', ['check the account number carefully', 'guess the number', 'send R1 to everyone', 'share your PIN with the receiver'], 'A wrong number can send money to a stranger.'),
        ],
      ),
      lesson(
        'fi-insurance',
        'Insurance basics',
        ['Insurance spreads risk: many people pay a small premium and the insurer pays the few who suffer a loss.', 'Short-term insurance covers things like your phone, car and home. Life and funeral cover pay out when someone dies.', 'The excess is the amount you pay yourself when you claim. A higher excess usually means a lower premium.', 'Read the policy: it lists what is NOT covered. Do not buy cover you cannot afford to keep paying.'],
        [
          mc('A premium is…', ['the regular amount you pay for cover', 'the amount the insurer pays out', 'the amount you pay on a claim', 'a tax'], 'You pay premiums so the insurer carries the risk.'),
          mc('Choosing a higher excess usually makes the premium…', ['lower', 'higher', 'the same', 'zero'], 'You carry more of the risk, so you pay less.'),
          mc('Short-term insurance can cover…', ['a phone, car or home', 'only funerals', 'only your salary', 'nothing'], 'Life and funeral cover are separate.'),
          mc('Why should you read what a policy does NOT cover?', ['Exclusions can mean a claim is refused', 'Policies cover everything', 'Exclusions never matter', 'It is illegal to read them'], 'Know before you need it.'),
          mc('A policy you stop paying for usually…', ['lapses and no longer covers you', 'stays active for ever', 'doubles in value', 'becomes free'], 'Only buy what you can keep up.'),
        ],
      ),
      lesson(
        'fi-retire',
        'Retirement and long-term saving',
        ['Retirement savings let you live when you stop working. The earlier you start, the longer compound growth has to work.', 'Many employers run a pension or provident fund: you and the employer both pay in. A retirement annuity (RA) is one you start yourself.', 'Money in a retirement fund is meant to stay there until retirement, so do not cash it out when you change jobs.', 'Even a small amount saved every month from your first job grows a great deal over 40 years.'],
        [
          mc('Why is starting early so important?', ['Compound growth has more years to work', 'Banks pay younger people more', 'You can spend it sooner', 'It makes no difference'], 'Time matters more than the amount.'),
          mc('A retirement annuity (RA) is…', ['a retirement savings product you start yourself', 'a type of loan', 'a bank fee', 'a tax on pensions'], 'Useful if your employer has no fund.'),
          mc('You change jobs. What is the best thing to do with your retirement fund?', ['Keep it invested or move it to a new fund', 'Cash it all out and spend it', 'Give it to a friend', 'Forget about it'], 'Cashing out loses growth and may cost tax.'),
          mc('A provident or pension fund usually has…', ['contributions from you and your employer', 'no contributions', 'only a bank loan', 'only government money'], 'The employer often adds a share.'),
          mc('R500 a month for 40 years versus 10 years. Which grows more?', ['40 years', '10 years', 'They are equal', 'Neither grows'], 'More months and more compounding.'),
        ],
      ),
      lesson(
        'fi-side',
        'Earning on the side',
        ['Revenue is the money you take in. Profit = revenue − costs. If costs are higher than revenue you make a loss.', 'Fixed costs stay the same (a stall fee). Variable costs rise with each item you make (ingredients).', 'Break-even units = fixed costs ÷ (price − variable cost per item).', 'Keep your side income separate from your personal spending, and keep records. Large amounts of income may be taxable.'],
        [
          inp('You sell 20 muffins at R15 each and your costs are R200. What is your profit? (number only)', ['100', 'R100'], 'Revenue 300 − costs 200.', { numeric: true }),
          inp('A stall costs R600 a day. Each item sells for R50 and costs R20 to make. How many items must you sell to break even? (number only)', ['20'], '600 ÷ (50 − 20) = 20.', { numeric: true }),
          mc('A fixed cost is one that…', ['stays the same however many you sell', 'rises with each item', 'is always zero', 'only happens once a year'], 'A stall fee is fixed.'),
          mc('Why keep records of a side business?', ['To know your real profit and for tax', 'Records are not useful', 'To hide income', 'Only big firms need them'], 'It shows what is working.'),
          mc('If costs are bigger than revenue you have made…', ['a loss', 'a profit', 'a break-even', 'a tax'], 'Raise the price or cut costs.'),
        ],
      ),
    ]),
  ],

  art: [
    unit('art-more', 'More art', 'History, texture, 3D and portraits', [
      lesson(
        'art-history',
        'Art movements',
        ['Impressionism (1870s): quick brushstrokes that capture light and everyday scenes. Claude Monet.', 'Cubism (about 1907): objects broken into geometric shapes seen from several angles. Pablo Picasso and Georges Braque.', 'Pop Art (1950s–60s): images from advertising and popular culture. Andy Warhol.', 'Surrealism (1920s): dreams and impossible scenes. Salvador Dalí. South African painter Gerard Sekoto showed township life in the 1940s.'],
        [
          pair('Match the artist to the movement', [['Claude Monet', 'Impressionism'], ['Pablo Picasso', 'Cubism'], ['Andy Warhol', 'Pop Art'], ['Salvador Dalí', 'Surrealism']], 'One famous name for each.'),
          mc('Cubism shows objects…', ['broken into shapes from several viewpoints', 'as a photograph would', 'only in black and white', 'without any shapes'], 'It breaks the single viewpoint.'),
          mc('Pop Art took its images from…', ['advertising and popular culture', 'ancient myths only', 'the sea', 'nature only'], 'Soup cans, comics and celebrities.'),
          mc('Impressionist painters were mostly interested in…', ['capturing light and the moment', 'exact detail', 'dream worlds', 'geometry'], 'Quick strokes outdoors.'),
          mc('Gerard Sekoto is known for painting…', ['everyday township life', 'only landscapes of Europe', 'abstract shapes only', 'sculptures'], 'He was an important South African modernist.'),
        ],
      ),
      lesson(
        'art-texture',
        'Texture and pattern',
        ['Actual texture is how a surface really feels (rough canvas, thick paint). Visual (implied) texture is how a surface looks (drawn bark that looks rough).', 'You can show texture with marks: stippling, hatching, scribbling, and by rubbing paper over a surface (frottage).', 'Pattern is a repeated element. Rhythm in art is a pattern of repeated shapes or lines that moves the eye.', 'Many African art forms, such as Ndebele wall painting and Zulu beadwork, use bold geometric patterns.'],
        [
          mc('Visual texture is…', ['texture that is drawn to look a certain way', 'texture you can really feel', 'a type of paint', 'a frame'], 'A drawing of bark looks rough but feels smooth.'),
          mc('Frottage means…', ['rubbing paper over a surface to copy its texture', 'cutting paper', 'painting with water', 'carving wood'], 'Rub a pencil over paper on a textured surface.'),
          mc('A pattern is…', ['a repeated element or design', 'a single shape', 'a colour mixing method', 'a frame'], 'Repetition creates rhythm.'),
          mc('Which mark makes a smooth tone from many dots?', ['Stippling', 'Scribbling', 'Frottage', 'Cross-hatching'], 'The closer the dots, the darker the tone.'),
          mc('Ndebele wall painting is known for…', ['bold geometric patterns', 'soft blurred landscapes', 'tiny portraits', 'only black and white'], 'Strong shapes and bright colours.'),
        ],
      ),
      lesson(
        'art-3d',
        'Sculpture and printmaking',
        ['Subtractive sculpture removes material (carving stone or wood). Additive sculpture builds up material (clay, wire, found objects).', 'Relief sculpture stands out from a flat background. Sculpture "in the round" can be seen from all sides.', 'Printmaking makes copies from a master: a lino print is carved from a block of lino, inked and pressed on paper. The set of identical prints is an edition.', 'In relief printing, the parts you carve away stay the colour of the paper.'],
        [
          pair('Match the term', [['Subtractive', 'carving material away'], ['Additive', 'building material up'], ['Relief', 'stands out from a flat surface']], 'Different ways to make a form.'),
          mc('In a lino print, the parts you carve away print…', ['the colour of the paper', 'the colour of the ink', 'darker than the ink', 'invisible'], 'Only the raised parts take ink.'),
          mc('Sculpture "in the round" means…', ['it can be viewed from all sides', 'it is flat', 'it is painted', 'it is only drawn'], 'Walk around it.'),
          mc('A set of identical prints from one block is called…', ['an edition', 'a relief', 'a frame', 'a model'], 'Each print is numbered.'),
          mc('Clay modelling is…', ['additive sculpture', 'subtractive sculpture', 'printmaking', 'drawing'], 'You add and shape the clay.'),
        ],
      ),
      lesson(
        'art-portrait',
        'Drawing portraits',
        ['Draw a light oval, then a vertical line down the middle and a horizontal line across it. The eyes sit on the horizontal line, about halfway down the head.', 'The bottom of the nose is about halfway between the eyes and the chin. The mouth is about a third of the way from the nose to the chin.', 'There is about one eye-width between the eyes. The tops of the ears line up with the eyebrows, the bottoms with the nose.', 'Keep your early lines light, and compare proportions before adding detail.'],
        [
          mc('Where do the eyes sit on a typical head?', ['About halfway down', 'Near the top', 'Near the chin', 'Level with the mouth'], 'Most beginners draw them too high.'),
          mc('How far apart are the eyes?', ['About one eye-width', 'About three eye-widths', 'Touching', 'No space at all'], 'The gap is roughly one eye.'),
          mc('The tops of the ears line up with…', ['the eyebrows', 'the chin', 'the mouth', 'the hairline'], 'The bottoms line up with the nose.'),
          seq('Put the portrait steps in order', ['Draw a light oval', 'Add guidelines', 'Place the eyes, nose and mouth', 'Add shading and detail'], 'Structure first, detail last.'),
          mc('Why keep early lines light?', ['They are easy to correct', 'They show up more', 'It saves paper', 'Dark lines are not allowed'], 'You can adjust proportions before committing.'),
        ],
      ),
    ]),
  ],

  chess: [
    unit('ch-more', 'Better chess', 'Tactics, pawns, openings and draws', [
      lesson(
        'ch-tactics2',
        'More tactics',
        ['A skewer attacks a valuable piece so that it must move, exposing a less valuable piece behind it.', 'A discovered attack moves one piece to reveal an attack from another piece behind it. A discovered check can be very strong.', 'Deflection forces a defender away from its duty. Removing the defender captures or chases away the piece protecting a target.', 'Before every move, look for checks, captures and threats for both sides.'],
        [
          mc('A skewer…', ['attacks a valuable piece with a less valuable piece behind it', 'attacks two pieces side by side', 'is a kind of castling', 'is a draw'], 'The valuable piece moves and you win what is behind.'),
          mc('A discovered attack happens when…', ['a piece moves and reveals an attack by another piece', 'a king castles', 'a pawn promotes', 'both players agree'], 'The moved piece can make its own threat too.'),
          mc('What is the idea of deflection?', ['Pull a defender away from the piece it protects', 'Trade queens', 'Move the king to the corner', 'Open the centre'], 'Then capture what it was defending.'),
          mc('Which piece is best at pinning along a diagonal?', ['Bishop', 'Knight', 'King', 'Pawn'], 'Bishops, rooks and queens give pins.'),
          mc('What should you check before each move?', ['Checks, captures and threats', 'Only your own plans', 'Only the clock', 'Nothing'], 'This habit prevents blunders.'),
        ],
      ),
      lesson(
        'ch-pawns',
        'Pawn structure',
        ['Pawns cannot move backwards, so their structure is long-lasting.', 'Doubled pawns: two pawns of the same colour on one file. Isolated pawn: no friendly pawns on the neighbouring files. Passed pawn: no enemy pawns in front of it or on neighbouring files.', 'A pawn chain is pawns protecting each other diagonally. Attack the base of the chain.', 'Pawns in the centre (e4, d4, e5, d5) help control space.'],
        [
          pair('Match the term', [['Doubled pawns', 'two of the same colour on one file'], ['Isolated pawn', 'no friendly pawns on neighbouring files'], ['Passed pawn', 'no enemy pawns can stop it'], ['Pawn chain', 'pawns protecting each other diagonally']], 'Learn all four.'),
          mc('Why is a passed pawn dangerous?', ['It can run to promotion', 'It cannot move', 'It is always weak', 'It protects the king only'], 'It can become a queen.'),
          mc('Where should you attack a pawn chain?', ['At its base', 'At its tip', 'Nowhere', 'With the king'], 'Remove the base and the chain collapses.'),
          mc('Pawns can…', ['never move backwards', 'move in any direction', 'move like a knight', 'jump over pieces'], 'This is why pawn moves are permanent.'),
          mc('Which squares are the central pawn squares for White?', ['e4 and d4', 'a2 and h2', 'b3 and g3', 'a4 and h4'], 'They control the centre.'),
        ],
      ),
      lesson(
        'ch-openings',
        'Opening names',
        ['Italian Game: 1.e4 e5 2.Nf3 Nc6 3.Bc4. Ruy Lopez: 1.e4 e5 2.Nf3 Nc6 3.Bb5.', 'Sicilian Defence: 1.e4 c5. French Defence: 1.e4 e6.', "Queen's Gambit: 1.d4 d5 2.c4. White offers a pawn to gain the centre.", 'In all openings: control the centre, develop your pieces, and castle early.'],
        [
          mc('1.e4 c5 is the…', ['Sicilian Defence', 'French Defence', "Queen's Gambit", 'Italian Game'], 'Black answers 1.e4 with c5.'),
          mc("1.d4 d5 2.c4 is the…", ["Queen's Gambit", 'Sicilian Defence', 'Ruy Lopez', 'French Defence'], 'White offers the c-pawn.'),
          mc('In the Italian Game, where does White’s bishop go on move 3?', ['c4', 'b5', 'e2', 'g5'], '3.Bc4 targets f7.'),
          mc('Which opening goal is common to all of them?', ['Control the centre and develop pieces', 'Move the king first', 'Trade queens at once', 'Push the a-pawn'], 'Then castle.'),
          mc('The Ruy Lopez has the bishop to…', ['b5', 'c4', 'e2', 'd3'], '3.Bb5.'),
        ],
      ),
      lesson(
        'ch-draws',
        'Draws and good habits',
        ['A game can be drawn by stalemate, by agreement, by threefold repetition of the same position, by the fifty-move rule (no capture or pawn move), or when neither side has enough pieces to checkmate.', 'Touch-move rule: if you touch a piece you must move it, if it has a legal move.', 'You lose the right to castle if your king or that rook has moved. You cannot castle out of, through or into check.', 'Good habits: ask what your opponent threatens, check that your move does not leave a piece undefended, and use your time.'],
        [
          mc('A king against a lone king is a…', ['draw (not enough material to mate)', 'win for White', 'win for Black', 'stalemate'], 'Neither side can ever give mate.'),
          mc('The touch-move rule means…', ['if you touch a piece you must move it', 'you can change your mind any time', 'you may only touch pawns', 'the clock stops'], 'Think before you touch.'),
          mc('Threefold repetition is a draw when…', ['the same position appears three times', 'a pawn moves three times', 'you check three times', 'you capture three pieces'], 'It can be claimed by a player.'),
          mc('After the king has moved, castling is…', ['no longer allowed', 'still allowed', 'required', 'allowed only on the queen side'], 'Castling rights are lost for good.'),
          mc('What is a good question to ask before every move?', ['What is my opponent threatening?', 'How fast can I move?', 'Can I resign?', 'Who is watching?'], 'It stops simple blunders.'),
        ],
      ),
    ]),
  ],

  music: [
    unit('mu-more', 'More music', 'Keyboard, minor scales, instruments and form', [
      lesson(
        'mu-keyboard',
        'The piano keyboard',
        ['The white keys are named A B C D E F G, then the pattern repeats. The black keys come in groups of two and three.', 'Middle C is the C just to the left of a group of two black keys, near the middle of the keyboard.', 'A sharp (♯) raises a note by a semitone; a flat (♭) lowers it. C♯ and D♭ are the same key (enharmonic).', 'There is no black key between E and F, or between B and C. Those pairs are a semitone apart.'],
        [
          mc('The white keys are named…', ['A to G', 'A to Z', 'C to F only', '1 to 12'], 'Seven letter names that repeat.'),
          mc('A sharp (♯) does what to a note?', ['Raises it by a semitone', 'Lowers it by a semitone', 'Makes it louder', 'Makes it shorter'], 'A flat lowers it.'),
          mc('Between which two white keys is there NO black key?', ['E and F', 'C and D', 'F and G', 'A and B'], 'B and C is the other pair.'),
          mc('C♯ and D♭ are…', ['the same key with two names', 'different keys', 'both white keys', 'the same as C'], 'They are enharmonic.'),
          mc('Black keys come in groups of…', ['two and three', 'one and four', 'five', 'six'], 'This helps you find your place.'),
        ],
      ),
      lesson(
        'mu-minor',
        'Minor scales',
        ['The natural minor scale has the pattern: tone, semitone, tone, tone, semitone, tone, tone.', 'A natural minor uses only white keys: A B C D E F G A.', 'Every major key has a relative minor that shares its key signature. It starts on the 6th note of the major scale: A minor is the relative of C major.', 'The harmonic minor raises the 7th note by a semitone, e.g. A harmonic minor has G♯.'],
        [
          mc('Which key signature does A minor share?', ['C major', 'G major', 'F major', 'D major'], 'A minor is the relative minor of C major.'),
          mc('The natural minor scale on A uses…', ['only white keys', 'only black keys', 'one sharp', 'two flats'], 'A B C D E F G A.'),
          mc('How is the harmonic minor different from the natural minor?', ['The 7th note is raised a semitone', 'The 3rd note is lowered', 'It has no tones', 'It is faster'], 'In A harmonic minor, G becomes G♯.'),
          mc('A relative minor starts on which note of the major scale?', ['The 6th', 'The 2nd', 'The 4th', 'The 8th'], 'C major’s sixth note is A.'),
          mc('Minor keys tend to sound…', ['darker or sadder', 'brighter and happier', 'louder', 'faster'], 'Compare C major and A minor.'),
        ],
      ),
      lesson(
        'mu-instruments',
        'Instrument families',
        ['Strings: violin, viola, cello, double bass. Woodwind: flute, clarinet, oboe, bassoon.', 'Brass: trumpet, trombone, French horn, tuba. Percussion: timpani, snare drum, xylophone, cymbals.', 'Keyboard instruments such as piano and organ are often listed separately. Voices (soprano, alto, tenor, bass) are the oldest instruments.', 'An orchestra is a large group of these families playing together, led by a conductor.'],
        [
          pair('Match the instrument to its family', [['Violin', 'strings'], ['Clarinet', 'woodwind'], ['Trumpet', 'brass'], ['Timpani', 'percussion']], 'Four main families.'),
          mc('Which is a woodwind instrument?', ['Flute', 'Trombone', 'Cello', 'Snare drum'], 'The flute is played by blowing across an opening.'),
          mc('Which is the largest and lowest of the string family?', ['Double bass', 'Violin', 'Viola', 'Harp'], 'It is bigger than the cello.'),
          mc('Who leads an orchestra?', ['The conductor', 'The drummer', 'The singer', 'The audience'], 'They keep everyone together.'),
          mc('Which voice type is the highest?', ['Soprano', 'Bass', 'Tenor', 'Alto'], 'Soprano is highest, bass lowest.'),
        ],
      ),
      lesson(
        'mu-form',
        'Song structure and form',
        ['Most songs are built from sections: intro, verse, chorus, bridge and outro.', 'A verse tells the story with new words each time. A chorus repeats, with the same words and melody. A bridge gives a change before the final chorus.', 'Binary form is AB (two sections). Ternary form is ABA (statement, contrast, return).', 'An ostinato is a short pattern repeated again and again. Melody is the tune; harmony is the chords supporting it.'],
        [
          mc('Which section normally repeats with the same words?', ['Chorus', 'Verse', 'Bridge', 'Intro'], 'The chorus is the part people sing along to.'),
          mc('ABA form is called…', ['ternary', 'binary', 'rondo', 'free'], 'Statement, contrast, return.'),
          mc('An ostinato is…', ['a short pattern repeated over and over', 'a loud ending', 'a slow tempo', 'a type of chord'], 'Bass lines and riffs often use ostinatos.'),
          mc('The bridge of a song…', ['gives contrast before the last chorus', 'is always the first section', 'repeats the verse', 'is silent'], 'It makes the return of the chorus feel fresh.'),
          mc('The tune you can sing or hum is the…', ['melody', 'harmony', 'rhythm', 'tempo'], 'Harmony is the chords behind it.'),
        ],
      ),
    ]),
  ],
}
