/**
 * EXAMPLES - Naive Bayes Classifier Usage
 * 
 * This file demonstrates various ways to use the Naive Bayes classifier
 * in different scenarios within the Sumbong Legal application.
 */

// ============================================================================
// EXAMPLE 1: Basic Classification in a React Component
// ============================================================================

import React, { useState } from "react";
import { useOffenseClassifier } from "../services/useClassifier";

export function BasicClassificationExample() {
  const [report, setReport] = useState(null);
  const { classifyReport, classificationResults } = useOffenseClassifier();

  const sampleReport = {
    id: "LC-20251001",
    description: "Student was found with marijuana in school bag during random inspection",
    offenseType: "Drug-related Offenses (Possession)",
    offenseCategory: "DRUGS"
  };

  const handleClassify = () => {
    setReport(sampleReport);
    classifyReport(sampleReport);
  };

  const result = report ? classificationResults[report.id] : null;

  return (
    <div>
      <button onClick={handleClassify}>Classify Sample Report</button>
      {result && (
        <div>
          <h3>Classification Results</h3>
          <p>Predicted Category: {result.predictedCategory}</p>
          <p>Confidence: {result.confidence.toFixed(2)}%</p>
          <p>Tokens Extracted: {result.tokens.join(", ")}</p>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// EXAMPLE 2: Batch Classification with Multiple Reports
// ============================================================================

export function BatchClassificationExample() {
  const [results, setResults] = useState([]);
  const { classifyReports } = useOffenseClassifier();

  const sampleReports = [
    {
      id: "LC-20251001",
      description: "Two students engaged in physical altercation near gymnasium",
      offenseType: "Fighting/Brawling",
      offenseCategory: "VIOLENCE"
    },
    {
      id: "LC-20251002",
      description: "Severe cyberbullying case reported involving group chat harassment",
      offenseType: "Cyberbullying (Severe)",
      offenseCategory: "BULLYING"
    },
    {
      id: "LC-20251003",
      description: "Student involved in theft of school equipment from laboratory",
      offenseType: "Theft/Robbery",
      offenseCategory: "PROPERTY"
    }
  ];

  const handleBatchClassify = () => {
    const classResults = classifyReports(sampleReports);
    
    // Convert to array for easier display
    const resultsArray = sampleReports.map(report => ({
      id: report.id,
      ...classResults[report.id]
    }));
    
    setResults(resultsArray);
  };

  return (
    <div>
      <button onClick={handleBatchClassify}>Classify Multiple Reports</button>
      {results.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Case ID</th>
              <th>Predicted Category</th>
              <th>Confidence</th>
            </tr>
          </thead>
          <tbody>
            {results.map(result => (
              <tr key={result.id}>
                <td>{result.id}</td>
                <td>{result.predictedCategory}</td>
                <td>{result.confidence.toFixed(2)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

// ============================================================================
// EXAMPLE 3: Display Top N Predictions
// ============================================================================

export function TopPredictionsExample() {
  const [topPredictions, setTopPredictions] = useState(null);
  const { getTopPredictions } = useOffenseClassifier();

  const ambiguousReport = {
    id: "LC-20251004",
    description: "Group of students arguing and pushing each other",
    offenseType: "Physical Violence/Assault",
    offenseCategory: "VIOLENCE"
  };

  const handleGetTopPredictions = () => {
    const predictions = getTopPredictions(ambiguousReport, 3);
    setTopPredictions(predictions);
  };

  return (
    <div>
      <button onClick={handleGetTopPredictions}>Get Top 3 Predictions</button>
      {topPredictions && (
        <div>
          <h3>Top Predictions for Report</h3>
          <p><strong>Primary Prediction:</strong> {topPredictions.primaryPrediction.category} ({topPredictions.primaryPrediction.probability}%)</p>
          <ol>
            {topPredictions.topPredictions.map((pred, idx) => (
              <li key={idx}>
                {pred.category}: {pred.probability}%
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// EXAMPLE 4: Training the Classifier with Custom Data
// ============================================================================

export function TrainingExample() {
  const { train } = useClassifierTraining();
  const [status, setStatus] = useState("");

  // Historical labeled data from past cases
  const trainingData = [
    // Violence cases
    { text: "Student punched another in the face during lunch", category: "VIOLENCE" },
    { text: "Physical altercation in the hallway resulted in injuries", category: "VIOLENCE" },
    { text: "Armed student brought knife to school", category: "VIOLENCE" },
    
    // Bullying cases
    { text: "Persistent mocking and humiliation of student", category: "BULLYING" },
    { text: "Group threatening and intimidating peer", category: "BULLYING" },
    { text: "Online harassment through social media", category: "BULLYING" },
    
    // Drug cases
    { text: "Substance found in student locker during inspection", category: "DRUGS" },
    { text: "Student under influence during school hours", category: "DRUGS" },
    { text: "Drugs distributed to other students", category: "DRUGS" },
    
    // Property cases
    { text: "School property vandalized with spray paint", category: "PROPERTY" },
    { text: "Desk destroyed in classroom", category: "PROPERTY" },
    { text: "Theft of mobile phone from another student", category: "PROPERTY" },
    
    // Abuse cases
    { text: "Evidence of physical abuse and neglect", category: "ABUSE" },
    { text: "Hazing incident during initiation", category: "ABUSE" },
    
    // Sexual cases
    { text: "Unwanted touching and inappropriate contact", category: "SEXUAL" },
    { text: "Sexual harassment through messages", category: "SEXUAL" },
    
    // Weapons cases
    { text: "Firearm discovered in student bag", category: "WEAPONS" },
    { text: "Blade weapon confiscated from student", category: "WEAPONS" },
    
    // Criminal cases
    { text: "Student involved in organized gang activity", category: "CRIMINAL" },
    { text: "Kidnapping attempt during school event", category: "CRIMINAL" }
  ];

  const handleTrain = () => {
    setStatus("Training in progress...");
    const result = train(trainingData);
    if (result.success) {
      setStatus("✓ Training completed successfully! Classifier is now improved.");
    } else {
      setStatus(`✗ Training failed: ${result.error}`);
    }
  };

  return (
    <div>
      <button onClick={handleTrain}>Train Classifier with Historical Data</button>
      {status && <p>{status}</p>}
      <p>This trains the classifier with {trainingData.length} labeled examples.</p>
    </div>
  );
}

// ============================================================================
// EXAMPLE 5: Using Classifier Directly (Without React Hook)
// ============================================================================

import { offenseClassifier } from "../services/naiveBayesClassifier";

export function DirectClassifierExample() {
  const classifyMultipleAndAnalyze = () => {
    const reports = [
      {
        id: "R1",
        description: "Students engaged in fighting with injuries",
        offenseType: "Fighting/Brawling",
        offenseCategory: "VIOLENCE"
      },
      {
        id: "R2",
        description: "Report of name calling and mockery",
        offenseType: "Bullying (Repeated/Severe)",
        offenseCategory: "BULLYING"
      }
    ];

    // Batch classify
    const results = offenseClassifier.batchClassify(reports);

    // Analyze results
    results.forEach((result, idx) => {
      console.log(`\nReport ${idx + 1}:`);
      console.log(`Predicted: ${result.predictedCategory}`);
      console.log(`Confidence: ${result.confidence.toFixed(2)}%`);
      console.log(`Top 3 Probabilities:`);
      
      Object.entries(result.probabilities)
        .sort(([, probA], [, probB]) => probB - probA)
        .slice(0, 3)
        .forEach(([category, prob]) => {
          console.log(`  - ${category}: ${prob.toFixed(2)}%`);
        });
    });

    // Get statistics
    const stats = offenseClassifier.getStatistics();
    console.log("\nClassifier Statistics:");
    console.log(`Vocabulary Size: ${stats.vocabularySize}`);
    console.log(`Total Documents: ${stats.totalDocuments}`);
  };

  return (
    <div>
      <button onClick={classifyMultipleAndAnalyze}>
        Classify and Analyze (Check Console)
      </button>
    </div>
  );
}

// ============================================================================
// EXAMPLE 6: Real-world Reports Page Integration
// ============================================================================

export function ReportsPageIntegration() {
  // This is how the Reports page uses the classifier
  
  import { useOffenseClassifier } from "../services/useClassifier";
  import ClassificationResults from "../components/ClassificationResults";

  function ReportsPage() {
    const { classifyReport, classifyReports, classificationResults } = useOffenseClassifier();
    const [classificationMode, setClassificationMode] = useState(false);
    const [records, setRecords] = useState([]); // Array of report records

    // Auto-classify when mode is enabled
    useEffect(() => {
      if (classificationMode && records.length > 0) {
        classifyReports(records);
      }
    }, [classificationMode, records, classifyReports]);

    return (
      <div>
        {/* Toggle button */}
        <button 
          className={classificationMode ? 'active' : ''}
          onClick={() => setClassificationMode(!classificationMode)}
        >
          🤖 ML Classification {classificationMode ? '✓' : ''}
        </button>

        {/* Display report with classification */}
        {selectedRecord && (
          <div className="report-modal">
            <div className="report-details">
              {/* ... report information ... */}
            </div>
            
            {/* Show classification if available */}
            {classificationResults[selectedRecord.id] && (
              <ClassificationResults 
                classification={classificationResults[selectedRecord.id]}
                report={selectedRecord}
              />
            )}
          </div>
        )}
      </div>
    );
  }

  return <ReportsPage />;
}

// ============================================================================
// EXAMPLE 7: Confidence-Based Actions
// ============================================================================

export function ConfidenceBasedActionsExample() {
  const { classifyReport, classificationResults } = useOffenseClassifier();

  const handleClassifyWithAction = (report) => {
    classifyReport(report);
    const result = classificationResults[report.id];

    if (!result) return;

    // Take different actions based on confidence
    if (result.confidence >= 80) {
      // High confidence - auto-process
      console.log("High confidence - proceeding with automatic processing");
      processReportAutomatically(report, result);
    } else if (result.confidence >= 60) {
      // Medium confidence - flag for review
      console.log("Medium confidence - flagging for legal counselor review");
      flagForReview(report, result);
    } else {
      // Low confidence - require manual review
      console.log("Low confidence - requiring manual classification");
      requireManualReview(report, result);
    }
  };

  const processReportAutomatically = (report, result) => {
    // Automatic processing logic
  };

  const flagForReview = (report, result) => {
    // Add to review queue
  };

  const requireManualReview = (report, result) => {
    // Escalate to legal counselor
  };

  return <div>Confidence-based processing example</div>;
}

// ============================================================================
// EXAMPLE 8: Monitoring Classification Accuracy
// ============================================================================

export function AccuracyMonitoringExample() {
  const { classifyReports } = useOffenseClassifier();

  const monitorAccuracy = (reports) => {
    const results = classifyReports(reports);
    
    // Compare predictions to actual categories
    let correct = 0;
    let total = 0;

    reports.forEach(report => {
      const result = results[report.id];
      total++;
      
      if (result.predictedCategory === report.offenseCategory) {
        correct++;
      } else {
        console.warn(
          `Mismatch on ${report.id}: Predicted ${result.predictedCategory}, ` +
          `Actual ${report.offenseCategory}, Confidence ${result.confidence.toFixed(2)}%`
        );
      }
    });

    const accuracy = ((correct / total) * 100).toFixed(2);
    console.log(`Overall Accuracy: ${accuracy}%`);

    return {
      correct,
      total,
      accuracy: parseFloat(accuracy)
    };
  };

  return <div>Accuracy monitoring example</div>;
}

// ============================================================================
// USAGE NOTES
// ============================================================================

/*
 * QUICK REFERENCE
 * 
 * 1. Basic Classification
 *    const { classifyReport } = useOffenseClassifier();
 *    classifyReport(report);
 * 
 * 2. Batch Classification
 *    const { classifyReports } = useOffenseClassifier();
 *    const results = classifyReports([report1, report2, ...]);
 * 
 * 3. Get Top Predictions
 *    const { getTopPredictions } = useOffenseClassifier();
 *    const top3 = getTopPredictions(report, 3);
 * 
 * 4. Training
 *    const { train } = useClassifierTraining();
 *    train(trainingData);
 * 
 * 5. Display Results
 *    <ClassificationResults classification={result} report={report} />
 * 
 * CONFIDENCE SCORE INTERPRETATION
 * - 80-100%: High confidence (auto-process)
 * - 60-80%: Medium confidence (review)
 * - 40-60%: Low confidence (manual review)
 * - 0-40%: Very low confidence (escalate)
 */
