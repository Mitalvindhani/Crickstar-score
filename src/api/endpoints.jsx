// src/api/endpoints.jsx

// Set API base URL based on environment
let API_BASE_URL;

console.log("import.meta.env.VITE_ENVIRONMENT", import.meta.env.VITE_ENVIRONMENT);

if (import.meta.env.VITE_ENVIRONMENT === "LIVE") {
  API_BASE_URL = import.meta.env.VITE_API_END_POINT_LIVE;
} else {
  API_BASE_URL = import.meta.env.VITE_API_END_POINT_DEV;
}

// Utility function: fetch with timeout
const fetchWithTimeout = async (url, options, timeout = 10000) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
};

const endpoints = {
  // Fetch scorecard
  async fetchScorecard(matchId, matchType = "regular") {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/scorecard`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ match_id: parseInt(matchId), match_type: matchType })
      }, 10000);

      return await response.json();
    } catch (error) {
      throw new Error(`Failed to fetch scorecard: ${error.message}`);
    }
  },

  // Fetch final scorecard
  async fetchFinalScoreCard(matchId, matchType = "regular") {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/finalScoreCard`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ match_id: parseInt(matchId), match_type: matchType })
      }, 10000);

      return await response.json();
    } catch (error) {
      throw new Error(`Failed to fetch final scorecard: ${error.message}`);
    }
  },

  // Fetch bowler history
  async fetchBowlerHistory(matchId, matchType, bowler, team_name = "") {
    try {
      const requestBody = {
        match_id: parseInt(matchId),
        match_type: matchType || "regular",
        bowler_name: bowler.bowler_name.trim(),
        bowler_id: bowler.bowler_id || "",
        team_name: team_name !== "" ? team_name : bowler.team_name
      };

      const response = await fetchWithTimeout(`${API_BASE_URL}/bowlerHistory`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody)
      }, 10000);

      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      return await response.json();
    } catch (error) {
      throw new Error(`Failed to fetch bowler history: ${error.message}`);
    }
  },

  // Get match list
  async getMatchList(is_my_match = "0", page = "1", perPage = "20") {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/list-match`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_my_match, page, perPage })
      });

      return await response.json();
    } catch (error) {
      console.error("API Error:", error);
      return { success: false, message: "API call failed" };
    }
  },

  // Fetch live match summary
  async fetchSummaryDataLive(matchId, matchType) {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/match-summary`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ match_id: matchId, match_type: matchType })
      }, 10000);

      return await response.json();
    } catch (error) {
      throw new Error(`Failed to fetch match summary: ${error.message}`);
    }
  }
};

export default endpoints;
