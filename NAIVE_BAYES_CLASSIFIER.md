# Naive Bayes Classifier Implementation for Report Classification

## Overview

A machine learning-based implementation of the Naive Bayes algorithm for classifying student offense reports into predefined categories. This system analyzes report descriptions and automatically predicts the most likely offense category with confidence scores.

## Features

### Core Functionality
- **Text Classification**: Analyzes report descriptions and offense types to predict offense categories
- **Probability Scoring**: Provides confidence scores and top predictions for each report
- **Multiple Categories**: Supports 8 offense categories: Violence, Sexual, Bullying, Drugs, Weapons, Property, Abuse, and Criminal
- **Laplace Smoothing**: Implements add-one smoothing to handle unknown words gracefully
- **Predefined Keywords**: Pre-trained with domain-specific keywords for immediate functionality

### Advanced Features
- **Batch Classification**: Classify multiple reports simultaneously
- **Top-N Predictions**: Get top predictions ranked by probability
- **Classifier Statistics**: View vocabulary size, training data counts, and category distribution
- **React Integration**: Hooks for easy component integration
- **Visual Results**: Beautiful UI components to display classification results

## Files

### Core Services
1. **`src/services/naiveBayesClassifier.js`**
   - Main classifier implementation
   - `NaiveBayesOffenseClassifier` class
   - Text tokenization and preprocessing
   - Probability calculations with Laplace smoothing
   - Singleton instance: `offenseClassifier`

2. **`src/services/useClassifier.js`**
   - React hooks for classifier integration
   - `useOffenseClassifier()`: Main hook for classification in components
   - `useClassifierTraining()`: Hook for training the classifier

### Components
3. **`src/components/ClassificationResults.jsx`**
   - React component for displaying classification results
   - Shows primary prediction with confidence meter
   - Displays top 3 predictions with probabilities
   - Shows extracted keywords/tokens
   - Expandable details with all probabilities

4. **`src/components/ClassificationResults.css`**
   - Styling for classification results component
   - Responsive design for mobile and desktop
   - Color-coded confidence indicators

### Integration
5. **`src/pages/Reports.jsx`** (Modified)
   - Integrated classifier into Reports page
   - Added classification toggle button
   - Displays results in report view modal
   - Auto-classifies all reports when enabled

## Architecture

### Naive Bayes Algorithm

The classifier uses the Naive Bayes algorithm with the following approach:

```
P(Category | Document) = P(Document | Category) × P(Category) / P(Document)
```

For text classification:
```
P(Category | Words) ∝ P(Category) × ∏ P(Word | Category)
```

#### Key Components:

1. **Tokenization**: Converts text to lowercase, removes special characters, splits into words
2. **Feature Extraction**: Counts word frequencies in each document
3. **Probability Calculation**: 
   - P(Category) = Number of docs in category / Total documents
   - P(Word | Category) = (Word count + 1) / (Total words in category + Vocabulary size)
   - Uses log probabilities to prevent numerical underflow

4. **Classification**: Selects category with highest posterior probability

### Laplace Smoothing

Implements add-one smoothing to handle unseen words:
```
P(word | category) = (count(word, category) + 1) / (count(words, category) + vocabulary_size)
```

This prevents zero probabilities for words not seen during training.

## API Reference

### NaiveBayesOffenseClassifier

#### Constructor
```javascript
const classifier = new NaiveBayesOffenseClassifier()
```

#### Methods

##### `initializeWithKeywords()`
Pre-initializes classifier with domain-specific keywords for each category.

##### `train(trainingData)`
Trains the classifier with labeled data.

**Parameters:**
- `trainingData: Array<{text: string, category: string}>`

**Example:**
```javascript
const trainingData = [
  { text: "Student punched another student", category: "VIOLENCE" },
  { text: "Harassment incident reported", category: "BULLYING" }
];
classifier.train(trainingData);
```

##### `classify(report)`
Classifies a single report.

**Parameters:**
- `report: {description: string, offenseType: string, offenseCategory: string, id: string}`

**Returns:**
```javascript
{
  predictedCategory: "VIOLENCE",
  confidence: 87.5,
  probabilities: {
    VIOLENCE: 87.5,
    BULLYING: 8.2,
    SEXUAL: 2.1,
    // ...
  },
  tokens: ["violence", "physical", "assault"]
}
```

