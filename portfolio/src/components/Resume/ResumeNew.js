import React, { useState, useEffect } from "react";
import { Container, Row,Col } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Particle from "../Particle";
import pdf from "../../Assets/../Assets/SendingEmail3 (1).pdf";
import { AiOutlineDownload } from "react-icons/ai";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {

    const resize = () => setWidth(window.innerWidth);

    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);

  }, []);

  return (

    <Container fluid className="resume-section">

      <Particle />

      <Container>

        <div className="resume-header">

          <span className="resume-badge">
            Resume
          </span>

          <h1>

            My <span className="purple">Resume</span>

          </h1>

          <p>

            Download my resume or preview it below.

          </p>

          <Button
            href={pdf}
            target="_blank"
            className="resume-download-btn"
          >

            <AiOutlineDownload />

            Download Resume

          </Button>

        </div>

        <Row className="justify-content-center">

          <Col lg={10}>

            <div className="resume-card">

              <Document
                file={pdf}
              >

                <Page
                  pageNumber={1}
                  scale={width > 992 ? 1.6 : width > 768 ? 1.1 : .65}
                />

              </Document>

            </div>

          </Col>

        </Row>

      </Container>

    </Container>

  );

}

export default ResumeNew;
