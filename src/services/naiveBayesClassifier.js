/**
 * Naive Bayes Classifier for Report Classification
 * Classifies reports into offense categories based on text features
 * 
 * Enhanced with NY State Education Department incident definitions for richer keyword matching
 */

import { OFFENSE_CATEGORIES } from "../data/offenseCategories";
import { getAdditionalKeywordsByCategory } from "../data/nyStateIncidentDefinitions";

/**
 * Tokenize and preprocess text
 * @param {string} text - Text to tokenize
 * @returns {string[]} Array of tokens
 */
export const tokenizeText = (text) => {
  if (!text) return [];
  
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, "") // Remove special characters
    .split(/\s+/) // Split by whitespace
    .filter(token => token.length > 2); // Filter short tokens
};

/**
 * Calculate word frequencies in a document
 * @param {string[]} tokens - Array of tokens
 * @returns {Object} Object with word frequencies
 */
export const calculateWordFrequencies = (tokens) => {
  const frequencies = {};
  
  tokens.forEach(token => {
    frequencies[token] = (frequencies[token] || 0) + 1;
  });
  
  return frequencies;
};

/**
 * Naive Bayes Classifier class
 * Learns from training data and classifies new reports
 */
export class NaiveBayesOffenseClassifier {
  constructor() {
    this.categoryVocabulary = {};
    this.categoryDocCount = {};
    this.categoryWordFreq = {};
    this.totalDocs = 0;
    this.allWords = new Set();
    this.isInitialized = false;
    
    // Initialize with predefined keywords for each offense category
    this.initializeWithKeywords();
  }

