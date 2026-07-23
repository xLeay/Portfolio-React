import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { BrowserRouter, Route, Routes } from "react-router";

import App from './App.tsx';
import './index.css';
import Projects from './pages/Projects.tsx';
import TrocleProject from './pages/TrocleProject.tsx';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/projects" element={<Projects />} />

                <Route path="/projects/trocle" element={<TrocleProject />} />
                {/* <Route path="/projects/mont-saint-michel" element={<MontSaintMichelProject />} />
                <Route path="/projects/boggle" element={<BoggleProject />} />
                <Route path="/projects/vill-inov" element={<VillInovProject />} />
                <Route path="/projects/theseviz" element={<ThesevizProject />} /> */}
            </Routes>
        </BrowserRouter>
    </StrictMode>,
)
