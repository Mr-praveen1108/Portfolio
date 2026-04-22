function Skills() {
    return (
        <div className="section skillsSection" id="skills">
            <h2>Technical skills</h2>

            <div className="skillsGrid">
                <div className="skillCard">
                    <h3>Languages</h3>
                    <p>JavaScript, Python, C</p>
                </div>
                <div className="skillCard">
                    <h3>Backend</h3>
                    <p>
                        Node.js, Express.js (basics), RESTful API development, MVC architecture,
                        middleware
                    </p>
                </div>
                <div className="skillCard">
                    <h3>Databases</h3>
                    <p>MySQL</p>
                </div>
                <div className="skillCard">
                    <h3>Web</h3>
                    <p>HTML, CSS, Bootstrap, Tailwind CSS</p>
                </div>
                <div className="skillCard">
                    <h3>Mobile</h3>
                    <p>
                        React Native, Expo, navigation, API integration, responsive UI, state
                        management, debugging, app deployment basics
                    </p>
                </div>
                <div className="skillCard">
                    <h3>Tools</h3>
                    <p>
                        Git, GitHub (branching, pull requests), Postman, VS Code, npm, Cursor
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Skills;