##### `classifyTopN(report, n = 3)`
Gets top N predictions for a report.

**Parameters:**
- `report: Object` - Report to classify
- `n: number` - Number of top predictions (default: 3)

**Returns:**
```javascript
{
  report: {...},
  topPredictions: [
    { category: "VIOLENCE", probability: 87.5 },
    { category: "BULLYING", probability: 8.2 },
    { category: "SEXUAL", probability: 2.1 }
  ],
  primaryPrediction: { category: "VIOLENCE", probability: 87.5 }
}
```

##### `batchClassify(reports)`
Classifies multiple reports.

**Parameters:**
- `reports: Array<Object>` - Array of report objects

**Returns:**
```javascript
Array<{
  predictedCategory: string,
  confidence: number,
  probabilities: Object,
  tokens: Array<string>
}>
```

##### `getStatistics()`
Returns classifier statistics.

**Returns:**
```javascript
{
  isInitialized: true,
  totalDocs: 50,
  vocabularySize: 250,
  categories: ["VIOLENCE", "BULLYING", ...],
  categoryDocCounts: {...},
  totalDocuments: 50
}
```

### React Hooks

#### useOffenseClassifier()

```javascript
const { 
  classifyReport,      // (report) => result
  classifyReports,     // (reports) => results object
  getTopPredictions,   // (report, n) => topPredictions
  getClassificationResult, // (reportId) => result
  classificationResults,   // Current results state
  isClassifying,           // Loading state
  classifierStats          // Statistics
} = useOffenseClassifier();
```

**Example:**
```javascript
function MyComponent() {
  const { classifyReport, classificationResults } = useOffenseClassifier();
  
  const handleClassify = (report) => {
    classifyReport(report);
  };
  
  return (
    <div>
      <button onClick={() => handleClassify(myReport)}>Classify</button>
      {classificationResults[myReport.id] && (
        <div>{classificationResults[myReport.id].confidence}%</div>
      )}
    </div>
  );
}
```

#### useClassifierTraining()

```javascript
const {
  train,              // (trainingData) => result
  trainingStatus,     // "idle" | "training" | "completed" | "error"
  trainingProgress    // 0-100
} = useClassifierTraining();
```

**Example:**
```javascript
function TrainingComponent() {
  const { train, trainingStatus, trainingProgress } = useClassifierTraining();
  
  const handleTrain = () => {
    const data = fetchTrainingData();
    train(data);
  };
  
  return (
    <div>
      <button onClick={handleTrain}>Train Classifier</button>
      <progress value={trainingProgress} max="100" />
      <p>Status: {trainingStatus}</p>
    </div>
  );
}
```

## Usage Examples

### Basic Classification
```javascript
import { offenseClassifier } from "./services/naiveBayesClassifier";

const report = {
  id: "LC-20251001",
  description: "Student involved in physical altercation with another student",
  offenseType: "Physical Violence/Assault",
  offenseCategory: "VIOLENCE"
};

const result = offenseClassifier.classify(report);
console.log(result);
// Output:
// {
//   predictedCategory: "VIOLENCE",
//   confidence: 94.2,
//   probabilities: {...},
//   tokens: ["student", "physical", "altercation", ...]
// }
```

### Batch Classification
```javascript
const reports = [report1, report2, report3, ...];
const results = offenseClassifier.batchClassify(reports);
```

### In React Component
```javascript
import { useOffenseClassifier } from "./services/useClassifier";

function ReportDetail({ report }) {
  const { classifyReport, classificationResults } = useOffenseClassifier();
  
  useEffect(() => {
    classifyReport(report);
  }, [report, classifyReport]);
  
  const classification = classificationResults[report.id];
  
  return (
    <div>
      {classification && (
        <ClassificationResults 
          classification={classification}
          report={report}
        />
      )}
    </div>
  );
}
```

### Custom Training
```javascript
import { NaiveBayesOffenseClassifier } from "./services/naiveBayesClassifier";

const customClassifier = new NaiveBayesOffenseClassifier();

const trainingData = [
  { text: "Physical fight during class", category: "VIOLENCE" },
  { text: "Student threatened another student", category: "BULLYING" },
  { text: "Found with prohibited substance", category: "DRUGS" },
  // ... more training examples
];

customClassifier.train(trainingData);
const result = customClassifier.classify(newReport);
```

