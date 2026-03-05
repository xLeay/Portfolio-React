// import { useState } from 'react'
import './App.css'
// import { Link } from 'react-router'

import Icon from './components/Icons'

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

                        <div className="projects-buttons">
                            <button>View all</button>
                            <button>
                                <Icon name='ArrowBottom' size={24} color='red'/>
                            </button>
                            <button></button>
                        </div>
                    </div>

                    <div className=""></div>
                </section>

                <p style={{ fontSize: '64px' }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore quos hic impedit architecto. Labore, fuga. Labore optio, rerum assumenda repellendus eos dignissimos ipsum alias animi officia ea fugiat iste! Molestiae!
                    Autem voluptates facilis voluptate porro voluptatibus illum eligendi magnam. Libero molestiae blanditiis perspiciatis temporibus corporis vero numquam itaque dignissimos debitis soluta ut, commodi quis veritatis, tempore illo eius ipsum officiis.
                    Atque perspiciatis esse vero repudiandae officia consectetur repellat rem aliquid, expedita distinctio, quas odio perferendis voluptatibus recusandae! Sint vero, quam dignissimos non doloribus quidem laboriosam dolor eum natus atque adipisci.
                    Ut vero soluta esse quia nam veniam provident? At tempora quo accusamus laudantium, eum totam tenetur soluta. Officia nesciunt iure ratione beatae, veritatis ipsum rem mollitia officiis perferendis vitae quas?
                    Amet, quaerat voluptatem. Distinctio pariatur quaerat officiis voluptatum culpa, non officia. Labore explicabo, nihil a aliquid repellendus sequi id ipsam nulla, est, illum amet vitae mollitia autem sapiente repudiandae quasi?
                    Ea illo et, eveniet optio sapiente harum facilis explicabo dolor iure aliquid quos accusamus, asperiores corporis sequi blanditiis voluptatum nesciunt unde error consequuntur, reiciendis ducimus adipisci placeat. Aperiam, ab ad.
                    Cum ut adipisci sequi, voluptate amet aspernatur nemo harum sunt laudantium alias ea provident magni a autem veniam id doloremque, expedita itaque nobis voluptas! Sed eius non repudiandae voluptas eligendi.
                    Id sit, laborum animi officia dolor alias eos beatae cum nam, quia ea debitis! Odit, eos voluptas sunt cum, doloribus, id recusandae temporibus vitae in voluptatibus unde hic ullam dignissimos.
                    Consectetur ratione, accusamus illum ullam, quis quos culpa iure, aperiam perspiciatis facere quia veniam necessitatibus aspernatur aliquam sed nostrum. Aliquid laborum officiis mollitia quis delectus dolorem cupiditate sunt, culpa iste.
                    Voluptatibus possimus doloribus laudantium eligendi. Temporibus dolorem accusamus, nobis, perspiciatis quia error suscipit ratione repellendus nemo obcaecati, reiciendis a nostrum et distinctio nisi officiis! Veniam placeat saepe nostrum vitae esse!</p>
            </div>
        </>
    )
}

export default App
