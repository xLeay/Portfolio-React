import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { BrowserRouter, Route, Routes } from "react-router";

import App from './App.tsx';
import './index.css';

import BoggleProject from './pages/BoggleProject.tsx';
import MontSaintMichelProject from './pages/MontSaintMichelProject.tsx';
import Projects from './pages/Projects.tsx';
import ThesesvizProject from './pages/ThesesvizProject.tsx';
import TrocleProject from './pages/TrocleProject.tsx';
import VillinnovProject from './pages/VillinnovProject.tsx';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/projects" element={<Projects />} />

                <Route path="/projects/trocle" element={<TrocleProject />} />
                <Route path="/projects/mont-saint-michel" element={<MontSaintMichelProject />} />
                <Route path="/projects/boggle" element={<BoggleProject />} />
                <Route path="/projects/vill-innov" element={<VillinnovProject />} />
                <Route path="/projects/thesesviz" element={<ThesesvizProject />} />
            </Routes>
        </BrowserRouter>
    </StrictMode>,
)
