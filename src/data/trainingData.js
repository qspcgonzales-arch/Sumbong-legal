/**
 * Artificial Training and Test Data for Naive Bayes Classifier
 * Realistic school offense scenarios for DepEd Antipolo City Legal Counselor
 * Includes reports from 2 schools: Antipolo National High School, Marcos Mondejar National High School
 */

// School identifiers
export const SCHOOLS = {
  SCHOOL_1: "Antipolo National High School",
  SCHOOL_2: "San Isidro National High School"
};

// Training data - labeled examples for each category
export const trainingData = [
  // VIOLENCE (20 examples)
  { text: "Student punched another student in the face during lunch break", category: "VIOLENCE", school: SCHOOLS.SCHOOL_1 },
  { text: "Physical altercation between two Grade 10 students resulted in injuries", category: "VIOLENCE", school: SCHOOLS.SCHOOL_2 },
  { text: "Fighting incident in the hallway with multiple students involved", category: "VIOLENCE", school: SCHOOLS.SCHOOL_1 },
  { text: "Student kicked and hit a classmate causing serious physical injury", category: "VIOLENCE", school: SCHOOLS.SCHOOL_2 },
  { text: "Aggressive assault incident reported by school nurse with visible bruises", category: "VIOLENCE", school: SCHOOLS.SCHOOL_1 },
  { text: "Brawl broke out during physical education class", category: "VIOLENCE", school: SCHOOLS.SCHOOL_2 },
  { text: "Student attacked with a metal pipe causing fracture", category: "VIOLENCE", school: SCHOOLS.SCHOOL_1 },
  { text: "Gang-related violence involving students from rival groups", category: "VIOLENCE", school: SCHOOLS.SCHOOL_2 },
  { text: "Violent confrontation with multiple punches and kicks", category: "VIOLENCE", school: SCHOOLS.SCHOOL_1 },
  { text: "Student struck another with a wooden stick causing bleeding", category: "VIOLENCE", school: SCHOOLS.SCHOOL_2 },
  { text: "Armed violence with improvised weapons in school premises", category: "VIOLENCE", school: SCHOOLS.SCHOOL_1 },
  { text: "Serious physical injury from fighting without weapons", category: "VIOLENCE", school: SCHOOLS.SCHOOL_2 },
  { text: "Violent incident resulted in hospitalization of student", category: "VIOLENCE", school: SCHOOLS.SCHOOL_1 },
  { text: "Student engaged in hand-to-hand combat with another student", category: "VIOLENCE", school: SCHOOLS.SCHOOL_2 },
  { text: "Physical beating incident reported with multiple witnesses", category: "VIOLENCE", school: SCHOOLS.SCHOOL_1 },
  { text: "Aggressive push that caused fall and injury in classroom", category: "VIOLENCE", school: SCHOOLS.SCHOOL_2 },
  { text: "Fighting broke out during dismissal time with severe consequences", category: "VIOLENCE", school: SCHOOLS.SCHOOL_1 },
  { text: "Student punched repeatedly by another causing trauma", category: "VIOLENCE", school: SCHOOLS.SCHOOL_2 },
  { text: "Violent push and shove incident escalated quickly", category: "VIOLENCE", school: SCHOOLS.SCHOOL_1 },
  { text: "Serious altercation with physical injuries documented by medic", category: "VIOLENCE", school: SCHOOLS.SCHOOL_2 },

  // SEXUAL (15 examples)
  { text: "Student reported inappropriate touching and sexual harassment", category: "SEXUAL", school: SCHOOLS.SCHOOL_1 },
  { text: "Sexual assault complaint filed by female student against classmate", category: "SEXUAL", school: SCHOOLS.SCHOOL_2 },
  { text: "Unwanted sexual contact and harassment in school hallway", category: "SEXUAL", school: SCHOOLS.SCHOOL_1 },
  { text: "Sexual abuse incident involving a younger student", category: "SEXUAL", school: SCHOOLS.SCHOOL_2 },
  { text: "Rape allegation reported to school administration and police", category: "SEXUAL", school: SCHOOLS.SCHOOL_1 },
  { text: "Sexual harassment through lewd comments and gestures", category: "SEXUAL", school: SCHOOLS.SCHOOL_2 },
  { text: "Inappropriate touching of female student reported by victim", category: "SEXUAL", school: SCHOOLS.SCHOOL_1 },
  { text: "Sexual violence incident investigated by authorities", category: "SEXUAL", school: SCHOOLS.SCHOOL_2 },
  { text: "Student made obscene sexual advances toward classmate", category: "SEXUAL", school: SCHOOLS.SCHOOL_1 },
  { text: "Groping incident in crowded hallway during passing period", category: "SEXUAL", school: SCHOOLS.SCHOOL_2 },
  { text: "Sexual coercion complaint filed with evidence collected", category: "SEXUAL", school: SCHOOLS.SCHOOL_1 },
  { text: "Indecent exposure and sexual misconduct reported", category: "SEXUAL", school: SCHOOLS.SCHOOL_2 },
  { text: "Unwanted sexual remarks and advances from senior student", category: "SEXUAL", school: SCHOOLS.SCHOOL_1 },
  { text: "Sexual assault with force reported to legal counselor", category: "SEXUAL", school: SCHOOLS.SCHOOL_2 },
  { text: "Molesting incident with physical evidence documented", category: "SEXUAL", school: SCHOOLS.SCHOOL_1 },

  // BULLYING (18 examples)
  { text: "Severe bullying and name-calling causing emotional distress", category: "BULLYING", school: SCHOOLS.SCHOOL_2 },
  { text: "Cyberbullying through social media with threatening messages", category: "BULLYING", school: SCHOOLS.SCHOOL_1 },
  { text: "Repeated bullying and mockery from group of students", category: "BULLYING", school: SCHOOLS.SCHOOL_2 },
  { text: "Intimidation tactics used to extort money from younger student", category: "BULLYING", school: SCHOOLS.SCHOOL_1 },
  { text: "Bullying campaign targeting student's appearance and family", category: "BULLYING", school: SCHOOLS.SCHOOL_2 },
  { text: "Hazing-like bullying behavior during school activities", category: "BULLYING", school: SCHOOLS.SCHOOL_1 },
  { text: "Online harassment and cyberbullying causing mental health issues", category: "BULLYING", school: SCHOOLS.SCHOOL_2 },
  { text: "Threats of violence and intimidation reported by student", category: "BULLYING", school: SCHOOLS.SCHOOL_1 },
  { text: "Extortion scheme where student demanded money for protection", category: "BULLYING", school: SCHOOLS.SCHOOL_2 },
  { text: "Repeated humiliation and demeaning behavior toward classmate", category: "BULLYING", school: SCHOOLS.SCHOOL_1 },
  { text: "Severe cyberbullying with hateful and degrading messages", category: "BULLYING", school: SCHOOLS.SCHOOL_2 },
  { text: "Bullying resulted in student wanting to transfer schools", category: "BULLYING", school: SCHOOLS.SCHOOL_1 },
  { text: "Intimidation tactics to exclude student from social groups", category: "BULLYING", school: SCHOOLS.SCHOOL_2 },
  { text: "Name-calling and insults causing anxiety and depression", category: "BULLYING", school: SCHOOLS.SCHOOL_1 },
  { text: "Bullying incident involving spreading rumors and lies", category: "BULLYING", school: SCHOOLS.SCHOOL_2 },
  { text: "Threats against life and safety causing fear in student", category: "BULLYING", school: SCHOOLS.SCHOOL_1 },
  { text: "Persistent mockery and embarrassment in public settings", category: "BULLYING", school: SCHOOLS.SCHOOL_2 },
  { text: "Bullying through exclusion and social isolation tactics", category: "BULLYING", school: SCHOOLS.SCHOOL_1 },

  // DRUGS (12 examples)
  { text: "Student found with marijuana and other drug paraphernalia in locker", category: "DRUGS", school: SCHOOLS.SCHOOL_2 },
  { text: "Illegal drugs confiscated from student during campus search", category: "DRUGS", school: SCHOOLS.SCHOOL_1 },
  { text: "Drug possession including methamphetamine tablets discovered", category: "DRUGS", school: SCHOOLS.SCHOOL_2 },
  { text: "Student suspected of drug trafficking selling substances to peers", category: "DRUGS", school: SCHOOLS.SCHOOL_1 },
  { text: "Controlled substance found in student's bag during inspection", category: "DRUGS", school: SCHOOLS.SCHOOL_2 },
  { text: "Drug dealing operation uncovered involving multiple students", category: "DRUGS", school: SCHOOLS.SCHOOL_1 },
  { text: "Student under the influence of illegal drugs at school", category: "DRUGS", school: SCHOOLS.SCHOOL_2 },
  { text: "Drug addiction issue reported with evidence of substance abuse", category: "DRUGS", school: SCHOOLS.SCHOOL_1 },
  { text: "Cocaine possession discovered during locker inspection", category: "DRUGS", school: SCHOOLS.SCHOOL_2 },
  { text: "Drug trafficking involving distribution to other students", category: "DRUGS", school: SCHOOLS.SCHOOL_1 },
  { text: "Methamphetamine and related paraphernalia confiscated", category: "DRUGS", school: SCHOOLS.SCHOOL_2 },
  { text: "Student admitted to using illegal substances regularly", category: "DRUGS", school: SCHOOLS.SCHOOL_1 },

  // WEAPONS (10 examples)
  { text: "Student brought knife to school premises", category: "WEAPONS", school: SCHOOLS.SCHOOL_1 },
  { text: "Firearm discovered in student's school bag during inspection", category: "WEAPONS", school: SCHOOLS.SCHOOL_2 },
  { text: "Possession of dangerous weapon reported to authorities", category: "WEAPONS", school: SCHOOLS.SCHOOL_1 },
  { text: "Sharp objects and bladed weapon found in student's possession", category: "WEAPONS", school: SCHOOLS.SCHOOL_2 },
  { text: "Gun brought to school creating safety hazard", category: "WEAPONS", school: SCHOOLS.SCHOOL_1 },
  { text: "Explosive device found in school premises", category: "WEAPONS", school: SCHOOLS.SCHOOL_2 },
  { text: "Ammunition discovered along with illegal firearm", category: "WEAPONS", school: SCHOOLS.SCHOOL_1 },
  { text: "Metal knuckles and dangerous weapon confiscated", category: "WEAPONS", school: SCHOOLS.SCHOOL_2 },
  { text: "Lethal weapon possession creating threat to students", category: "WEAPONS", school: SCHOOLS.SCHOOL_1 },
  { text: "Armed student on school campus with deadly weapon", category: "WEAPONS", school: SCHOOLS.SCHOOL_2 },

  // PROPERTY (16 examples)
  { text: "Theft of laptop and gadgets from classroom worth thousands", category: "PROPERTY", school: SCHOOLS.SCHOOL_2 },
  { text: "Robbery incident where money and belongings were stolen", category: "PROPERTY", school: SCHOOLS.SCHOOL_1 },
  { text: "Destruction of school property including broken furniture", category: "PROPERTY", school: SCHOOLS.SCHOOL_2 },
  { text: "Vandalism of classroom walls with graffiti and markers", category: "PROPERTY", school: SCHOOLS.SCHOOL_1 },
  { text: "Arson incident damaging school building and equipment", category: "PROPERTY", school: SCHOOLS.SCHOOL_2 },
  { text: "Theft from school library of expensive reference materials", category: "PROPERTY", school: SCHOOLS.SCHOOL_1 },
  { text: "Stealing money from school canteen and other students", category: "PROPERTY", school: SCHOOLS.SCHOOL_2 },
  { text: "Property damage including broken windows and doors", category: "PROPERTY", school: SCHOOLS.SCHOOL_1 },
  { text: "Robbery with threat of violence to steal belongings", category: "PROPERTY", school: SCHOOLS.SCHOOL_2 },
  { text: "Vandalism of student art projects and educational materials", category: "PROPERTY", school: SCHOOLS.SCHOOL_1 },
  { text: "Major vandalism incident damaging school facilities", category: "PROPERTY", school: SCHOOLS.SCHOOL_2 },
  { text: "Arson causing fire in school building", category: "PROPERTY", school: SCHOOLS.SCHOOL_1 },
  { text: "Theft of expensive scientific equipment from laboratory", category: "PROPERTY", school: SCHOOLS.SCHOOL_2 },
  { text: "Stealing and selling stolen school property for profit", category: "PROPERTY", school: SCHOOLS.SCHOOL_1 },
  { text: "Destruction of peers belongings and personal property", category: "PROPERTY", school: SCHOOLS.SCHOOL_2 },
  { text: "Spray painting and major graffiti on school walls", category: "PROPERTY", school: SCHOOLS.SCHOOL_1 },

  // ABUSE (10 examples)
  { text: "Child abuse case reported with physical evidence of mistreatment", category: "ABUSE", school: SCHOOLS.SCHOOL_1 },
  { text: "Hazing incident during school organization initiation", category: "ABUSE", school: SCHOOLS.SCHOOL_2 },
  { text: "Neglect and abuse by guardian reported to social services", category: "ABUSE", school: SCHOOLS.SCHOOL_1 },
  { text: "Mistreatment of student causing physical and emotional harm", category: "ABUSE", school: SCHOOLS.SCHOOL_2 },
  { text: "Hazing activities causing injury during fraternity-like initiation", category: "ABUSE", school: SCHOOLS.SCHOOL_1 },
  { text: "Cruel and degrading treatment of student by peers", category: "ABUSE", school: SCHOOLS.SCHOOL_2 },
  { text: "Child abuse with documentation of injuries and trauma", category: "ABUSE", school: SCHOOLS.SCHOOL_1 },
  { text: "Exploitation of student for labor or other purposes", category: "ABUSE", school: SCHOOLS.SCHOOL_2 },
  { text: "Tortured through physical abuse and mental torment", category: "ABUSE", school: SCHOOLS.SCHOOL_1 },
  { text: "Deprivation of basic needs causing harm to student", category: "ABUSE", school: SCHOOLS.SCHOOL_2 },

  // CRIMINAL (16 examples)
  { text: "Organized criminal activity involving student gang operations", category: "CRIMINAL", school: SCHOOLS.SCHOOL_2 },
  { text: "Gang-related criminal activity on school premises", category: "CRIMINAL", school: SCHOOLS.SCHOOL_1 },
  { text: "Kidnapping and abduction of student reported to police", category: "CRIMINAL", school: SCHOOLS.SCHOOL_2 },
  { text: "Homicide attempt involving student with serious injuries", category: "CRIMINAL", school: SCHOOLS.SCHOOL_1 },
  { text: "Murder investigation involving student from school", category: "CRIMINAL", school: SCHOOLS.SCHOOL_2 },
  { text: "Human trafficking case involving school student", category: "CRIMINAL", school: SCHOOLS.SCHOOL_1 },
  { text: "Gambling operations run by students at school", category: "CRIMINAL", school: SCHOOLS.SCHOOL_2 },
  { text: "Organized criminal syndicate operating in student community", category: "CRIMINAL", school: SCHOOLS.SCHOOL_1 },
  { text: "Abduction case involving student disappearance", category: "CRIMINAL", school: SCHOOLS.SCHOOL_2 },
  { text: "Attempted murder with serious criminal charges", category: "CRIMINAL", school: SCHOOLS.SCHOOL_1 },
  { text: "Criminal conspiracy involving multiple students", category: "CRIMINAL", school: SCHOOLS.SCHOOL_2 },
  { text: "Trafficking of illegal substances and contraband", category: "CRIMINAL", school: SCHOOLS.SCHOOL_1 },
  { text: "Illegal gambling ring operated by student group", category: "CRIMINAL", school: SCHOOLS.SCHOOL_2 },
  { text: "Mafia-like protection racket operated by students", category: "CRIMINAL", school: SCHOOLS.SCHOOL_1 },
  { text: "Cartel-style criminal organization discovered in student population", category: "CRIMINAL", school: SCHOOLS.SCHOOL_2 },
  { text: "Organized crime activity affecting school safety", category: "CRIMINAL", school: SCHOOLS.SCHOOL_1 },
];

