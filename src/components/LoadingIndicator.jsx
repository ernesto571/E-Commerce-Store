import React from "react";
import "../css/LoadingIndicator.css";

function LoadingIndicator() {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>Loading...</p>
    </div>
  );
}

export default LoadingIndicator;
