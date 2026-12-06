import React from "react";
import { Container, Row, Col } from "react-bootstrap";

import Particle from "../Particle";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import Toolstack from "./Toolstack";

import laptopImg from "../../Assets/about.png";

function About() {
  return (
    <section className="about-page">
      <Particle />

      <Container fluid className="about-section">
        <Container>
          {/* ABOUT INTRODUCTION */}
          <Row className="about-intro-row align-items-center">
            <Col md={7} className="about-content">
              <p className="about-small-title">GET TO KNOW ME</p>

              <h1 className="about-page-title">
                Know Who <strong className="purple">I Am</strong>
              </h1>

              <p className="about-title-description">
                A passionate developer focused on building modern web
                applications and improving problem-solving skills.
              </p>

              <Aboutcard />
            </Col>

            <Col md={5} className="about-img">
              <div className="about-image-wrapper">
                <img
                  src={laptopImg}
                  alt="Manooj Sajjan working on software development"
                  className="img-fluid about-main-image"
                />
              </div>
            </Col>
          </Row>

          {/* TECHNICAL SKILLS */}
          <section className="about-skills-section">
            <p className="about-section-label">MY EXPERTISE</p>

            <h1 className="project-heading">
              Technical <strong className="purple">Skills</strong>
            </h1>

            <p className="about-section-description">
              Technologies and programming languages I use to build projects
              and solve problems.
            </p>

            <Techstack />
          </section>

          {/* DEVELOPMENT TOOLS */}
          <section className="about-tools-section">
            <p className="about-section-label">MY WORKSPACE</p>

            <h1 className="project-heading">
              Development <strong className="purple">Tools</strong>
            </h1>

            <p className="about-section-description">
              Tools and platforms I use during development and project
              management.
            </p>

            <Toolstack />
          </section>

          {/* GITHUB ACTIVITY */}
          <section className="about-github-section">
            <p className="about-section-label">MY CODING JOURNEY</p>

            <h1 className="project-heading">
              GitHub <strong className="purple">Activity</strong>
            </h1>

            <p className="about-section-description">
              A glimpse into my coding activity, projects, and continuous
              learning journey.
            </p>

            <Github />
          </section>
        </Container>
      </Container>
    </section>
  );
}

export default About;