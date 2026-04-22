function Hero() {
    return (
        <div className="hero" id="home">

            <span className="badge">Open to full-time opportunities</span>

            <h1>
                Hi, I&apos;m <span>Praveen Kumar</span><br />
                Full-stack developer
            </h1>

            <p>
                Passionate full-stack developer skilled in ReactJS, React Native, Node.js,
                Express.js, JavaScript, and MySQL. I build responsive apps, integrate REST APIs,
                and ship scalable solutions end to end.
            </p>

            <div className="heroButtons">

                <a href="#contact">
                    <button type="button" className="primary">Get in touch</button>
                </a>

                <a href="/PraveenKumar.pdf" download>
                    <button type="button" className="secondary">Download CV</button>
                </a>

            </div>

        </div>
    );
}

export default Hero;