// Sample reports for testing
export const sampleReports = [
  {
    id: "REPORT-001",
    lrn: "LRN-400001",
    name: "Juan Cruz",
    grade: "Grade 10",
    section: "A",
    school: SCHOOLS.SCHOOL_1,
    description: "Student involved in physical altercation with another student in the gymnasium. Witnesses reported punching and kicking. Victim suffered injuries requiring medical attention.",
    offenseType: "Physical Violence/Assault",
    offenseCategory: "VIOLENCE",
    date: "2025-10-15",
  },
  {
    id: "REPORT-002",
    lrn: "LRN-400002",
    name: "Maria Santos",
    grade: "Grade 9",
    section: "B",
    school: SCHOOLS.SCHOOL_2,
    description: "Female student reported unwanted sexual touching by senior student during passing period. Incident occurred near library. Student is traumatized by experience.",
    offenseType: "Sexual Harassment",
    offenseCategory: "SEXUAL",
    date: "2025-10-16",
  },
  {
    id: "REPORT-003",
    lrn: "LRN-400003",
    name: "Pedro Reyes",
    grade: "Grade 11",
    section: "C",
    school: SCHOOLS.SCHOOL_1,
    description: "Bullying victim reported continuous name-calling, mockery and intimidation by group of older students. Cyberbullying also evident on social media with hateful messages.",
    offenseType: "Bullying (Repeated/Severe)",
    offenseCategory: "BULLYING",
    date: "2025-10-17",
  },
  {
    id: "REPORT-004",
    lrn: "LRN-400004",
    name: "Angel Garcia",
    grade: "Grade 10",
    section: "D",
    school: SCHOOLS.SCHOOL_2,
    description: "Drug paraphernalia and marijuana found in student's locker during routine inspection. Student admitted to possession for personal use.",
    offenseType: "Drug-related Offenses (Possession)",
    offenseCategory: "DRUGS",
    date: "2025-10-18",
  },
  {
    id: "REPORT-005",
    lrn: "LRN-400005",
    name: "Roberto Mendoza",
    grade: "Grade 12",
    section: "A",
    school: SCHOOLS.SCHOOL_1,
    description: "Student discovered carrying a knife in school bag. Security personnel confiscated the weapon. Student claims it was for self-defense.",
    offenseType: "Possession of Weapons",
    offenseCategory: "WEAPONS",
    date: "2025-10-19",
  },
  {
    id: "REPORT-006",
    lrn: "LRN-400006",
    name: "Sofia Dela Cruz",
    grade: "Grade 9",
    section: "C",
    school: SCHOOLS.SCHOOL_2,
    description: "Theft reported from school library. Expensive reference books and student laptops valued at P50,000 were stolen. Incident under investigation.",
    offenseType: "Theft/Robbery",
    offenseCategory: "PROPERTY",
    date: "2025-10-20",
  },
  {
    id: "REPORT-007",
    lrn: "LRN-400007",
    name: "Antonio Lopez",
    grade: "Grade 10",
    section: "B",
    school: SCHOOLS.SCHOOL_1,
    description: "Hazing incident during student organization initiation. Freshman students were subjected to physical punishment and degrading activities causing injuries and trauma.",
    offenseType: "Hazing",
    offenseCategory: "ABUSE",
    date: "2025-10-21",
  },
  {
    id: "REPORT-008",
    lrn: "LRN-400008",
    name: "Carlos Gutierrez",
    grade: "Grade 12",
    section: "D",
    school: SCHOOLS.SCHOOL_2,
    description: "Gang-related criminal activity discovered. Student involved in organized criminal syndicate operating drug trafficking and extortion schemes in school community.",
    offenseType: "Organized Criminal Activity",
    offenseCategory: "CRIMINAL",
    date: "2025-10-22",
  },
  {
    id: "REPORT-009",
    lrn: "LRN-400009",
    name: "Diana Rosales",
    grade: "Grade 8",
    section: "A",
    school: SCHOOLS.SCHOOL_1,
    description: "Severe cyberbullying and online harassment. Student received threatening messages and hateful comments on social media from group of classmates. Mental health affected.",
    offenseType: "Cyberbullying (Severe)",
    offenseCategory: "BULLYING",
    date: "2025-10-23",
  },
  {
    id: "REPORT-010",
    lrn: "LRN-400010",
    name: "Vicente Torres",
    grade: "Grade 11",
    section: "C",
    school: SCHOOLS.SCHOOL_2,
    description: "Violent confrontation resulting in serious physical injury. Student punched repeatedly causing facial fractures. Perpetrator apprehended and case referred to police.",
    offenseType: "Serious Physical Injury",
    offenseCategory: "VIOLENCE",
    date: "2025-10-24",
  },
  {
    id: "REPORT-011",
    lrn: "LRN-400011",
    name: "Catalina Morales",
    grade: "Grade 9",
    section: "B",
    school: SCHOOLS.SCHOOL_1,
    description: "Sexual assault complaint involving coerced sexual contact. Victim reported to counselor. Evidence collected and case referred to proper authorities.",
    offenseType: "Sexual Assault/Abuse",
    offenseCategory: "SEXUAL",
    date: "2025-10-25",
  },
  {
    id: "REPORT-012",
    lrn: "LRN-400012",
    name: "Emmanuel Diaz",
    grade: "Grade 10",
    section: "D",
    school: SCHOOLS.SCHOOL_2,
    description: "Vandalism of classroom walls with graffiti. Student spray-painted vulgar messages and gang symbols. Property damage estimated at P5,000.",
    offenseType: "Vandalism (Major)",
    offenseCategory: "PROPERTY",
    date: "2025-10-26",
  },
  {
    id: "REPORT-013",
    lrn: "LRN-400013",
    name: "Rosalinda Fernandez",
    grade: "Grade 11",
    section: "A",
    school: SCHOOLS.SCHOOL_1,
    description: "Drug trafficking operation discovered. Student selling methamphetamine and other controlled substances to fellow students. Multiple buyers identified.",
    offenseType: "Drug Trafficking",
    offenseCategory: "DRUGS",
    date: "2025-10-27",
  },
  {
    id: "REPORT-014",
    lrn: "LRN-400014",
    name: "Lucas Cabrera",
    grade: "Grade 12",
    section: "C",
    school: SCHOOLS.SCHOOL_2,
    description: "Extortion and intimidation. Student threatened younger students and demanded money for protection. Victims reported fear and anxiety from continued harassment.",
    offenseType: "Extortion",
    offenseCategory: "BULLYING",
    date: "2025-10-28",
  },
  {
    id: "REPORT-015",
    lrn: "LRN-400015",
    name: "Patricia Villalobos",
    grade: "Grade 10",
    section: "B",
    school: SCHOOLS.SCHOOL_1,
    description: "Child abuse case reported by school counselor. Student shows signs of physical abuse with unexplained bruises and injuries. Referral made to DSWD.",
    offenseType: "Child Abuse Cases",
    offenseCategory: "ABUSE",
    date: "2025-10-29",
  },
  {
    id: "REPORT-016",
    lrn: "LRN-400016",
    name: "Fernando Iglesias",
    grade: "Grade 9",
    section: "D",
    school: SCHOOLS.SCHOOL_2,
    description: "Fighting incident in school canteen involving multiple students. Weapons were used including sticks and pipes. Several students injured and hospitalized.",
    offenseType: "Fighting/Brawling",
    offenseCategory: "VIOLENCE",
    date: "2025-10-30",
  },
  {
    id: "REPORT-017",
    lrn: "LRN-400017",
    name: "Veronica Salazar",
    grade: "Grade 8",
    section: "A",
    school: SCHOOLS.SCHOOL_1,
    description: "Rape allegation by female student against senior student. Incident occurred in isolated area of campus. Medical examination and police report filed.",
    offenseType: "Rape/Sexual Violence",
    offenseCategory: "SEXUAL",
    date: "2025-10-31",
  },
  {
    id: "REPORT-018",
    lrn: "LRN-400018",
    name: "Hector Valenzuela",
    grade: "Grade 11",
    section: "C",
    school: SCHOOLS.SCHOOL_2,
    description: "Arson incident in school library causing fire and damage. Building partially destroyed with estimated losses of P200,000. Criminal investigation ongoing.",
    offenseType: "Arson",
    offenseCategory: "PROPERTY",
    date: "2025-11-01",
  },
  {
    id: "REPORT-019",
    lrn: "LRN-400019",
    name: "Gabriela Romero",
    grade: "Grade 10",
    section: "B",
    school: SCHOOLS.SCHOOL_1,
    description: "Armed violence incident with improvised weapons. Student brought homemade weapon to school. Incident prevented by security personnel. Student detained.",
    offenseType: "Armed Violence",
    offenseCategory: "VIOLENCE",
    date: "2025-11-02",
  },
  {
    id: "REPORT-020",
    lrn: "LRN-400020",
    name: "Ignacio Moreno",
    grade: "Grade 12",
    section: "D",
    school: SCHOOLS.SCHOOL_2,
    description: "Human trafficking suspicion. Student reported being coerced into illegal activities by older individuals. Case referred to anti-trafficking authorities.",
    offenseType: "Human Trafficking",
    offenseCategory: "CRIMINAL",
    date: "2025-11-03",
  },
];

// Export helper function to get random training samples
export const getRandomTrainingSample = (size = 10) => {
  const shuffled = [...trainingData].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(size, trainingData.length));
};

// Export helper function to get random test reports
export const getRandomTestReports = (size = 5) => {
  const shuffled = [...sampleReports].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(size, sampleReports.length));
};

// Filter training data by school
export const getTrainingDataBySchool = (school) => {
  return trainingData.filter(item => item.school === school);
};

// Filter sample reports by school
export const getReportsBySchool = (school) => {
  return sampleReports.filter(report => report.school === school);
};

// Get all unique schools from data
export const getAllSchools = () => {
  return Object.values(SCHOOLS);
};

// Export category statistics
export const getDataStatistics = () => {
  const categoryCounts = {};
  const schoolCounts = {};
  
  trainingData.forEach(item => {
    categoryCounts[item.category] = (categoryCounts[item.category] || 0) + 1;
    schoolCounts[item.school] = (schoolCounts[item.school] || 0) + 1;
  });

  return {
    totalTrainingExamples: trainingData.length,
    totalTestReports: sampleReports.length,
    categoryCounts,
    schoolCounts,
    categories: Object.keys(categoryCounts),
    schools: Object.keys(schoolCounts),
  };
};