## Classification Categories

### 1. VIOLENCE
Violence-related offenses involving physical harm or threats of harm.
- Physical Violence/Assault
- Serious Physical Injury
- Armed Violence
- Fighting/Brawling
- Gang-related Violence

### 2. SEXUAL
Sexual harassment and abuse offenses.
- Sexual Harassment
- Sexual Assault/Abuse
- Rape/Sexual Violence

### 3. BULLYING
Bullying, intimidation, and extortion.
- Bullying (Repeated/Severe)
- Cyberbullying (Severe)
- Threats and Intimidation
- Extortion

### 4. DRUGS
Drug-related offenses.
- Drug-related Offenses (Possession)
- Drug Trafficking

### 5. WEAPONS
Weapons possession and related offenses.
- Possession of Weapons

### 6. PROPERTY
Property crimes and vandalism.
- Theft/Robbery
- Destruction of Property
- Vandalism (Major)
- Arson

### 7. ABUSE
Abuse, hazing, and exploitation.
- Child Abuse Cases
- Hazing

### 8. CRIMINAL
Organized criminal activity and serious crimes.
- Organized Criminal Activity
- Kidnapping/Abduction
- Murder/Homicide Attempt
- Human Trafficking
- Gambling

## Performance Considerations

### Time Complexity
- **Classification**: O(n × m) where n = words in document, m = vocabulary size
- **Training**: O(d × w) where d = number of documents, w = average words per document
- **Batch Classification**: O(k × n × m) where k = number of reports

### Space Complexity
- **Vocabulary Storage**: O(v) where v = vocabulary size
- **Category Models**: O(c × v) where c = number of categories

### Optimization Tips
1. Cache classification results for unchanged reports
2. Use batch classification for multiple reports
3. Limit vocabulary to most frequent words for large datasets
4. Consider lazy initialization if processing is not immediately needed

## Accuracy and Limitations

### Strengths
- Fast classification for new documents
- Provides probability scores for uncertainty quantification
- Handles unknown words gracefully with Laplace smoothing
- Interpretable results showing contributing features
- Works well with moderate amounts of training data

### Limitations
- Assumes word independence (unrealistic but works in practice)
- Sensitive to class imbalance in training data
- May require fine-tuning for specific domains
- Cannot capture complex linguistic patterns
- Needs sufficient training examples per category

## Improving Classification Accuracy

### Data Preparation
1. **Balanced Training Data**: Ensure each category has sufficient examples
2. **Quality Labels**: Verify training data labels are accurate
3. **Text Preprocessing**: Clean descriptions, remove noise
4. **Domain Keywords**: Identify and emphasize category-specific terms

### Model Tuning
1. **Feature Engineering**: Add relevant terms to keyword lists
2. **Smoothing Parameters**: Adjust Laplace smoothing if needed
3. **Document Frequency**: Filter very rare or very common words
4. **Class Weighting**: Weight categories by importance if needed

### Validation
1. **Cross-validation**: Test on held-out examples
2. **Confusion Matrix**: Identify which categories are confused
3. **F1 Score**: Balance precision and recall
4. **Error Analysis**: Review misclassifications to improve features

## Integration with Backend

### Future Enhancements
1. **Persistent Storage**: Save trained models
2. **Online Learning**: Update models with new labeled data
3. **Advanced NLP**: Integrate libraries like TF.js or transformers
4. **A/B Testing**: Compare different classification approaches
5. **User Feedback**: Learn from corrections by legal counselors

## Security and Privacy

- All classification happens in the browser (no data sent to external servers)
- Models contain only statistical patterns, no raw data retention
- Classification results are local to the user session
- No sensitive information stored in model weights

## Browser Compatibility

- Works in all modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript ES6+ support
- No external dependencies required (except React)

## Future Improvements

1. **Multi-label Classification**: Support multiple categories per report
2. **Confidence Thresholds**: Flag low-confidence predictions
3. **Active Learning**: Suggest reports needing review
4. **Category Suggestions**: Recommend categories during report creation
5. **Pattern Discovery**: Identify trends in offense classifications
6. **Integration with NLP Libraries**: Use advanced text processing
7. **Model Persistence**: Save and load trained models
8. **Performance Analytics**: Track classification accuracy over time
