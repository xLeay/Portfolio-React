import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";
import { useNavigate } from 'react-router';
import './styles/app.css';

import Icon from './components/Icons';
import Button from './components/controls/Button';
import Card from './components/display/Card';
import Circle from './components/display/Circle';
import TimelineBar from './components/display/TimelineBar';


// function Projects() {
//     const [emblaRef] = useEmblaCarousel({ align: "end" })

//     const projects = [
//         {
//             id: 1,
//             title: "Mont-Saint-Michel",
//             url: "https://via.placeholder.com/150",
//         },
//         {
//             id: 2,
//             title: "Boggle",
//             url: "https://via.placeholder.com/150",
//         },
//         {
//             id: 3,
//             title: "Vill'Inov",
//             url: "https://via.placeholder.com/150",
//         },
//         {
//             id: 4,
//             title: "Theseviz",
//             url: "https://via.placeholder.com/150",
//         },
//     ]

//     return (
//         <div className="section-content grid" ref={emblaRef}>
//             {projects.map(p => (
//                 <div className="project-card" key={p.id}>
//                     <div className="project-image">
//                         <Card>
//                             <img src={p.url} alt={p.title} />
//                         </Card>
//                     </div>
//                     <p className="project-info black">{p.title}</p>
//                 </div>
//             ))}
//         </div>
//     )
// }

