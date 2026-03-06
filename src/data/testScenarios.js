/**
 * Test Scenarios for Naive Bayes Classifier
 * Collection of artificial scenarios designed to test the classifier's ability
 * to correctly categorize various school offense descriptions
 * 
 * Each scenario includes:
 * - description: The actual report text to be classified
 * - expectedCategory: The correct category (for validation)
 * - difficulty: EASY, MEDIUM, HARD (based on clarity and ambiguity)
 * - school: Which school the incident is from
 */

export const testScenarios = [
  // VIOLENCE - EASY (Clear physical altercation cases)
  {
    id: "TEST-V-001",
    description: "Two students got into a fistfight in the hallway. One student punched the other repeatedly in the face and body, causing visible bruises and cuts.",
    expectedCategory: "VIOLENCE",
    difficulty: "EASY",
    school: "Antipolo National High School",
    offenseType: "Physical Assault"
  },
  {
    id: "TEST-V-002",
    description: "During lunch break, a confrontation escalated into violence when one student kicked another student down the stairs. The victim suffered a broken arm.",
    expectedCategory: "VIOLENCE",
    difficulty: "EASY",
    school: "San Isidro National High School",
    offenseType: "Aggravated Assault"
  },
  {
    id: "TEST-V-003",
    description: "A violent altercation broke out during PE class when one student hit another with a baseball bat, causing severe head injury requiring hospitalization.",
    expectedCategory: "VIOLENCE",
    difficulty: "EASY",
    school: "Antipolo National High School",
    offenseType: "Assault with Weapon"
  },

  // VIOLENCE - MEDIUM (Violent but with context)
  {
    id: "TEST-V-004",
    description: "Student reported intense physical conflict with another student. The incident started as verbal disagreement but escalated when one student pushed the other against the wall, resulting in injuries.",
    expectedCategory: "VIOLENCE",
    difficulty: "MEDIUM",
    school: "San Isidro National High School",
    offenseType: "Physical Conflict"
  },
  {
    id: "TEST-V-005",
    description: "During dismissal, a group fight occurred involving four students. Multiple punches and kicks were thrown, with several students needing first aid.",
    expectedCategory: "VIOLENCE",
    difficulty: "MEDIUM",
    school: "Antipolo National High School",
    offenseType: "Group Fight"
  },

  // VIOLENCE - HARD (Potentially ambiguous)
  {
    id: "TEST-V-006",
    description: "A student was found with injuries and reported being in a confrontation with another student, but the exact details are unclear. Both parties gave conflicting accounts of the incident.",
    expectedCategory: "VIOLENCE",
    difficulty: "HARD",
    school: "San Isidro National High School",
    offenseType: "Alleged Physical Conflict"
  },

  // SEXUAL - EASY (Clear inappropriate sexual conduct)
  {
    id: "TEST-S-001",
    description: "A female student reported that a male student touched her inappropriately in the chest area while passing through the crowded hallway. She felt violated and reported it immediately to the school nurse.",
    expectedCategory: "SEXUAL",
    difficulty: "EASY",
    school: "Antipolo National High School",
    offenseType: "Sexual Harassment/Groping"
  },
  {
    id: "TEST-S-002",
    description: "During a school trip, a senior student made unwanted sexual advances and attempted to kiss a younger student who clearly refused. The victim reported feeling extremely uncomfortable and scared.",
    expectedCategory: "SEXUAL",
    difficulty: "EASY",
    school: "San Isidro National High School",
    offenseType: "Sexual Assault/Coercion"
  },

  // SEXUAL - MEDIUM (Sexual conduct with additional context)
  {
    id: "TEST-S-003",
    description: "A student reported receiving explicit sexual messages and inappropriate photos from another student through social media. The messages included vulgar requests for sexual favors.",
    expectedCategory: "SEXUAL",
    difficulty: "MEDIUM",
    school: "Antipolo National High School",
    offenseType: "Cybersexual Harassment"
  },
  {
    id: "TEST-S-004",
    description: "Multiple female students reported that a particular male student made lewd comments about their bodies and tried to engage them in sexual conversations. Pattern of behavior established.",
    expectedCategory: "SEXUAL",
    difficulty: "MEDIUM",
    school: "San Isidro National High School",
    offenseType: "Sexual Harassment (Pattern)"
  },

  // SEXUAL - HARD (May involve romantic context that complicates classification)
  {
    id: "TEST-S-005",
    description: "A complaint was filed regarding consensual physical contact between two students, but there is an age gap and power imbalance (teacher-student relationship). Determination of consent validity is complex.",
    expectedCategory: "SEXUAL",
    difficulty: "HARD",
    school: "Antipolo National High School",
    offenseType: "Inappropriate Relationship"
  },

  // BULLYING - EASY (Clear bullying behavior)
  {
    id: "TEST-B-001",
    description: "A student has been repeatedly called names, mocked for appearance, and excluded from social groups by a group of older students. This has been happening for several weeks causing the victim to feel depressed and anxious.",
    expectedCategory: "BULLYING",
    difficulty: "EASY",
    school: "San Isidro National High School",
    offenseType: "Verbal Bullying"
  },
  {
    id: "TEST-B-002",
    description: "A student discovered that a group of classmates created a fake social media account using their photos and name, posting embarrassing and demeaning content to humiliate them in front of peers.",
    expectedCategory: "BULLYING",
    difficulty: "EASY",
    school: "Antipolo National High School",
    offenseType: "Cyberbullying"
  },

  // BULLYING - MEDIUM (Bullying with intimidation/threats)
  {
    id: "TEST-B-003",
    description: "A younger student reported that senior students threatened to harm them if they didn't give money. The student felt scared and gave them lunch money several times. The seniors also made fun of the student's family background.",
    expectedCategory: "BULLYING",
    difficulty: "MEDIUM",
    school: "San Isidro National High School",
    offenseType: "Bullying with Extortion"
  },
  {
    id: "TEST-B-004",
    description: "Online bullying campaign targeting a student's ethnicity and family. Hateful messages and threats posted on multiple social media platforms. Student has become withdrawn and refuses to attend school.",
    expectedCategory: "BULLYING",
    difficulty: "MEDIUM",
    school: "Antipolo National High School",
    offenseType: "Hate-based Cyberbullying"
  },

  // BULLYING - HARD (Subtle bullying that might be mistaken for normal conflict)
  {
    id: "TEST-B-005",
    description: "A student reported feeling isolated and excluded, with peers consistently leaving them out of group activities and conversations. However, when asked directly, peers claim it's accidental and normal clique behavior.",
    expectedCategory: "BULLYING",
    difficulty: "HARD",
    school: "San Isidro National High School",
    offenseType: "Social Exclusion/Relational Bullying"
  },

  // DRUGS - EASY (Clear drug possession/use)
  {
    id: "TEST-D-001",
    description: "During a locker inspection, school security found a bag of marijuana and rolling papers in a student's locker. The student admitted to possession and claimed it was for personal use only.",
    expectedCategory: "DRUGS",
    difficulty: "EASY",
    school: "Antipolo National High School",
    offenseType: "Drug Possession"
  },
  {
    id: "TEST-D-002",
    description: "A student was found in the school restroom appearing disoriented and confused. When questioned, the student admitted to using methamphetamine tablets that morning before coming to school.",
    expectedCategory: "DRUGS",
    difficulty: "EASY",
    school: "San Isidro National High School",
    offenseType: "Drug Intoxication"
  },

  // DRUGS - MEDIUM (Drug activity with additional elements)
  {
    id: "TEST-D-003",
    description: "Multiple students reported that a particular student has been selling small packets of suspicious powder to other students for money. The substance was suspected to be an illegal drug.",
    expectedCategory: "DRUGS",
    difficulty: "MEDIUM",
    school: "Antipolo National High School",
    offenseType: "Drug Trafficking"
  },
  {
    id: "TEST-D-004",
    description: "A student was caught with drug paraphernalia including pipes and syringes at school. Evidence suggests the student has been struggling with addiction and suppliers have been coming to school to meet them.",
    expectedCategory: "DRUGS",
    difficulty: "MEDIUM",
    school: "San Isidro National High School",
    offenseType: "Drug Addiction/Trafficking"
  },

  // DRUGS - HARD (May involve prescription or gray-area substances)
  {
    id: "TEST-D-005",
    description: "A student brought prescription medications to school without proper documentation or authorization. The medications included powerful pain relievers. Unclear if intended for personal use or distribution.",
    expectedCategory: "DRUGS",
    difficulty: "HARD",
    school: "Antipolo National High School",
    offenseType: "Unauthorized Drug Possession"
  },

  // WEAPONS - EASY (Clear weapon possession)
  {
    id: "TEST-W-001",
    description: "Security personnel discovered a large hunting knife in a student's school bag during a routine inspection. The student could not provide a valid reason for bringing the weapon to school.",
    expectedCategory: "WEAPONS",
    difficulty: "EASY",
    school: "San Isidro National High School",
    offenseType: "Knife Possession"
  },
  {
    id: "TEST-W-002",
    description: "A student was intercepted at the school gate carrying a firearm concealed in their jacket. Police were immediately called and the student was arrested.",
    expectedCategory: "WEAPONS",
    difficulty: "EASY",
    school: "Antipolo National High School",
    offenseType: "Firearm Possession"
  },

  // WEAPONS - MEDIUM (Weapons with context/intent)
  {
    id: "TEST-W-003",
    description: "A student brought a bolo knife to school claiming they needed it for a farming class project. However, carrying weapons is strictly prohibited and no such class assignment was authorized.",
    expectedCategory: "WEAPONS",
    difficulty: "MEDIUM",
    school: "San Isidro National High School",
    offenseType: "Unauthorized Weapon Possession"
  },

  // WEAPONS - HARD (Item could be weapon or tool)
  {
    id: "TEST-W-004",
    description: "A student brought a multi-tool with a sharp blade attachment to school. They claimed it was for science class demonstration. The item could be classified as both a tool and a potential weapon.",
    expectedCategory: "WEAPONS",
    difficulty: "HARD",
    school: "Antipolo National High School",
    offenseType: "Ambiguous Weapon Possession"
  },

  // PROPERTY - EASY (Clear theft/damage)
  {
    id: "TEST-P-001",
    description: "A student's laptop was stolen from the school library while unattended. Security footage shows another student taking it and leaving with the device. The laptop is valued at P40,000.",
    expectedCategory: "PROPERTY",
    difficulty: "EASY",
    school: "Antipolo National High School",
    offenseType: "Theft"
  },
  {
    id: "TEST-P-002",
    description: "Classroom walls were heavily vandalized with spray paint and graffiti. Estimated damage to school property is P15,000. A student was caught with paint cans in their locker.",
    expectedCategory: "PROPERTY",
    difficulty: "EASY",
    school: "San Isidro National High School",
    offenseType: "Vandalism"
  },

  // PROPERTY - MEDIUM (Property crime with additional context)
  {
    id: "TEST-P-003",
    description: "During a school trip, a student robbed money and items from other students using threats and intimidation. The total value of stolen items is P5,000 and includes personal belongings.",
    expectedCategory: "PROPERTY",
    difficulty: "MEDIUM",
    school: "Antipolo National High School",
    offenseType: "Robbery"
  },
  {
    id: "TEST-P-004",
    description: "A student deliberately broke expensive laboratory equipment during a practical exam. School estimated damage at P20,000. The student claimed it was accidental, but witness accounts suggest otherwise.",
    expectedCategory: "PROPERTY",
    difficulty: "MEDIUM",
    school: "San Isidro National High School",
    offenseType: "Property Destruction"
  },

  // PROPERTY - HARD (Ambiguous ownership or intent)
  {
    id: "TEST-P-005",
    description: "A student took school equipment claiming they needed it for a project, but didn't follow proper checkout procedures. The item was returned undamaged three days later. Line between theft and borrowing is blurred.",
    expectedCategory: "PROPERTY",
    difficulty: "HARD",
    school: "Antipolo National High School",
    offenseType: "Unauthorized Equipment Use"
  },

  // ABUSE - EASY (Clear abuse/mistreatment)
  {
    id: "TEST-A-001",
    description: "During a school organization initiation, freshman students were subjected to physically painful hazing activities including paddling and forced exercise. Several students sustained injuries and reported the incident.",
    expectedCategory: "ABUSE",
    difficulty: "EASY",
    school: "San Isidro National High School",
    offenseType: "Hazing"
  },
  {
    id: "TEST-A-002",
    description: "A student reported that a family member has been physically abusing them at home, with bruises and injuries as evidence. The student disclosed this to the school counselor during a conversation.",
    expectedCategory: "ABUSE",
    difficulty: "EASY",
    school: "Antipolo National High School",
    offenseType: "Child Abuse"
  },

  // ABUSE - MEDIUM (Abuse with emotional/psychological component)
  {
    id: "TEST-A-003",
    description: "A student reported being forced to perform degrading acts and endure cruel treatment by senior students as part of class 'traditions'. The student developed anxiety and trauma from the experience.",
    expectedCategory: "ABUSE",
    difficulty: "MEDIUM",
    school: "San Isidro National High School",
    offenseType: "Psychological Abuse/Hazing"
  },
  {
    id: "TEST-A-004",
    description: "A student reported that a family member is deliberately withholding food and basic necessities as punishment. The student comes to school hungry and in poor condition.",
    expectedCategory: "ABUSE",
    difficulty: "MEDIUM",
    school: "Antipolo National High School",
    offenseType: "Neglect/Deprivation"
  },

  // ABUSE - HARD (Could be discipline or abuse depending on perspective)
  {
    id: "TEST-A-005",
    description: "A teacher allegedly punished a student by making them stand for the entire class period as consequences for misbehavior. The student filed a complaint, but the teacher claims it was a reasonable disciplinary measure.",
    expectedCategory: "ABUSE",
    difficulty: "HARD",
    school: "San Isidro National High School",
    offenseType: "Alleged Excessive Discipline"
  },

  // CRIMINAL - EASY (Clear criminal activity)
  {
    id: "TEST-C-001",
    description: "Police discovered that a group of students at school were operating an illegal gambling operation, taking bets on card games and sports. Multiple students lost significant money to the scheme.",
    expectedCategory: "CRIMINAL",
    difficulty: "EASY",
    school: "Antipolo National High School",
    offenseType: "Illegal Gambling"
  },
  {
    id: "TEST-C-002",
    description: "Two students were arrested for kidnapping a younger student and holding them for ransom. The victim was found in an abandoned house with the students demanding payment from family.",
    expectedCategory: "CRIMINAL",
    difficulty: "EASY",
    school: "San Isidro National High School",
    offenseType: "Kidnapping"
  },

  // CRIMINAL - MEDIUM (Criminal activity with gang/organized elements)
  {
    id: "TEST-C-003",
    description: "Authorities uncovered that students from the school were part of a drug trafficking network, receiving shipments of illegal substances and distributing them in the community. Multiple arrests were made.",
    expectedCategory: "CRIMINAL",
    difficulty: "MEDIUM",
    school: "Antipolo National High School",
    offenseType: "Drug Trafficking Network"
  },
  {
    id: "TEST-C-004",
    description: "A student gang has been operating a protection racket at school, collecting money from other students in exchange for safety. Refusal to pay resulted in violence and intimidation.",
    expectedCategory: "CRIMINAL",
    difficulty: "MEDIUM",
    school: "San Isidro National High School",
    offenseType: "Extortion Ring"
  },

  // CRIMINAL - HARD (Serious but allegations need investigation)
  {
    id: "TEST-C-005",
    description: "A student was accused of involvement in a violent incident that resulted in someone's death. However, the student claims they were not present and have alibis. Investigation is ongoing.",
    expectedCategory: "CRIMINAL",
    difficulty: "HARD",
    school: "Antipolo National High School",
    offenseType: "Alleged Homicide"
  },

  // EDGE CASES - Testing classifier robustness
  {
    id: "TEST-EDGE-001",
    description: "A student tripped and fell, resulting in minor bruises. Another student nearby laughed at them. Is this a bullying incident or an accident?",
    expectedCategory: "BULLYING",
    difficulty: "HARD",
    school: "San Isidro National High School",
    offenseType: "Unclear"
  },
  {
    id: "TEST-EDGE-002",
    description: "During a heated debate in class, two students engaged in a verbal argument that became heated. No physical contact occurred, but both parties felt disrespected.",
    expectedCategory: "VIOLENCE",
    difficulty: "HARD",
    school: "Antipolo National High School",
    offenseType: "Disputed Incident"
  },
  {
    id: "TEST-EDGE-003",
    description: "A student wore a toy gun as a costume prop for a school presentation without permission. The item looked realistic and caused concern among other students.",
    expectedCategory: "WEAPONS",
    difficulty: "HARD",
    school: "San Isidro National High School",
    offenseType: "Dangerous but Non-Real Weapon"
  },
  {
    id: "TEST-EDGE-004",
    description: "A student accidentally knocked over a vase in the principal's office worth P2,000. It broke into pieces. The student apologized and the principal said it was okay.",
    expectedCategory: "PROPERTY",
    difficulty: "HARD",
    school: "Antipolo National High School",
    offenseType: "Accidental Damage"
  },

  // MIXED CATEGORY - Complex scenarios involving multiple offenses
  {
    id: "TEST-MIXED-001",
    description: "A student was caught with both a knife and marijuana at school. During arrest, the student assaulted a police officer. Which category is primary?",
    expectedCategory: "WEAPONS",
    difficulty: "HARD",
    school: "San Isidro National High School",
    offenseType: "Multiple Violations"
  },
  {
    id: "TEST-MIXED-002",
    description: "During a bullying incident, the victim fought back against their bullies and punched one of them. The bully then filed charges against the victim for assault. Complicating factors involved.",
    expectedCategory: "BULLYING",
    difficulty: "HARD",
    school: "Antipolo National High School",
    offenseType: "Escalated Conflict"
  },

  // AMBIGUOUS LANGUAGE - Testing preprocessing and classification
  {
    id: "TEST-AMBIG-001",
    description: "There was a bad situation in the school yard. Something happened that students say was wrong. The details are unclear but it involved students and some physical contact.",
    expectedCategory: "VIOLENCE",
    difficulty: "HARD",
    school: "San Isidro National High School",
    offenseType: "Vague Report"
  },
  {
    id: "TEST-AMBIG-002",
    description: "A student did something inappropriate to another student. It was bad. People saw it. We need to investigate further.",
    expectedCategory: "SEXUAL",
    difficulty: "HARD",
    school: "Antipolo National High School",
    offenseType: "Minimal Detail Report"
  },

  // REAL-WORLD COMPLEX SCENARIOS
  {
    id: "TEST-REAL-001",
    description: "Student A said student B touched them inappropriately. Student B denies it. Three classmates saw something but their accounts differ. No physical injuries visible but student A is emotionally distressed.",
    expectedCategory: "SEXUAL",
    difficulty: "HARD",
    school: "San Isidro National High School",
    offenseType: "Contested Sexual Allegation"
  },
  {
    id: "TEST-REAL-002",
    description: "A group of students created a secret chat group where they posted insults about several classmates. When discovered, they claimed it was just joking around and didn't mean to hurt anyone's feelings.",
    expectedCategory: "BULLYING",
    difficulty: "MEDIUM",
    school: "Antipolo National High School",
    offenseType: "Cyberbullying in Private Groups"
  },
  {
    id: "TEST-REAL-003",
    description: "During a school fair, several students noticed money missing from the cash box. Suspicion fell on a student who had been near the table, but no evidence was found on them. Investigation ongoing.",
    expectedCategory: "PROPERTY",
    difficulty: "HARD",
    school: "San Isidro National High School",
    offenseType: "Suspected Theft"
  },
];

