function About() {
    return (
        <div className="section aboutSection" id="about">

            <h2>About Me</h2>

            <div className="aboutBlock">
                <h3>Professional summary</h3>
                <p>
                    Passionate full-stack developer skilled in ReactJS, React Native, Node.js,
                    Express.js, JavaScript, and MySQL. Experienced in building responsive applications,
                    integrating REST APIs, and developing scalable full-stack solutions.
                </p>
            </div>

            <div className="aboutBlock">
                <h3>Education</h3>
                <div className="eduList">
                    <div className="eduItem">
                        <strong>Vidya Jyothi Institute of Technology, Hyderabad</strong>
                        <span>B.Tech in Information Technology — CGPA: 7.9</span>
                        <span className="eduYears">2021 – 2025</span>
                    </div>
                    <div className="eduItem">
                        <strong>SR Junior College, Adilabad</strong>
                        <span>Intermediate (MPC) — CGPA: 9.0</span>
                        <span className="eduYears">2019 – 2021</span>
                    </div>
                    <div className="eduItem">
                        <strong>Telangana State Model School, Adilabad</strong>
                        <span>SSC — CGPA: 8.5</span>
                        <span className="eduYears">2019</span>
                    </div>
                </div>
            </div>

            <div className="aboutBlock">
                <h3>Certifications and training</h3>
                <ul className="aboutList">
                    <li>Frontend Developer Intern — SJM Pvt Ltd (Aug 2025)</li>
                    <li>Web Development Intern — Oasis Infobyte (July 2023)</li>
                    <li>Web Development Training — Internshala (Nov 2023)</li>
                    <li>Python Programming Certificate (2023)</li>
                    <li>College Hackathon 2024 — 1st prize</li>
                </ul>
            </div>

            <div className="aboutBlock">
                <h3>Extra-curricular</h3>
                <ul className="aboutList">
                    <li>
                        TEDx college event — organizing team member: coordinated activities and
                        planning for smooth execution.
                    </li>
                    <li>
                        College Hackathon 2024 — 1st prize: delivered an innovative technical solution
                        with the team under time constraints.
                    </li>
                </ul>
            </div>

            <div className="aboutBlock">
                <h3>Languages</h3>
                <p className="languagesLine">
                    English, Hindi, Telugu, Marathi, Gujarati
                </p>
            </div>

        </div>
    );
}

export default About;
