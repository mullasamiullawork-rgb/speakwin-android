/* SpeakWin daily quiz — offline question bank written for this app.
   These are general-knowledge questions with settled answers, chosen for a
   Class 12 student. The bank is frozen in the app build: it is NOT live news
   and does not update between app updates. */
(function (global) {
  "use strict";
  var CATEGORIES = {
    affairs: "Current affairs (settled facts)",
    polity: "India: polity & geography",
    science: "Science & technology",
    economy: "Economy & finance",
    sports: "Sports",
    reasoning: "Logical reasoning"
  };
  /* rows: [category, question, correct, [wrong1, wrong2, wrong3], explanation] */
  var ROWS = [
    ["affairs","The Constitution of India came into force on which date?","26 January 1950",["15 August 1947","26 November 1949","2 October 1950"],"Adopted on 26 Nov 1949, the Constitution came into force on 26 January 1950, now celebrated as Republic Day."],
    ["affairs","NITI Aayog was formed in which year, replacing the Planning Commission?","2015",["2009","2014","2019"],"NITI Aayog was set up on 1 January 2015 to shift planning toward cooperative federalism."],
    ["affairs","Goods and Services Tax (GST) was launched across India on which date?","1 July 2017",["1 April 2016","1 July 2015","15 August 2017"],"GST launched on 1 July 2017 created one national indirect tax replacing many state and central taxes."],
    ["affairs","The Ayushman Bharat PM-JAY health scheme provides cover of how much per family per year for hospital treatment?","Rs 5 lakh",["Rs 1 lakh","Rs 2 lakh","Rs 10 lakh"],"PM-JAY, launched in 2018, gives eligible families Rs 5 lakh per year for secondary and tertiary hospitalisation."],
    ["affairs","PM-KISAN gives income support of Rs 6,000 per year to farmer families in how many instalments?","3 instalments of Rs 2,000",["2 instalments of Rs 3,000","4 instalments of Rs 1,500","12 monthly instalments"],"PM-KISAN, launched in 2019, pays Rs 6,000 a year in three Rs 2,000 instalments."],
    ["affairs","Chandrayaan-3 is remembered for which achievement in August 2023?","First soft landing near the Moon south pole",["First Indian orbiter around Mars","First landing on the far side of the Moon","First Indian telescope on the Moon"],"Chandrayaan-3 landed near the lunar south pole on 23 August 2023, a first for any country."],
    ["affairs","India's Mars Orbiter Mission (Mangalyaan) reached Mars in which year?","2014",["2011","2016","2023"],"Launched in November 2013, Mangalyaan entered Mars orbit in September 2014."],
    ["affairs","Digital India, the programme to improve digital access and services, was launched in which year?","2015",["2012","2017","2020"],"The Digital India programme was launched on 1 July 2015."],
    ["affairs","UPI instant payments run on the system built by which organisation?","NPCI",["RBI directly","SEBI","NABARD"],"The National Payments Corporation of India (NPCI) built and operates UPI."],
    ["affairs","The Paris Agreement of 2015 mainly aims to limit global warming to well below which rise over pre-industrial levels?","2 degrees Celsius",["1 degree Celsius","3 degrees Celsius","5 degrees Celsius"],"Paris Agreement (2015) aims to hold warming well below 2C, while pursuing efforts toward 1.5C."],
    ["affairs","Which Indian state has the longest coastline?","Gujarat",["Andhra Pradesh","Tamil Nadu","Kerala"],"Gujarat has the longest coastline among Indian states, about 1,600 km."],
    ["affairs","Which city is the capital of Australia?","Canberra",["Sydney","Melbourne","Perth"],"Canberra is Australia's capital; Sydney is its largest city but not the capital."],
    ["affairs","The Khelo India initiative, launched in 2018, is linked to which field?","Sports",["Space research","Digital payments","Road building"],"Khelo India promotes grassroots sports and identifying young athletic talent."],
    ["affairs","Aditya-L1, launched by ISRO in 2023, is designed to study what?","The Sun",["The Moon","Mars","Deep oceans"],"Aditya-L1 observes the Sun and solar activity from the L1 halo orbit."],
    ["affairs","Which day, marking the adoption of the Constitution, is observed as Constitution Day?","26 November",["26 January","15 August","2 October"],"26 November 1949 is when the Constituent Assembly adopted the Constitution."],
    ["affairs","The census in India is normally conducted every how many years?","10 years",["5 years","7 years","15 years"],"The Census of India is a decennial exercise, normally held every ten years."],
    ["polity","Article 21 of the Constitution mainly protects which right?","Right to life and personal liberty",["Right to equality","Right to freedom of religion","Right against exploitation"],"Article 21 guarantees protection of life and personal liberty."],
    ["polity","Who is regarded as the head of state in India?","The President of India",["The Prime Minister","The Chief Justice","The Vice President"],"The President is the constitutional head of state; the Prime Minister heads the government."],
    ["polity","A Money Bill can be introduced first in which House of Parliament?","Lok Sabha",["Rajya Sabha","Either House","State Assembly"],"Money Bills originate only in the Lok Sabha under Article 109."],
    ["polity","The Rajya Sabha is called a permanent House because:","It is never dissolved, one-third of members retire regularly",["Its members serve for life","It has no elections","It only meets once a year"],"Rajya Sabha is a continuing chamber: it is never dissolved and members retire in rotation."],
    ["polity","How many members can the Rajya Sabha have at maximum?","250",["200","300","552"],"Maximum strength is 250: 238 elected and 12 nominated by the President."],
    ["polity","The 73rd Amendment (1992) gave constitutional status to which bodies?","Panchayats",["Municipal corporations only","Banks","Universities"],"Panchayati Raj institutions got constitutional backing through the 73rd Amendment, in force from 1993."],
    ["polity","The Right to Education Act 2009 made schooling free and compulsory for children aged:","6 to 14 years",["3 to 6 years","14 to 18 years","5 to 12 years"],"The RTE Act covers children aged 6-14 in neighbourhood schools."],
    ["polity","Which body conducts elections in India under Article 324?","Election Commission of India",["Supreme Court","Parliament","Home Ministry"],"The Election Commission supervises and conducts elections to Parliament and state legislatures."],
    ["polity","The Gram Sabha in a village consists of:","All registered voters of the panchayat area",["Only the sarpanch and ward members","All school teachers","Only landowners"],"Gram Sabha is the assembly of all registered voters in the panchayat area."],
    ["polity","The Governor of an Indian state is appointed by:","The President of India",["The Chief Minister","The Prime Minister directly","The state legislature"],"Under Article 155, the Governor is appointed by the President."],
    ["polity","Fundamental Duties were added to the Constitution by which amendment?","42nd Amendment, 1976",["44th Amendment, 1978","52nd Amendment, 1985","86th Amendment, 2002"],"The 42nd Amendment (1976) added Fundamental Duties, initially ten in number."],
    ["polity","The words 'Justice, Liberty, Equality, Fraternity' appear in which part of the Constitution?","The Preamble",["Article 21","Article 370","The First Schedule"],"These ideals are stated in the Preamble."],
    ["polity","Which article gives citizens the right to move the Supreme Court directly to enforce Fundamental Rights?","Article 32",["Article 21","Article 226","Article 14"],"Dr Ambedkar called Article 32 the heart and soul of the Constitution."],
    ["polity","Who was India's first President?","Dr Rajendra Prasad",["Dr S. Radhakrishnan","Jawaharlal Nehru","Dr Zakir Husain"],"Dr Rajendra Prasad served as the first President of independent India."],
    ["polity","The Dandi March of 1930 is associated with which leader and protest?","Mahatma Gandhi and the salt protest",["Jawaharlal Nehru and Quit India","B. R. Ambedkar and temple entry","Subhas Chandra Bose and INA"],"Gandhi marched to Dandi in 1930 and broke the salt law."],
    ["polity","Indian Standard Time (IST) is based on which longitude?","82.5 degrees East",["77 degrees East","68 degrees East","97.5 degrees East"],"IST is +5:30 GMT, aligned to 82.5E passing near Mirzapur."],
    ["polity","Which is the largest Indian state by area?","Rajasthan",["Madhya Pradesh","Maharashtra","Uttar Pradesh"],"Rajasthan covers about 342,000 sq km, the largest state by area."],
    ["polity","The Tropic of Cancer passes through how many Indian states?","Eight",["Six","Ten","Twelve"],"It crosses Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram."],
    ["polity","Black (cotton) soil is most widespread in which region?","The Deccan Plateau",["The Thar Desert","The Himalayan valleys","The Sundarbans"],"Black soil of the Deccan is moisture-retentive and good for cotton."],
    ["polity","The south-west monsoon winds bring most of India's rain during which months?","June to September",["December to February","March to May","September to November"],"About three-fourths of India's annual rainfall comes from the south-west monsoon."],
    ["polity","At Prayagraj, which two rivers meet at the Sangam?","Ganga and Yamuna",["Ganga and Brahmaputra","Yamuna and Chambal","Godavari and Krishna"],"The Ganga and Yamuna meet at Prayagraj; the Saraswati is believed to join underground."],
    ["polity","India's national anthem was written by:","Rabindranath Tagore",["Bankim Chandra Chatterjee","Jawaharlal Nehru","Sarojini Naidu"],"Jana Gana Mana was written by Rabindranath Tagore."],
    ["polity","Vande Mataram, India's national song, was written by:","Bankim Chandra Chatterjee",["Rabindranath Tagore","Muhammad Iqbal","Subhadra Kumari Chauhan"],"Bankim Chandra Chatterjee wrote Vande Mataram in Anandamath."],
    ["polity","The current design of India's national flag was adopted on:","22 July 1947",["15 August 1947","26 January 1950","26 November 1949"],"The Constituent Assembly adopted the flag design on 22 July 1947."],
    ["science","What is the chemical formula of water?","H2O",["CO2","O2","H2SO4"],"Water is two hydrogen atoms joined with one oxygen atom: H2O."],
    ["science","The SI unit of force is:","Newton",["Joule","Watt","Pascal"],"Force is measured in newtons; joule is energy, watt is power."],
    ["science","The SI unit of power is:","Watt",["Newton","Volt","Ohm"],"Power is measured in watts, after James Watt."],
    ["science","Electricity billed at home is usually measured in:","Kilowatt-hour (kWh)",["Volt","Ampere","Ohm"],"Your bill charges for energy used, measured in kilowatt-hours."],
    ["science","Photosynthesis produces which gas as a by-product?","Oxygen",["Carbon dioxide","Nitrogen","Hydrogen"],"Plants release oxygen during photosynthesis."],
    ["science","DNA in full form stands for:","Deoxyribonucleic acid",["Deoxyribonuclear acid","Diribonucleic acid","Deoxyribose nucleic atom"],"DNA is deoxyribonucleic acid, the molecule carrying genetic instructions."],
    ["science","Which vitamin does our skin make in sunlight, helping bones?","Vitamin D",["Vitamin A","Vitamin B12","Vitamin K"],"Sunlight on skin produces vitamin D, which helps absorb calcium."],
    ["science","A lack of vitamin C causes which disease?","Scurvy",["Beriberi","Rickets","Anaemia"],"Scurvy, with bleeding gums and weakness, results from vitamin C deficiency."],
    ["science","The atomic number of an element tells us the number of its:","Protons",["Neutrons","Electrons only","Shells"],"Atomic number equals the number of protons in the nucleus."],
    ["science","A solution with pH less than 7 is:","Acidic",["Basic","Neutral only","Always pure water"],"pH below 7 is acidic, 7 neutral, above 7 basic."],
    ["science","Which blood group is called the universal donor (negative type)?","O negative",["AB positive","A positive","B negative"],"O negative blood can be given to patients of any group in emergencies."],
    ["science","The largest organ of the human body is:","Skin",["Liver","Heart","Lungs"],"Skin is the largest organ, covering the whole body."],
    ["science","A transformer works on which kind of current?","Alternating current (AC)",["Direct current (DC)","Static charge","Sound waves"],"Transformers need a changing magnetic field, so they work with AC."],
    ["science","Silicon and germanium are useful mainly because they are:","Semiconductors",["Superconductors in hot sun","Perfect insulators","Magnetic liquids"],"Their controlled conductivity makes them the base of chips and transistors."],
    ["science","The World Wide Web was proposed in 1989 by:","Tim Berners-Lee",["Bill Gates","Alan Turing","Charles Babbage"],"Tim Berners-Lee proposed the Web at CERN in 1989."],
    ["science","In computing, binary numbers use which digits?","0 and 1",["1 to 9 and 0","Only even numbers","Roman numerals"],"Computers represent data with bits valued 0 or 1."],
    ["science","The ozone layer protects us mainly from which radiation?","Ultraviolet (UV) rays",["X-rays","Radio waves","Infrared heat"],"Stratospheric ozone absorbs most harmful UV radiation."],
    ["science","Cryogenic engines use fuels stored at:","Very low temperatures",["Very high pressures only","Room temperature","Underground mines"],"Liquid hydrogen and oxygen are stored at extremely low temperatures."],
    ["science","Antibiotics are used to treat infections caused by:","Bacteria",["Viruses","Fungi only","Allergies"],"Antibiotics act on bacteria; they do not work on viral infections like the common cold."],
    ["science","Which of these is a greenhouse gas?","Carbon dioxide",["Oxygen","Nitrogen in air","Argon"],"Carbon dioxide and methane trap heat in the atmosphere."],
    ["science","The 'Richter scale' is used to measure:","Earthquake magnitude",["Wind speed","Blood pressure","Sound loudness"],"Richter scale measures earthquake magnitude from seismographs."],
    ["science","The approximate speed of light in vacuum is:","3 x 10^8 metres per second",["3 x 10^6 metres per second","3 x 10^5 metres per second","340 metres per second"],"Light travels about 300,000 km every second in vacuum."],
    ["science","ISRO was founded in which year?","1969",["1958","1975","1983"],"ISRO began in 1969, growing out of INCOSPAR."],
    ["science","India's first satellite, Aryabhata, was launched in:","1975",["1969","1980","1991"],"Aryabhata was launched on 19 April 1975."],
    ["science","A QR code (QR stands for ___ Response) was invented in Japan in 1994 to track:","Quick Response; vehicle parts",["Quality Response; books","Quantum Response; medicines","Quick Reader; tickets"],"Denso Wave created the QR code in 1994 for tracking car parts."],
    ["science","5G in mobile networks stands for:","Fifth generation",["Five gigabytes","5 gram","Fifth gear"],"5G is the fifth generation of cellular mobile technology."],
    ["economy","GDP means the total value of goods and services ___ in a country in a given period.","Produced within the country",["Imported from abroad","Sold by government only","Stored in banks"],"GDP counts production within the country's borders."],
    ["economy","When inflation is discussed in Indian news, retail inflation is measured mainly by:","CPI",["WPI only","Sensex","Gold price"],"Consumer Price Index tracks retail prices paid by consumers."],
    ["economy","The repo rate is the rate at which:","RBI lends money to commercial banks",["Banks lend to RBI","Banks pay depositors","Government taxes banks"],"Repo rate is RBI's lending rate to banks against securities."],
    ["economy","CRR is the share of deposits that banks must keep with:","The RBI",["Their shareholders","The Finance Ministry","Other banks"],"Under Cash Reserve Ratio, banks park a portion of deposits with RBI."],
    ["economy","Fiscal deficit broadly shows the government's total borrowing need because:","Total expenditure exceeds revenue receipts",["Exports fall","Banks stop lending","Taxes are zero"],"Fiscal deficit = total expenditure minus revenue receipts (excluding borrowings)."],
    ["economy","SEBI mainly regulates which market in India?","Securities (share) market",["Agriculture mandis","Insurance only","Petrol pumps"],"SEBI protects investors and regulates the securities market."],
    ["economy","IRDAI is the regulator for which industry?","Insurance",["Railways","Telecom","Aviation"],"The Insurance Regulatory and Development Authority regulates insurers."],
    ["economy","TRAI regulates which sector?","Telecom services",["Traffic fines","Trade unions","Tourism"],"The Telecom Regulatory Authority of India oversees telecom services."],
    ["economy","NABARD was set up mainly for development and refinance of:","Agriculture and rural development",["Stock exchanges","Urban metro rail","Space research"],"NABARD, established in 1982, supports agriculture and rural development."],
    ["economy","Nifty 50 and Sensex are best described as:","Stock market indices",["Bank interest rates","Tax slabs","Gold purity"],"Nifty 50 tracks 50 NSE stocks; Sensex tracks 30 BSE stocks."],
    ["economy","A demat account is used to:","Hold shares and securities electronically",["Store cash at home","Pay electricity bills","Open a bank loan"],"Demat accounts hold shares in electronic form with depositories."],
    ["economy","A dividend is:","Part of profit paid by a company to its shareholders",["A tax on shares","A bank penalty","The price of one share"],"Companies may share profits with shareholders as dividends."],
    ["economy","In compound interest, interest is calculated on:","Principal plus accumulated interest",["Principal only, always","Half the principal","Next year's tax"],"Compounding means interest itself earns interest."],
    ["economy","An IPO means a company's:","First public offering of shares",["Intent to buy petrol","New bank account","Income tax form"],"Through an IPO, a company offers its shares to the public for the first time."],
    ["economy","A mutual fund mainly helps small investors by:","Pooling money from many investors and investing it professionally",["Giving loans to friends","Printing currency","Fixing gold prices"],"Pooling spreads risk and gives access to professional management."],
    ["economy","Market capitalisation of a company equals:","Share price x total shares outstanding",["Yearly profit x tax","Bank balance x branch count","Sales x employees"],"Market cap = current price per share times shares outstanding."],
    ["economy","In share-market slang, a 'bull' expects prices to:","Rise",["Fall sharply","Stay frozen","Be banned"],"Bulls buy expecting prices to rise; bears expect a fall."],
    ["economy","The insurance amount you regularly pay for a policy is called the:","Premium",["Dividend","Bonus","Margin"],"Premium is the price paid to keep insurance cover active."],
    ["economy","A credit score like a CIBIL score mainly helps lenders judge:","How regularly a person has repaid loans and bills",["How tall a person is","Monthly salary in cash only","Number of bank branches"],"Credit history shows repayment behaviour and default risk."],
    ["economy","Simple interest for one year on principal P at rate R% is:","P x R / 100",["P x R x 100","P + R","R / P"],"Simple interest = principal x rate x time / 100 (time in years)."],
    ["economy","PAN number, used for tax and finance, is issued by:","Income Tax Department",["RBI","SEBI","UIDAI"],"PAN is issued by the Income Tax Department under CBDT."],
    ["economy","Aadhaar numbers are issued by:","UIDAI",["Election Commission","Passport office","RBI"],"The Unique Identification Authority of India issues 12-digit Aadhaar numbers."],
    ["economy","The Union Budget presented in Parliament mainly lays out:","Estimated receipts and expenditure of the government",["Only tax rates for one company","Stock prices for the year","Gold import rules"],"The Budget is the government's annual financial statement of estimates."],
    ["economy","Primary sector of the economy mainly includes:","Agriculture, mining and fishing",["Banking and software","Transport and trade","Real estate only"],"Primary activities extract or produce raw materials."],
    ["sports","How many squares are there on a chessboard?","64",["32","100","48"],"Chess is played on an 8x8 board of 64 squares."],
    ["sports","A marathon race is about how long?","42 kilometres",["21 kilometres","10 kilometres","100 kilometres"],"A marathon is about 42.2 km long."],
    ["sports","India won its first Cricket World Cup title in which year?","1983",["1975","1999","2011"],"India beat West Indies in the 1983 final; the second title came in 2011."],
    ["sports","One Day International cricket matches are normally played with how many overs per side?","50 overs",["20 overs","30 overs","60 overs"],"ODIs are 50-over matches; T20 is the 20-over format."],
    ["sports","Wimbledon, the famous tennis tournament, is played on which surface?","Grass",["Clay only","Hard court only","Wood"],"Wimbledon is the only Grand Slam still played on grass."],
    ["sports","Usain Bolt's 100 metres world record (9.58 seconds), set in 2009, still stands. He is from:","Jamaica",["Kenya","USA","Trinidad"],"Bolt of Jamaica set 9.58s at Berlin in 2009."],
    ["sports","How often is the FIFA Football World Cup held?","Every four years",["Every two years","Every year","Every five years"],"The men's FIFA World Cup is a quadrennial tournament."],
    ["sports","The five rings of the Olympic symbol represent:","Five inhabited continents",["Five sports only","Five gold medals","Five host cities"],"The rings represent the inhabited continents coming together."],
    ["sports","Neeraj Chopra won India's athletics gold medal at the Tokyo Olympics in which event?","Javelin throw",["Shot put","Discus throw","100 metres sprint"],"He won the Tokyo 2020 (held in 2021) javelin gold."],
    ["sports","Kabaddi originated in which country?","India",["China","Japan","Pakistan"],"Kabaddi has ancient Indian roots and is played across South Asia."],
    ["sports","Major Dhyan Chand is remembered as a legend of which sport?","Hockey",["Football","Cricket","Weightlifting"],"Dhyan Chand, the magician of hockey, led India to Olympic golds."],
    ["sports","PT Usha is famous for which sport?","Athletics (running)",["Swimming","Badminton","Boxing"],"P. T. Usha was India's sprint queen of the 1980s."],
    ["sports","FIFA, world football's governing body, is headquartered in:","Zurich, Switzerland",["Paris, France","London, England","New York, USA"],"FIFA headquarters are in Zurich."],
    ["sports","Geography bonus: the Panama Canal connects which two oceans?","Atlantic and Pacific",["Indian and Pacific","Atlantic and Indian","Arctic and Pacific"],"The Panama Canal links the Atlantic and Pacific Oceans across Panama."],
    ["sports","The Suez Canal, in Egypt, connects the Mediterranean Sea to:","The Red Sea",["The Black Sea","The Arabian Sea directly","The Atlantic Ocean"],"Suez connects the Mediterranean with the Red Sea."],
    ["affairs","Which is generally regarded as the longest river in the world?","The Nile",["The Amazon","The Yangtze","The Mississippi"],"The Nile (about 6,650 km) is generally regarded the longest river."],
    ["affairs","Mount Everest's height was jointly restated by Nepal and China as about:","8,848.86 metres",["8,700 metres","8,950 metres","8,800 metres"],"The 2020 joint survey gave 8,848.86 m."],
    ["science","The term 'Artificial Intelligence' was coined at a 1956 conference at which college?","Dartmouth",["Harvard","Oxford","Cambridge India campus"],"John McCarthy coined 'artificial intelligence' for the 1956 Dartmouth workshop."],
    ["polity","Who elects the Vice-President of India?","Members of both Houses of Parliament",["State chief ministers only","All voters directly","Supreme Court judges"],"The Vice-President is elected by an electoral college of MPs."],
    ["economy","The Monetary Policy Committee (MPC) of RBI mainly decides:","The repo rate",["Income tax slabs","Minimum support price of wheat","Share prices"],"The six-member MPC sets the policy repo rate to control inflation."],
    ["reasoning", "What comes next in the series: 2, 6, 12, 20, 30, ?", "42", ["40", "36", "44"], "Differences rise by 2 each time: +4, +6, +8, +10, +12, so 30 + 12 = 42."],
    ["reasoning", "If 5 workers finish a wall in 12 days, how long will 6 workers take at the same rate?", "10 days", ["11 days", "9 days", "14 days"], "Same work, more workers: 5 x 12 = 60 worker-days, divided by 6 = 10 days."],
    ["reasoning", "Pointing to a photo, Ravi says, 'She is my father's only daughter.' Who is she to Ravi?", "His sister", ["His mother", "His cousin", "His aunt"], "Father's only daughter is Ravi's sister (assuming Ravi is her brother)."],
    ["reasoning", "What comes next: A, C, F, J, O, ?", "U", ["T", "S", "V"], "Gaps grow by 1: +2, +3, +4, +5, so next +6: O(15) + 6 = U(21)."],
    ["reasoning", "A clock shows 3:15. What is the angle between the hour and minute hands?", "7.5 degrees", ["0 degrees", "15 degrees", "22.5 degrees"], "Minute hand at 15 min = 90 degrees. Hour hand moves 0.5 deg/min: at 3:15 it is 97.5 degrees. Difference = 7.5 degrees."],
    ["reasoning", "Odd one out: 121, 144, 169, 190, 225. Which one is different?", "190", ["121", "144", "169"], "190 is the only number that is not a perfect square; the others are 11, 12, 13 and 15 squared."],
    ["reasoning", "If all pens are tools and some tools are heavy, which must be true?", "Some pens may be heavy, but it is not certain", ["All pens are heavy", "No pen is heavy", "All tools are pens"], "Heavy tools need not include any pens, so we cannot be sure a pen is heavy."],
    ["reasoning", "A train 240 metres long crosses a pole in 12 seconds. What is its speed?", "72 km/h", ["60 km/h", "54 km/h", "80 km/h"], "240 m in 12 s = 20 m/s. 20 x 18/5 = 72 km/h."],
    ["reasoning", "What is 15% of 240?", "36", ["30", "32", "40"], "10% of 240 is 24 and 5% is 12, total 36."],
    ["reasoning", "Series: 3, 10, 24, 52, 108, ?", "220", ["104", "200", "216"], "Pattern x2 +4 in growing steps: 3x2+4=10, 10x2+4=24, 24x2+4=52, 52x2+4=108, 108x2+4=220."],
    ["reasoning", "Mina is taller than Sara. Sara is taller than Leela. Who is shortest?", "Leela", ["Mina", "Sara", "Cannot be decided"], "Mina > Sara > Leela, so Leela is shortest."],
    ["reasoning", "If yesterday was Wednesday, what day will the day after tomorrow be?", "Saturday", ["Friday", "Sunday", "Thursday"], "Yesterday Wed, today Thu, tomorrow Fri, day after tomorrow Sat."],
    ["reasoning", "A book costs twice as much as a pen. Together they cost Rs 90. What does the pen cost?", "Rs 30", ["Rs 45", "Rs 20", "Rs 60"], "Book = 2 x pen, so 3 x pen = 90, pen = Rs 30."],
    ["reasoning", "What comes next: 1, 1, 2, 3, 5, 8, ?", "13", ["11", "10", "15"], "Fibonacci pattern: each term is the sum of the previous two, 5 + 8 = 13."],
    ["reasoning", "Which number replaces ? : 4, 9, 25, 49, ?", "121", ["81", "100", "144"], "Squares of odd numbers: 2^2=4, 3^2=9, 5^2=25, 7^2=49, 11^2=121 (primes squared)."],
    ["reasoning", "Aisha walks 3 km north, then 4 km east. How far is she from the start in a straight line?", "5 km", ["7 km", "6 km", "1 km"], "3-4-5 right triangle: straight-line distance = 5 km."],
    ["reasoning", "If CAT is coded as 3120-style position code C=3, A=1, T=20, what is DOG?", "4-15-7", ["4-14-7", "5-15-7", "4-15-8"], "Letter positions: D=4, O=15, G=7."],
    ["reasoning", "Average of 10, 20 and 30 is?", "20", ["15", "25", "60"], "Sum 60 divided by 3 numbers = 20."],
    ["reasoning", "One quarter of half of 800 is?", "100", ["200", "400", "50"], "Half of 800 is 400; one quarter of 400 is 100."],
    ["reasoning", "Which is the missing number: 7, 14, 28, 56, ?", "112", ["84", "100", "70"], "Each term doubles: 56 x 2 = 112."]
  ];

  /* Interleave categories round-robin so each block of 5 daily questions
     mixes categories, and no question repeats until the pool cycles. */
  var _byCat = {}; var _catOrder = [];
  ROWS.forEach(function (r) { if (!_byCat[r[0]]) { _byCat[r[0]] = []; _catOrder.push(r[0]); } _byCat[r[0]].push(r); });
  var _interleaved = []; var _more = true;
  while (_more) { _more = false; _catOrder.forEach(function (c) { if (_byCat[c].length) { _interleaved.push(_byCat[c].shift()); _more = true; } }); }
  var QUESTIONS = _interleaved.map(function (r, i) {
    return { id: "q" + (i + 1), cat: r[0], q: r[1], correct: r[2], wrong: r[3], explain: r[4] };
  });

  function dateKey(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
  }
  function epochDay(d) {
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  }

  /* Same 5 questions all day; tomorrow the next block of 5. No repeats
     until the whole pool has cycled (pool size is a multiple of 5). */
  function dailySet(date) {
    var d = (date instanceof Date) ? date : new Date(date);
    var n = QUESTIONS.length;
    var start = (((epochDay(d) * 5) % n) + n) % n;
    var out = [];
    for (var i = 0; i < 5; i++) out.push(QUESTIONS[(start + i) % n]);
    return out;
  }

  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0);
  }

  /* Deterministic per-day option order so the correct answer is not always first. */
  function optionsFor(question, date) {
    var d = (date instanceof Date) ? date : new Date(date);
    var seed = hashStr(question.id + "|" + dateKey(d));
    function rnd() { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }
    var opts = [{ text: question.correct, correct: true }];
    question.wrong.forEach(function (w) { opts.push({ text: w, correct: false }); });
    for (var i = opts.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = opts[i]; opts[i] = opts[j]; opts[j] = t;
    }
    return opts;
  }

  function normalizeHistory(history) {
    var byDate = {};
    var order = [];
    (history || []).forEach(function (e) {
      if (!e || !e.date) return;
      if (!byDate[e.date]) { byDate[e.date] = e; order.push(e); }
    });
    return order;
  }

  function computeQuizStreak(history, today) {
    var days = {};
    normalizeHistory(history).forEach(function (e) { days[e.date] = true; });
    var cur = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (!days[dateKey(cur)]) cur.setDate(cur.getDate() - 1);
    var streak = 0;
    while (days[dateKey(cur)]) { streak++; cur.setDate(cur.getDate() - 1); }
    return streak;
  }

  function overallAccuracy(history) {
    var h = normalizeHistory(history);
    var total = 0, correct = 0;
    h.forEach(function (e) {
      total += Number(e.total) || 0;
      correct += Number(e.score) || 0;
    });
    return total > 0 ? Math.round((correct / total) * 100) : null;
  }

  function last7Days(history, today) {
    var byDate = {};
    normalizeHistory(history).forEach(function (e) { byDate[e.date] = e; });
    var out = [];
    var base = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    for (var i = 6; i >= 0; i--) {
      var d = new Date(base); d.setDate(base.getDate() - i);
      var key = dateKey(d);
      out.push({ date: key, entry: byDate[key] || null });
    }
    return out;
  }

  var api = {
    CATEGORIES: CATEGORIES, QUESTIONS: QUESTIONS,
    dailySet: dailySet, optionsFor: optionsFor,
    normalizeHistory: normalizeHistory, computeQuizStreak: computeQuizStreak,
    overallAccuracy: overallAccuracy, last7Days: last7Days, dateKey: dateKey
  };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  global.SpeakQuiz = api;
})(typeof window !== "undefined" ? window : this);
