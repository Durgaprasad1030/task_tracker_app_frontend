import React from "react";
import "./Insights.css";

const Insights = ({ insights }) => {
  if (!insights) return <div className="insights-panel">Loading insights...</div>;

  const { summary, byPriority, byStatus, totalTasks } = insights;

  // progress calculation
  const totalPriority = byPriority.high + byPriority.medium + byPriority.low || 1;
  const percentHigh = (byPriority.high / totalPriority) * 100;
  const percentMedium = (byPriority.medium / totalPriority) * 100;
  const percentLow = (byPriority.low / totalPriority) * 100;

  return (
    <div className="insights-panel">
      <h3 className="insights-title">💡 Smart Insights</h3>

      <div className="insights-summary-box">
        <p>{summary}</p>
      </div>

      <div className="insights-cards">
        <div className="insight-card gradient-card red-card">
          <h4>🔥 Priority Overview</h4>
          <div className="progress-bar">
            <div className="progress-segment high" style={{ width: `${percentHigh}%` }}></div>
            <div className="progress-segment medium" style={{ width: `${percentMedium}%` }}></div>
            <div className="progress-segment low" style={{ width: `${percentLow}%` }}></div>
          </div>
          <ul>
            <li><span>High</span><span>{byPriority.high}</span></li>
            <li><span>Medium</span><span>{byPriority.medium}</span></li>
            <li><span>Low</span><span>{byPriority.low}</span></li>
          </ul>
        </div>

        <div className="insight-card gradient-card blue-card">
          <h4>⚙️ Task Status</h4>
          <ul>
            <li><span>Open</span><span>{byStatus.open}</span></li>
            <li><span>In Progress</span><span>{byStatus.inProgress}</span></li>
            <li><span>Completed</span><span>{byStatus.completed}</span></li>
          </ul>
        </div>

        <div className="insight-card gradient-card purple-card summary-card">
          <h4>📈 Total Tasks</h4>
          <div className="summary-value">{totalTasks}</div>
          <p>Total in System</p>
        </div>
      </div>
    </div>
  );
};

export default Insights;