  /**
   * Initialize classifier with predefined keywords for each category
   * This provides immediate functionality without training data
   * Includes keywords from NY State Education Department incident definitions
   */
  initializeWithKeywords() {
    const keywords = {
      VIOLENCE: [
        // Original keywords
        "fight", "hit", "punch", "kick", "assault", "violence", "aggressive",
        "attack", "hurt", "injury", "physical", "harm", "beat", "struck",
        "violent", "altercation", "combat", "clash", "brawl", "scuffle",
        // NY State incident definition keywords
        "death", "fatal", "homicide", "murder", "killed", "fatality", "deceased",
        "serious injury", "hospitalization", "severe injury", "fracture", "broken bones",
        "internal bleeding", "concussion", "stitches", "black eye", "welts", "abrasions",
        "bruises", "cuts", "swelling", "reckless", "grave risk", "endangerment", "choking",
        "throwing", "risk of death", "shoving", "pushing", "kicking", "striking", "scuffling",
        // Filipino/Tagalog keywords
        "suntok", "tadyak", "bugbog", "saksak", "pananakit", "sinaktan", "nasaktan",
        "away", "pag-aaway", "sugatan", "nasugatan", "pasa", "bukol", "dugo", "pagpatay"
      ],
      SEXUAL: [
        // Original keywords
        "sexual", "harassment", "assault", "abuse", "rape", "inappropriate",
        "touch", "unwanted", "molest", "grope", "coerce", "advance",
        "lewd", "indecent", "obscene", "explicit", "fondled",
        // NY State incident definition keywords
        "forcible", "sexual intercourse", "sodomy", "oral sex", "anal sex", "forced",
        "coercion", "non-consensual", "groping", "touching private parts", "inappropriate contact",
        "unwanted touching", "indecent exposure", "inappropriate comments", "sexual remarks",
        "aggravated sexual contact",
        // Filipino/Tagalog keywords
        "panggagahasa", "ginahasa", "panggagahasa", "pagmomolestiya", "molestiya",
        "paghipo", "hinipuan", "pambabastos", "kahalayan", "malaswa", "pagpapakita"
      ],
      BULLYING: [
        // Original keywords
        "bully", "bullying", "bullied", "tease", "mock", "insult", "humiliate",
        "embarrass", "threat", "intimidate", "cyberbully", "online",
        "harass", "demeaning", "degrading", "name", "call", "target",
        // NY State incident definition keywords
        "intimidation", "harassment", "menacing", "stalking", "threatening", "fear",
        "slurs", "epithets", "exclusion", "mockery", "name-calling",
        // Filipino/Tagalog keywords
        "pang-aasar", "pangungutya", "panlalait", "pananakot", "pananakot", "pang-iinsulto",
        "panghahamak", "pambubully", "bullying online", "pambabastos"
      ],
      DRUGS: [
        // Original keywords
        "drug", "marijuana", "cocaine", "methamphetamine", "substance",
        "controlled", "illegal", "possess", "sell", "distribute",
        "traffick", "dealer", "addict", "addiction", "abuse", "high",
        // NY State incident definition keywords
        "cannabis", "crack", "heroin", "amphetamine", "possession", "trafficking", "dealing",
        "substance abuse", "controlled substance", "under the influence", "intoxicated",
        "alcohol", "beer", "wine", "liquor", "drinking", "liquor possession",
        // Filipino/Tagalog keywords
        "droga", "shabu", "marijuana", "bawal na gamot", "nagdroga", "nagbebenta",
        "nagdadala", "bisyo", "naka-droga", "alak", "lasing", "inom", "pag-inom"
      ],
      WEAPONS: [
        // Original keywords
        "weapon", "gun", "knife", "blade", "firearm", "ammunition",
        "explosive", "bomb", "dangerous", "armed", "carry", "possession",
        "metal", "sharp", "lethal",
        // NY State incident definition keywords
        "rifle", "pistol", "handgun", "silencer", "stun gun", "switchblade",
        "gravity knife", "dagger", "stiletto", "dirk", "razor", "box cutter",
        "metal knuckles", "utility knife", "billy club", "blackjack", "bludgeon",
        "martial arts weapon", "kung fu star", "ninja star", "explosive device",
        "biological threat", "chemical threat", "bomb threat", "imitation gun",
        "deadly weapon", "dangerous instrument",
        // Filipino/Tagalog keywords
        "baril", "patay", "kutsilyo", "balisong", "granada", "bomba",
        "sandata", "armas", "bala", "patama", "taga", "sundang"
      ],
      PROPERTY: [
        // Original keywords
        "theft", "steal", "robbery", "rob", "stolen", "destroy",
        "damaged", "vandalism", "vandalize", "damage", "arson", "fire",
        "property", "belongings", "defaced", "spray", "graffiti",
        // NY State incident definition keywords
        "larceny", "taking property", "forcible stealing", "stealing with threat",
        "unlawful taking", "shoplifting", "arson", "intentional fire", "burning",
        "deliberately set fire", "criminal mischief", "property damage",
        "destruction of property", "defacing", "breaking", "burglary",
        "breaking and entering", "unlawful entry", "breaking in",
        // Filipino/Tagalog keywords
        "nakaw", "nagnakaw", "pagnanakaw", "nanakaw", "sinira", "pinsala",
        "panununog", "sunog", "pagsira", "pinasok", "pagnanakaw sa gamit"
      ],
      ABUSE: [
        // Original keywords
        "abuse", "neglect", "hazing", "initiation", "mistreat", "cruelty",
        "cruel", "maltreat", "hazed", "humiliation", "deprivation",
        "exploitation", "degradation", "torture",
        // NY State incident definition keywords
        "child abuse", "kidnapping", "abduction", "abducted", "taken forcibly",
        "restrained", "held against will", "hazing activities", "physical punishment",
        // Filipino/Tagalog keywords
        "pang-aabuso", "pagpapahirap", "pangmamaltrato", "pagnanakaw ng bata",
        "kinidnap", "pagdukot", "dukot", "pamamahiya", "pangingikil"
      ],
      CRIMINAL: [
        // Original keywords
        "criminal", "crime", "organized", "gang", "kidnap", "abduct",
        "murder", "homicide", "trafficking", "human", "gambling",
        "organized", "mafia", "cartel",
        // NY State incident definition keywords
        "riot", "mob", "group violence", "tumultuous", "mass disturbance",
        "false alarm", "fake alarm", "hoax", "disruptive", "disruption",
        "misbehavior", "misconduct", "insubordination", "kidnapping",
        "gang-related", "drug trafficking", "organized crime",
        // Filipino/Tagalog keywords
        "krimen", "kriminal", "gang", "sindikato", "patayan", "pagdukot",
        "sugal", "pagsusugal", "riot", "kaguluhan", "kaguluhan", "pananakot"
      ]
    };

    // Train the classifier with predefined keywords
    Object.entries(keywords).forEach(([category, words]) => {
      this.categoryDocCount[category] = words.length;
      this.categoryWordFreq[category] = {};
      
      words.forEach(word => {
        this.allWords.add(word);
        this.categoryWordFreq[category][word] = 
          (this.categoryWordFreq[category][word] || 0) + 1;
      });
    });

    // Enhance with NY State incident definition keywords
    try {
      ["VIOLENCE", "SEXUAL", "BULLYING", "DRUGS", "WEAPONS", "PROPERTY", "ABUSE", "CRIMINAL"].forEach(category => {
        const nyStateKeywords = getAdditionalKeywordsByCategory(category);
        
        if (!this.categoryWordFreq[category]) {
          this.categoryWordFreq[category] = {};
        }
        if (!this.categoryDocCount[category]) {
          this.categoryDocCount[category] = 0;
        }
        
        nyStateKeywords.forEach(word => {
          if (!this.allWords.has(word)) {
            this.allWords.add(word);
            this.categoryWordFreq[category][word] = 
              (this.categoryWordFreq[category][word] || 0) + 1;
          }
        });
      });
    } catch (error) {
      // NY State definitions optional enhancement
      console.debug("NY State definitions not loaded, using base keywords");
    }

    this.totalDocs = Object.values(this.categoryDocCount).reduce((a, b) => a + b, 0);
    this.isInitialized = true;
  }

