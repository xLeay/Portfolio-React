// import { useState } from 'react'
import './styles/app.css'
// import { Link } from 'react-router'

// import Icon from './components/Icons'
import Button from './components/controls/Button'



function App() {

    return (
        <>
            <div className="main">
                <h1>
                    My name is Yaël, a french <span className="bold">web</span> and <br />
                    <span className="bold">mobile developper</span>
                </h1>

                <section className='bd'>
                    <div className="section-header">
                        <p className="black">Projects</p>

                        <div className="projects-buttons flex">
                            <Button label="View all" />
                            <Button icon='ArrowLeft' />
                            <Button icon='ArrowRight' />
                        </div>
                    </div>

                    <div className="section-content grid">
                        <div className="project-card">
                            <div className="project-image"></div>
                            <p className="project-info black">Mont-Saint-Michel</p>
                        </div>
                        <div className="project-card">
                            <div className="project-image"></div>
                            <p className="project-info black">Boggle</p>
                        </div>
                        <div className="project-card">
                            <div className="project-image"></div>
                            <p className="project-info black">Vill'Inov</p>
                        </div>
                        <div className="project-card">
                            <div className="project-image"></div>
                            <p className="project-info black">Theseviz</p>
                        </div>
                    </div>
                </section>


                <section className='bd'>
                    <div className="section-header">
                        <p className="black">Career</p>
                    </div>

                    <div className="section-content grid">
                        <div className="project-card">
                            <div className="project-image"></div>
                            <p className="project-info black">Mont-Saint-Michel</p>
                        </div>
                        <div className="project-card">
                            <div className="project-image"></div>
                            <p className="project-info black">Boggle</p>
                        </div>
                        <div className="project-card">
                            <div className="project-image"></div>
                            <p className="project-info black">Vill'Inov</p>
                        </div>
                        <div className="project-card">
                            <div className="project-image"></div>
                            <p className="project-info black">Theseviz</p>
                        </div>
                    </div>
                </section>


                <section className='bd'>
                    <div className="section-header">
                        <p className="black">Contact</p>
                    </div>

                    <div className="section-content flex">
                        <div className="contact-group flex">
                            <p className='contact-tip'>You can contact me by email. You can also download my resume underneath.</p>

                            <div className="contact_buttons-container flex">
                                <Button label="Send an email" variant='primary' size='large' icon='At' onClick={() => {
                                    window.location.href = 'mailto:yael.coeffier@gmail.com';
                                }} />
                                <Button label="Resume" variant='secondary' size='large' icon='Download' onClick={() => window.open('/resume.pdf', '_blank')} />
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}

export default App
