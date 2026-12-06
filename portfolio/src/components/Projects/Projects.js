import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle"
import portfolio from '../../Assets/Projects/portfolio.png'
import faceexp from '../../Assets/Projects/faceemotion.png'
import codeFluxHome from "../../Assets/Projects/homePagec.png"
import snakifyHome from "../../Assets/Projects/homepage.png"

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={codeFluxHome}
              isBlog={false}
              title="CodoFlux"
              description="An AI-powered coding and learning platform built with the MERN Stack. It supports code execution for multiple programming languages, DSA practice, AI tutor, user authentication, leaderboards, and learning progress tracking."
              ghLink="https://github.com/manoojsajjan/codeflux-Learning-platform-"
            // demoLink="YOUR_DEPLOYMENT_LINK"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={snakifyHome}
              isBlog={false}
              title="Snakeify"
              description="A full-stack food delivery application built using React, Node.js, Express, and MongoDB. Includes authentication, cart management, online ordering, payment integration, and responsive UI."
              ghLink="https://github.com/manoojsajjan/snackify-food-delivery-app"
            // demoLink="YOUR_DEPLOYMENT_LINK"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={faceexp}
              isBlog={false}
              title="Face Expression Detection"
              description="Implemented a deep learning model to detect and classify human facial expressions into emotions such as Happy, Sad, and Neutral using live webcam input."
              ghLink="https://github.com/manoojsajjan"
            // demoLink="YOUR_DEPLOYMENT_LINK"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={portfolio}
              isBlog={false}
              title="Developer Portfolio"
              description="A responsive personal portfolio showcasing projects, skills, resume, GitHub contributions, and contact information. Built with React.js and Bootstrap."
              ghLink="YOUR_GITHUB_LINK"
            // demoLink="YOUR_DEPLOYMENT_LINK"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
