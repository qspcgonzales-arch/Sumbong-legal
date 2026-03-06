/**
 * Classification Results Component
 * Displays Naive Bayes classification results with visualizations
 */

import React from "react";
import { getCategoryDisplayName } from "../data/offenseCategories";
import "./ClassificationResults.css";

/**
 * Component to display classification results
 */
export const ClassificationResults = ({ classification, report }) => {
  if (!classification) {
    return <div className="classification-placeholder">No classification available</div>;
  }

  const { predictedCategory, confidence, probabilities } = classification;

  // Get top 3 probabilities
  const topProbabilities = Object.entries(probabilities)
    .sort(([, probA], [, probB]) => probB - probA)
    .slice(0, 3);

  const getConfidenceColor = (conf) => {
    if (conf >= 80) return "#4caf50"; // Green
    if (conf >= 60) return "#ff9800"; // Orange
    return "#f44336"; // Red
  };

  return (
    <div className="classification-results">
      <div className="classification-header">
        <h3>Classification Analysis</h3>
      </div>

      {/* Primary Prediction */}
      <div className="primary-prediction">
        <div className="prediction-badge">
          <span className="badge-label">Primary Prediction</span>
          <span 
            className="badge-category"
            style={{ borderLeftColor: getConfidenceColor(confidence) }}
          >
            {getCategoryDisplayName(predictedCategory)}
          </span>
        </div>
        <div className="confidence-meter">
          <div className="confidence-label">
            <span>Confidence: {confidence?.toFixed(1)}%</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ 
                width: `${confidence || 0}%`,
                backgroundColor: getConfidenceColor(confidence)
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Top Predictions Comparison */}
      <div className="top-predictions">
        <h4>Top Predictions</h4>
        <div className="predictions-list">
          {topProbabilities.map(([category, prob], index) => (
            <div key={category} className="prediction-item">
              <div className="prediction-rank">
                <span className="rank-number">#{index + 1}</span>
              </div>
              <div className="prediction-info">
                <span className="prediction-category">
                  {getCategoryDisplayName(category)}
                </span>
                <div className="mini-progress-bar">
                  <div 
                    className="mini-progress-fill"
                    style={{ 
                      width: `${prob}%`,
                      backgroundColor: getConfidenceColor(prob)
                    }}
                  ></div>
                </div>
              </div>
              <div className="prediction-score">
                <span className="score-value">{prob?.toFixed(1)}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Report Analysis Details */}
      <div className="analysis-details">
        <h4>Analysis Details</h4>
        <div className="details-grid">
          <div className="detail-item">
            <span className="detail-label">Reported Offense Type:</span>
            <span className="detail-value">{report?.offenseType || "N/A"}</span>
          </div>
          {classification.tokens && classification.tokens.length > 0 && (
            <div className="detail-item tokens-item">
              <span className="detail-label">Key Terms Found:</span>
              <div className="tokens-list">
                {classification.tokens.slice(0, 5).map((token, idx) => (
                  <span key={idx} className="token-badge">{token}</span>
                ))}
                {classification.tokens.length > 5 && (
                  <span className="token-badge more">+{classification.tokens.length - 5} more</span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* All Probabilities */}
      <details className="all-probabilities">
        <summary>View All Probabilities</summary>
        <div className="probabilities-table">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Probability</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(probabilities)
                .sort(([, probA], [, probB]) => probB - probA)
                .map(([category, prob]) => (
                  <tr key={category}>
                    <td>{getCategoryDisplayName(category)}</td>
                    <td>
                      <div className="inline-progress">
                        <div 
                          className="inline-progress-fill"
                          style={{ 
                            width: `${prob}%`,
                            backgroundColor: getConfidenceColor(prob)
                          }}
                        ></div>
                        <span className="prob-text">{prob?.toFixed(2)}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
};

export default ClassificationResults;
