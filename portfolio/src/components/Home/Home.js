import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import homeLogo from "../../Assets/home-main.svg";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";

import {
  AiFillGithub,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn, FaDownload } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";

function Home() {
  return (
    <section className="portfolio-home">
      <Container fluid className="home-section" id="home">
        <Particle />

        <Container className="home-content">
          <Row className="align-items-center min-vh-100">

            {/* LEFT SIDE */}
            <Col lg={7} md={12} className="home-left">

              <span className="hero-tag">
                👋 Welcome To My Portfolio
              </span>

              <h1 className="hero-title">
                Hi, I'm
                <br />
                <span className="gradient-text">
                  Manooj Sajjan
                </span>
              </h1>

              <div className="type-box">
                <Type />
              </div>

              <p className="hero-description">
                Passionate MERN Stack Developer dedicated to building
                scalable, responsive, and user-friendly web applications.
                I enjoy solving Data Structures & Algorithms using Python
                and continuously learning modern technologies to solve
                real-world problems.
              </p>

              {/* Skills */}

              <div className="skill-wrapper">

                <span>React</span>

                <span>Node.js</span>

                <span>Express</span>

                <span>MongoDB</span>

                <span>Python</span>

                <span>JavaScript</span>

                <span>SQL</span>

                <span>DSA</span>

              </div>

              {/* Buttons */}

              <div className="hero-buttons">

                <a href="#project" className="btn-primary-custom">

                  Explore Projects

                  <HiArrowRight />

                </a>

                <a href="/resume.pdf" className="btn-secondary-custom">

                  <FaDownload />

                  Resume

                </a>

              </div>

              {/* Social */}

              <div className="social-wrapper">

                <a
                  href="YOUR_GITHUB_LINK"
                  target="_blank"
                  rel="noreferrer"
                >
                  <AiFillGithub />
                </a>

                <a
                  href="YOUR_LINKEDIN_LINK"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaLinkedinIn />
                </a>

                <a
                  href="YOUR_INSTAGRAM_LINK"
                  target="_blank"
                  rel="noreferrer"
                >
                  <AiFillInstagram />
                </a>

              </div>

            </Col>

            {/* RIGHT */}

            <Col lg={5} md={12} className="home-right">

              <div className="image-card">

                <img
                  src={homeLogo}
                  alt="Developer"
                  className="img-fluid hero-image"
                />

              </div>

            </Col>

          </Row>
        </Container>
      </Container>

      <Home2 />
    </section>
  );
}

export default Home;