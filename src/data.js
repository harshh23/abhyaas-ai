export const subjects = [
  { id: "quant", name: "Quantitative Aptitude", short: "Quant", icon: "∑", color: "violet", sets: 12, questions: 240, progress: 68 },
  { id: "reason", name: "General Intelligence", short: "Reasoning", icon: "◈", color: "blue", sets: 10, questions: 200, progress: 52 },
  { id: "english", name: "English Comprehension", short: "English", icon: "Aa", color: "orange", sets: 8, questions: 160, progress: 81 },
  { id: "gk", name: "General Awareness", short: "General Awareness", icon: "◎", color: "green", sets: 14, questions: 280, progress: 35 }
];

export const assessments = [
  { id: 1, title: "Percentage: Foundation Test", subject: "Quantitative Aptitude", subjectId: "quant", level: "Easy", questions: 10, duration: "12 min", tag: "Recommended" },
  { id: 2, title: "Number Series & Analogy", subject: "General Intelligence", subjectId: "reason", level: "Moderate", questions: 10, duration: "10 min", tag: "Popular" },
  { id: 3, title: "Spotting Errors", subject: "English Comprehension", subjectId: "english", level: "Moderate", questions: 10, duration: "10 min", tag: "Practice" },
  { id: 4, title: "Indian Polity: Core Concepts", subject: "General Awareness", subjectId: "gk", level: "Moderate", questions: 10, duration: "12 min", tag: "New" }
];