  /**
   * Train the classifier with labeled data
   * @param {Array<{text: string, category: string}>} trainingData - Training samples
   */
  train(trainingData) {
    this.categoryDocCount = {};
    this.categoryWordFreq = {};
    this.allWords = new Set();

    // Initialize category counters
    Object.keys(OFFENSE_CATEGORIES).forEach(category => {
      this.categoryDocCount[category] = 0;
      this.categoryWordFreq[category] = {};
    });

    // Process training data
    trainingData.forEach(({ text, category }) => {
      const tokens = tokenizeText(text);
      const frequencies = calculateWordFrequencies(tokens);

      this.categoryDocCount[category] = (this.categoryDocCount[category] || 0) + 1;

      Object.entries(frequencies).forEach(([word, freq]) => {
        this.allWords.add(word);
        if (!this.categoryWordFreq[category]) {
          this.categoryWordFreq[category] = {};
        }
        this.categoryWordFreq[category][word] = 
          (this.categoryWordFreq[category][word] || 0) + freq;
      });
    });

    this.totalDocs = trainingData.length;
    this.isInitialized = true;
  }

  /**
   * Calculate probability with Laplace smoothing
   * @param {string} word - Word to calculate probability for
   * @param {string} category - Category
   * @returns {number} Probability
   */
  calculateWordProbability(word, category) {
    const wordCount = this.categoryWordFreq[category]?.[word] || 0;
    const categoryWordCount = Object.values(this.categoryWordFreq[category] || {})
      .reduce((a, b) => a + b, 0);
    
    // Laplace smoothing (add-one smoothing)
    return (wordCount + 1) / (categoryWordCount + this.allWords.size);
  }

  /**
   * Calculate category probability
   * @param {string} category - Category
   * @returns {number} Probability
   */
  calculateCategoryProbability(category) {
    return (this.categoryDocCount[category] || 0) / this.totalDocs;
  }

