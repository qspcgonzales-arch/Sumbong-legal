/**
 * React hook for using the Naive Bayes Classifier
 * Provides classification functionality within React components
 */

import { useState, useCallback, useMemo } from "react";
import { offenseClassifier } from "./naiveBayesClassifier";

/**
 * Hook to use the Naive Bayes classifier
 * @returns {Object} Classifier utilities and state
 */
export const useOffenseClassifier = () => {
  const [classificationResults, setClassificationResults] = useState({});
  const [isClassifying, setIsClassifying] = useState(false);

  /**
   * Classify a single report
   */
  const classifyReport = useCallback((report) => {
    try {
      setIsClassifying(true);
      const result = offenseClassifier.classify(report);
      setClassificationResults(prev => ({
        ...prev,
        [report.id]: result
      }));
      return result;
    } catch (error) {
      console.error("Classification error:", error);
      return null;
    } finally {
      setIsClassifying(false);
    }
  }, []);

  /**
   * Classify multiple reports
   */
  const classifyReports = useCallback((reports) => {
    try {
      setIsClassifying(true);
      const results = {};
      
      reports.forEach(report => {
        results[report.id] = offenseClassifier.classify(report);
      });
      
      setClassificationResults(results);
      return results;
    } catch (error) {
      console.error("Batch classification error:", error);
      return {};
    } finally {
      setIsClassifying(false);
    }
  }, []);

  /**
   * Get top N predictions for a report
   */
  const getTopPredictions = useCallback((report, n = 3) => {
    return offenseClassifier.classifyTopN(report, n);
  }, []);

  /**
   * Get classification result for a report
   */
  const getClassificationResult = useCallback((reportId) => {
    return classificationResults[reportId] || null;
  }, [classificationResults]);

  /**
   * Get statistics about the classifier
   */
  const classifierStats = useMemo(() => {
    return offenseClassifier.getStatistics();
  }, []);

  return {
    classifyReport,
    classifyReports,
    getTopPredictions,
    getClassificationResult,
    classificationResults,
    isClassifying,
    classifierStats
  };
};

/**
 * Hook for managing classifier training
 */
export const useClassifierTraining = () => {
  const [trainingStatus, setTrainingStatus] = useState("idle");
  const [trainingProgress, setTrainingProgress] = useState(0);

  const train = useCallback((trainingData) => {
    try {
      setTrainingStatus("training");
      setTrainingProgress(0);

      // Simulate training progress
      const chunkSize = Math.max(1, Math.floor(trainingData.length / 10));
      let processed = 0;

      trainingData.forEach((sample, index) => {
        if ((index + 1) % chunkSize === 0) {
          processed += chunkSize;
          setTrainingProgress(Math.min(90, (processed / trainingData.length) * 100));
        }
      });

      offenseClassifier.train(trainingData);
      setTrainingProgress(100);
      setTrainingStatus("completed");

      return { success: true, message: "Training completed successfully" };
    } catch (error) {
      setTrainingStatus("error");
      console.error("Training error:", error);
      return { success: false, error: error.message };
    }
  }, []);

  return {
    train,
    trainingStatus,
    trainingProgress
  };
};
