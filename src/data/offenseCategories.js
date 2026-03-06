// Offense categories for DepEd Antipolo City Legal Counselor
// Based on DepEd Child Protection Policy and Student Discipline Guidelines
// All offenses listed here are SERIOUS/GRAVE offenses handled by Legal Counselor

export const OFFENSE_CATEGORIES = {
  VIOLENCE: [
    "Physical Violence/Assault",
    "Serious Physical Injury",
    "Armed Violence",
    "Fighting/Brawling",
    "Gang-related Violence",
  ],
  SEXUAL: [
    "Sexual Harassment",
    "Sexual Assault/Abuse",
    "Rape/Sexual Violence",
  ],
  BULLYING: [
    "Bullying (Repeated/Severe)",
    "Cyberbullying (Severe)",
    "Threats and Intimidation",
    "Extortion",
  ],
  DRUGS: [
    "Drug-related Offenses (Possession)",
    "Drug Trafficking",
  ],
  WEAPONS: [
    "Possession of Weapons",
  ],
  PROPERTY: [
    "Theft/Robbery",
    "Destruction of Property",
    "Vandalism (Major)",
    "Arson",
  ],
  ABUSE: [
    "Child Abuse Cases",
    "Hazing",
  ],
  CRIMINAL: [
    "Organized Criminal Activity",
    "Kidnapping/Abduction",
    "Murder/Homicide Attempt",
    "Human Trafficking",
    "Gambling",
  ],
};

// Flatten all offenses into a single array
export const ALL_OFFENSES = Object.values(OFFENSE_CATEGORIES).flat();

// Get category for a specific offense
export const getOffenseCategory = (offense) => {
  for (const [category, offenses] of Object.entries(OFFENSE_CATEGORIES)) {
    if (offenses.includes(offense)) {
      return category;
    }
  }
  return "OTHER";
};

// Get display name for category
export const getCategoryDisplayName = (category) => {
  const names = {
    VIOLENCE: "Violence & Physical Harm",
    SEXUAL: "Sexual Offenses",
    BULLYING: "Bullying & Intimidation",
    DRUGS: "Drug-Related",
    WEAPONS: "Weapons Possession",
    PROPERTY: "Property Crimes",
    ABUSE: "Abuse & Hazing",
    CRIMINAL: "Criminal Activity",
    OTHER: "Other Offenses",
  };
  return names[category] || category;
};

// Case statuses specific to Legal Counselor
export const CASE_STATUSES = {
  NEW: "New",
  UNDER_INVESTIGATION: "Under Investigation",
  HEARING_SCHEDULED: "Hearing Scheduled",
  PENDING_RESOLUTION: "Pending Resolution",
  REFERRED_EXTERNAL: "Referred to External Authorities",
  CASE_CLOSED: "Case Closed",
};