  /**
   * Classify a report
   * @param {Object} report - Report object with text, description, and offenseType
   * @returns {Object} Classification result with probabilities
   */
  classify(report) {
    if (!this.isInitialized) {
      return this.getDefaultClassification(report);
    }

    const text = `${report.description || ""} ${report.offenseType || ""}`.toLowerCase();
    const tokens = tokenizeText(text);

    if (tokens.length === 0) {
      return this.getDefaultClassification(report);
    }

    const scores = {};
    let maxScore = -Infinity;
    let bestCategory = null;

    // Calculate score for each category
    Object.keys(OFFENSE_CATEGORIES).forEach(category => {
      let score = Math.log(this.calculateCategoryProbability(category));

      // Sum log probabilities (to avoid underflow)
      tokens.forEach(token => {
        const wordProb = this.calculateWordProbability(token, category);
        score += Math.log(wordProb);
      });

      scores[category] = score;

      if (score > maxScore) {
        maxScore = score;
        bestCategory = category;
      }
    });

    // Normalize scores to probabilities
    const maxScoreForExp = Math.max(...Object.values(scores));
    const expScores = {};
    let sumExp = 0;

    Object.entries(scores).forEach(([category, score]) => {
      expScores[category] = Math.exp(score - maxScoreForExp);
      sumExp += expScores[category];
    });

    const probabilities = {};
    Object.entries(expScores).forEach(([category, expScore]) => {
      probabilities[category] = (expScore / sumExp) * 100;
    });

    return {
      predictedCategory: bestCategory,
      confidence: probabilities[bestCategory],
      probabilities: probabilities,
      tokens: tokens
    };
  }

  /**
   * Get default classification based on offense type
   * @param {Object} report - Report object
   * @returns {Object} Default classification
   */
  getDefaultClassification(report) {
    if (report.offenseCategory) {
      return {
        predictedCategory: report.offenseCategory,
        confidence: 100,
        probabilities: { [report.offenseCategory]: 100 },
        tokens: []
      };
    }

    // If no offense category, return equal probabilities
    const defaultProb = 100 / Object.keys(OFFENSE_CATEGORIES).length;
    const probabilities = {};
    Object.keys(OFFENSE_CATEGORIES).forEach(category => {
      probabilities[category] = defaultProb;
    });

    return {
      predictedCategory: null,
      confidence: defaultProb,
      probabilities: probabilities,
      tokens: []
    };
  }

  /**
   * Get top N categories by probability
   * @param {Object} report - Report object
   * @param {number} n - Number of top categories
   * @returns {Array} Top categories with probabilities
   */
  classifyTopN(report, n = 3) {
    const result = this.classify(report);
    
    const topCategories = Object.entries(result.probabilities)
      .sort(([, probA], [, probB]) => probB - probA)
      .slice(0, n)
      .map(([category, probability]) => ({
        category,
        probability: parseFloat(probability.toFixed(2))
      }));

    return {
      report,
      topPredictions: topCategories,
      primaryPrediction: topCategories[0]
    };
  }

  /**
   * Batch classify multiple reports
   * @param {Array} reports - Array of reports
   * @returns {Array} Classification results
   */
  batchClassify(reports) {
    return reports.map(report => this.classify(report));
  }

  /**
   * Get classifier statistics
   * @returns {Object} Statistics about the classifier
   */
  getStatistics() {
    return {
      isInitialized: this.isInitialized,
      totalDocs: this.totalDocs,
      vocabularySize: this.allWords.size,
      categories: Object.keys(this.categoryDocCount),
      categoryDocCounts: this.categoryDocCount,
      totalDocuments: Object.values(this.categoryDocCount).reduce((a, b) => a + b, 0)
    };
  }
}

// Export singleton instance
export const offenseClassifier = new NaiveBayesOffenseClassifier();
