// api.js
import axios from "axios";
export let tempWiseScorecard = [];


export const submitData = async (data) => {
  try {
    const response = await axios.post("https://foodbooks.in/cricstar-dev/api/v1/web/finalScoreCard", data);
    // console.log("data..........", match_id, match_type);
    
    return response.data;
  } catch (error) {
    throw error;  
  }
};
export const getScorecardData = async (data) => {
  try {
    const response = await axios.post("https://foodbooks.in/cricstar-dev/api/v1/web/scorecard", data);
    tempWiseScorecard = response.data;
    return response.data;
  } catch (error) {
    throw error; 
  }
};

export const getScorecardBowlerData = async (data) => {
  try {
    const response = await axios.post("https://foodbooks.in/cricstar-dev/api/v1/web/bowlerHistory", data);
    tempWiseScorecard = response.data;
    return response.data;
  } catch (error) {
    throw error; 
  }
};


export const getTeamWiseScorecard = (idx) => {
  try {
    const selectedTeam = tempWiseScorecard[idx];
    return selectedTeam;
  } catch (error) {
    throw error;
  }
};