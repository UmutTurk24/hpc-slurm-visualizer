import React from 'react';
import { ParseError } from '../types';

interface ErrorDisplayProps {
  errors: ParseError[];
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ errors }) => {
  if (errors.length === 0) {
    return null;
  }

  const displayErrors = errors.slice(0, 10); // Show first 10 errors
  const hasMore = errors.length > 10;

  return (
    <div className="error-display">
      <div className="error-header">
        <h3>Parse Errors ({errors.length} total)</h3>
        <p className="error-subtitle">
          {hasMore && `Showing first 10 of ${errors.length} errors`}
        </p>
      </div>
      <div className="error-list">
        {displayErrors.map((error, index) => (
          <div key={index} className="error-item">
            <span className="error-line">Line {error.lineNumber}:</span>
            <span className="error-message">{error.message}</span>
            <code className="error-code">{error.line}</code>
          </div>
        ))}
        {hasMore && (
          <div className="error-more">
            ... and {errors.length - 10} more errors
          </div>
        )}
      </div>
    </div>
  );
};

