/* =========================================================
   EDUMATCH — Exam bank and reviewers
   Source: "SASE and SHSEE Learning Materials Compilation"
   (sample questions and the official answer key in that file).
   Subjects: English, Mathematics, Science, Aptitude.
   Question format: Q(subject, topic, question, [options], correctIndex)
   ========================================================= */
const Q = (s, t, q, o, a) => ({ s, t, q, o, a });
const PASSAGE1 = "It was a visiting friend – translator and academic Ubaldo Steccon – who pointed the sign out to me at UP Shopping Center, Ubaldo's favorite spot, he says in the whole UP campus: WANTED: FISHBALL AND QUIKIAM VENDOR. BRING BIO-DATA AND PICTURE. CALL 433-XXXX.\nHad fishball and quikiam vending become so professionalized, Ubaldo mused, that it now requires a c.v. to join the trade? More interestingly, what kinds of entries and references would go into a winning fishball resume?\n– Butch Dalisay, The Philippine Star, May 5, 2003.";

const EXAM_BANK = [
    /* ---------------- ENGLISH ---------------- */
    Q("English", "Vocabulary", "Yes, the attack was devoid of tactical planning. Closest meaning of 'devoid':", ["critical", "present", "lacking", "comprehensive"], 2),
    Q("English", "Vocabulary", "Synonym: I came here to pacify you.", ["socialize", "appease", "obstinate", "accurate"], 1),
    Q("English", "Vocabulary", "Synonym: All this has an aromatic smell.", ["plausible", "weird", "fragrant", "sweet"], 2),
    Q("English", "Correct Usage", "Nearly all ________ demand observance of the standard punctuation.", ["editor-in-chief", "editors-in-chief", "editor-in-chiefs", "editors-in-chiefs"], 1),
    Q("English", "Correct Usage", "Maguel has ________ big since I last saw him.", ["grow", "grew", "growned", "grown"], 3),
    Q("English", "Correct Usage", "Ms. Dinna Lee-Go does not ________ the Metro Manila Development Authority's plan of bulldozing the Katipunan avenue island.", ["agree with", "agree on", "who's", "whose"], 0),
    Q("English", "Correct Usage", "The list was compiled through the ________ of the collector.", ["kind", "kindly", "kindness", "kinder"], 2),
    Q("English", "Correct Usage", "Adel _______ perseverance is unwavering has a bright future ahead of her.", ["who", "which", "who's", "whose"], 3),
    Q("English", "Identifying Errors", "Which correction is needed? 'As dedicated barrio doctors, Jovi and Kenneth plans to become members of the relief team to be sent to Aurora.'", ["plans → plan", "become → becomes", "to be sent → to send", "No error"], 0),
    Q("English", "Identifying Errors", "Which correction is needed? 'I'm very worried as neither of my brothers have returned from the picnic.'", ["I'm → I am", "neither → either", "have → has", "No error"], 2),
    Q("English", "Identifying Errors", "Which correction is needed? 'Let her lay on the couch for a while. She looks quite ill.'", ["lay → lie", "looks → look", "quite → quiet", "No error"], 0),
    Q("English", "Identifying Errors", "Which correction is needed? 'He went into his room, closed the door, opened the window and goes to bed.'", ["went → goes", "closed → close", "goes → went", "No error"], 2),
    Q("English", "Sequencing", "Arrange: (1) coffee (2) is (3) the chairman's (4) mug (5) filled with", ["4-2-5-3-1", "1-4-2-5-3", "3-4-2-5-1", "5-1-3-4-2"], 2),
    Q("English", "Sequencing", "Arrange: (1) alcohol-related social media posts (2) a new study says (3) appear to influence (4) youth alcohol consumption", ["4-3-1-2", "3-1-4-2", "1-3-4-2", "2-4-1-3"], 2),
    Q("English", "Subject-Verb Agreement", "The committee ______ these questions carefully.", ["debate", "debating", "debates", "had been debating"], 2),
    Q("English", "Subject-Verb Agreement", "Eight dollars _______ the price of a movie these days.", ["is", "are", "was", "were"], 0),
    Q("English", "Subject-Verb Agreement", "The Prime Minister, together with his cabinet, ___________ the press cordially.", ["greet", "greets", "great", "greats"], 1),
    Q("English", "Subject-Verb Agreement", "To sleep before a test ___________ an important thing to do.", ["will be", "are", "had been", "is"], 3),
    Q("English", "Subject-Verb Agreement", "Neither Christmas nor Easter ___________ celebrated in his family.", ["is", "are", "was", "were"], 0),
    Q("English", "Subject-Verb Agreement", "Half of the students _________ from another country.", ["is", "are", "will be", "were"], 1),
    Q("English", "Reading Comprehension", PASSAGE1 + "\n\nWhat is a related meaning of C.V.?", ["resume", "translator", "trade", "entries"], 0),
    Q("English", "Reading Comprehension", PASSAGE1 + "\n\nThe author's attitude is best described as:", ["Puzzled", "Joyful", "Sarcastic", "Sad"], 0),

    /* ---------------- MATHEMATICS ---------------- */
    Q("Mathematics", "Arithmetic", "5.75 = _____", ["11/2", "17/3", "23/4", "29/5"], 2),
    Q("Mathematics", "Arithmetic", "What is the product of -1.54 and -1.64?", ["252.56", "25.256", "2.5256", "-2.5256"], 2),
    Q("Mathematics", "Arithmetic", "What is the weight, in kilograms, of 26 sacks of sugar if 156 sacks weigh 12 kg?", ["2", "3", "4", "5"], 0),
    Q("Mathematics", "Arithmetic", "Last week, Vin read from page 139 to page 225 inclusive in his History book. How many pages did he read?", ["86", "87", "88", "89"], 1),
    Q("Mathematics", "Arithmetic", "If a jeepney ride costs ₱8.50 for the first four kilometers and ₱1.50 for each additional kilometer or fraction thereof, how much would a passenger pay for a 12 km ride?", ["₱10.00", "₱18.00", "₱18.50", "₱20.50"], 3),
    Q("Mathematics", "Arithmetic", "What percent profit was made on a pair of pants that was bought for ₱250 and sold for ₱350?", ["10%", "20%", "30%", "40%"], 3),
    Q("Mathematics", "Algebra", "If m – 4 = 9, then 3m – 5 =", ["10", "17", "20", "34"], 3),
    Q("Mathematics", "Algebra", "If a and b are both odd numbers, which of the following must be an odd number?", ["a + b", "ab + 1", "2a + 4b", "a + b + 3"], 3),
    Q("Mathematics", "Algebra", "If 6x – 15 < 4 + 5, then", ["x > 6", "x < 6", "x < 4", "x < -4"], 2),
    Q("Mathematics", "Algebra", "(5x² – 4x + 3) – (3x² + 4x – 3) =", ["2x²", "-2x²", "2x² – 8x", "2x² – 8x + 6"], 3),
    Q("Mathematics", "Algebra", "If .002x = 2, then 2.2x =", ["2002", "2020", "2200", "2202"], 2),
    Q("Mathematics", "Algebra", "Ning is 8 years younger than her brother Michael. Twenty-eight years ago, she was half as old as Michael. How old is Michael now?", ["44", "42", "40", "36"], 0),
    Q("Mathematics", "Algebra", "If log₁₀x + log₁₀8 = log₁₀16, then x is equal to _____.", ["2", "4", "8", "16"], 0),
    Q("Mathematics", "Algebra", "Which of the following has the same value as i⁶²?", ["i", "-1", "1", "-i"], 1),
    Q("Mathematics", "Geometry", "The point with coordinates (-5, 3) is in ______ quadrant.", ["I", "II", "III", "IV"], 1),
    Q("Mathematics", "Geometry", "A triangle has vertices (0, 0), (3, 4), and (6, 0). This triangle is", ["a scalene triangle", "an isosceles triangle", "a right triangle", "an equilateral triangle"], 1),
    Q("Mathematics", "Geometry", "The length, width, and height of a large box are thrice those of a smaller box. The volume of the large box is", ["thrice that of the smaller box", "6 times that of the smaller box", "9 times that of the smaller box", "27 times that of the smaller box"], 3),
    Q("Mathematics", "Geometry", "On a number line, if one endpoint of a segment is at -12 and its midpoint is at -4, the other endpoint is at", ["0", "12", "8", "4"], 3),
    Q("Mathematics", "Geometry", "When the length of a rectangle is divided by 4 and the width is tripled, the area of the new rectangle is the area of the original one multiplied by _____.", ["4", "3", "2", "3/4"], 3),
    Q("Mathematics", "Geometry", "Express 30° in radians (approximately).", ["0.54", "0.52", "1", "cannot be determined"], 1),
    Q("Mathematics", "Geometry", "Point A (5, 3) is the midpoint of line OAK, where O is the origin. The coordinates of K are:", ["(2.5, 1.5)", "(8, 8)", "(-5, -3)", "(10, 6)"], 3),
    Q("Mathematics", "Geometry", "A telephone pole is 9 meters tall. What is the length of a wire that extends from the top of the pole to a point 12 meters from the base of the pole?", ["21", "18", "15", "12"], 2),
    Q("Mathematics", "Geometry", "If the measures of the angles of a triangle are in the ratio 2:3:4, what is the degree measure of the smallest angle?", ["20", "30", "40", "60"], 2),
    Q("Mathematics", "Geometry", "The width of a rectangular rug is 4 feet. If the perimeter is 20 feet, what is the length of the rug?", ["4 feet", "5 feet", "6 feet", "16 feet"], 2),
    Q("Mathematics", "Rate Problems", "How far can Jihan go on her scooter from 3:35 pm to 4:15 pm at 30 km per hour?", ["20 km", "18 km", "17 km", "16 km"], 0),
    Q("Mathematics", "Rate Problems", "A biker took 2 hours to ride 24 km and then returned by the same route. If he rode at an average speed of 8 km/hr on the return trip, what was his average speed in km/hr for the round trip?", ["8", "9.6", "10", "10.5"], 1),

    /* ---------------- SCIENCE ---------------- */
    Q("Science", "Chemistry", "The study of all elements and compounds other than organic compounds.", ["Organic Chemistry", "Physical Chemistry", "Inorganic Chemistry", "Analytical Chemistry"], 2),
    Q("Science", "Chemistry", "The collection of charged gaseous particles containing nearly equal numbers of negative and positive ions.", ["Solid", "Gas", "Liquid", "Plasma"], 3),
    Q("Science", "Chemistry", "A substance in which two or more elements are joined by chemical bonds.", ["Mixture", "Homogeneous mixture", "Compound", "Heterogeneous mixture"], 2),
    Q("Science", "Chemistry", "The smallest unit of a compound.", ["Atom", "Electron", "Proton", "Molecule"], 3),
    Q("Science", "Chemistry", "Calculate the mass number of an element with atomic number 10, 10 protons and 11 neutrons.", ["31", "0", "21", "1"], 2),
    Q("Science", "Chemistry", "Atoms of the same element having the same number of protons but a different number of neutrons.", ["Isotopes", "Cytotopes", "Compounds", "Rutherford Model"], 0),
    Q("Science", "Chemistry", "Which of the following is an alkaline earth metal?", ["Barium", "Lithium", "Sodium", "Caesium"], 0),
    Q("Science", "Chemistry", "This law states that compounds contain elements in fixed proportions regardless of the method of preparation.", ["Law of combining weights", "Law of definite proportions", "Law of indefinite proportions", "Law of multiple proportions"], 1),
    Q("Science", "Chemistry", "Who proposed the law of definite proportions?", ["John Dalton", "Joseph Proust", "John Nash", "Joseph Joestar"], 1),
    Q("Science", "Chemistry", "Who proposed the law stating that the volume of a certain amount of dry gas at constant pressure is directly proportional to its absolute temperature?", ["Alfred Charles", "Alexandre Charles", "Robert Boyle", "Roger Boyle"], 1),
    Q("Science", "Chemistry", "Who proposed the law stating that the volume of a certain amount of dry gas at constant temperature is inversely proportional to the pressure exerted by the gas?", ["Alfred Charles", "Alexandre Charles", "Robert Boyle", "Roger Boyle"], 2),
    Q("Science", "Chemistry", "1 atm is equal to _____ Torr.", ["700", "720", "273", "760"], 3),
    Q("Science", "Chemistry", "Which of the following is the most electronegative?", ["Neon", "Francium", "Sodium", "Fluorine"], 3),
    Q("Science", "Physics", "Which of the following best describes a scalar?", ["Measure with both magnitude and direction", "Measure with magnitude but no direction", "Measure with direction but no magnitude", "Measure with neither magnitude nor direction"], 1),
    Q("Science", "Physics", "The tendency of an object to resist changes in motion depends on its:", ["Weight", "Temperature", "Speed", "Mass"], 3),
    Q("Science", "Physics", "How long does a horizontally traveling bullet take to hit flat ground compared with a bullet dropped from rest at the same height?", ["The traveling bullet takes longer", "Both hit the ground at the same time", "The traveling bullet hits first", "The traveling bullet never hits the ground"], 1),
    Q("Science", "Physics", "A stone is thrown into the air at an angle. Neglecting air resistance, what is its velocity at maximum height?", ["Zero", "Equal to the horizontal component of its initial velocity", "Equal to the vertical component of its initial velocity", "Equal to the acceleration due to gravity"], 1),
    Q("Science", "Physics", "What is the net force acting on an airplane in level flight at a constant 500 kph due north?", ["100 N", "490 N", "980 N", "0"], 3),
    Q("Science", "Physics", "Marlon rode his bike from 9:00 am to 10:30 am at an average speed of 15 kph. What distance did he cover?", ["17.5 km", "22.5 km", "27.5 km", "32.5 km"], 1),
    Q("Science", "Physics", "Unless an object at rest is acted upon by a force, it stays at rest due to its ____", ["Matter", "Friction", "Inertia", "Gravity"], 2),
    Q("Science", "Physics", "Which of the following is not considered a simple machine?", ["Wedge", "Pulley", "Lever", "Wheelbarrow"], 3),
    Q("Science", "Physics", "A machine performs 8 J of work in 2 seconds. How much power does it deliver?", ["16 Watts", "0.3 Watts", "4 Watts", "32 Watts"], 2),
    Q("Science", "Physics", "The force between two point charges can be computed using which law?", ["Ohm's law", "Coulomb's law", "Ampere's law", "Newton's second law"], 1),
    Q("Science", "Physics", "Induced electric currents can be explained using which law?", ["Gauss's law", "Ohm's law", "Faraday's law", "Ampere's law"], 2),
    Q("Science", "Physics", "A 100-watt light bulb is left on for 10 hours. Electricity costs 10 cents per kilowatt-hour. How much did it cost to operate the bulb?", ["10 cents", "20 cents", "100 cents", "200 cents"], 0),
    Q("Science", "Physics", "The time needed for a net force of 10 N to change the velocity of a 5 kg mass by 3 m/s is:", ["6 seconds", "16.7 seconds", "1.5 seconds", "150 seconds"], 2),
    Q("Science", "Earth Science", "A steep-sided, very tall volcano made of lava flows and pyroclastic material is known as a:", ["Syncline", "Composite cone", "Anticline", "none of these"], 1),
    Q("Science", "Earth Science", "Solidified lava from a volcano belongs to which rock family?", ["Igneous", "Sedimentary", "Metamorphic", "Fossilized"], 0),
    Q("Science", "Earth Science", "What describes the entire solid earth realm composed of mineral matter?", ["Atmosphere", "Cryosphere", "Hydrosphere", "Lithosphere"], 3),
    Q("Science", "Earth Science", "The portions of Earth's surface where water is in solid form, including glaciers, ice caps and frozen ground, make up the:", ["Atmosphere", "Cryosphere", "Hydrosphere", "Lithosphere"], 1),
    Q("Science", "Earth Science", "The breaking down of rocks by physical or chemical means, giving rise to sediments, is called:", ["Sedimentation", "Weathering", "Climating", "Breaking down"], 1),
    Q("Science", "Earth Science", "The process by which rock fragments and sediments are carried along by wind and running water.", ["Deposition", "Compacting", "Erosion", "Metamorphism"], 2),
    Q("Science", "Earth Science", "Solid, inorganic substances found in and on Earth are called:", ["Gems", "Minerals", "Rocks", "Vitamins"], 1),
    Q("Science", "Earth Science", "Which layer of the atmosphere bounces radio signals transmitted from the earth?", ["Exosphere", "Mesosphere", "Ionosphere", "Stratosphere"], 2),
    Q("Science", "Earth Science", "The tanning rays of the sun are called:", ["Infrared rays", "Ultraviolet rays", "Visible light", "Gamma rays"], 1),
    Q("Science", "Earth Science", "Global climate change is attributed to the increase of which two gases produced by human activities?", ["Oxygen and Hydrogen", "Methane and Carbon Dioxide", "Ozone and Methane", "Carbon Dioxide and Ozone"], 1),
    Q("Science", "Earth Science", "Which of the following is an igneous rock?", ["Shale", "Slate", "Coal", "Granite"], 3),
    Q("Science", "Earth Science", "What is the name of the partly melted rock layer on which the plates move?", ["Lithosphere", "Hydrosphere", "Asthenosphere", "Outer core"], 2),
    Q("Science", "Earth Science", "We know that the outer core is liquid because:", ["P waves pass through it", "P waves cannot pass through it", "S waves pass through it", "S waves cannot pass through it"], 3),
    Q("Science", "Earth Science", "Geothermal systems produce electricity from which energy source?", ["Heat from the sun", "Mechanical energy from wind", "Heat from Earth's interior", "Mechanical energy from waves"], 2),
    Q("Science", "Biology", "Which describes the major difference between bryophytes and tracheophytes?", ["tracheophytes can survive on land", "tracheophytes have seeds inside fruits", "tracheophytes can make their own food", "tracheophytes have vessels to transport materials"], 3),
    Q("Science", "Biology", "The myofilaments of muscles consist primarily of which two proteins?", ["actin and myosin", "progesterone and testosterone", "progesterone and estrogen", "actin and estrogen"], 0),
    Q("Science", "Biology", "The chromosomes responsible for characteristics other than sex are called:", ["Ribosomes", "Lysosomes", "Autosomes", "Spermatocytes"], 2),
    Q("Science", "Biology", "Which of the following is NOT a cell organelle?", ["Mitochondrion", "Lysosome", "Cytoplasm", "Endoplasmic reticulum"], 2),
    Q("Science", "Biology", "Hormones are NOT found in which category of substances?", ["Proteins", "Peptides", "Nucleic acids", "Steroids"], 2),
    Q("Science", "Biology", "The process by which an amino acid loses its amino group is called:", ["Hydration", "Deamination", "Oxidoamination", "Dehydration"], 1),
    Q("Science", "Biology", "In the first stage of photosynthesis, light energy is used to:", ["move water molecules", "denature chlorophyll", "split water", "produce carbohydrates"], 2),
    Q("Science", "Biology", "One-celled algae enclosed in minute two-part silica shells are called:", ["Dinoflagellates", "Coelenterates", "Annelids", "Diatoms"], 3),
    Q("Science", "Biology", "Osmoregulation is concerned with:", ["Excretion", "Ionic regulation", "Control of the body's water content", "Carbon dioxide regulation"], 2),
    Q("Science", "Biology", "Which of the following is not an arachnid?", ["Lobster", "Scorpion", "Black widow spider", "Tick"], 0),
    Q("Science", "Biology", "Proof that plants can grow and reproduce using only inorganic nutrients comes from the study of:", ["phototrophic nutrition", "mycorrhiza", "hydroponics", "humus"], 2),
    Q("Science", "Biology", "Water molecules enter plant epidermal cells by:", ["Osmosis", "Active transport", "Translocation", "Transpiration"], 0),
    Q("Science", "Biology", "Which of the following diseases has been eradicated from the world?", ["Cholera", "Smallpox", "Diphtheria", "Poliomyelitis"], 1),
    Q("Science", "Biology", "The immune system normally discriminates between which types of antigens?", ["B and T cells", "Self and non-self", "Humoral and cell-mediated", "Primary and secondary"], 1),

    /* ---------------- APTITUDE ---------------- */
    Q("Aptitude", "Number Series", "9, 16, 23, 30, 37, 44, 51, __, __", ["59 66", "56 62", "58 66", "58 65", "54 61"], 3),
    Q("Aptitude", "Number Series", "4, 8, 22, 12, 16, 22, 20, 24, __, __", ["28 32", "28 22", "22 28", "32 36", "22 26"], 2),
    Q("Aptitude", "Number Series", "Look at this series: 2, 1, 1/2, 1/4, ... What number should come next?", ["1/6", "1/8", "1/16", "1/3", "1/2"], 1),
    Q("Aptitude", "Number Series", "Look at this series: 31, 29, 24, 22, 17, ... What number should come next?", ["15", "14", "13", "12", "11"], 0),
    Q("Aptitude", "Number Series", "What are the next two numbers in the sequence: 81, 74, 37, 30, 15, __, __?", ["8 and 3", "8 and 4", "9 and 4", "8 and 5", "5 and 3"], 1),
    Q("Aptitude", "Number Series", "6, 5, 8, ?, 90, 449", ["23", "26", "38", "14", "12"], 0),
    Q("Aptitude", "Number Series", "Look at this series: 21, 9, 21, 11, 21, 13, 21, ... What number should come next?", ["14", "15", "21", "23", "18"], 1),
    Q("Aptitude", "Number Series", "6, 8, 12, 42, 160, ?", ["870", "840", "850", "810", "820"], 3),
    Q("Aptitude", "Number Series", "20, 20, 17, 17, 14, 14, 11, __, __", ["8 8", "11 11", "11 14", "8 9", "11 8"], 4),
    Q("Aptitude", "Letter Series", "G, J, N, Q, U, __", ["W", "X", "Y", "Z", "A"], 1),
    Q("Aptitude", "Letter Series", "AI, EO, IU, __, UE", ["OU", "OI", "UA", "OA", "BD"], 3),
    Q("Aptitude", "Letter Series", "JLNP : OMKI :: SUWY : ?", ["FGHI", "MLKJ", "PLHD", "XVTR", "MMQS"], 3),
    Q("Aptitude", "Letter Series", "ACEGI, BDFHJ, KMOQS, __, UWYAC, VXZBD", ["UVWX", "LPRTV", "LNPRT", "PQRTV", "LMPSV"], 2),
    Q("Aptitude", "Analogies", "Verve : Enthusiasm", ["Loyalty : Duplicity", "Devotion : Reverence", "Intensity : Color", "Eminence : Anonymity", "Generosity : Elation"], 1),
    Q("Aptitude", "Analogies", "Dirge : Funeral", ["Chain : Letter", "Bell : Church", "Telephone : Call", "Jingle : Commercial", "Hymn : Concerto"], 3),
    Q("Aptitude", "Analogies", "Cobbler : Shoe", ["Jockey : Horse", "Contractor : Building", "Mason : Stone", "Cowboy : Boot", "Potter : Paint"], 1),
    Q("Aptitude", "Analogies", "Feral : Tame", ["Rancid : Rational", "Repetitive : Recurrent", "Nettlesome : Annoying", "Repentant : Honorable", "Ephemeral : Immortal"], 4),
    Q("Aptitude", "Analogies", "Aerie : Eagle", ["Capital : Government", "Bridge : Architect", "Unit : Apartment", "Kennel : Veterinarian", "House : Person"], 4),
    Q("Aptitude", "Analogies", "Conductor : Orchestra", ["Jockey : Mount", "Thrasher : Hay", "Driver : Tractor", "Skipper : Crew", "Painter : House"], 3),
    Q("Aptitude", "Analogies", "Dominance : Hegemony", ["Romance : Sympathy", "Furtherance : Melancholy", "Independence : Autonomy", "Tolerance : Philanthropy", "Recompense : Hilarity"], 2),
    Q("Aptitude", "Analogies", "Jaundice : Liver", ["Rash : Skin", "Dialysis : Kidney", "Smog : Lung", "Valentine : Heart", "Imagination : Brain"], 0)
];

