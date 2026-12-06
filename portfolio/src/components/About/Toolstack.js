import React from "react";
import { Col, Row } from "react-bootstrap";
import macOs from "../../Assets/TechIcons/Apple MacOSX.svg";
import chrome from "../../Assets/TechIcons/Google Chrome.svg";
import vsCode from "../../Assets/TechIcons/vscode.svg";
import intelliJ from "../../Assets/TechIcons/intellij-idea.svg";

function Toolstack() {
  return (

    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>

      <Col xs={6} md={2} className="tech-icons">
        <img style={{width:'130px',height:'130px'}} src={vsCode} alt="" className="tech-icon-images" />
        <div className="tech-icons-text">VS Code</div>
      </Col>

      <Col xs={6} md={2} className="tech-icons">
        <img style={{width:'130px',height:'130px'}} src={chrome} alt="" className="tech-icon-images" />
        <div className="tech-icons-text">Chrome</div>
      </Col>

      {/* <Col xs={6} md={2} className="tech-icons">
        <img src={git} alt="" className="tech-icon-images" />
        <div className="tech-icons-text">Git</div>
      </Col>

      <Col xs={6} md={2} className="tech-icons">
        <img src={github} alt="" className="tech-icon-images" />
        <div className="tech-icons-text">GitHub</div>
      </Col> */}

      {/* <Col xs={6} md={2} className="tech-icons">
        <img src={postman} alt="" className="tech-icon-images" />
        <div className="tech-icons-text">Postman</div>
      </Col> */}

      {/* <Col xs={6} md={2} className="tech-icons">
<img src={mongodb} alt="" className="tech-icon-images"/>
<div className="tech-icons-text">MongoDB</div>
</Col> */}

    </Row>

  );
}

export default Toolstack;
