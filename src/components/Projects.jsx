function Projects() {

    return (

        <div className="section" id="projects">

            <h2>Projects</h2>

            <div className="projects">

                <div className="projectCard">

                    <h3>Developer portfolio</h3>

                    <p>
                        Personal portfolio built with React, Vite, and Tailwind-oriented styling to
                        present experience, projects, and contact. Includes smooth in-page
                        navigation, responsive layout, and CV download.
                    </p>

                    <div className="projectButtons">

                        <a
                            href="#home"
                        >
                            This site
                        </a>

                        <a
                            href="https://github.com/yourusername/praveen-portfolio"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Source code (update URL)
                        </a>

                    </div>

                </div>

                <div className="projectCard">

                    <h3>Marokurkshetram News App</h3>

                    <p>
                        React Native and Expo news app with JavaScript: full front-end, clean
                        navigation, API-driven screens, responsive layout, and performance-focused
                        UI. Git on main branch for collaboration and maintainable structure.
                    </p>

                    <div className="projectButtons">

                        <a
                            href="https://play.google.com/store/apps/details?id=com.sjm.marokurukshetram"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Play Store
                        </a>

                    </div>

                </div>

                <div className="projectCard">

                    <h3>Marokurkshetram website</h3>

                    <p>
                        Responsive site with ReactJS, Tailwind CSS, Vite, and JavaScript: dynamic
                        news and events via APIs, category filters, multilingual UI, smooth
                        transitions, and aligned patterns with the mobile team. Reduced unnecessary
                        re-renders for snappier UI.
                    </p>

                    <div className="projectButtons">

                        <a
                            href="https://marokurukshetram.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Live website
                        </a>

                    </div>

                </div>

                <div className="projectCard">

                    <h3>Safe gas detection (IoT)</h3>

                    <p>
                        IoT prototype with MQ-series sensors, Arduino, and Python for real-time
                        monitoring and automatic alarms on hazardous leaks. Low-cost approach
                        suited to smart homes and small industrial setups; improved hazard response
                        efficiency by about 40%.
                    </p>

                </div>

            </div>

        </div>

    )

}

export default Projects
