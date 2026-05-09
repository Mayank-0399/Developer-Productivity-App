import { developers, issues, pullRequests, bugs } from "./data.js";

const DEFAULT_MONTH = "2026-04";

function isInMonth(dateString, month) {
  return typeof dateString === "string" && dateString.startsWith(month);
}

function daysBetween(start, end) {
  return (new Date(end).getTime() - new Date(start).getTime()) / (1000 * 60 * 60 * 24);
}

function round1(value) {
  return Math.round(value * 10) / 10;
}

function average(values) {
  if (!values.length) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function healthLabel(score) {
  if (score <= 0.5) return "Good";
  if (score <= 1.1) return "Watch";
  return "Risk";
}

function riskPointsForMetric(metricName, value) {
  switch (metricName) {
    case "leadTimeDays":
      if (value <= 2.5) return 0;
      if (value <= 4) return 1;
      return 2;

    case "cycleTimeDays":
      if (value <= 2.5) return 0;
      if (value <= 3.5) return 1;
      return 2;

    case "bugRate":
      if (value <= 0.1) return 0;
      if (value <= 0.25) return 1;
      return 2;

    case "deploymentFrequency":
      if (value >= 6) return 0;
      if (value >= 4) return 1;
      return 2;

    case "prThroughput":
      if (value >= 6) return 0;
      if (value >= 4) return 1;
      return 2;

    default:
      return 1;
  }
}

function metricStatus(metricName, value) {
  const points = riskPointsForMetric(metricName, value);
  if (points === 0) return "good";
  if (points === 1) return "watch";
  return "risk";
}

function buildInterpretation(metrics, riskLevel) {
  const parts = [];

  if (metrics.leadTimeDays >= 4) {
    parts.push("Changes are taking a while to move from PR to production.");
  } else if (metrics.leadTimeDays <= 2.5) {
    parts.push("Changes are reaching production quickly.");
  }

  if (metrics.cycleTimeDays >= 3.5) {
    parts.push("Work is spending extra time between In Progress and Done.");
  } else if (metrics.cycleTimeDays <= 2.5) {
    parts.push("Once work starts, it is getting finished fairly quickly.");
  }

  if (metrics.bugRate >= 0.25) {
    parts.push("Escaped bugs are high enough to deserve a quality check.");
  } else {
    parts.push("Escaped bugs look manageable for this period.");
  }

  if (metrics.deploymentFrequency <= 4) {
    parts.push("Deployment cadence is a bit slow, so feedback loops may be delayed.");
  }

  if (riskLevel === "High") {
    parts.push("Overall risk is high because multiple metrics are outside the healthy range.");
  } else if (riskLevel === "Moderate") {
    parts.push("Overall risk is moderate, so one or two bottlenecks deserve attention.");
  } else {
    parts.push("Overall delivery health looks stable.");
  }

  return parts.join(" ");
}

function buildNextSteps(metrics, riskLevel) {
  const steps = [];

  if (metrics.leadTimeDays >= 4) {
    steps.push("Split large PRs into smaller changes and reduce review wait time.");
  }

  if (metrics.deploymentFrequency <= 4) {
    steps.push("Ship smaller batches more often to improve deployment flow.");
  }

  if (metrics.bugRate >= 0.25) {
    steps.push("Add a lightweight pre-merge checklist or test gate before release.");
  }

  if (riskLevel === "High") {
    steps.push("Focus on one bottleneck first instead of changing the whole workflow at once.");
  }

  if (steps.length === 0) {
    steps.push("Keep the current flow and watch for any sudden spikes in bugs or lead time.");
  }

  return steps.slice(0, 2);
}

function buildInsight(metrics, riskLevel, metricHealth) {
  const badMetrics = Object.entries(metricHealth)
    .filter(([, status]) => status === "risk")
    .map(([key]) => key);

  if (badMetrics.includes("leadTimeDays") && badMetrics.includes("deploymentFrequency")) {
    return {
      title: "Release flow looks slow",
      text: "Lead time is high and deployment frequency is low, which usually means changes are moving in large batches or waiting too long in review."
    };
  }

  if (badMetrics.includes("bugRate")) {
    return {
      title: "Quality needs attention",
      text: "Escaped bugs are high enough to suggest more testing, better review checks, or a tighter release gate."
    };
  }

  if (riskLevel === "Low") {
    return {
      title: "Healthy delivery pattern",
      text: "The developer is shipping steadily with no major warning signs across the five metrics."
    };
  }

  return {
    title: "Balanced but watchful",
    text: "The metrics are usable, but one or two areas should be tracked so they do not become a blocker."
  };
}

export function computeDeveloperSummary(developerId, month = DEFAULT_MONTH) {
  const developer = developers.find((item) => item.id === developerId);

  if (!developer) {
    return null;
  }

  const developerIssues = issues.filter(
    (item) => item.developerId === developerId && isInMonth(item.doneAt, month)
  );

  const developerPRs = pullRequests.filter(
    (item) =>
      item.developerId === developerId &&
      item.status === "merged" &&
      isInMonth(item.mergedAt, month)
  );

  const deployedPRs = developerPRs.filter(
    (item) => item.deployedAt && isInMonth(item.deployedAt, month)
  );

  const developerBugs = bugs.filter(
    (item) => item.developerId === developerId && isInMonth(item.foundAt, month)
  );

  const leadTimeValues = deployedPRs.map((item) => daysBetween(item.openedAt, item.deployedAt));
  const cycleTimeValues = developerIssues.map((item) => daysBetween(item.movedToInProgressAt, item.doneAt));

  const metrics = {
    leadTimeDays: round1(average(leadTimeValues)),
    cycleTimeDays: round1(average(cycleTimeValues)),
    bugRate: developerIssues.length ? round1(developerBugs.length / developerIssues.length) : 0,
    deploymentFrequency: deployedPRs.length,
    prThroughput: developerPRs.length
  };

  const metricHealth = {
    leadTimeDays: metricStatus("leadTimeDays", metrics.leadTimeDays),
    cycleTimeDays: metricStatus("cycleTimeDays", metrics.cycleTimeDays),
    bugRate: metricStatus("bugRate", metrics.bugRate),
    deploymentFrequency: metricStatus("deploymentFrequency", metrics.deploymentFrequency),
    prThroughput: metricStatus("prThroughput", metrics.prThroughput)
  };

  const totalPoints =
    riskPointsForMetric("leadTimeDays", metrics.leadTimeDays) +
    riskPointsForMetric("cycleTimeDays", metrics.cycleTimeDays) +
    riskPointsForMetric("bugRate", metrics.bugRate) +
    riskPointsForMetric("deploymentFrequency", metrics.deploymentFrequency) +
    riskPointsForMetric("prThroughput", metrics.prThroughput);

  const averagePoints = totalPoints / 5;
  const riskLevel = averagePoints <= 0.5 ? "Low" : averagePoints <= 1.1 ? "Moderate" : "High";

  const insight = buildInsight(metrics, riskLevel, metricHealth);

  return {
    developer,
    period: month,
    metrics,
    metricHealth,
    riskLevel,
    riskScore: round1((totalPoints / 10) * 100),
    insight,
    interpretation: buildInterpretation(metrics, riskLevel),
    nextSteps: buildNextSteps(metrics, riskLevel),
    rawCounts: {
      issuesCompleted: developerIssues.length,
      escapedBugs: developerBugs.length,
      mergedPRs: developerPRs.length,
      successfulDeployments: deployedPRs.length
    }
  };
}

export function computeManagerSummary(month = DEFAULT_MONTH) {
  const summaries = developers
    .map((developer) => computeDeveloperSummary(developer.id, month))
    .filter(Boolean);

  const teamMetrics = {
    leadTimeDays: round1(average(summaries.map((item) => item.metrics.leadTimeDays))),
    cycleTimeDays: round1(average(summaries.map((item) => item.metrics.cycleTimeDays))),
    bugRate: round1(average(summaries.map((item) => item.metrics.bugRate))),
    deploymentFrequency: round1(average(summaries.map((item) => item.metrics.deploymentFrequency))),
    prThroughput: round1(average(summaries.map((item) => item.metrics.prThroughput)))
  };

  const teamHealth = {
    leadTimeDays: metricStatus("leadTimeDays", teamMetrics.leadTimeDays),
    cycleTimeDays: metricStatus("cycleTimeDays", teamMetrics.cycleTimeDays),
    bugRate: metricStatus("bugRate", teamMetrics.bugRate),
    deploymentFrequency: metricStatus("deploymentFrequency", teamMetrics.deploymentFrequency),
    prThroughput: metricStatus("prThroughput", teamMetrics.prThroughput)
  };

  const totalPoints =
    riskPointsForMetric("leadTimeDays", teamMetrics.leadTimeDays) +
    riskPointsForMetric("cycleTimeDays", teamMetrics.cycleTimeDays) +
    riskPointsForMetric("bugRate", teamMetrics.bugRate) +
    riskPointsForMetric("deploymentFrequency", teamMetrics.deploymentFrequency) +
    riskPointsForMetric("prThroughput", teamMetrics.prThroughput);

  const averagePoints = totalPoints / 5;
  const riskLevel = averagePoints <= 0.5 ? "Low" : averagePoints <= 1.1 ? "Moderate" : "High";

  const byLeadTime = [...summaries].sort((a, b) => b.metrics.leadTimeDays - a.metrics.leadTimeDays)[0];
  const byBugRate = [...summaries].sort((a, b) => b.metrics.bugRate - a.metrics.bugRate)[0];
  const byCycleTime = [...summaries].sort((a, b) => b.metrics.cycleTimeDays - a.metrics.cycleTimeDays)[0];

  let focus = "The team looks reasonably balanced.";
  if (teamMetrics.leadTimeDays >= 4 && teamMetrics.deploymentFrequency <= 4) {
    focus = "Release flow looks like the main bottleneck.";
  } else if (teamMetrics.bugRate >= 0.25) {
    focus = "Quality and escaped bugs look like the main concern.";
  } else if (teamMetrics.cycleTimeDays >= 3.5) {
    focus = "Work items are spending too long in progress.";
  }

  const insight = buildInsight(teamMetrics, riskLevel, teamHealth);

  return {
    period: month,
    teamMetrics,
    teamHealth,
    riskLevel,
    riskScore: round1((totalPoints / 10) * 100),
    insight,
    focus,
    hotspots: [
      `${byLeadTime.developer.name} has the highest lead time at ${byLeadTime.metrics.leadTimeDays} days.`,
      `${byBugRate.developer.name} has the highest bug rate at ${Math.round(byBugRate.metrics.bugRate * 100)}%.`,
      `${byCycleTime.developer.name} has the highest cycle time at ${byCycleTime.metrics.cycleTimeDays} days.`
    ],
    developers: summaries.map((item) => ({
      id: item.developer.id,
      name: item.developer.name,
      team: item.developer.team,
      role: item.developer.role,
      metrics: item.metrics,
      riskLevel: item.riskLevel
    }))
  };
}