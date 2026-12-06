import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { BsGithub } from "react-icons/bs";
import { CgWebsite } from "react-icons/cg";

function ProjectCards(props) {
  return (
    <Card className="project-card-view">

      <div className="project-image-wrapper">
        <Card.Img
          variant="top"
          src={props.imgPath}
          alt={props.title}
          className="project-image"
        />
      </div>

      <Card.Body className="project-card-body">

        <Card.Title className="project-title">
          {props.title}
        </Card.Title>

        <Card.Text className="project-description">
          {props.description}
        </Card.Text>

        <div className="project-buttons">

          <Button
            href={props.ghLink}
            target="_blank"
            className="project-btn github-btn"
          >
            <BsGithub />
            <span>GitHub</span>
          </Button>

          {!props.isBlog && props.demoLink && (
            <Button
              href={props.demoLink}
              target="_blank"
              className="project-btn live-btn"
            >
              <CgWebsite />
              <span>Live Demo</span>
            </Button>
          )}

        </div>

      </Card.Body>

    </Card>
  );
}

export default ProjectCards;