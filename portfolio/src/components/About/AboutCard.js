import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>

        <h2 className="mb-4">
          About <span className="purple">Me</span>
        </h2>

        <p className="about-text">
          Hello! I'm <span className="purple">Manooj Sajjan</span>, a passionate
          <span className="purple"> Full Stack (MERN) Developer </span>
          from <span className="purple">Raichur, Karnataka</span>.

          <br /><br />

          I am currently pursuing my
          <span className="purple"> Bachelor of Computer Applications (BCA)</span>
          at <span className="purple">LVD College, Raichur</span>.

          <br /><br />

          I enjoy building scalable web applications using the MERN Stack,
          solving Data Structures & Algorithms with Python, and continuously
          learning new technologies to become a better software engineer.

          <br /><br />

          My goal is to work as a Software Developer where I can solve
          real-world problems and contribute to impactful products.
        </p>

        <h4 className="mt-4 mb-3">
          Beyond Coding
        </h4>

        <ul className="about-activity">

          <li>
            <ImPointRight />
            Building Personal Projects 💻
          </li>

          <li>
            <ImPointRight />
            Solving DSA Problems 🧩
          </li>

          <li>
            <ImPointRight />
            Learning New Technologies 🚀
          </li>

          <li>
            <ImPointRight />
            Listening Music 🎵
          </li>

          <li>
            <ImPointRight />
            Exploring New Places 🌍
          </li>

        </ul>

        <div className="quote-box">

          "Consistency beats talent when talent doesn't work consistently."

        </div>

        <footer className="blockquote-footer mt-4">

          Manooj Sajjan

        </footer>

      </Card.Body>
    </Card>
  );
}

export default AboutCard;