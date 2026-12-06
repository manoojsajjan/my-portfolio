import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  AiFillGithub,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn, FaHeart } from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">

      <Container>

        <Row className="align-items-center">

          <Col lg={4} md={12} className="footer-left">

            <h4>Manooj Sajjan</h4>

            <p>
              MERN Stack Developer | Python Developer
            </p>

          </Col>

          <Col lg={4} md={12} className="footer-center">

            <p>

              © {year} All Rights Reserved

            </p>

            <span>

              Built with <FaHeart className="heart-icon" /> using React

            </span>

          </Col>

          <Col lg={4} md={12} className="footer-right">

            <a
              href="https://github.com/manoojsajjan"
              target="_blank"
              rel="noreferrer"
            >
              <AiFillGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/manoojsajjan/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://www.instagram.com/manooj.sajjan1123"
              target="_blank"
              rel="noreferrer"
            >
              <AiFillInstagram />
            </a>

          </Col>

        </Row>

      </Container>

    </footer>
  );
}

export default Footer;