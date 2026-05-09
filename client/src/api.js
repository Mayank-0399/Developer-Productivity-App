import { API_BASE_URL } from "./config";

const ACTIVE_MONTH = "2026-04";

async function handleResponse(response) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "Request failed");
  }

  return response.json();
}

export function getActiveMonth() {
  return ACTIVE_MONTH;
}

export async function fetchDevelopers() {
  const response = await fetch(`${API_BASE_URL}/api/developers`);
  return handleResponse(response);
}

export async function fetchDeveloperSummary(
  developerId,
  month = ACTIVE_MONTH
) {
  const response = await fetch(
    `${API_BASE_URL}/api/summary/${developerId}?month=${month}`
  );

  return handleResponse(response);
}

export async function fetchManagerSummary(
  month = ACTIVE_MONTH
) {
  const response = await fetch(
    `${API_BASE_URL}/api/manager-summary?month=${month}`
  );

  return handleResponse(response);
}