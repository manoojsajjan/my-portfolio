import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row className="align-items-center">
          <Col md={8} className="home-about-description">
            <p className="about-small-title">ABOUT ME</p>

            <h1 className="about-main-title">
              LET ME <span className="purple">INTRODUCE</span> MYSELF
            </h1>

            <p className="home-about-body">
              Hi! I'm <b className="purple">Manooj Sajjan</b>, a passionate
              developer who enjoys transforming ideas into modern and
              user-friendly web applications.
              <br />
              <br />
              My primary interest is in
              <b className="purple"> MERN Stack Development</b>, where I build
              full-stack applications using
              <i>
                <b className="purple">
                  {" "}
                  MongoDB, Express.js, React.js, and Node.js.
                </b>
              </i>
              <br />
              <br />
              I'm also passionate about
              <b className="purple"> Python and Data Structures & Algorithms</b>.
              I enjoy solving coding problems, improving my problem-solving
              skills, and learning efficient approaches to complex challenges.
              <br />
              <br />
              I have experience working with
              <i>
                <b className="red">
                  {" "}
                  HTML, CSS, JavaScript, Node.js, MongoDB, Mongoose, C, C++,
                  Python, and Java.
                </b>
              </i>
              <br />
              <br />
              I'm also exploring
              <b className="purple">
                {" "}
                Machine Learning and Artificial Intelligence
              </b>
              , with a strong interest in building intelligent applications
              that solve real-world problems.
              <br />
              <br />
              I love learning new technologies, building projects, and
              continuously improving myself as a
              <b className="purple"> Full Stack Developer.</b>
            </p>
          </Col>

          <Col md={4} className="myAvtar">
            <Tilt
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              perspective={1000}
              scale={1.05}
              transitionSpeed={1500}
              gyroscope={true}
            >
              <div className="avatar-wrapper">
                <img
                  src={myImg}
                  className="img-fluid about-avatar"
                  alt="Manooj Sajjan developer avatar"
                />
              </div>
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;