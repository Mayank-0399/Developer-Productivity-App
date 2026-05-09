# Developer Productivity MVP

A small full-stack MVP that helps developers and managers understand engineering delivery metrics and convert them into meaningful insights and actions.

## Problem Statement

Engineering teams often track metrics like:

* Lead Time
* Cycle Time
* Bug Rate
* Deployment Frequency
* PR Throughput

But raw numbers alone do not explain what is actually happening in the workflow.

This project focuses on converting those metrics into:

* understandable workflow insights
* risk analysis
* practical recommendations

The goal is to help users move from:

```text
metrics → understanding → action
```

---

# Features

## Individual Contributor (IC) View

* Select a developer profile
* View all five productivity metrics
* View workflow risk level and risk score
* Read AI-style workflow insights
* Get practical recommendations

## Manager Summary View

* Team-level productivity overview
* Team risk analysis
* Workflow hotspots
* Team insight summary

---

# Metrics Used

| Metric               | Meaning                                        |
| -------------------- | ---------------------------------------------- |
| Lead Time            | Time from PR creation to production deployment |
| Cycle Time           | Time from In Progress to Done                  |
| Bug Rate             | Escaped production bugs / completed issues     |
| Deployment Frequency | Successful deployments                         |
| PR Throughput        | Merged pull requests                           |

---

# Tech Stack

## Frontend

* React.js
* Vite
* CSS

## Backend

* Node.js
* Express.js

---

# Architecture

```text
React Frontend
       ↓
API Layer
       ↓
Express Backend
       ↓
Metric Engine
       ↓
Insights + Recommendations
```

---

# Project Structure

```text
developer-productivity-mvp/
├── server/
│   ├── package.json
│   ├── data.js
│   ├── metrics.js
│   └── index.js
│
└── client/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── api.js
        └── components/
            ├── MetricCard.jsx
            └── SectionCard.jsx
```

---

# Running the Project Locally

## Backend

```bash
cd server
npm install
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

---

## Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

# Deployment

This project can be deployed using:

* Render
* Vercel
* Netlify

Frontend and backend are deployed separately.

---

# Responsible AI Usage

AI was used during:

* architecture planning
* debugging
* metric reasoning
* UI improvements
* code structuring

All implementation decisions and metric calculations were manually reviewed and understood.

---

# Future Improvements

Possible future upgrades:

* Historical trend charts
* GitHub and Jira integrations
* Real-time analytics
* Smarter AI-generated recommendations
* Notification system
* Team benchmarking

---

# Demo Flow

1. Select developer
2. View productivity metrics
3. Understand workflow risk
4. Read insights
5. View recommendations
6. Switch to manager summary

---

# Author

Mayank Singh
