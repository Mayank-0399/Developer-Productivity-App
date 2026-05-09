import { useEffect, useMemo, useState } from "react";
import MetricCard from "./components/MetricCard";
import SectionCard from "./components/SectionCard";
import {
  fetchDeveloperSummary,
  fetchDevelopers,
  fetchManagerSummary,
  getActiveMonth
} from "./api";

const ACTIVE_MONTH = getActiveMonth();

function formatDays(value) {
  return `${value.toFixed(1)}d`;
}

function formatPercent(value) {
  return `${Math.round(value * 100)}%`;
}

function prettyStatus(status) {
  if (status === "good") return "Good";
  if (status === "watch") return "Watch";
  return "Risk";
}

function App() {
  const [developers, setDevelopers] = useState([]);
  const [selectedDeveloperId, setSelectedDeveloperId] = useState("");
  const [developerSummary, setDeveloperSummary] = useState(null);
  const [managerSummary, setManagerSummary] = useState(null);
  const [view, setView] = useState("ic");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const selectedDeveloper = useMemo(() => {
    return developers.find((developer) => developer.id === selectedDeveloperId);
  }, [developers, selectedDeveloperId]);

  useEffect(() => {
    async function loadInitialData() {
      try {
        setLoading(true);

        const [developerList, teamSummary] = await Promise.all([
          fetchDevelopers(),
          fetchManagerSummary(ACTIVE_MONTH)
        ]);

        setDevelopers(developerList);
        setManagerSummary(teamSummary);

        if (developerList.length > 0) {
          setSelectedDeveloperId(developerList[0].id);
        }
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    loadInitialData();
  }, []);

  useEffect(() => {
    async function loadDeveloperSummary() {
      if (!selectedDeveloperId) return;

      try {
        const summary = await fetchDeveloperSummary(selectedDeveloperId, ACTIVE_MONTH);
        setDeveloperSummary(summary);
      } catch (err) {
        setError(err.message || "Could not load developer summary");
      }
    }

    loadDeveloperSummary();
  }, [selectedDeveloperId]);

  const metricCards = developerSummary
    ? [
        {
          key: "leadTimeDays",
          label: "Lead Time for Changes",
          value: formatDays(developerSummary.metrics.leadTimeDays),
          helper: "PR opened to production deploy"
        },
        {
          key: "cycleTimeDays",
          label: "Cycle Time",
          value: formatDays(developerSummary.metrics.cycleTimeDays),
          helper: "In Progress to Done"
        },
        {
          key: "bugRate",
          label: "Bug Rate",
          value: formatPercent(developerSummary.metrics.bugRate),
          helper: "Escaped bugs / completed issues"
        },
        {
          key: "deploymentFrequency",
          label: "Deployment Frequency",
          value: String(developerSummary.metrics.deploymentFrequency),
          helper: "Successful deployments"
        },
        {
          key: "prThroughput",
          label: "PR Throughput",
          value: String(developerSummary.metrics.prThroughput),
          helper: "Merged PRs"
        }
      ]
    : [];

  if (loading || (view === "ic" && !developerSummary) || (view === "manager" && !managerSummary)) {
    return <div className="state-card">Loading developer productivity insights...</div>;
  }

  if (error) {
    return <div className="state-card state-card--error">{error}</div>;
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Developer Productivity MVP</p>
          <h1>Turn raw delivery metrics into meaningful developer insights</h1>
          <p className="hero__copy">
            Focused IC dashboard with interpretation, risk level, and next-step suggestions.
          </p>
        </div>

        <div className="hero__meta">
          <div className="pill">Period: {ACTIVE_MONTH}</div>
          <div className="pill pill--muted">React + Express</div>
        </div>
      </header>

      <div className="tabs">
        <button
          className={view === "ic" ? "tab tab--active" : "tab"}
          onClick={() => setView("ic")}
        >
          IC View
        </button>

        <button
          className={view === "manager" ? "tab tab--active" : "tab"}
          onClick={() => setView("manager")}
        >
          Manager Summary
        </button>
      </div>

      {view === "ic" ? (
        <>
          <SectionCard title="Developer Profile" subtitle="Inspect one developer at a time">
            <div className="profile-row">
              <div>
                <label className="field-label">Developer</label>
                <select
                  className="select"
                  value={selectedDeveloperId}
                  onChange={(e) => setSelectedDeveloperId(e.target.value)}
                >
                  {developers.map((developer) => (
                    <option key={developer.id} value={developer.id}>
                      {developer.name} — {developer.team}
                    </option>
                  ))}
                </select>
              </div>

              <div className="profile-bio">
                <div className="profile-bio__name">{selectedDeveloper?.name}</div>
                <div className="profile-bio__meta">
                  {selectedDeveloper?.role} · {selectedDeveloper?.team}
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Overall Risk" subtitle="A quick health check for the selected developer">
            <div className="risk-strip">
              <div>
                <div className="risk-strip__label">Risk level</div>
                <div
                  className={`risk-strip__value risk-strip__value--${developerSummary.riskLevel.toLowerCase()}`}
                >
                  {developerSummary.riskLevel}
                </div>
              </div>

              <div>
                <div className="risk-strip__label">Risk score</div>
                <div className="risk-strip__value">{developerSummary.riskScore}/100</div>
              </div>

              <div>
                <div className="risk-strip__label">Insight</div>
                <div className="risk-strip__text">{developerSummary.insight.title}</div>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Current Metrics" subtitle="Five assignment metrics">
            <div className="metrics-grid">
              {metricCards.map((item) => (
                <MetricCard
                  key={item.key}
                  label={item.label}
                  value={item.value}
                  helper={item.helper}
                  status={prettyStatus(developerSummary.metricHealth[item.key])}
                />
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Interpretation" subtitle="What these metrics likely mean">
            <p className="story">{developerSummary.interpretation}</p>
          </SectionCard>

          <SectionCard title="AI-style Insight" subtitle="A concise summary of what stands out">
            <p className="story">{developerSummary.insight.text}</p>
          </SectionCard>

          <SectionCard title="Recommended Next Steps" subtitle="Simple practical improvements">
            <div className="steps-list">
              {developerSummary.nextSteps.map((step) => (
                <div key={step} className="step-item">
                  {step}
                </div>
              ))}
            </div>
          </SectionCard>
        </>
      ) : (
        <>
          <SectionCard title="Manager Summary" subtitle="Team-wide productivity snapshot">
            <div className="risk-strip">
              <div>
                <div className="risk-strip__label">Team risk level</div>
                <div
                  className={`risk-strip__value risk-strip__value--${managerSummary.riskLevel.toLowerCase()}`}
                >
                  {managerSummary.riskLevel}
                </div>
              </div>

              <div>
                <div className="risk-strip__label">Risk score</div>
                <div className="risk-strip__value">{managerSummary.riskScore}/100</div>
              </div>

              <div>
                <div className="risk-strip__label">Insight</div>
                <div className="risk-strip__text">{managerSummary.insight.title}</div>
              </div>
            </div>

            <div className="metrics-grid">
              <MetricCard
                label="Lead Time"
                value={formatDays(managerSummary.teamMetrics.leadTimeDays)}
                status={prettyStatus(managerSummary.teamHealth.leadTimeDays)}
              />

              <MetricCard
                label="Cycle Time"
                value={formatDays(managerSummary.teamMetrics.cycleTimeDays)}
                status={prettyStatus(managerSummary.teamHealth.cycleTimeDays)}
              />

              <MetricCard
                label="Bug Rate"
                value={formatPercent(managerSummary.teamMetrics.bugRate)}
                status={prettyStatus(managerSummary.teamHealth.bugRate)}
              />

              <MetricCard
                label="Deployments"
                value={String(managerSummary.teamMetrics.deploymentFrequency)}
                status={prettyStatus(managerSummary.teamHealth.deploymentFrequency)}
              />

              <MetricCard
                label="PR Throughput"
                value={String(managerSummary.teamMetrics.prThroughput)}
                status={prettyStatus(managerSummary.teamHealth.prThroughput)}
              />
            </div>
          </SectionCard>

          <SectionCard title="Team Focus" subtitle="Primary bottleneck analysis">
            <p className="story">{managerSummary.focus}</p>

            <div className="steps-list">
              {managerSummary.hotspots.map((item) => (
                <div key={item} className="step-item">
                  {item}
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Team Insight" subtitle="Short interpretation of team performance">
            <p className="story">{managerSummary.insight.text}</p>
          </SectionCard>
        </>
      )}
    </div>
  );
}

export default App;