export const questionSets = {
  quant: [
    { q: "A number is increased by 20% and then decreased by 20%. What is the net percentage change?", options: ["4% increase", "4% decrease", "No change", "2% decrease"], answer: 1, explanation: "Assume 100. After a 20% increase it becomes 120; a 20% decrease on 120 gives 96. Net change = 4% decrease.", topic: "Successive percentage" },
    { q: "If 35% of a number is 84, what is the number?", options: ["220", "230", "240", "260"], answer: 2, explanation: "Number = 84 × 100 / 35 = 240.", topic: "Basic percentage" },
    { q: "The price of an item rises from ₹800 to ₹920. Find the percentage increase.", options: ["12%", "15%", "18%", "20%"], answer: 1, explanation: "Increase = 120. Percentage increase = 120/800 × 100 = 15%.", topic: "Percentage change" },
    { q: "A student scores 360 marks out of 450. What is the percentage?", options: ["75%", "78%", "80%", "82%"], answer: 2, explanation: "360/450 × 100 = 80%.", topic: "Basic percentage" },
    { q: "If A is 25% more than B, then B is what percent less than A?", options: ["15%", "20%", "25%", "30%"], answer: 1, explanation: "Let B = 100, A = 125. Difference as a percentage of A = 25/125 × 100 = 20%.", topic: "Comparison" },
    { q: "A salary is reduced by 10%. By what percent must the reduced salary increase to regain the original salary?", options: ["10%", "10 1/9%", "11 1/9%", "12%"], answer: 2, explanation: "Take 100 to 90. Required rise = 10/90 × 100 = 11 1/9%.", topic: "Successive change" },
    { q: "In an exam, 72% students pass. If 196 fail, how many students appeared?", options: ["650", "700", "720", "750"], answer: 1, explanation: "Fail percentage = 28%. Total = 196/0.28 = 700.", topic: "Percentage applications" },
    { q: "A value is first increased by 10% and then by 10% again. Total increase is:", options: ["20%", "21%", "19%", "22%"], answer: 1, explanation: "Net multiplier = 1.1 × 1.1 = 1.21, so increase = 21%.", topic: "Successive percentage" },
    { q: "40% of 250 + 25% of 160 equals:", options: ["120", "130", "140", "150"], answer: 2, explanation: "100 + 40 = 140.", topic: "Calculation" },
    { q: "If the numerator of a fraction is increased by 20% and denominator is decreased by 20%, the fraction changes by:", options: ["20%", "40%", "50%", "25%"], answer: 2, explanation: "New fraction multiplier = 1.2/0.8 = 1.5, a 50% increase.", topic: "Fraction change" }
  ],
  reason: [
    { q: "Find the next number: 3, 8, 15, 24, 35, ?", options: ["46", "48", "50", "52"], answer: 1, explanation: "Differences are 5, 7, 9, 11; next difference is 13. Answer = 48.", topic: "Number series" },
    { q: "Book is to Author as Painting is to:", options: ["Artist", "Colour", "Canvas", "Museum"], answer: 0, explanation: "An author creates a book; an artist creates a painting.", topic: "Analogy" },
    { q: "Choose the odd one out.", options: ["Square", "Triangle", "Circle", "Cube"], answer: 3, explanation: "Cube is three-dimensional; the others are two-dimensional.", topic: "Classification" },
    { q: "If CAT is coded as DBU, how is DOG coded?", options: ["EPH", "EOG", "FPH", "DPH"], answer: 0, explanation: "Each letter is moved one step forward: D→E, O→P, G→H.", topic: "Coding-decoding" },
    { q: "A is taller than B. C is taller than A. Who is the shortest?", options: ["A", "B", "C", "Cannot say"], answer: 1, explanation: "C > A > B, so B is shortest.", topic: "Order and ranking" },
    { q: "Find the missing term: AZ, BY, CX, DW, ?", options: ["EV", "FU", "EW", "EX"], answer: 0, explanation: "First letters move forward; second letters move backward. Next is EV.", topic: "Letter series" },
    { q: "If today is Wednesday, what day will it be after 45 days?", options: ["Friday", "Saturday", "Sunday", "Monday"], answer: 1, explanation: "45 ÷ 7 leaves remainder 3. Wednesday + 3 = Saturday.", topic: "Calendar" },
    { q: "Which word cannot be formed from EDUCATION?", options: ["ACTION", "CATION", "DONATE", "TENSION"], answer: 3, explanation: "TENSION needs two Ns and an S, which are not available.", topic: "Word formation" },
    { q: "Complete the analogy: 7 : 49 :: 9 : ?", options: ["72", "81", "90", "99"], answer: 1, explanation: "The second number is the square of the first.", topic: "Number analogy" },
    { q: "Ravi walks 5 km north, turns right and walks 3 km. Which direction is he from the starting point?", options: ["North-West", "South-East", "North-East", "South-West"], answer: 2, explanation: "He is 5 km north and 3 km east of the start: north-east.", topic: "Direction sense" }
  ],
  english: [
    { q: "Choose the grammatically correct sentence.", options: ["Neither of the boys are present.", "Neither of the boys is present.", "Neither boys is present.", "Neither of boys are present."], answer: 1, explanation: "Neither is singular in formal exam grammar and takes 'is'.", topic: "Subject-verb agreement" },
    { q: "Choose the synonym of 'Abundant'.", options: ["Scarce", "Plentiful", "Brief", "Fragile"], answer: 1, explanation: "Abundant means existing in large quantities; plentiful is the closest synonym.", topic: "Vocabulary" },
    { q: "Identify the correctly spelt word.", options: ["Accomodation", "Acommodation", "Accommodation", "Acommoddation"], answer: 2, explanation: "The correct spelling is accommodation: double c and double m.", topic: "Spelling" },
    { q: "Choose the antonym of 'Expand'.", options: ["Extend", "Enlarge", "Contract", "Increase"], answer: 2, explanation: "Contract means to become smaller, the opposite of expand.", topic: "Vocabulary" },
    { q: "Fill in the blank: She has been working here ___ 2022.", options: ["for", "since", "from", "by"], answer: 1, explanation: "Use 'since' with a point in time.", topic: "Prepositions" },
    { q: "Choose the correct indirect speech: He said, “I am tired.”", options: ["He said that I am tired.", "He said that he was tired.", "He says he is tired.", "He said he tired."], answer: 1, explanation: "In reported speech, present 'am' shifts to past 'was' and the pronoun changes.", topic: "Narration" },
    { q: "One who studies birds is called an:", options: ["Anthropologist", "Ornithologist", "Archaeologist", "Entomologist"], answer: 1, explanation: "Ornithology is the scientific study of birds.", topic: "One-word substitution" },
    { q: "Choose the correct passive voice: “The team completed the task.”", options: ["The task is completed by the team.", "The task was completed by the team.", "The task has completed by the team.", "The task had been complete."], answer: 1, explanation: "Simple past active becomes 'was + past participle' in passive voice.", topic: "Voice" },
    { q: "Select the correctly punctuated sentence.", options: ["Its raining, lets go inside.", "It's raining; let's go inside.", "Its' raining let's go inside.", "It's raining lets, go inside."], answer: 1, explanation: "Use apostrophes in contractions and a semicolon to join the clauses.", topic: "Punctuation" },
    { q: "The idiom 'to hit the nail on the head' means:", options: ["To hurt someone", "To be exactly right", "To work hard", "To make a mistake"], answer: 1, explanation: "It means to describe or identify something exactly correctly.", topic: "Idioms" }
  ],
  gk: [
    { q: "Which Article of the Indian Constitution deals with equality before law?", options: ["Article 12", "Article 14", "Article 19", "Article 21"], answer: 1, explanation: "Article 14 guarantees equality before the law and equal protection of the laws.", topic: "Constitution" },
    { q: "Which classical dance form originated in Kerala?", options: ["Kathakali", "Bharatanatyam", "Kathak", "Odissi"], answer: 0, explanation: "Kathakali is a classical dance-drama tradition that originated in Kerala.", topic: "Indian culture" },
    { q: "Who was the first President of India?", options: ["S. Radhakrishnan", "Dr. Rajendra Prasad", "Zakir Husain", "V. V. Giri"], answer: 1, explanation: "Dr. Rajendra Prasad was the first President of independent India.", topic: "Modern history" },
    { q: "Which river is known as the 'Dakshin Ganga'?", options: ["Krishna", "Kaveri", "Godavari", "Narmada"], answer: 2, explanation: "The Godavari is often called the Dakshin Ganga or Ganga of the South.", topic: "Geography" },
    { q: "The headquarters of the Reserve Bank of India is located in:", options: ["New Delhi", "Kolkata", "Mumbai", "Chennai"], answer: 2, explanation: "The RBI's central office is in Mumbai.", topic: "Economy" },
    { q: "Which gas is most abundant in Earth's atmosphere?", options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Argon"], answer: 2, explanation: "Nitrogen makes up about 78% of the atmosphere.", topic: "General science" },
    { q: "Who founded the Maurya Empire?", options: ["Ashoka", "Bindusara", "Chandragupta Maurya", "Brihadratha"], answer: 2, explanation: "Chandragupta Maurya founded the Maurya Empire with the guidance of Chanakya.", topic: "Ancient history" },
    { q: "The SI unit of force is:", options: ["Joule", "Pascal", "Newton", "Watt"], answer: 2, explanation: "Force is measured in newtons (N).", topic: "Physics" },
    { q: "Which Schedule of the Constitution lists the recognised languages?", options: ["Fifth", "Seventh", "Eighth", "Tenth"], answer: 2, explanation: "The Eighth Schedule lists the constitutionally recognised languages.", topic: "Constitution" },
    { q: "Which vitamin is synthesised in the skin in the presence of sunlight?", options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], answer: 3, explanation: "UVB exposure helps the skin synthesise vitamin D.", topic: "Biology" }
  ]
};