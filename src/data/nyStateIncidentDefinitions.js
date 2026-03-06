/**
 * NY State Education Department Incident Definitions & Keywords
 * Used as additional reference for classifying offense reports
 * Maps 20 official incident types to your 8 offense categories
 */

export const NYSED_INCIDENT_TYPES = {
  // VIOLENCE CATEGORY
  HOMICIDE: {
    category: "VIOLENCE",
    name: "Homicide",
    definition: "Any conduct which results in the death of another person, with or without a weapon.",
    keywords: ["death", "fatal", "homicide", "murder", "killed", "fatality", "deceased"]
  },
  ASSAULT_SERIOUS: {
    category: "VIOLENCE",
    name: "Assault with Serious Physical Injury",
    definition: "Intentionally or recklessly causing serious physical injury requiring hospitalization or emergency room treatment",
    keywords: ["serious injury", "hospitalization", "severe injury", "fracture", "broken bones", "internal bleeding", "concussion", "stitches required"]
  },
  ASSAULT_PHYSICAL: {
    category: "VIOLENCE",
    name: "Assault with Physical Injury",
    definition: "Intentionally or recklessly causing physical injury (not serious) to another person",
    keywords: ["black eye", "welts", "abrasions", "bruises", "cuts", "swelling", "physical injury", "pain"]
  },
  RECKLESS_ENDANGERMENT: {
    category: "VIOLENCE",
    name: "Reckless Endangerment",
    definition: "Subjecting individuals to danger by recklessly engaging in conduct that creates grave risk of death or serious injury",
    keywords: ["reckless", "grave risk", "endangerment", "choking", "throwing objects", "risk of death"]
  },
  MINOR_ALTERCATION: {
    category: "VIOLENCE",
    name: "Minor Altercations",
    definition: "Involving physical contact with no physical injury (fighting without injury)",
    keywords: ["fight", "altercation", "scuffle", "shoving", "pushing", "kicking", "striking", "no injury"]
  },

  // SEXUAL CATEGORY
  SEXUAL_FORCIBLE: {
    category: "SEXUAL",
    name: "Forcible Sex Offenses",
    definition: "Involving forcible compulsion and sexual intercourse, oral conduct, anal conduct or aggravated sexual contact",
    keywords: ["rape", "sexual assault", "forcible", "sexual intercourse", "sodomy", "oral sex", "anal sex", "forced", "coercion", "non-consensual"]
  },
  SEXUAL_OTHER: {
    category: "SEXUAL",
    name: "Other Sex Offenses",
    definition: "Inappropriate sexual contact but no forcible compulsion or consensual with age/disability issues",
    keywords: ["groping", "touching private parts", "inappropriate contact", "sexual harassment", "unwanted touching", "indecent exposure", "inappropriate comments", "sexual remarks"]
  },

  // BULLYING CATEGORY
  INTIMIDATION_HARASSMENT: {
    category: "BULLYING",
    name: "Intimidation, Harassment, Menacing, or Bullying",
    definition: "Threatening, stalking, or verbal/physical conduct that threatens harm, including intimidation through epithets/slurs",
    keywords: ["bullying", "harassment", "intimidation", "threat", "stalking", "menacing", "name-calling", "mockery", "cyberbullying", "exclusion", "fear", "slurs", "insults"]
  },

  // DRUGS CATEGORY
  DRUG_USE: {
    category: "DRUGS",
    name: "Drug Use, Possession, or Sale",
    definition: "Illegally using, possessing or being under influence of controlled substance or marijuana; selling or distributing",
    keywords: ["drug", "marijuana", "cocaine", "methamphetamine", "possession", "trafficking", "dealing", "substance abuse", "controlled substance", "cannabis", "crack", "heroin", "amphetamine"]
  },
  ALCOHOL_USE: {
    category: "DRUGS",
    name: "Alcohol Use, Possession, or Sale",
    definition: "Illegally using or possessing alcohol on school property; illegally selling or distributing",
    keywords: ["alcohol", "beer", "wine", "liquor", "intoxicated", "drinking", "possession of alcohol"]
  },

  // WEAPONS CATEGORY
  WEAPONS_POSSESSION: {
    category: "WEAPONS",
    name: "Weapons Possession",
    definition: "Possession of firearm, knife, explosive, or other dangerous instrument (except authorized school activities)",
    keywords: ["firearm", "gun", "rifle", "pistol", "handgun", "knife", "switchblade", "bomb", "explosive", "blade", "weapon", "dangerous instrument", "ammunition", "metal knuckles", "martial arts weapon", "stun gun"]
  },
  WEAPONS_CONFISCATED: {
    category: "WEAPONS",
    name: "Weapons Confiscated at Security Checks",
    definition: "Weapons detected and confiscated at building entrance security screening",
    keywords: ["confiscated", "security screening", "metal detector", "weapon found", "building entrance"]
  },
  BOMB_THREAT: {
    category: "WEAPONS",
    name: "Bomb Threat",
    definition: "Telephoned, written, verbal or electronic message that a bomb or explosive has been or will be placed on school property",
    keywords: ["bomb", "bomb threat", "explosive threat", "explosion", "explosive device", "biological threat", "chemical threat"]
  },

  // PROPERTY CATEGORY
  ROBBERY: {
    category: "PROPERTY",
    name: "Robbery",
    definition: "Forcible stealing of property from a person by using or threatening immediate physical force",
    keywords: ["robbery", "forcible stealing", "stealing with threat", "taking property by force"]
  },
  THEFT: {
    category: "PROPERTY",
    name: "Larceny or Other Theft Offenses",
    definition: "Unlawful taking and carrying away of personal property with intent to deprive owner permanently",
    keywords: ["theft", "stealing", "larceny", "stolen", "shoplifting", "taking property", "missing item"]
  },
  ARSON: {
    category: "PROPERTY",
    name: "Arson",
    definition: "Deliberately starting a fire with intent to damage or destroy property",
    keywords: ["arson", "fire", "intentional fire", "burning", "deliberately set fire"]
  },
  CRIMINAL_MISCHIEF: {
    category: "PROPERTY",
    name: "Criminal Mischief",
    definition: "Intentional or reckless damaging of property of school or another person including vandalism",
    keywords: ["vandalism", "graffiti", "property damage", "destruction of property", "defacing", "breaking", "damaging"]
  },
  BURGLARY: {
    category: "PROPERTY",
    name: "Burglary",
    definition: "Entering or remaining unlawfully on school property with intent to commit a crime",
    keywords: ["burglary", "breaking and entering", "unlawful entry", "breaking in"]
  },

  // ABUSE CATEGORY (Additional keywords for existing ABUSE category)
  KIDNAPPING: {
    category: "ABUSE",
    name: "Kidnapping",
    definition: "To abduct a person so as to restrain with intent to prevent liberation",
    keywords: ["kidnapping", "abduction", "abducted", "taken forcibly", "restrained", "held against will"]
  },

  // CRIMINAL CATEGORY
  RIOT: {
    category: "CRIMINAL",
    name: "Riot",
    definition: "Four or more persons simultaneously engaging in tumultuous and violent conduct",
    keywords: ["riot", "mob", "group violence", "tumultuous", "mass disturbance"]
  },
  FALSE_ALARM: {
    category: "CRIMINAL",
    name: "False Alarm",
    definition: "Causing fire alarm or disaster alarm to be activated by falsely reporting or activating",
    keywords: ["false alarm", "fake alarm", "pulling alarm", "false report", "hoax"]
  },

  // OTHER DISRUPTIVE
  OTHER_DISRUPTIVE: {
    category: "CRIMINAL",
    name: "Other Disruptive Incidents",
    definition: "Other incidents involving disruption of educational process that result in disciplinary action",
    keywords: ["disruptive", "disruption", "misbehavior", "misconduct", "insubordination"]
  }
};