function Projects() {
    const [emblaRef] = useEmblaCarousel({ align: "start" });

    const projects = [
        { id: 1, title: "Trocle", url: `https://placehold.net/1.png` },
        { id: 2, title: "Mont-Saint-Michel", url: `https://placehold.net/2.png` },
        { id: 3, title: "Boggle", url: `https://placehold.net/3.png` },
        { id: 4, title: "Vill'Inov", url: `https://placehold.net/4.png` },
        { id: 5, title: "Theseviz", url: `https://placehold.net/5.png` },
    ];

    return (
        <div className="embla" style={{ userSelect: "none" }} ref={emblaRef}>
            <div className="embla__container">
                {projects.map((p) => (
                    <div className="embla__slide project-card" key={p.id}>
                        <div className="project-image">
                            <Card aspectRatio="4 / 5" width="auto" overflow="hidden">
                                <img src={p.url} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </Card>
                        </div>
                        <p className="project-info black">{p.title}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

function App() {

    const navigate = useNavigate();

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const sections = ['main', 'projects', 'career', 'contact'];
    const [selectedSection, setSelectedSection] = useState('projects');


    const [heure, setHeure] = useState('');

    const iconBasedOnSun = heure >= '06:00' && heure <= '20:00' ? 'LightMode' : 'DarkMode';
    const iconColor = iconBasedOnSun === 'LightMode' ? 'var(--yellow)' : 'var(--purple)';


    useEffect(() => {
        const interval = setInterval(() => {
            setHeure(new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }));
        }, 1000);
        return () => clearInterval(interval);
    }, []);


    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setSelectedSection(entry.target.id);
                    }
                });
            },
            {
                threshold: 0.5,
            }
        );

        sections.forEach((section) => {
            const element = document.getElementById(section);
            if (element) {
                observer.observe(element);
            }
        });

        return () => {
            observer.disconnect();
        };
    }, []);


    return (
        <>
            <div className="main" id="main">
                <h1>
                    My name is Yaël, a french <span className="bold">web</span> and <br />
                    <span className="bold">mobile developper</span>
                </h1>

                <section className=''>
                    <div className="section-header" id="projects">
                        <p className="black">Projects</p>

                        <div className="projects-buttons flex">
                            <Button label="View all" onClick={() => navigate('/projects')} />
                        </div>
                    </div>

                    <Projects />
                </section>


                <section className=''>
                    <div className="section-header" id="career">
                        <p className="black">Career</p>
                    </div>

                    <div className="career-content flex">

                        <div className="career-self flex">
                            <div className="timeline-container flex"><TimelineBar /></div>
                        </div>

                        <div className="career-self flex">
                            <Icon name="Commit" size={48} color="var(--primary)" />
                            <p className='date'>September, 2026 - July, 2028 <span className='bold'>(Ongoing)</span></p>
                        </div>

                        <div className="career-self flex">
                            <div className="timeline-container flex"><TimelineBar percentage height={100} /></div>

                            <div className="school-container flex">
                                <div className="school-info flex">
                                    <div className="school-group flex">
                                        <p className='school black'>EFREI</p>
                                        <Circle size={8} />
                                        <p className='diploma'>Master in Software Architecture and Development</p>
                                    </div>
                                    <p className='place'>Engineering school, Villejuif (94800)</p>
                                </div>

                                <Card padding='var(--spacing-400)' onClick={() => window.open('https://www.efrei.fr/', '_blank')}>
                                    <div className="school-img">
                                        <img src="/src/assets/Efrei_logo.svg" style={{ height: '90px', objectFit: 'contain' }} alt="EFREI" />
                                    </div>
                                </Card>
                            </div>
                        </div>

                        <div className="career-self flex">
                            <Icon name="Commit" size={48} />
                            <p className='date'>September, 2021 - July, 2024</p>
                        </div>

                        <div className="career-self flex">
                            <div className="timeline-container flex"><TimelineBar percentage height={100} /></div>

                            <div className="school-container flex">
                                <div className="school-info flex">
                                    <div className="school-group flex">
                                        <p className='school black'>Gustave Eiffel</p>
                                        <Circle size={8} />
                                        <p className='diploma'>Bachelor of Application realization: design, development, validation</p>
                                    </div>
                                    <p className='place'>University, Champs-sur-Marne (77420)</p>
                                </div>

                                <Card padding='var(--spacing-400)' onClick={() => window.open('https://www.univ-gustave-eiffel.fr/', '_blank')}>
                                    <div className="school-img">
                                        <img src="/src/assets/UGE_logo.svg" style={{ height: '90px', objectFit: 'contain' }} alt="Gustave Eiffel University" />
                                    </div>
                                </Card>
                            </div>
                        </div>

                        <div className="career-self flex">
                            <Icon name="Commit" size={48} />
                            <p className='date'>September, 2018 - July, 2021</p>
                        </div>

                        <div className="career-self flex">
                            <div className="timeline-container flex"><TimelineBar percentage height={100} /></div>

                            <div className="school-container flex">
                                <div className="school-info flex">
                                    <div className="school-group flex">
                                        <p className='school black'>Pierre de Coubertin</p>
                                        <Circle size={8} />
                                        <p className='diploma'>Bachelor of Science and Technology for Industry and Sustainable Development</p>
                                    </div>
                                    <p className='place'>High School, Meaux (77100)</p>
                                </div>

                                <Card padding='var(--spacing-400)' onClick={() => window.open('https://www.coubertin-meaux.fr/', '_blank')}>
                                    <div className="school-img">
                                        <img src="/src/assets/Coubertin_logo.svg" style={{ height: '90px', objectFit: 'contain' }} alt="Pierre de Coubertin High School" />
                                    </div>
                                </Card>
                            </div>
                        </div>
                    </div>
                </section>


                <section className=''>
                    <div className="section-header" id="contact">
                        <p className="black">Contact</p>
                    </div>

                    <div className="section-content flex">
                        <div className="contact-group flex">
                            <p className='contact-tip'>You can contact me by email. You can also download my resume underneath.</p>

                            <div className="contact_buttons-container flex">
                                <Button label="Send an email" variant='primary' size='large' icon='At' onClick={() => {
                                    window.location.href = 'mailto:yael.coeffier@gmail.com';
                                }} />
                                <Button label="Resume" variant='secondary' size='large' icon='Download' onClick={() => window.open('/src/pdf/CV_Yaël_COËFFIER.pdf', '_blank')} />
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <nav className='flex'>
                <div className="nav-left flex">
                    <a href="/" onClick={(e) => { e.preventDefault(); scrollToSection('main'); }}>
                        <img src="/src/assets/logo.svg" width={32} alt="Logo" />
                    </a>
                </div>
                <div className="nav-center flex">
                    <Button label="Projects" size='navigation' iconPosition='left' icon='Object' variant={selectedSection === 'projects' ? 'navSelected' : 'nav'} onClick={() => scrollToSection('projects')} />
                    <Button label="Career" size='navigation' iconPosition='left' icon='Timeline' variant={selectedSection === 'career' ? 'navSelected' : 'nav'} onClick={() => scrollToSection('career')} />
                    <Button label="Contact" size='navigation' iconPosition='left' icon='At' variant={selectedSection === 'contact' ? 'navSelected' : 'nav'} onClick={() => scrollToSection('contact')} />
                </div>
                <div className="nav-right flex">
                    <Button label={heure} size='navigation' iconPosition='left' icon={iconBasedOnSun} variant='nav' iconColor={iconColor} />
                </div>
            </nav>

            <footer><p>© 2026 Yaël COËFFIER • v5.0 • All rights reserved. </p></footer>
        </>
    )
}

export default App
