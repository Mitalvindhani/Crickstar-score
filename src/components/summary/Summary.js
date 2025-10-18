import React, { useState, useEffect } from "react";
import { useLocation } from 'react-router-dom';
import lions from "../../assets/images/redlions.png";
import phoenix from "../../assets/images/phoenix.png";
import trophy from "../../assets/images/trophy.png";
import playerImg from "../../assets/images/user.png";
import axios from "axios";
import { submitData } from "../../Crickstar_API";
import { logDOM } from "@testing-library/dom";

// const batters = [
//     { name: "Nitesh*", team: "Phoenix 11", r: 67, b: 37, "4s": 3, "6s": 5, sr: 181.08 },
//     { name: "Jay", team: "Phoenix 11", r: 50, b: 24, "4s": 7, "6s": 3, sr: 208.33 },
//     { name: "Akshat", team: "Red Lions", r: 32, b: 12, "4s": 4, "6s": 0, sr: 266.66 },
//     { name: "Hardik", team: "Phoenix 11", r: 82, b: 49, "4s": 8, "6s": 5, sr: 167.34 },
//     { name: "Kunal(c)", team: "Red Lions", r: 73, b: 51, "4s": 10, "6s": 4, sr: 143.13 },
// ];

const bowlers = [
    { name: "Hardik", team: "Phoenix 11", o: 3.4, m: 0, r: 27, w: 3, eco: 7.37 },
    { name: "Nirav", team: "Red Lions", o: 5.0, m: 0, r: 32, w: 2, eco: 6.40 },
    { name: "Aarav", team: "Red Lions", o: 4.3, m: 0, r: 23, w: 4, eco: 5.34 },
];
const Summary = ({match_id,match_type}) => {
    const [teamdata, setTeamData] = useState({ match_id: match_id, match_type: match_type });
    const [responseData, setResponseData] = useState(null);

    const plm = responseData?.data?.player_of_match;

    useEffect(() => {
        const postOnLoad = async () => {
            try {
                const result = await submitData(teamdata);
                setResponseData(result);
                // console.log(result);
            } catch (error) {
                console.error("POST on load failed:", error);
            }
        };
        postOnLoad();
    }, [teamdata]);

    return (
        <div>
            <div className="motm-card shadow-sm">                
                <div className="pb-3">
                    <p className="fw-bold text-dark" style={{fontSize: "16px"}}>Player of the Match</p>
                </div>
                <div className="d-flex flex-row justify-content-between">
                    <div className="d-flex flex-row justify-content-center align-items-center">                  
                    <img src={playerImg} alt="Player" />             
                    {plm && (
                        <div>
                            <h3>{plm.name}</h3>
                            <p>{plm.team_name}</p>
                        </div>
                    )}
                </div>
                <div>
                    <img src={trophy} alt="trophy" />
                </div>
                </div>
            </div>
            <div className="mt-4 shadow-sm">
                <div className="summary-container">
                    <div className="section">
                        <h4 className="p-2">Best Performance</h4>
                        <table className="rounded-0"  style={{ background: "#f3f3f3" }}>
                            <thead className="border border-5 border-end-0 border-start-0 border-top-0 text-secondary">
                                <tr>
                                    <th className="w-25">Batter</th>
                                    <th className="text-center">R</th>
                                    <th className="text-center">B</th>
                                    <th className="text-center">4s</th>
                                    <th className="text-center">6s</th>
                                    <th className="text-center">SR</th>
                                </tr>
                            </thead>
                            <tbody>
                                {responseData?.data?.top_batsmen?.map((batter, idx) => (
                                    <tr key={idx}>
                                        <td>
                                            <span className="batter-name">{batter.batsman_name}</span><br />
                                            <span className="team-name">{batter.team_name}</span>
                                        </td>
                                        <td className="text-center">{batter.total_runs}</td>
                                        <td className="text-center">{batter.total_balls}</td>
                                        <td className="text-center">{batter.total_fours}</td>
                                        <td className="text-center">{batter.total_sixes}</td>
                                        <td className="text-center">{batter.strike_rate}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="section">
                        <table className="rounded-0"  style={{ background: "#f3f3f3" }}>
                            <thead className="border border-5 border-end-0 border-start-0 border-top-0 text-secondary">
                                <tr>
                                    <th className="w-25">Bowler</th>
                                    <th className="text-center">O</th>
                                    <th className="text-center">M</th>
                                    <th className="text-center">R</th>
                                    <th className="text-center">W</th>
                                    <th className="text-center">Eco</th>
                                </tr>
                            </thead>
                            <tbody>
                                {responseData?.data?.top_bowlers?.map((bowler, idx) => (
                                    <tr key={idx}>
                                        <td>
                                            <span className="batter-name">{bowler.bowler_name}</span><br />
                                            <span className="team-name">{bowler.team_name}</span>
                                        </td>
                                        <td className="text-center">{bowler.total_over}</td>
                                        <td className="text-center">{bowler.total_maiden_over}</td>
                                        <td className="text-center">{bowler.total_run}</td>
                                        <td className="text-center">{bowler.total_wicket}</td>
                                        <td className="text-center">{bowler.economy}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Summary;
