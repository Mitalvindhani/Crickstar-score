import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import Logo from '../assets/Logo.png';
import CrickCard from '../assets/CrickCard.png'
import Downloadbg from '../assets/downloadbg.png'
import PhoenixLogo from '../assets/phoenix.png'
import Banner from '../assets/banner.png'
import redLionsLogo from '../assets/redlions.png'
import playstore from '../assets/playstore.png'
import apple from '../assets/apple.png'
import { Navbar, Container, Tab, Tabs, Table } from 'react-bootstrap';
import '../component/Crickstar.css';
import Batting from './scorecard/redlion/Batting';
import Bowling from './scorecard/redlion/Bowling';
import FallOfWicket from './scorecard/redlion/FallOfWicket';
import Partnerships from './scorecard/redlion/Partnerships';
import Overs from './scorecard/redlion/Overs';
import Summary from './summary/Summary';

const Crickstar = () => {
    const [visibleSection, setVisibleSection] = useState('redlion');
    const toggleSection = (section) => {
        setVisibleSection((prev) => (prev === section ? null : section));
    };
    const [activeTab, setActiveTab] = useState('batting');

    return (
        <div>
            <Navbar>
                <Container className="d-flex justify-content-center">
                    <Navbar.Brand href="#" className="d-flex align-items-center gap-3 mx-auto mb-2">
                        <img
                            alt="CrickStar Logo"
                            src={Logo}
                            width="80"
                            height="90"
                            className="d-inline-block align-top"
                        />
                        <span style={{ color: '#000000', fontWeight: 'bold', c: '24px' }}>
                            CrickStar
                        </span>
                    </Navbar.Brand>
                </Container>
            </Navbar>

            <section className='d-none d-sm-block'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-12'>
                            <div className="gradient-banner d-flex justify-content-center align-items-center">
                                <span className="banner-text">Google<span className='fw-light'>AD</span></span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section >
                <div className='container'>
                    <div className='row'>
                        <div className='col-lg-3 col-sm-12 mt-3 d-block d-lg-none'>
                            <div className='downloadbg px-5'>
                                <p className='text-white text-start pt-4 m-0'>Cricket. Anytime. Anywhere.</p>
                                <h3 className='text-white text-start fw-bold'>Download the app now.</h3>

                                <div className='row pb-4'>
                                    <div className="col-6 p-1">
                                        <div className='d-flex gap-2 ps-2 px-1 border border-white' style={{ backgroundColor: 'black' }}>
                                            <h4><img src={playstore} alt="Play Store" /></h4>
                                            <div>
                                                <p className='m-0 text-white mt-1' style={{ fontSize: '9px' }}>GET ON</p>
                                                <p className='text-white m-0' style={{ fontSize: '12px' }}>Google Play</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-6 p-1">
                                        <div className='d-flex gap-2 ps-2 px-1 border border-white' style={{ backgroundColor: 'black' }}>
                                            <h4><img src={apple} alt="App Store" /></h4>
                                            <div>
                                                <p className='m-0 text-white mt-1' style={{ fontSize: '8px' }}>Download on the</p>
                                                <p className='text-white m-0' style={{ fontSize: '13px' }}>App Store</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <img
                                alt="CrickStar"
                                src={Banner}
                                className='img-fluid d-none d-sm-block'
                            />
                        </div>

                        <div className='col-lg-3 col-sm-12 text-center d-none d-sm-block' >
                            <img
                                alt="CrickStar"
                                src={CrickCard}
                                className='img-fluid'
                            />
                        </div>
                        <div className='col-lg-6 col-sm-12'>
                            <Tabs
                                defaultActiveKey="Summary"
                                id="justify-tab-example"
                                className="mb-3 mt-4"
                                justify
                            >
                                <Tab eventKey="Summary" title="Summary" activeKey={activeTab}
                                    onSelect={(k) => setActiveTab(k)}
                                    className="mb-3">
                                    <Summary />
                                </Tab>

                                <Tab eventKey="Scorecard" title="Scorecard">
                                    <div className="tab-content-custom">
                                        <div className="container ">
                                            <div className="row justify-content-center  mx-auto">
                                                <div className="col-6 mb-3" id='redlionsbtn' onClick={() => toggleSection('redlion')}>
                                                    <div
                                                        className=" text-white p-3 shadow"
                                                        style={{
                                                            backgroundColor: visibleSection === 'redlion' ? 'rgba(55, 71, 222, 0.15)' : 'white',
                                                            borderRadius: '30px',
                                                            width: '100%',
                                                            maxWidth: '350px',
                                                            cursor: 'pointer',
                                                        }}
                                                    >
                                                        <div className="align-items-center row ">
                                                            <div className='col-lg-4 col-sm-9'>
                                                                <img
                                                                    src={redLionsLogo}
                                                                    alt="Red Lions Logo"
                                                                    width="50"
                                                                    height="50"
                                                                    className="me-3 rounded-circle"
                                                                />
                                                            </div>
                                                            <div className='col-lg-6 col-sm-0'>
                                                                <h5 className="mb-1 fw-bold text-dark fs-6">RedLions</h5>
                                                                <small
                                                                    style={{
                                                                        color: 'rgba(70, 65, 230, 0.85)',
                                                                        fontWeight: '900',
                                                                    }}
                                                                >
                                                                    207-6 <span style={{ opacity: 0.7 }}>(20/20)</span>
                                                                </small>
                                                            </div>
                                                            <div className='col-2 '>
                                                                <p className='text-center text-primary' style={{ fontSize: '13px' }}> {visibleSection === 'redlion' ? '▲' : '▼'}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-6 mb-3" id='phoenixbtn' onClick={() => toggleSection('phoenix')}>
                                                    <div
                                                        className=" text-white p-3 shadow"
                                                        style={{
                                                            backgroundColor: visibleSection === 'phoenix' ? 'rgba(55, 71, 222, 0.15)' : 'white',
                                                            borderRadius: '20px',
                                                            width: '100%',
                                                            maxWidth: '350px',
                                                            cursor: 'pointer',
                                                        }}
                                                    >
                                                        <div className=" align-items-center row">
                                                            <div className='col-4'>
                                                                <img
                                                                    src={PhoenixLogo}
                                                                    alt="Red Lions Logo"
                                                                    width="50"
                                                                    height="50"
                                                                    className="me-3 rounded-circle"
                                                                />
                                                            </div>
                                                            <div className='col-6'>
                                                                <h5 className="mb-1 fw-bold text-dark fs-6">Phoenix11</h5>
                                                                <small
                                                                    style={{
                                                                        color: 'rgba(70, 65, 230, 0.85)',
                                                                        fontWeight: '900',
                                                                    }}
                                                                >
                                                                    204-10 <span style={{ opacity: 0.7 }}>(20/20)</span>
                                                                </small>
                                                            </div>
                                                            <div className='col-2'>
                                                                <p className='text-center text-primary' style={{ fontSize: '13px' }}> {visibleSection === 'phoenix' ? '▲' : '▼'}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='col-md-12 col-md-12 '>
                                                    <div className="container my-3">
                                                        <div
                                                            className="text-center text-success fw-semibold mx-auto"
                                                            style={{
                                                                backgroundColor: 'rgba(40, 167, 69, 0.2)', // transparent green (28a745 with 0.2 opacity)
                                                                borderRadius: '30px',
                                                                padding: '10px 20px',
                                                                maxWidth: '600px',
                                                            }}
                                                        >
                                                            Red Lions won the match by 3 runs
                                                        </div>
                                                    </div>

                                                </div>
                                                {(visibleSection === 'redlion' || visibleSection === '') && (
                                                    <div className='col-md-12 mb-3' id='relions'>
                                                        <Container fluid className="px-0">
                                                            <Tabs
                                                                defaultActiveKey="batting"
                                                                id="scorecard-tabs"
                                                                className="underline-tabs  shadow-lg"
                                                                fill
                                                                justify
                                                            >
                                                                <Tab eventKey="batting" title="Batting" className=''>
                                                                    <Batting />
                                                                </Tab>

                                                                <Tab eventKey="bowling" title="Bowling">
                                                                    <Bowling />
                                                                </Tab>
                                                                <Tab eventKey="fallofwicket" title="Fall of Wicket">
                                                                    <FallOfWicket />
                                                                </Tab>
                                                                <Tab eventKey="partnerships" title="Partnerships">
                                                                    <Partnerships />
                                                                </Tab>
                                                                <Tab eventKey="overs" title="Overs">
                                                                    <Overs />
                                                                </Tab>
                                                            </Tabs>
                                                        </Container>
                                                    </div>
                                                )}
                                                {visibleSection === 'phoenix' && (
                                                    <div className='col-md-12 col-md-12 mb-3' id='phoenix'>
                                                        <h4>Tab content for phoenix</h4>
                                                        <p>This content appears when you click phoenix.</p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </Tab>
                            </Tabs>
                        </div>
                        <div className='col-lg-3 col-sm-12 mt-3 d-none d-sm-block'>
                            <div className='downloadbg px-5'>
                                <p className='text-white text-start pt-4 m-0'>Cricket. Anytime. Anywhere.</p>
                                <h3 className='text-white text-start fw-bold'>Download the app now.</h3>
                                <div className='row pb-4'>
                                    <div className="col-6 p-1 ">
                                        <div className='d-flex gap-2 ps-2 px-1 border border-white' style={{ backgroundColor: 'black' }}>
                                            <h4><img src={playstore}></img></h4>
                                            <div>
                                                <p className='m-0 text-white mt-1' style={{ fontSize: '9px' }}>GET ON</p>
                                                <p className='text-white m-0' style={{ fontSize: '12px' }}>Google Play</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-6 p-1">
                                        <div className='d-flex gap-2 ps-2 px-1 border border-white' style={{ backgroundColor: 'black' }}>
                                            <h4><img src={apple}></img></h4>
                                            <div>
                                                <p className='m-0 text-white mt-1' style={{ fontSize: '8px' }}>Download on the</p>
                                                <p className='text-white m-0' style={{ fontSize: '13px' }}>App Store</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <img
                                alt="CrickStar"
                                src={Banner}
                                className='img-fluid d-none d-sm-block'
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Crickstar;