/**
 * Get additional keywords for a category to enhance classification
 */
export const getAdditionalKeywordsByCategory = (category) => {
  const keywords = [];
  
  Object.values(NYSED_INCIDENT_TYPES).forEach(incident => {
    if (incident.category === category) {
      keywords.push(...incident.keywords);
    }
  });
  
  return [...new Set(keywords)]; // Remove duplicates
};

/**
 * Get all NY State incident definitions
 */
export const getAllNYSEDIncidents = () => {
  return Object.values(NYSED_INCIDENT_TYPES);
};

/**
 * Get incident by name
 */
export const getIncidentByName = (name) => {
  return Object.values(NYSED_INCIDENT_TYPES).find(
    incident => incident.name.toLowerCase() === name.toLowerCase()
  );
};

/**
 * Get all incidents for a category
 */
export const getIncidentsByCategory = (category) => {
  return Object.values(NYSED_INCIDENT_TYPES).filter(
    incident => incident.category === category
  );
};

/**
 * Reference mapping - how NY State 20 categories map to your 8 categories
 */
export const NYSED_TO_SUMBONG_MAPPING = {
  "VIOLENCE": ["Homicide", "Assault with Serious Physical Injury", "Assault with Physical Injury", "Reckless Endangerment", "Minor Altercations"],
  "SEXUAL": ["Forcible Sex Offenses", "Other Sex Offenses"],
  "BULLYING": ["Intimidation, Harassment, Menacing, or Bullying"],
  "DRUGS": ["Drug Use, Possession, or Sale", "Alcohol Use, Possession, or Sale"],
  "WEAPONS": ["Weapons Possession", "Weapons Confiscated at Security Checks", "Bomb Threat"],
  "PROPERTY": ["Robbery", "Larceny or Other Theft Offenses", "Arson", "Criminal Mischief", "Burglary"],
  "ABUSE": ["Kidnapping"],
  "CRIMINAL": ["Riot", "False Alarm", "Other Disruptive Incidents"]
};

/**
 * Export reference data for documentation
 */
export default {
  NYSED_INCIDENT_TYPES,
  NYSED_TO_SUMBONG_MAPPING,
  getAdditionalKeywordsByCategory,
  getAllNYSEDIncidents,
  getIncidentByName,
  getIncidentsByCategory
};