/* ---------------- REVIEWERS ---------------- */
const REVIEWERS = [
    { subject: "English", cards: [
        { t: "Parts of speech", pts: [
            "The eight parts of speech are nouns, pronouns, verbs, adjectives, adverbs, prepositions, conjunctions and interjections.",
            "Adverbs modify verbs, adjectives or other adverbs, and answer when, where, why, how and how much.",
            "Coordinating conjunctions: for, and, nor, but, or, yet, so. Subordinating conjunctions include although, because, whether and while.",
            "Linking verbs (am, is, are, was, were, be, being, been) connect the subject to words that describe it."] },
        { t: "Parts of sentences", pts: [
            "The subject performs the action. The predicate says what the subject does or is.",
            "A direct object answers what or whom. An indirect object comes before the direct object and answers to whom or for whom.",
            "A main (independent) clause can stand alone. A subordinate (dependent) clause cannot.",
            "A phrase is a group of related words without its own subject and predicate."] },
        { t: "Subject-verb agreement", pts: [
            "The verb agrees with the subject only, never with the words in a prepositional phrase (The mother duck with all her ducklings walks).",
            "Subjects joined by 'and' are plural. Subjects joined by or/nor agree with the closest subject.",
            "Each, every, everyone, everybody, neither, either, nobody, someone and similar words are singular.",
            "All, half, some, none, most and part depend on the noun after 'of' (Some of the cake is gone. Some of the students are gone).",
            "Collective nouns (committee, family, group) take a singular verb. News, economics and measles are singular.",
            "Units of time, money or distance are singular (Eight dollars is the price).",
            "In questions and in sentences that start with there or here, the verb may come before the subject."] },
        { t: "Pronoun agreement", pts: [
            "A pronoun must match the noun it replaces in number and in person.",
            "Do not shift from 'I' to 'you' inside the same sentence."] },
        { t: "Identifying errors", pts: [
            "Common mistakes: pronoun disagreement, apostrophe errors, subject-verb disagreement, misplaced modifiers, sentence fragments, a missing comma in a compound sentence, an unclear antecedent, and run-ons or comma splices.",
            "Read the whole sentence first, then check each underlined part, then be able to explain why your answer is wrong.",
            "Sounding odd is not enough. The choice must break a grammar rule."] },
        { t: "Sequencing, vocabulary and reading", pts: [
            "For sequencing, find the topic sentence and the concluding sentence. Watch pronouns (he, she, they) and transition words such as despite, even though and regardless.",
            "For synonyms and antonyms, use context clues and word parts. For example, 'circum' means around, as in circumference.",
            "If two answer choices are close synonyms, both are probably wrong.",
            "For reading comprehension, read the questions first, then skim and scan the passage."] }
    ]},
    { subject: "Mathematics", cards: [
        { t: "Fractions, decimals and percent", pts: [
            "Terminating decimal to fraction: write the digits over a power of ten (5.75 = 575/100 = 23/4) and reduce.",
            "Repeating decimal: let x equal the decimal, multiply by a power of 10, subtract the two equations, then solve for x.",
            "Add similar fractions by adding the numerators. For dissimilar fractions, use the LCM as the common denominator.",
            "Equivalent fractions: a/b = c/d exactly when ad = bc.",
            "Percent profit = (selling price − cost) ÷ cost × 100. The handbook says to master fractions, decimals and percent."] },
        { t: "Properties and signs", pts: [
            "Commutative: a + b = b + a and ab = ba. Associative: (a + b) + c = a + (b + c). Distributive: a(b + c) = ab + ac.",
            "Adding integers: same signs add and keep the sign; different signs subtract and keep the sign of the larger value.",
            "Multiplying or dividing: same signs give a positive answer, different signs give a negative answer."] },
        { t: "Algebra", pts: [
            "Solve equations by doing the same operation on both sides.",
            "For inequalities, reverse the sign when you multiply or divide by a negative number.",
            "Exponents: xᵃ · xᵇ = xᵃ⁺ᵇ and (xᵃ)ᵇ = xᵃᵇ.",
            "Logarithms: log a + log b = log (ab).",
            "Powers of i repeat every four: i, −1, −i, 1 (so i⁶² = i² = −1).",
            "Arithmetic sequence: the nth term is a₁ + (n − 1)d."] },
        { t: "Geometry and trigonometry", pts: [
            "Angle facts: complementary angles add to 90°, supplementary angles add to 180°, vertical angles are equal, and alternate interior angles are equal when the lines are parallel.",
            "A triangle's angles add to 180°. Isosceles has two equal sides, equilateral has three, and a right triangle has a 90° angle.",
            "Pythagorean theorem: a² + b² = c². Area of a circle = πr². Circumference = 2πr. 180° = π radians.",
            "If every length of a box is multiplied by k, its volume is multiplied by k³.",
            "Midpoint of (x₁, y₁) and (x₂, y₂) is ((x₁ + x₂)/2, (y₁ + y₂)/2)."] },
        { t: "Statistics, probability and rates", pts: [
            "Mean is the average, the median is the middle value, the mode is the most frequent value, and the range is the highest minus the lowest.",
            "A census collects data from every member of a population. A sample collects data from a chosen part of it.",
            "Probability = favorable outcomes ÷ total outcomes.",
            "Distance = speed × time. Average speed for a round trip = total distance ÷ total time."] },
        { t: "Study tips from the handbook", pts: [
            "Understand formulas instead of memorizing them.",
            "Keep taking practice tests to find the topics you struggle with.",
            "Practice English comprehension too, so you understand word problems."] }
    ]},
    { subject: "Science", cards: [
        { t: "General science", pts: [
            "SI base units: meter (length), kilogram (mass), second (time), ampere (current), kelvin (temperature), mole (amount of substance), candela (luminous intensity).",
            "Density = mass ÷ volume. Materials with a density less than 1 g/cc float on water.",
            "To find the volume of an irregular solid, use displacement (Archimedes): measure the water it pushes out."] },
        { t: "Earth science", pts: [
            "Earth's layers: crust, mantle, outer core (molten) and inner core (solid).",
            "Rocks: igneous (cooled molten rock, such as granite and obsidian), sedimentary (packed sediments, such as limestone and shale) and metamorphic (changed by heat or pressure).",
            "Rock cycle steps: weathering breaks rocks down, erosion carries the pieces, deposition drops them, and compaction cements them into rock.",
            "Atmosphere layers from the ground up: troposphere, stratosphere (has the ozone layer), mesosphere, thermosphere (has the ionosphere, which bounces radio signals) and exosphere.",
            "Cyclones: tropical depression (below 63 kph), tropical storm (63 to 118 kph) and typhoon (above 118 kph).",
            "Hottest stars are blue, coolest are red. Our galaxy is the Milky Way. Sunspots follow an 11-year cycle."] },
        { t: "Chemistry", pts: [
            "Branches: organic (carbon compounds), inorganic (everything else), analytical, and physical chemistry.",
            "Mass number = protons + neutrons. Isotopes have the same number of protons but different neutrons.",
            "Reaction types: composition A + X → AX, decomposition AX → A + X, single replacement A + BX → AX + B, and double replacement.",
            "Law of definite proportions (Proust): a compound always has its elements in fixed proportions.",
            "Boyle's law: at constant temperature, volume is inversely proportional to pressure. Charles's law: at constant pressure, volume is directly proportional to absolute temperature.",
            "1 atm = 760 Torr. Molarity is moles of solute per liter of solution. Molality is moles of solute per kilogram of solvent."] },
        { t: "Physics", pts: [
            "A scalar has magnitude only (speed, mass, distance). A vector has magnitude and direction (force, velocity, acceleration).",
            "Newton's laws: (1) objects keep their state of motion unless an unbalanced force acts (inertia), (2) F = ma, (3) every action has an equal and opposite reaction.",
            "Constant velocity: d = vt. Power = work ÷ time. Work = force × distance.",
            "Ohm's law: V = IR. In a series circuit the current is the same throughout; a parallel circuit has separate paths.",
            "Coulomb's law: like charges repel and opposite charges attract. Faraday's law explains induced currents."] },
        { t: "Biology", pts: [
            "An ecosystem has biotic (living) and abiotic (non-living) components.",
            "Genotype is the genetic makeup, phenotype is the visible trait. AA is homozygous dominant, Aa is heterozygous (shows the dominant trait), and aa is homozygous recessive.",
            "The father determines a child's sex: the egg always carries X, while sperm carry X or Y.",
            "Autosomes are the non-sex chromosomes. The cytoplasm is not an organelle.",
            "The first stage of photosynthesis uses light to split water. Water enters plant cells by osmosis."] }
    ]},
    { subject: "Aptitude", cards: [
        { t: "Number series", pts: [
            "Check for a constant add or subtract, perfect squares or cubes, or a rule like 'multiply by 2, then add 2'.",
            "Two-stage series: the differences themselves form a pattern (1, 3, 6, 10, 15 has differences 2, 3, 4, 5).",
            "Alternating series: two patterns are mixed, so look at every other number.",
            "Mixed series: try combinations such as ×n − 1 or ×n + n."] },
        { t: "Letter series", pts: [
            "Memorize letter positions. The handbook suggests EJOTY: E = 5, J = 10, O = 15, T = 20, Y = 25.",
            "Position from the right = 27 − position from the left.",
            "Look for steps between letters, alternating steps (+3, +4), and reversed groups."] },
        { t: "Analogies", pts: [
            "First decide how the two words are related (synonyms, antonyms, worker and product, place and inhabitant, symptom and cause).",
            "Make a sentence with the pair, then test every choice with that same sentence.",
            "Cobbler : shoe matches contractor : building (a worker and what they make). Aerie : eagle matches house : person (a home and who lives there)."] },
        { t: "Logical reasoning", pts: [
            "Deductive: the conclusion must follow from the stated facts. Inductive: infer the pattern. Abstract: find the rule behind shapes or symbols.",
            "Not all the information given is relevant. Watch out for distractors.",
            "Look at one rule at a time, such as counting shapes, rotation, or colors changing."] },
        { t: "Test-taking tips", pts: [
            "Accuracy matters more than reaching the last question.",
            "If you are unsure, move on to the next question and return later.",
            "Eliminate the unlikely answers before making an educated guess."] }
    ]}
];
