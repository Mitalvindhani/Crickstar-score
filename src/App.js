// import { BrowserRouter, Route, Routes } from 'react-router-dom';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
//import TabDropdownLayout from './components/abc';
import Crickstar from './components/crickstar';

function App() {
  return (
      <Routes>
        <Route path="/:tabsName/:matchId/:matchType" element={<Crickstar />} />
      </Routes>
  );
}

export default App;
