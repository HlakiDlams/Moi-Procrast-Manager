import type { Unit } from '../types'
import { inp, lesson, mc, pair, seq, unit } from './build'

export const MORE2: Record<string, Unit[]> = {
  history: [
    unit('hist-more', 'Going further', 'Russia, Africa, the 1980s and women’s resistance', [
      lesson(
        'hist-russia',
        'The Russian Revolution',
        ['In 1917 Russia was ruled by Tsar Nicholas II. War, hunger and poverty made people angry.', 'The Tsar gave up power in March 1917. In October 1917 the Bolsheviks, led by Vladimir Lenin, took control.', 'Their slogan was "Peace, land and bread". Russia became a communist state, and in 1922 the Soviet Union (USSR) was formed.', 'After Lenin died in 1924, Joseph Stalin became the leader and ruled as a dictator.'],
        [
          inp('In which year did the Bolsheviks take power in Russia?', ['1917'], 'The October Revolution of 1917.', { numeric: true }),
          mc('Who led the Bolsheviks?', ['Vladimir Lenin', 'Joseph Stalin', 'Nelson Mandela', 'Winston Churchill'], 'Lenin led; Stalin came after his death.'),
          mc('Which was NOT a cause of the revolution?', ['A rich and happy peasant class', 'Hunger and food shortages', 'Heavy losses in the First World War', 'An unpopular Tsar'], 'People were poor and unhappy, not happy.'),
          mc('The USSR was formed in…', ['1922', '1900', '1945', '1989'], 'It lasted until 1991.'),
          mc('The Bolshevik slogan "Peace, land and bread" appealed to…', ['soldiers, peasants and hungry workers', 'the Tsar’s family only', 'foreign kings', 'factory owners'], 'It promised an end to the war, farmland and food.'),
        ],
      ),
      lesson(
        'hist-africa',
        'Independent Africa',
        ['After the Second World War, Africans demanded freedom from colonial rule.', 'Ghana, led by Kwame Nkrumah, became the first country in sub-Saharan Africa to gain independence, in 1957.', 'In 1960 many countries became independent, including the Congo under Patrice Lumumba. British prime minister Harold Macmillan spoke of the "wind of change" in Cape Town in 1960.', 'The Organisation of African Unity (OAU) was founded in 1963. In 2002 it became the African Union (AU).'],
        [
          mc('Which country was the first in sub-Saharan Africa to gain independence?', ['Ghana', 'Kenya', 'South Africa', 'Nigeria'], 'Ghana, 1957, under Kwame Nkrumah.'),
          inp('In which year did Ghana become independent?', ['1957'], 'Nkrumah became its first leader.', { numeric: true }),
          mc('Who led the Congo to independence in 1960?', ['Patrice Lumumba', 'Kwame Nkrumah', 'Julius Nyerere', 'Jomo Kenyatta'], 'He became the first prime minister.'),
          mc('What did the Organisation of African Unity (founded 1963) become in 2002?', ['The African Union', 'The United Nations', 'The Commonwealth', 'NATO'], 'The AU replaced the OAU.'),
          mc('The "wind of change" speech was made in…', ['Cape Town, 1960', 'London, 1945', 'Accra, 1957', 'Pretoria, 1994'], 'It signalled that British rule in Africa was ending.'),
        ],
      ),
      lesson(
        'hist-1980s',
        'Resistance in the 1980s',
        ['In 1983 the United Democratic Front (UDF) was formed to oppose apartheid reforms, bringing together hundreds of organisations.', 'The Tricameral Parliament of 1984 gave Coloured and Indian people separate houses but left out black South Africans.', 'COSATU, the large trade union federation, was formed in 1985.', 'The government declared states of emergency in 1985 and 1986 and detained thousands, but resistance continued and international pressure grew.'],
        [
          mc('What was the UDF?', ['A broad alliance of organisations opposing apartheid', 'A government department', 'A foreign army', 'A bank'], 'Formed in 1983.'),
          inp('In which year was COSATU formed?', ['1985'], 'The Congress of South African Trade Unions.', { numeric: true }),
          mc('Why did many people reject the Tricameral Parliament?', ['It excluded black South Africans', 'It gave everyone the vote', 'It ended apartheid', 'It was held in another country'], 'It tried to divide the opposition.'),
          mc('What did the government do in 1985 and 1986?', ['Declared states of emergency', 'Released all prisoners', 'Held free elections', 'Abolished the pass laws'], 'Thousands were detained without trial.'),
          mc('What happened to international pressure on South Africa in the 1980s?', ['It grew, with sanctions and boycotts', 'It disappeared', 'It ended in 1980', 'It only came from neighbouring farmers'], 'Sanctions and sports boycotts increased the pressure.'),
        ],
      ),
      lesson(
        'hist-women',
        'Women and the pass laws',
        ['In the 1950s the government extended the pass laws to African women, who had not carried passes before.', 'The Federation of South African Women (FEDSAW) was formed in 1954.', 'On 9 August 1956, about 20 000 women marched to the Union Buildings in Pretoria to protest. Leaders included Lilian Ngoyi, Helen Joseph, Rahima Moosa and Sophie de Bruyn.', 'They sang "Wathint\' abafazi, wathint\' imbokodo" (You strike a woman, you strike a rock). 9 August is now National Women’s Day.'],
        [
          inp('In which year did the women’s march to the Union Buildings take place?', ['1956'], '9 August 1956.', { numeric: true }),
          mc('What were the women protesting against?', ['Passes for women', 'Voting rights for men', 'Taxes on food', 'The Group Areas Act only'], 'The extension of the pass laws to women.'),
          mc('Where did they march to?', ['The Union Buildings in Pretoria', 'Parliament in Cape Town', 'Robben Island', 'Sharpeville'], 'They delivered petitions to the prime minister’s office.'),
          mc('Which public holiday remembers this march?', ['National Women’s Day (9 August)', 'Youth Day', 'Freedom Day', 'Heritage Day'], 'It is celebrated on 9 August.'),
          mc('Who was a leader of the 1956 march?', ['Lilian Ngoyi', 'Steve Biko', 'F. W. de Klerk', 'Hendrik Verwoerd'], 'Ngoyi was president of FEDSAW.'),
        ],
      ),
    ]),
  ],

  accounting: [
    unit('acc-more', 'Going further', 'Depreciation, reconciliations, stock and budgets', [
      lesson(
        'acc-deprec',
        'Depreciation',
        ['Depreciation spreads the cost of a fixed asset over its useful life, because it loses value with use.', 'Straight-line: depreciation per year = (cost − residual value) ÷ number of years.', 'Carrying value = cost − accumulated depreciation.', 'Depreciation is an expense on the income statement. It is a non-cash expense: no money leaves the bank.'],
        [
          inp('Cost R100 000, residual value R20 000, life 5 years. What is the depreciation per year, straight-line? (number only)', ['16000', '16 000'], '(100 000 − 20 000) ÷ 5.', { numeric: true }),
          inp('The same asset has been depreciated for 2 years. What is its carrying value? (number only)', ['68000', '68 000'], '100 000 − 2 × 16 000 = 68 000.', { numeric: true }),
          mc('Depreciation is…', ['a non-cash expense', 'a cash payment to SARS', 'income', 'a liability'], 'It reduces profit but not the bank balance.'),
          mc('Which asset is depreciated?', ['Delivery vehicle', 'Land', 'Cash', 'Debtors'], 'Vehicles wear out. Land is not normally depreciated.'),
          mc('Carrying value means…', ['cost minus accumulated depreciation', 'the original cost', 'the selling price', 'the residual value'], 'It is the asset’s value in the books.'),
        ],
      ),
      lesson(
        'acc-bankrec',
        'Bank reconciliation',
        ['A bank reconciliation compares the cash book with the bank statement and explains the differences.', 'Timing differences: outstanding deposits (in the cash book, not yet on the statement) and outstanding cheques or EFTs.', 'Items on the statement but not yet in the cash book: bank charges, interest, direct deposits and debit orders.', 'After adjusting for the differences, the two balances should agree.'],
        [
          mc('Bank charges appear on the bank statement first. What do you do?', ['Record them in the cash book', 'Ignore them', 'Change the bank statement', 'Add them to sales'], 'The cash book is updated for items the bank has already recorded.'),
          mc('What is an outstanding deposit?', ['Money banked but not yet on the statement', 'A deposit the bank refused', 'A loan from the bank', 'A bank charge'], 'It is in the cash book but not yet cleared by the bank.'),
          mc('Why do we do a bank reconciliation?', ['To check for errors and fraud and explain differences', 'To calculate tax', 'To pay suppliers', 'To increase profit'], 'It makes sure the records match reality.'),
          mc('A debit order is on the bank statement but not in the cash book. The cash book must be…', ['updated', 'left alone', 'burned', 'ignored until next year'], 'Record it in the cash book.'),
          mc('After a correct reconciliation, the adjusted cash book balance and the adjusted bank balance…', ['agree', 'differ by the bank charges', 'are both zero', 'cannot be compared'], 'They should be equal.'),
        ],
      ),
      lesson(
        'acc-stock',
        'Inventory valuation',
        ['FIFO (first in, first out): the oldest stock is sold first, so closing stock is valued at the latest prices.', 'Weighted average: the cost per unit is the total cost ÷ total units.', 'Periodic system: stock is counted at the end of the period. Perpetual system: the stock records are updated with every sale.', 'Cost of sales = opening stock + purchases − closing stock.'],
        [
          inp('A shop buys 10 items at R5, then 10 at R7. It sells 10. Using FIFO, what is the cost of sales? (number only)', ['50', 'R50'], 'The first 10 (at R5) go first: 10 × 5 = 50.', { numeric: true }),
          inp('Same stock: what is the closing stock value using FIFO? (number only)', ['70', 'R70'], 'The 10 left cost R7 each.', { numeric: true }),
          inp('Same stock: what is the weighted average cost per item? (number only)', ['6', 'R6'], '(50 + 70) ÷ 20.', { numeric: true }),
          inp('Opening stock R4 000, purchases R20 000, closing stock R6 000. What is the cost of sales? (number only)', ['18000', '18 000'], '4 000 + 20 000 − 6 000.', { numeric: true }),
          mc('In a perpetual system, stock records are updated…', ['with every sale', 'once a year', 'never', 'only by the owner'], 'You always know what is on hand.'),
        ],
      ),
      lesson(
        'acc-cashbudget',
        'The cash budget',
        ['A cash budget forecasts the money coming in (receipts) and going out (payments) each month.', 'Closing balance = opening balance + receipts − payments. It becomes next month’s opening balance.', 'Only cash movements are included: depreciation is NOT in a cash budget.', 'A negative closing balance (overdraft) warns that you may need a loan or must delay payments.'],
        [
          inp('Opening balance R5 000, receipts R12 000, payments R9 000. What is the closing balance? (number only)', ['8000', '8 000'], '5 000 + 12 000 − 9 000.', { numeric: true }),
          mc('Which item is NOT included in a cash budget?', ['Depreciation', 'Rent paid', 'Cash sales', 'Salaries paid'], 'It is a non-cash expense.'),
          mc('The closing balance of January becomes…', ['the opening balance of February', 'the profit', 'the capital', 'the VAT owed'], 'Each month carries over.'),
          mc('A negative closing balance means…', ['an overdraft: more was paid out than available', 'a large profit', 'no sales', 'a mistake in the bank'], 'The business needs extra funding.'),
          mc('A cash budget is a forecast of…', ['future cash receipts and payments', 'past profit', 'assets owned', 'tax owed'], 'It helps you plan ahead.'),
        ],
      ),
    ]),
  ],

  business: [
    unit('bs-more', 'Going further', 'Marketing, people, insurance and starting out', [
      lesson(
        'bs-marketing',
        'The marketing mix',
        ['The marketing mix is the 4 Ps: Product, Price, Place and Promotion.', 'Product: what you sell and its quality. Price: what the customer pays. Place: where and how it reaches customers. Promotion: how you tell people about it.', 'Promotion includes advertising, sales promotions (discounts), personal selling and publicity.', 'Market research (surveys, focus groups) finds out what customers want.'],
        [
          pair('Match the P to its meaning', [['Product', 'what is sold'], ['Price', 'what the customer pays'], ['Place', 'where it is available'], ['Promotion', 'how people hear about it']], 'The 4 Ps.'),
          mc('A "2 for 1" special is an example of…', ['sales promotion', 'place', 'market research', 'a product'], 'It is a short-term incentive.'),
          mc('A survey asking customers what they like is…', ['market research', 'publicity', 'advertising', 'distribution'], 'It helps you design the right product.'),
          mc('Selling through a website and delivery is part of…', ['place (distribution)', 'price', 'product', 'promotion'], 'How the goods reach customers.'),
          mc('Why is a good brand name valuable?', ['Customers recognise and trust it', 'It lowers the price automatically', 'It removes competitors', 'It replaces advertising entirely'], 'Brand recognition builds loyalty.'),
        ],
      ),
      lesson(
        'bs-hr',
        'Human resources',
        ['Recruitment steps: identify the vacancy, write a job description, advertise, shortlist, interview, check references, then appoint.', 'Induction welcomes a new employee and explains the job and workplace rules.', 'Training and development improve skills. Performance appraisal reviews how well an employee is doing.', 'A job description lists tasks; a job specification lists the qualifications and skills needed.'],
        [
          seq('Put the recruitment steps in order', ['Advertise the post', 'Shortlist applicants', 'Interview', 'Check references', 'Appoint'], 'Shortlisting comes before the interview.'),
          mc('Induction is…', ['an introduction for a new employee to the job and workplace', 'a dismissal hearing', 'a salary increase', 'a type of leave'], 'It helps new staff settle in.'),
          mc('What does a job description contain?', ['The tasks and duties of the post', 'The applicant’s CV', 'The company’s profits', 'The employee’s salary slip'], 'The specification lists the required skills.'),
          mc('A performance appraisal…', ['reviews how well an employee is doing', 'hires new staff', 'sets prices', 'registers a company'], 'It guides training and promotion.'),
          mc('Why is training good for a business?', ['Skilled employees work better and make fewer mistakes', 'It replaces all managers', 'It lowers taxes', 'It removes the need for rules'], 'Skills improve productivity.'),
        ],
      ),
      lesson(
        'bs-insurance',
        'Insurance',
        ['Insurance protects against financial loss: you pay a premium and the insurer pays out if the insured event happens.', 'Insurable interest: you must stand to lose financially if the item is lost.', 'Utmost good faith: you must tell the insurer all the facts honestly.', 'Indemnity: you are put back in the position you were in before the loss, not better off. Non-life insurance covers things like cars, houses and business stock.'],
        [
          mc('The regular payment to the insurer is called the…', ['premium', 'excess', 'claim', 'bonus'], 'You pay a premium for cover.'),
          mc('The principle of indemnity means…', ['you are restored to your pre-loss position, no better off', 'you profit from a claim', 'you can insure anything', 'you never pay a premium'], 'Insurance is not meant to make a profit.'),
          mc('Utmost good faith requires you to…', ['disclose all relevant facts honestly', 'keep facts secret', 'pay no premium', 'insure the neighbour’s house'], 'Hiding facts can void a claim.'),
          mc('You can insure a car you own but not a stranger’s car, because of…', ['insurable interest', 'indemnity', 'premium', 'excess'], 'You must stand to lose if it is damaged.'),
          mc('The excess is…', ['the amount you pay yourself on a claim', 'the premium', 'the profit', 'the insurer’s fee'], 'It makes small claims less frequent.'),
        ],
      ),
      lesson(
        'bs-entrepreneur',
        'Entrepreneurs and business plans',
        ['An entrepreneur starts and runs a business, and takes risks to make a profit.', 'Entrepreneurial qualities include creativity, perseverance, risk-taking and the ability to spot opportunities.', 'A business plan describes the idea, target market, marketing, finances and the people involved.', 'Start-up funding can come from your own savings, family, a bank loan or an investor.'],
        [
          mc('An entrepreneur is a person who…', ['starts a business and takes the risks', 'only works for a salary', 'inspects businesses for the state', 'sells insurance only'], 'They combine resources to make a profit.'),
          mc('Which is a quality of a good entrepreneur?', ['Perseverance', 'Giving up quickly', 'Avoiding all risk', 'Ignoring customers'], 'Business problems need persistence.'),
          mc('What does a business plan include?', ['The idea, target market, marketing plan and finances', 'Only the owner’s name', 'Only the logo', 'Only the price list'], 'Lenders read it before giving money.'),
          mc('Which is a source of start-up funding?', ['A bank loan', 'Depreciation', 'VAT', 'Insurance excess'], 'Others are your own savings or an investor.'),
          mc('The target market is…', ['the group of customers you aim to serve', 'the competitors’ price', 'the supplier list', 'the factory'], 'Know who will buy before you start.'),
        ],
      ),
    ]),
  ],

  economics: [
    unit('ec-more', 'Going further', 'Elasticity, jobs, trade and government', [
      lesson(
        'ec-elastic',
        'Price elasticity of demand',
        ['Price elasticity of demand measures how much the quantity demanded changes when the price changes.', 'PED = % change in quantity demanded ÷ % change in price (ignore the minus sign).', 'Elastic (PED > 1): demand is sensitive to price, as with luxuries. Inelastic (PED < 1): demand barely changes, as with necessities such as bread or electricity.', 'If demand is inelastic, raising the price increases total revenue.'],
        [
          inp('The price rises 10% and quantity demanded falls 20%. What is the PED? (number only)', ['2'], '20 ÷ 10 = 2, so demand is elastic.', { numeric: true }),
          mc('A PED of 0.4 means demand is…', ['inelastic', 'elastic', 'unitary', 'perfectly elastic'], 'Below 1 is inelastic.'),
          mc('Which good probably has inelastic demand?', ['Salt', 'Holiday cruises', 'Designer watches', 'Sports cars'], 'People buy salt whatever the price.'),
          mc('If demand is inelastic and the firm raises its price, total revenue…', ['rises', 'falls', 'stays the same', 'becomes zero'], 'Quantity falls by less than the price rises.'),
          mc('Goods with many substitutes tend to have…', ['elastic demand', 'inelastic demand', 'no demand', 'fixed supply'], 'Customers can easily switch.'),
        ],
      ),
      lesson(
        'ec-unemployment',
        'Unemployment',
        ['The unemployment rate = unemployed people ÷ labour force × 100. The labour force is everyone working or actively looking for work.', 'Frictional: between jobs. Structural: skills no longer match the jobs available. Cyclical: caused by a downturn in the economy. Seasonal: work that depends on the time of year.', 'South Africa’s unemployment rate is among the highest in the world, especially for young people.', 'Responses include education and skills training, support for small business and public works programmes.'],
        [
          inp('There are 200 people in the labour force and 50 are unemployed. What is the unemployment rate? (number only)', ['25'], '50 ÷ 200 × 100.', { numeric: true }),
          pair('Match the type to the cause', [['Frictional', 'between jobs'], ['Structural', 'skills mismatch'], ['Cyclical', 'economic downturn'], ['Seasonal', 'time of year']], 'Four main types.'),
          mc('A fruit picker is out of work in winter. This is…', ['seasonal unemployment', 'cyclical unemployment', 'frictional unemployment', 'structural unemployment'], 'The work depends on the season.'),
          mc('Which helps reduce structural unemployment?', ['Skills training', 'Higher fuel prices', 'Closing schools', 'Fewer businesses'], 'It closes the gap between skills and jobs.'),
          mc('The labour force includes…', ['people working or actively looking for work', 'everyone in the country', 'only people with degrees', 'only government workers'], 'Children and people not looking are not counted.'),
        ],
      ),
      lesson(
        'ec-trade',
        'International trade',
        ['Exports are goods and services sold to other countries; imports are bought from them. Trade balance = exports − imports.', 'Comparative advantage: a country should specialise in what it produces at the lowest opportunity cost, then trade.', 'The exchange rate is the price of one currency in another. A weaker rand makes exports cheaper for foreigners and imports more expensive.', 'Protectionism uses tariffs (taxes on imports) or quotas to shield local producers.'],
        [
          inp('Exports are R500 million and imports are R450 million. What is the trade balance in R million? (number only)', ['50'], '500 − 450 = +50 (a surplus).', { numeric: true }),
          mc('A weaker rand makes South African exports…', ['cheaper for foreign buyers', 'more expensive for foreign buyers', 'illegal', 'unchanged'], 'Foreigners need fewer dollars per rand of goods.'),
          mc('A tariff is…', ['a tax on imported goods', 'a subsidy for exporters', 'a currency', 'a trade union'], 'It protects local producers.'),
          mc('Comparative advantage means a country should…', ['specialise in what it produces most efficiently and trade', 'make everything itself', 'stop exporting', 'only import'], 'Everyone gains from specialising.'),
          mc('A trade surplus means…', ['exports are greater than imports', 'imports are greater than exports', 'exports equal imports', 'no trade took place'], 'More money comes in than goes out for goods.'),
        ],
      ),
      lesson(
        'ec-govt',
        'Government, taxes and the budget',
        ['Direct taxes are paid by the person who earns the income (income tax). Indirect taxes are built into prices (VAT, fuel levy).', 'A progressive tax takes a larger percentage as income rises. Income tax in South Africa is progressive.', 'Budget balance = government revenue − government spending. Revenue below spending is a deficit; above it is a surplus.', 'Public goods, such as street lighting and national defence, are provided by the state because they cannot easily be sold to individuals.'],
        [
          mc('Which is an indirect tax?', ['VAT', 'Income tax', 'Company tax', 'Capital gains tax'], 'It is included in the price of goods.'),
          mc('A progressive tax means…', ['higher earners pay a higher percentage', 'everyone pays the same percentage', 'only the poor pay', 'tax falls as income rises'], 'The rate rises with income.'),
          inp('Revenue is R1 800 billion and spending is R2 000 billion. What is the deficit in R billion? (number only)', ['200'], '2 000 − 1 800.', { numeric: true }),
          mc('Why does the state provide street lighting?', ['It is a public good that cannot easily be sold to individuals', 'To make a profit', 'Because private firms are not allowed', 'To raise VAT'], 'Everyone benefits, and non-payers cannot be excluded.'),
          mc('A budget deficit means…', ['spending is more than revenue', 'revenue is more than spending', 'there is no budget', 'taxes are zero'], 'The gap must be borrowed.'),
        ],
      ),
    ]),
  ],

  cat: [
    unit('cat-more', 'Going further', 'Databases, email, data units and the web', [
      lesson(
        'cat-db',
        'Databases',
        ['A database stores organised data in tables. A table is made of records (rows) and fields (columns).', 'A primary key is a field that uniquely identifies each record, such as a student number.', 'A query asks the database a question: it searches, sorts and filters records.', 'A form is used to enter data, and a report presents it in a printable layout.'],
        [
          mc('A field in a database is…', ['one column holding one kind of data', 'one whole row', 'the entire database', 'a printed page'], 'Fields are the column headings, such as Surname.'),
          mc('A record is…', ['one row with all the data about one item', 'one column', 'a query', 'a key'], 'One learner, one product, one book.'),
          mc('What is a primary key?', ['A field that uniquely identifies each record', 'A password', 'The first field in every table', 'A type of report'], 'No two records can share it.'),
          mc('Which database object finds only the learners in Grade 11?', ['A query', 'A form', 'A report', 'A table'], 'Queries filter records.'),
          mc('Which field makes the best primary key?', ['ID number', 'First name', 'Grade', 'City'], 'Names and grades repeat; an ID is unique.'),
        ],
      ),
      lesson(
        'cat-email',
        'Email and communication',
        ['To: the main recipient. Cc (carbon copy): others who should see it, visible to everyone. Bcc (blind carbon copy): hidden recipients.', 'Write a clear subject line. Keep messages short and polite, check spelling, and do not type in capitals (it looks like shouting).', 'Attachments: very large files can be sent through a cloud link instead. Scan attachments for viruses.', 'Reply All sends your reply to everyone on the original message; use it only when everyone needs it.'],
        [
          mc('A person you put in Bcc…', ['receives the email but others cannot see their address', 'cannot read the email', 'is the main recipient', 'is shown in the subject line'], 'Use Bcc for large groups to protect privacy.'),
          mc('Which is good email etiquette?', ['A clear subject line', 'Typing in CAPITAL LETTERS', 'Forwarding chain letters', 'Leaving the subject blank'], 'Be clear and polite.'),
          mc('What does Cc stand for?', ['Carbon copy', 'Close contact', 'Central computer', 'Copy cut'], 'The recipients can see each other.'),
          mc('Before opening an attachment from an unknown sender, you should…', ['not open it, or scan it first', 'open it at once', 'forward it to friends', 'reply with your password'], 'Attachments can contain malware.'),
          mc('"Reply All" should be used when…', ['everyone on the message needs your reply', 'you want to reply quickly', 'you do not know who sent it', 'always'], 'Otherwise reply only to the sender.'),
        ],
      ),
      lesson(
        'cat-units',
        'Data units and binary',
        ['Computers use binary: 1s and 0s. A bit is one binary digit and a byte is 8 bits.', 'Storage units: KB, MB, GB, TB. In CAT, each step is 1 024 times bigger than the one before.', 'A character, like the letter A, takes up one byte.', 'Transfer speeds are measured in bits per second (bps, Mbps).'],
        [
          inp('How many bits are in a byte?', ['8'], '1 byte = 8 bits.', { numeric: true }),
          inp('How many MB are in 2 GB? (use 1 024)', ['2048', '2 048'], '2 × 1 024.', { numeric: true }),
          mc('Which is the largest unit?', ['Terabyte (TB)', 'Gigabyte (GB)', 'Megabyte (MB)', 'Kilobyte (KB)'], 'KB < MB < GB < TB.'),
          mc('Binary uses only the digits…', ['0 and 1', '0 to 9', '1 and 2', 'A and B'], 'On and off.'),
          mc('Internet speed is usually measured in…', ['Mbps (megabits per second)', 'kg', 'dpi', 'GHz'], 'Bits per second.'),
        ],
      ),
      lesson(
        'cat-web',
        'The web, social media and e-commerce',
        ['A web browser (Chrome, Firefox) shows web pages written in HTML. A search engine (such as Google) finds them using keywords.', 'Your digital footprint is the trail of information you leave online. Think before you post: it can be copied and last for years.', 'Cyberbullying is using technology to hurt or embarrass someone. Keep evidence and report it.', 'Safe online shopping: use trusted sites with https and a padlock, never share your PIN or OTP, and check the seller’s reviews.'],
        [
          mc('What is a digital footprint?', ['The trail of information you leave online', 'A type of virus', 'A web address', 'A printer setting'], 'It includes posts, searches and photos.'),
          mc('Which is a safe online shopping habit?', ['Using a site with https and trusted reviews', 'Sharing your PIN with the seller', 'Clicking any discount link', 'Paying a stranger by gift card'], 'Check the address and the seller.'),
          mc('You receive hurtful messages from classmates online. What should you do?', ['Keep the evidence and report it to a trusted adult', 'Reply angrily', 'Delete your account in secret', 'Ignore it forever'], 'Evidence helps the school or police act.'),
          mc('HTML is…', ['the language used to build web pages', 'a type of virus', 'an email service', 'a search engine'], 'HyperText Markup Language.'),
          mc('A search engine finds pages using…', ['keywords', 'passwords', 'file sizes', 'fonts'], 'Good keywords give better results.'),
        ],
      ),
    ]),
  ],

  lo: [
    unit('lo-more', 'Going further', 'Relationships, substances, environment and safety', [
      lesson(
        'lo-relationships',
        'Healthy relationships',
        ['Healthy relationships have respect, trust, honesty and the freedom to say no. Consent must be freely given and can be withdrawn at any time.', 'Communication styles: passive (you give in), aggressive (you disrespect others), assertive (you say what you need calmly and respectfully).', 'Warning signs of an unhealthy relationship include control, jealousy that limits your freedom, threats and violence.', 'If you or someone you know is being hurt, tell a trusted adult, a teacher, a clinic or the police.'],
        [
          pair('Match the communication style', [['Gives in to others', 'passive'], ['Disrespects others to get their way', 'aggressive'], ['Calmly says what they need', 'assertive']], 'Assertive is the healthy style.'),
          mc('Consent means…', ['agreeing freely, and being able to change your mind', 'agreeing because you feel pressured', 'staying silent', 'agreeing once for ever'], 'Consent is voluntary and can be withdrawn.'),
          mc('Which is a warning sign of an unhealthy relationship?', ['A partner who controls where you go and who you see', 'A partner who respects your friends', 'Honest conversations', 'Sharing interests'], 'Control is not love.'),
          mc('If someone is being abused, they should…', ['tell a trusted adult or seek help', 'keep it secret', 'blame themselves', 'hurt the other person back'], 'Help is available from clinics, schools and the police.'),
          mc('Which is a quality of a healthy relationship?', ['Respect and trust', 'Fear', 'Secrecy', 'Threats'], 'Both people feel safe and valued.'),
        ],
      ),
      lesson(
        'lo-substances',
        'Substances and peer pressure',
        ['Substance abuse is using alcohol, tobacco or drugs in a harmful way. It can damage the brain, liver and lungs, relationships and school or work.', 'Addiction is when a person cannot stop using even though it harms them. It is a health problem and help is available.', 'Peer pressure is when friends push you to do something. It can be positive or negative.', 'Refusal skills: say no firmly, give a short reason, suggest something else or leave, and talk to someone you trust.'],
        [
          mc('Which is a good way to refuse a risky offer?', ['Say no clearly and walk away', 'Say yes to avoid an argument', 'Laugh and give in', 'Stay quiet and take it'], 'Be firm and have an exit plan.'),
          mc('Addiction is…', ['a health problem where a person cannot stop using', 'a choice made once', 'a normal habit', 'something only adults get'], 'People can recover with support.'),
          mc('Which can substance abuse harm?', ['Health, relationships and school', 'Only the lungs', 'Nothing', 'Only money'], 'The effects are physical, mental and social.'),
          mc('Peer pressure can be…', ['positive or negative', 'only negative', 'only positive', 'only from adults'], 'Friends can push you towards good habits too.'),
          mc('Where can someone get help with addiction?', ['A clinic, counsellor or support group', 'Only from the police', 'Nowhere', 'Only on social media'], 'Treatment and support are available.'),
        ],
      ),
      lesson(
        'lo-environment',
        'Caring for the environment',
        ['Reduce, reuse, recycle: fewer things bought, items used again, and materials turned into new products.', 'Pollution harms air, water and soil. Plastic waste kills wildlife and takes hundreds of years to break down.', 'Sustainable development meets present needs without harming future generations.', 'Individuals can save water and electricity, use public transport and plant trees.'],
        [
          seq('Put the waste hierarchy from best to least good', ['Reduce', 'Reuse', 'Recycle', 'Dump in a landfill'], 'Prevent waste first.'),
          mc('Sustainable development means…', ['meeting today’s needs without harming the future', 'using all resources now', 'stopping all development', 'only helping rich countries'], 'It looks after tomorrow too.'),
          mc('Which action helps the environment?', ['Using a reusable bag', 'Burning rubbish in the street', 'Dumping oil in drains', 'Leaving lights on'], 'It reduces plastic waste.'),
          mc('Why is plastic pollution a big problem?', ['It takes very long to break down and harms wildlife', 'It dissolves instantly', 'It makes soil richer', 'It purifies water'], 'It builds up in rivers and oceans.'),
          mc('Planting trees helps because trees…', ['absorb carbon dioxide and give shade', 'create plastic', 'use up water supplies completely', 'increase pollution'], 'They also support wildlife.'),
        ],
      ),
      lesson(
        'lo-safety',
        'Safety and first aid',
        ['In an emergency in South Africa, call 112 from a cellphone, or 10177 for an ambulance and 10111 for the police.', 'Check the scene is safe before you help. Never put yourself in danger.', 'For severe bleeding, press firmly on the wound with a clean cloth and keep pressing. For burns, cool with running water for 10 to 20 minutes.', 'Road safety: wear a seatbelt, cross at safe places, and be visible at night.'],
        [
          mc('Which number can you call from a cellphone in an emergency?', ['112', '123', '555', '1000'], '112 works from any cellphone.'),
          mc('What is the FIRST thing to do at an accident scene?', ['Make sure the scene is safe', 'Move the injured person', 'Take photos', 'Leave'], 'Do not become another casualty.'),
          mc('How should you treat a minor burn?', ['Cool it with running water', 'Put butter on it', 'Burst the blisters', 'Cover it with ice only'], 'Run cool water over it for 10 to 20 minutes.'),
          mc('To control severe bleeding you should…', ['press firmly on the wound with a clean cloth', 'wash it and wait', 'remove the cloth often', 'tie a tight rope above and forget it'], 'Keep pressure on and call for help.'),
          mc('Wearing a seatbelt…', ['greatly reduces the risk of death or serious injury', 'is only needed on highways', 'is optional for passengers', 'does not help in a crash'], 'It is the law and it saves lives.'),
        ],
      ),
    ]),
  ],
}
