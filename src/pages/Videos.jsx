import React from "react";
import {
  Container,
  Row,
  Col,
  Ratio,
  Card,
  Badge,
  Button,
} from "react-bootstrap";
import { articles } from "../data";

const Videos = () => {
  return (
    <div className="py-5">
      <Container>
        {/* Simple & Clean Header */}
        <div className="text-center mb-5 pb-3">
          <h1 className="display-5 mb-3">Video Tutorials</h1>
          <p className="mx-auto text-muted" style={{ maxWidth: "600px" }}>
            A curated collection of professional lessons designed to help you
            master new skills at your own pace.
          </p>
          <div className="d-flex justify-content-center gap-3 mt-4">
            <Button variant="primary" className="rounded-pill">
              All Tutorials
            </Button>
           
          </div>
        </div>

        {/* Minimalist Grid */}
        <Row className="g-4">
          {articles.map((article) => (
            <Col key={article.id} xs={12} md={6} lg={4}>
              <Card className="border-0 bg-transparent video-item">
                {/* Video Container - Simple and Rounded */}
                <div className="rounded-video shadow-sm mb-3">
                  <Ratio aspectRatio="16x9">
                    <iframe
                      src={article.videoUrl}
                      title={article.title}
                      allowFullScreen></iframe>
                  </Ratio>
                </div>

                <Card.Body className="p-0">
                  <div className="d-flex align-items-center justify-content-between mb-2">
                    <span className="text-accent fw-bold small text-uppercase letter-spacing-1">
                      {article.category || "Design"}
                    </span>
                    <span className="text-muted small">12 mins</span>
                  </div>

                  <h4 className="mb-2 text-dark">{article.title}</h4>

                  <p className="small text-muted mb-3 line-clamp-2">
                    Explore the core principles of {article.title} in this
                    expert-led video session.
                  </p>

                  <Button
                    variant="link"
                    className="p-0 text-decoration-none fw-bold text-primary small d-flex align-items-center gap-2">
                    WATCH TUTORIAL <span>→</span>
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Simple Load More */}
        <div className="text-center mt-5">
          <hr className="mb-5 opacity-10" />
          <Button variant="outline-dark" className="px-5 rounded-pill">
            View All Content
          </Button>
        </div>
      </Container>
    </div>
  );
};

export default Videos;