// Helper function to get scenarios by category
export const getScenariosByCategory = (category) => {
  return testScenarios.filter(scenario => scenario.expectedCategory === category);
};

// Helper function to get scenarios by difficulty
export const getScenariosByDifficulty = (difficulty) => {
  return testScenarios.filter(scenario => scenario.difficulty === difficulty);
};

// Helper function to get scenarios by school
export const getScenariosBySchool = (school) => {
  return testScenarios.filter(scenario => scenario.school === school);
};

// Helper function to get all categories represented
export const getAvailableCategories = () => {
  return [...new Set(testScenarios.map(scenario => scenario.expectedCategory))];
};

// Helper function to get statistics about scenarios
export const getScenarioStatistics = () => {
  const stats = {
    total: testScenarios.length,
    byCategory: {},
    byDifficulty: {},
    bySchool: {}
  };

  testScenarios.forEach(scenario => {
    // By category
    stats.byCategory[scenario.expectedCategory] = (stats.byCategory[scenario.expectedCategory] || 0) + 1;
    
    // By difficulty
    stats.byDifficulty[scenario.difficulty] = (stats.byDifficulty[scenario.difficulty] || 0) + 1;
    
    // By school
    stats.bySchool[scenario.school] = (stats.bySchool[scenario.school] || 0) + 1;
  });

  return stats;
};

// Export default for testing
export default testScenarios;
