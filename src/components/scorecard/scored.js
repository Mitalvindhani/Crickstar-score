import React, { useState, useEffect } from "react";
import { useLocation } from 'react-router-dom';
import lions from "../../assets/images/redlions.png";
import phoenix from "../../assets/images/phoenix.png";
import { Modal } from 'react-bootstrap';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import { getScorecardData, getScorecardBowlerData } from "../../Crickstar_API";

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    
const ballStyle = (ball) => {
    if (typeof ball === "string" && ball.includes("WK")) return "#ff3c3c";
    // if (ball === "NB") return "gray";
    // if (ball === "WD") return "yellow";
    // if (ball === "Bye" || ball === "LB") return "gray";
    if (ball === 4 || ball === 6) return "#00d800";
    // if (ball === "0") return "red";
    return "#c1c1c1";
};
const getBallShortName = (over_history) => {
    //debugger;
    if (!over_history) return "";

    const mapping = {
        is_out: "WK",
        is_wide_ball: "WD",
        is_no_ball: "NB",
        is_bye: "Bye",
        is_leg_bye: "LB",
    };

    for (let key in mapping) {
        if (over_history[key] === 1) {
            return mapping[key];
        }
    }
    return "";
};

const Scorecard = ({ teamIndex,match_id,match_type }) => {

    
    const [activeScorTab, setActiveScorTab] = useState("Batting");
    const [selectedBowler, setSelectedBowler] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [teamdata, setTeamData] = useState({ match_id: match_id, match_type: match_type });
    const [matchSettings, setmatchSettings] = useState();
    //     const [matchSettings, setMatchSettings] = useState({
    //     ballTypes: ["normal", "no-ball", "wide"], // example keys, customize as needed
    //     maxOvers: 20,
    //     isPowerplayEnabled: true,

    //   });
    const [responseData, setResponseData] = useState(null);
    const [responseBowlerData, setResponseBowlerData] = useState(null);

    const teamName = responseData?.data?.[teamIndex]?.team_name;
    const ex = responseData?.data?.[teamIndex]?.inning_total?.extra;
    const teamScorDetails = responseData?.data?.[teamIndex];

    const bowler = responseBowlerData?.data;
    console.log("bowler", bowler);

    useEffect(() => {
        const postOnLoad = async () => {
            try {
                const result = await getScorecardData(teamdata);
                setResponseData(result);
                console.log(result);
            } catch (error) {
                console.error("POST on load failed:", error);
            }
        };
        postOnLoad();
    }, [teamdata]);

    const handleOpenModal = async (bowler, ball_id) => {
        //debugger;
        const updatedBowlerData = {
            match_id,
            bowler_name: bowler,
            match_type,
            bowler_id: ball_id,
            team_name: teamName
        };

        try {
            const result = await getScorecardBowlerData(updatedBowlerData);
            setResponseBowlerData(result);
            console.log(result);
        } catch (error) {
            console.error("POST on load failed:", error);
        }
        setSelectedBowler(bowler);
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedBowler(null);
    };

    function sixFourHandle(overInfo, currentColor) {
        if (overInfo.is_four === 1 || overInfo.is_six === 1) {
            return { bgColor: '#2EA850' };
        }
        return { bgColor: currentColor };
    }

    function setupDetails(overInfo, matchSettings) {
        let runText = `${overInfo.runs}`;
        let ballTypeText = "";
        let bgColor = "";

        if (overInfo.is_no_ball === 1) {
            if (overInfo.is_out === 1) {
                bgColor = '#DE3737';
                runText = 'W';
                ballTypeText = `${overInfo.runs}NB`;
            } else {
                bgColor = '#0303114D';
                ballTypeText = 'NB';
                ({ bgColor } = sixFourHandle(overInfo, bgColor));
            }
        } else if (overInfo.is_wide_ball === 1) {
            if (overInfo.is_out === 1) {
                bgColor = '#DE3737';
                runText = 'W';
                ballTypeText = `${overInfo.runs}WD`;
            } else {
                bgColor = '#0303114D';
                ballTypeText = 'WD';
                ({ bgColor } = sixFourHandle(overInfo, bgColor));
            }
        } else if (overInfo.is_leg_bye === 1) {
            if (overInfo.is_out === 1) {
                bgColor = '#DE3737';
                runText = 'W';
                ballTypeText = `${overInfo.runs}LB`;
            } else {
                bgColor = '#0303114D';
                ballTypeText = 'LB';
                ({ bgColor } = sixFourHandle(overInfo, bgColor));
            }
        } else if (overInfo.is_bye === 1) {
            if (overInfo.is_out === 1) {
                bgColor = '#DE3737';
                runText = 'W';
                ballTypeText = `${overInfo.runs}BY`;
            } else {
                bgColor = '#0303114D';
                ballTypeText = 'Bye';
            }
        } else if (overInfo.is_out === 1) {
            bgColor = '#DE3737';
            runText = 'W';
            ballTypeText = 'WK';
        } else {
            bgColor = '#0303114D';
            ballTypeText = '';
            ({ bgColor } = sixFourHandle(overInfo, bgColor));
        }

        if (ballTypeText === 'WD') {
            runText = matchSettings?.is_wide_ball_allowed === 1 ? `${overInfo.runs - 1}` : `${overInfo.runs}`;
        }
        if (ballTypeText === 'NB') {
            runText = matchSettings?.is_no_ball_allowed === 1 ? `${overInfo.runs - 1}` : `${overInfo.runs}`;
        }
        return { runText, ballTypeText, bgColor };
    }

    const getOutTypeDisplay = (batterInfo) => {
        let outInfo = "";
        if (batterInfo?.is_not_out === 1) {
            outInfo = "not out";
        } else {
            if (batterInfo?.out_information !== null) {
                const tempData = batterInfo?.out_information;
                if (tempData?.out_type === "CatchOut") {
                    if (tempData?.ball_by === tempData?.out_by) {
                        outInfo = `c & b ${tempData?.ball_by ?? ""}`;
                    } else {
                        outInfo = `c ${tempData?.out_by ?? ""} b ${tempData?.ball_by ?? ""}`;
                    }
                } else if (tempData?.out_type === "BowledOut") {
                    outInfo = `b ${tempData?.ball_by ?? ""}`;
                } else if (tempData?.out_type === "StOut") {
                    outInfo = `st ${tempData?.out_by ?? ""}`;
                } else if (tempData?.out_type === "RunOut") {
                    let outText = "";
                    if (tempData?.out_by && tempData.out_by.length > 0) {
                        outText = `run out (${tempData?.out_by})`;
                    }
                    if (tempData?.out_by_2 && tempData.out_by_2.length > 0) {
                        if (outText.length === 0) {
                            outText = `run out (${tempData?.out_by_2})`;
                        } else {
                            outText = `run out (${tempData?.out_by ?? ""} - ${tempData?.out_by_2})`;
                        }
                    }
                    if (outText.length === 0) {
                        outText = "run out";
                    }
                    outInfo = outText;
                } else if (tempData?.out_type === "HitWicket") {
                    outInfo = `hit wicket b ${tempData?.ball_by ?? ""}`;
                }
            }
        }
        return outInfo;
    }
    return (
        <div>
            <div className="bg-white rounded" style={{ fontFamily: "sans-serif" }}>
                <div className="d-flex flex-row align-items-center justify-content-around scorecard_mob_view">
                    <button className={activeScorTab === "Batting" ? "score_tab_btn_active bg-white p-3 fw-bold" : "score_tab_btn bg-white p-3 fw-bold"} onClick={() => setActiveScorTab("Batting")}>Batting</button>
                    <button className={activeScorTab === "Bowling" ? "score_tab_btn_active  bg-white p-3 fw-bold" : "score_tab_btn bg-white p-3 fw-bold"} onClick={() => setActiveScorTab("Bowling")}>Bowling</button>
                    <button className={activeScorTab === "Wicket" ? "score_tab_btn_active  bg-white p-3 fw-bold" : "score_tab_btn bg-white p-3 fw-bold"} onClick={() => setActiveScorTab("Wicket")}>Fall of Wicket</button>
                    <button className={activeScorTab === "Partnerships" ? "score_tab_btn_active  bg-white p-3 fw-bold" : "score_tab_btn bg-white p-3 fw-bold"} onClick={() => setActiveScorTab("Partnerships")}>Partnerships</button>
                    <button className={activeScorTab === "Overs" ? "score_tab_btn_active bg-white p-3 fw-bold" : "score_tab_btn bg-white p-3 fw-bold"} onClick={() => setActiveScorTab("Overs")}>Overs</button>
                </div>
                {activeScorTab === "Batting" && (
                    <div className="scorecard_mob_view rounded">
                        <table className="rounded-0 table-borderless rounded-bottom" style={{ background: "#f3f3f3" }}>
                            <thead className="border border-5 border-end-0 border-start-0  border-top-0 text-secondary">
                                <tr>
                                    <th>Batsman</th>
                                    <th className="text-center">R</th>
                                    <th className="text-center">B</th>
                                    <th className="text-center">4s</th>
                                    <th className="text-center">6s</th>
                                    <th className="text-end pe-5">SR</th>
                                </tr>
                            </thead>
                            <tbody>
                                {teamScorDetails?.batting?.map((batting, index) => (
                                    <tr>
                                        <td>
                                            <span style={{ color: "#3747DE", fontWeight: "500" }} className="m-0">{batting.name}</span><br />
                                            <span style={{ fontSize: "13px", color: "#888" }}>{getOutTypeDisplay(batting)}</span>
                                        </td>
                                        <td className="text-center">{batting.total_runs}</td>
                                        <td className="text-center">{batting.total_balls}</td>
                                        <td className="text-center" style={{ color: "gray" }}>{batting.total_fours}</td>
                                        <td className="text-center" style={{ color: "gray" }}>{batting.total_sixes}</td>
                                        <td className="text-end pe-5" style={{ color: "gray" }}>{batting.strike_rate}</td>
                                    </tr>
                                ))}
                                <tr style={{ background: "rgb(229,229,229)" }}>
                                    <td className="fw-bold">EXTRA</td>
                                    <td className="text-end pe-5 text-secondary" colSpan={5}>
                                        {ex && (
                                            <span className="text-dark">
                                                10 (b {ex.bye}, lb {ex.leg_bye}, w {ex.wide_ball}, nb {ex.no_ball})
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                )}
                {activeScorTab === "Bowling" && (
                    <div className="scorecard_mob_view rounded">
                        <table className="rounded-0 table-borderless rounded-bottom" style={{ background: "#f3f3f3" }}>
                            <thead className="border border-5 border-end-0 border-start-0  border-top-0 text-secondary">
                                <tr>
                                    <th>Bowler</th>
                                    <th>O</th>
                                    <th>M</th>
                                    <th>R</th>
                                    <th>W</th>
                                    <th>Eco</th>
                                </tr>
                            </thead>
                            <tbody>
                                {teamScorDetails?.bowling?.map((bowler, index) => (
                                    <tr key={index}>
                                        <td className="text-primary fw-bold" onClick={() => handleOpenModal(bowler.bowler_name, bowler.ball_id)} style={{ cursor: "pointer" }}>
                                            {bowler.bowler_name} <i className="fa fa-caret-down ms-1"></i>
                                        </td>
                                        <td>{bowler.total_over}</td>
                                        <td>{bowler.total_maiden_over}</td>
                                        <td>{bowler.total_run}</td>
                                        <td>{bowler.total_wicket}</td>
                                        <td>{bowler.economy}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <Modal show={showModal} onHide={handleCloseModal} size="md" centered>
                            <Modal.Body className="p-0">
                                {bowler ? (
                                    <div>
                                        <div className="d-flex flex-column align-items-start mb-2 pt-2 p-1 ps-3" >
                                            <h5 className="fw-bold">Bowling Highlights</h5>
                                            <div>
                                                <span className="me-2">{bowler.first_name || "Unknown"}</span>
                                                <span>&bull;</span>
                                                <span className="ms-2 text-secondary">{bowler.bowling_style_name || "Unknown Style"}</span>
                                            </div>
                                        </div>
                                        {bowler?.over_data?.map((over, ii) => (
                                            <table className="table border table-hover rounded-0" key={ii}>
                                                <thead></thead>
                                                <tbody>
                                                    <tr>
                                                        <td>
                                                            <div className="w-100" key={ii}>
                                                                <div className="over-header">
                                                                    <div className="text-dark">Over {over.over_number}</div>
                                                                    <div className="text-dark">{over.total_run} Runs</div>
                                                                </div>
                                                                <div className="balls-row">
                                                                    {over?.over_info?.map((ball, iii) => (
                                                                        <div className="ball-cell" key={iii}>
                                                                            <div className="ball-circle" style={{ backgroundColor: getBallShortName(ball) === "WK" ? "#ff3c3c" : ballStyle(ball.runs) }}>{ball.runs}</div>
                                                                            <div className="ball-label">{getBallShortName(ball)}</div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        ))}
                                    </div>
                                ) : (<div className="text-center p-3 text-danger">Bowler data not found.</div>)
                                }
                            </Modal.Body>
                        </Modal>
                    </div>
                )}
                {activeScorTab === "Wicket" && (
                    <div className="scorecard_mob_view rounded">
                        <table className="rounded-0 table-borderless rounded-bottom" style={{ background: "#f3f3f3" }}>
                            <thead className="border border-5 border-end-0 border-start-0  border-top-0 text-secondary">
                                <tr>
                                    <th>Batsman</th>
                                    <th className="text-end pe-5">Score</th>
                                    <th className="text-end pe-5">Over</th>
                                </tr>
                            </thead>
                            <tbody>
                                {teamScorDetails?.fall_of_wicket?.map((fow, index) => (
                                    <tr key={index}>
                                        <td>
                                            <span style={{ color: "#3747DE", fontWeight: "500" }} className="m-0">{fow.out_player_name}</span><br />
                                            {/* <span style={{ fontSize: "13px", color: "#888" }}>{player.dismissal}</span> */}
                                        </td>
                                        <td className="text-end pe-5" style={{ color: "gray" }}>{fow.total_runs}/{fow.total_wicket}</td>
                                        <td className="text-end pe-5" style={{ color: "gray" }}>{fow.over_couter}</td>
                                    </tr>
                                ))}
                                {/* <tr className="" style={{ background: "rgb(229,229,229)" }}>
                                        <td className="fw-bold">EXTRA</td>
                                        <td className="text-end pe-5 text-secondary" colSpan={5}><span className="text-dark">10</span> (b 0, lb 1, w 2, nb 1)</td>
                                    </tr> */}
                            </tbody>
                        </table>
                    </div>
                )}
                {activeScorTab === "Partnerships" && (
                    <div className="scorecard_mob_view rounded">
                        <table className="rounded-0 table-borderless rounded-bottom" style={{ background: "#f3f3f3" }}>
                            <thead className="border border-5 border-end-0 border-start-0 border-top-0 text-secondary">
                                <tr>
                                    <th>Batsman1</th>
                                    <th>Batsman2</th>
                                    <th className="text-center">Extras</th>
                                    <th className="text-center">Score</th>
                                    <th className="text-center">Ball</th>
                                </tr>
                            </thead>
                            <tbody>
                                {teamScorDetails?.partnership?.map((partner, index) => (
                                    <tr key={index}>
                                        <td>
                                            <span style={{ color: "#3747DE", fontWeight: "500" }} className="m-0">{partner.batsman_1_name}</span><br />
                                            <span style={{ fontSize: "13px", color: "#888" }}>{partner.batsman_1_total_run}({partner.batsman_1_total_ball})</span>
                                        </td>
                                        <td>
                                            <span style={{ color: "#3747DE", fontWeight: "500" }} className="m-0">{partner.batsman_2_name}</span><br />
                                            <span style={{ fontSize: "13px", color: "#888" }}>{partner.batsman_2_total_run}({partner.batsman_2_total_ball})</span>
                                        </td>
                                        <td className="text-center">{partner.extra}</td>
                                        <td className="text-end pe-5" style={{ color: "gray" }}>{partner.score}</td>
                                        <td className="text-end pe-5" style={{ color: "gray" }}>{partner.ball}</td>
                                    </tr>
                                ))}
                                {/* <tr className="" style={{ background: "rgb(229,229,229)" }}>
                                    <td className="fw-bold">EXTRA</td>
                                    <td className="text-end pe-5 text-secondary" colSpan={5}><span className="text-dark">10</span> (b 0, lb 1, w 2, nb 1)</td>
                                </tr> */}
                            </tbody>
                        </table>
                    </div>
                )}
                {activeScorTab === "Overs" && (
                    <div className="scorecard_mob_view rounded">
                        <table className="rounded-0 table-borderless rounded-bottom" style={{ background: "#f3f3f3" }}>
                            <thead className="border border-5 border-end-0 border-start-0 border-bottom-0 text-secondary">
                                <tr>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {teamScorDetails?.over_history?.map((item, index) => (
                                    <tr key={index}>
                                        <td>
                                            <div className="over-block w-100">
                                                <div className="over-header">
                                                    <div className="over-number">
                                                        O: {item.over_number}, R: {item.total_run_from_over}
                                                    </div>
                                                    <marquee className="w-75">
                                                        <div className="bowler-info text-dark">
                                                            {item.bowler_name} to {Array.isArray(item.batsmans_list) ? item.batsmans_list.join(", ") : item.batsmans_list}
                                                        </div>
                                                    </marquee>
                                                </div>
                                                <div className="balls-row">
                                                    {item.ball_history.map((ball, i) => {
                                                        const { runText, ballTypeText, bgColor } = setupDetails(ball, matchSettings);
                                                        return (
                                                            <div className="ball-cell" key={i}>
                                                                <div className="ball-circle" style={{ backgroundColor: bgColor }}>
                                                                    {runText}
                                                                </div>
                                                                <div className="ball-label">{ballTypeText}</div>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>

    )
}
export default Scorecard;
