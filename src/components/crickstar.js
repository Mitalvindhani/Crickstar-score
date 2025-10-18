import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useLocation } from 'react-router-dom';
import "../style/crickstar.css";
import runout from "../assets/images/vocabword.png";
import lions from "../assets/images/redlions.png";
import phoenix from "../assets/images/phoenix.png";
import logo from "../assets/images/cricket_star_1 1.png";
import appdwnnl from "../assets/images/app_dwnl.png";
// import game from "../assets/images/Group 12743.png";
import googleplay from "../assets/images/googleplay.png";
import appstore from "../assets/images/appstore.png";
// import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';

import Summary from "./summary/Summary";
import Scorecard from "./scorecard/scored";
import { submitData, getScorecardData } from "../Crickstar_API";

const Crickstar = () => {
    const navigate = useNavigate();
    const { tabsName, matchId, matchType } = useParams();
    console.log("URL Params:", tabsName, matchId, matchType);

    const tabName = tabsName;
    const match_id = matchId;
    const match_type = matchType;
    console.log("tabName ID:", tabsName); // "69"
    console.log("Match ID:", match_id); // "69"
    console.log("Match Type:", match_type); // "qm"

    // const location = useLocation();
    // const queryParams = new URLSearchParams(location.search);
    // const tabs= queryParams.get("match_tab");
    // const match_id = queryParams.get("match_id");
    // const match_type = queryParams.get("match_type");
    // console.log("Match ID:", match_id); // "69"
    // console.log("Match Type:", match_type); // "qm"

    const [activeTab, setActiveTab] = useState(tabName);
    console.log(activeTab);

    const [response, setResponse] = useState({ data: [[]] });
    const [activeTeamTab, setActiveTeamTab] = useState("0");
    const [teamdata, setTeamData] = useState({ match_id: match_id, match_type: match_type });
    const [responseData, setResponseData] = useState(null);
    const match_result = responseData?.data?.result;

    const [teamScoreData, setteamScoreData] = useState({ match_id: match_id, match_type: match_type });
    const [responseScoreData, setResponseScoreData] = useState(null);
    //console.log("teamScoreData :",teamScoreData);
    const teamTargetScorDetails = responseScoreData?.data?.[parseInt(activeTeamTab)]?.inning_total;
    console.log("teamTargetScorDetails..... : ", teamTargetScorDetails);

    const imageClick = (url) => {
        const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
        if (newWindow) newWindow.opener = null;
    };
    useEffect(() => {
        const postOnLoad = async () => {
            try {
                const result = await submitData(teamdata);
                setResponseData(result);
                console.log("Summry..", result);

            } catch (error) {
                console.error("POST on load failed:", error);
            }
        };

        postOnLoad();
    }, []);

    useEffect(() => {
        const postOnLoad = async () => {
            try {
                const result = await getScorecardData(teamScoreData);
                setResponseScoreData(result);
                console.log("Score..", result);
            } catch (error) {
                console.error("POST on load failed:", error);
            }
        };
        postOnLoad();
    }, []);


    const handleTeamClick = (idx) => {
        try {
            setActiveTeamTab(String(idx));
        } catch (error) {
            console.error("Error fetching team data:", error);
        }
    };

    if (responseData == null && responseScoreData == null) {
        return (
            <p className="match-targer-result">Data Not Found..!</p>
        )
    }
    else {
        return (
            <div className="app">
                <div className="header d-flex flex-row justify-content-center m-3">
                    <a href="">
                        <img src={logo} alt="" className="img-fluid" />
                    </a>
                    <div className="d-flex flex-column align-items-center justify-content-center">
                        <h5 className="fw-bold fs-2">Crickstar</h5>
                    </div>
                </div>
                <div className="content">
                    <div className="ad-left">
                        <div className="vocab-banner d-flex align-items-end justify-content-end">
                            <div>
                                <div class="d-flex flex-row justify-content-center gap-2">
                                    <div className="col-12 col-xl-6 mt-2">
                                        <a href="#" className="">
                                            <img src={googleplay} alt="" className="store-btn" onClick={() => imageClick('https://play.google.com/store/apps/details?id=com.zennaxx.crickstar.app&hl=en_INraphics 1.0.1 -in&pli=1')} />
                                        </a>
                                    </div>
                                    <div className="col-12 col-xl-6 mt-2">
                                        <a href="#" className="">
                                            <img src={appstore} alt="" className="store-btn" onClick={() => imageClick('https://apps.apple.com/in/app/crickstar-cricket-scoring-app/id6499577366')} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="main-section">
                        <div id="mobile_view_dwnl">
                            <div className="row p-2">
                                <div className="mobile_view_dwnl_bg_img rounded-5">
                                    <div className="col-12">
                                        <div className="row p-4">
                                            <div className="col-12 col-sm-6">
                                                <div>
                                                    <span className="text-white fs-5">Cricket. Anytime. Anywhere.</span>
                                                    <div className="text-white fs-1 fw-bold m-0 lh-1">Download the app now.</div>
                                                </div>
                                            </div>
                                            <div className="col-12 col-sm-6 mt-3">
                                                <div className="row">
                                                    <div className="col-md-6 mt-2">
                                                        <a href="#" className="">
                                                            <img src={googleplay} alt="" className="store-btn" onClick={() => imageClick('https://play.google.com/store/apps/details?id=com.zennaxx.crickstar.app&hl=en_INraphics 1.0.1 -in&pli=1')} />
                                                        </a>
                                                    </div>
                                                    <div className="col-md-6 mt-2">
                                                        <a href="#" className="">
                                                            <img src={appstore} alt="" className="store-btn" onClick={() => imageClick('https://apps.apple.com/in/app/crickstar-cricket-scoring-app/id6499577366')} />
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="tabs">
                            <button className={activeTab === "summary" ? "active" : ""} onClick={() => { setActiveTab("summary"); navigate(`/summary/${matchId}/${matchType}`); }}>Summary</button>
                            <button className={activeTab === "scorecard" ? "active" : ""} onClick={() => { setActiveTab("scorecard"); navigate(`/scorecard/${matchId}/${matchType}`); }}>Scorecard</button>
                        </div>
                        <div className="score-box">
                            {(responseScoreData != null ? responseScoreData?.data : responseData?.data?.teams)?.map((team, idx) => (
                                <button key={idx} className={activeTab === "scorecard" && activeTeamTab === String(idx) ?
                                    "team_btn_active border border-0 team-score d-flex flex-row align-items-center justify-content-between shadow-sm" :
                                    "border border-0 team-score d-flex flex-row align-items-center justify-content-between shadow-sm"}
                                    onClick={() => handleTeamClick(idx)}>
                                    <div className="row">
                                        <div className="col-12 col-md-4">
                                            <div className="d-flex flex-row gap-3 align-items-center pt-2 mob_team_view">
                                                <img src={team.team_image || lions} alt="" />
                                                {/* <img src={team.team_image} alt={team.team_name}/> */}
                                                <p className="mob_view m-1"><strong>{team.team_name}</strong></p>
                                            </div>
                                        </div>
                                        <div className="col-12 col-md-8">
                                            <div className="w-100">
                                                <div className="d-flex flex-row justify-content-between">
                                                    <div className="pt-2">
                                                        <p className="web_view m-0"><strong>{team.team_name}</strong></p>
                                                        <h5>
                                                            <div className="container">
                                                                <div className="row">
                                                                    <div className="col-12 col-sm-6 col-lg-6 mb-1 p-0">
                                                                        <strong><span style={{ color: "#3747DE" }}>{team.inning_total.total_runs}-{team.inning_total.total_wickets}</span></strong>
                                                                    </div>
                                                                    <div className="col-12 col-sm-6 col-lg-6 mb-1 p-0">
                                                                        <strong><span className="text-secondary">({team.inning_total.match_overs}/{team.inning_total.overs})</span></strong>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </h5>
                                                    </div>
                                                    <div className="mob_view">
                                                        {activeTab === "scorecard" ? (
                                                            activeTeamTab === String(idx) ? (<i className="fa fa-caret-up team_toggle" aria-hidden="true"></i>) : (<i className="fa fa-sort-desc" aria-hidden="true"></i>)
                                                        ) : null}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="m-3 web_view">
                                        {activeTab === "scorecard" ? (
                                            activeTeamTab === String(idx) ? (<i className="fa fa-caret-up team_toggle" aria-hidden="true"></i>) : (<i className="fa fa-sort-desc" aria-hidden="true"></i>)
                                        ) : null}
                                    </div>
                                </button>
                            ))}

                            {/* <button className={activeTeamTab === "team2" ? "team_btn_active border border-0 team-score d-flex flex-row align-items-center justify-content-between shadow-sm" : "border border-0 team-score d-flex flex-row align-items-center justify-content-between shadow-sm"} onClick={() => setActiveTeamTab("team2")}>
                            <div className="d-flex flex-row align-items-center gap-3">
                                <div>
                                    <img src={phoenix} alt="Red Lions" />
                                </div>
                                <div>
                                    <p className="m-0"><strong>Phoenix11</strong></p>
                                    <h5><strong><span>204-10</span> <span className="text-secondary">(17.5/20)</span></strong></h5>
                                </div>
                            </div>
                            <div className="m-3">
                                {activeTeamTab === "team2" ?
                                    <i class="fa fa-caret-up team_toggle" aria-hidden="true"></i> : <i class="fa fa-sort-desc" aria-hidden="true"></i>
                                }
                            </div>
                        </button> */}
                        </div>
                        {match_result && (
                            <>

                                {/* <label className='target-label'>
                  <b>{matchData.team1.team_name}</b> scored <b>{matchData.team1.inning_total.total_runs}</b> runs.
                  The target for <b>{matchData.team2.team_name}</b> is <b>{matchData.team1.inning_total.total_runs + 1}</b>
                </label> */}
                                <div style={{ height: "70px", borderRadius: "20px" }}>
                                    {teamTargetScorDetails && (<div className="match-targer-result">{match_result.winning_team} are projected to score {teamTargetScorDetails.is_new_target} run. {match_result.new_target_info}</div>)}
                                </div>
                                <div className="match-result" style={{ height: "51px" }}>{match_result.winning_team} won the match by {match_result.win_by}</div>
                            </>
                        )}

                        {activeTab === "summary" && (
                            <Summary match_id={matchId} match_type={matchType} />
                        )}

                        {activeTab === "scorecard" && (
                            <Scorecard
                                teamIndex={parseInt(activeTeamTab)}
                                match_id={match_id}
                                match_type={match_type}
                            />
                        )}
                    </div>
                    <div className="ad-right">
                        <div>
                            <div>
                                <div className="row p-2">
                                    <div className="mobile_view_dwnl_bg_img">
                                        <div className="col-12">
                                            <div className="row p-2">
                                                <div className="col-12">
                                                    <div>
                                                        <span className="text-white fs-6">Cricket. Anytime. Anywhere.</span>
                                                        <div className="text-white fs-2 fw-bold m-0 lh-1">Download the app now.</div>
                                                    </div>
                                                </div>
                                                <div className="mt-3">
                                                    <div className="d-flex flex-row justify-content-center gap-2">
                                                        <div className="col-12 col-xl-6 mt-2">
                                                            <a href="#" className="">
                                                                <img src={googleplay} alt="" className="store-btn" onClick={() => imageClick('https://play.google.com/store/apps/details?id=com.zennaxx.crickstar.app&hl=en_INraphics 1.0.1 -in&pli=1')} />
                                                            </a>
                                                        </div>
                                                        <div className="col-12 col-xl-6 mt-2">
                                                            <a href="#" className="">
                                                                <img src={appstore} alt="" className="store-btn" onClick={() => imageClick('https://apps.apple.com/in/app/crickstar-cricket-scoring-app/id6499577366')} />
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="thread-banner d-flex align-items-center justify-content-center">
                            <div>
                                <div class="d-flex flex-row justify-content-center gap-2">
                                    <div className="col-12 col-xl-6 mt-2">
                                        <a href="#" className="">
                                            <img src={googleplay} alt="" className="store-btn" onClick={() => imageClick('https://play.google.com/store/apps/details?id=com.zennaxx.crickstar.app&hl=en_INraphics 1.0.1 -in&pli=1')} />
                                        </a>
                                    </div>
                                    <div className="col-12 col-xl-6 mt-2">
                                        <a href="#" className="">
                                            <img src={appstore} alt="" className="store-btn" onClick={() => imageClick('https://apps.apple.com/in/app/crickstar-cricket-scoring-app/id6499577366')} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div >
            </div >
        );
    }
}

export default Crickstar;