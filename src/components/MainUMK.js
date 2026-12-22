import React, { Component } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../styles/MainHome.css";
import UMK from "../data/umkm2.js";

class MainUMK extends Component {
  render() {
    return (
      <Container>
        <Row className="justify-content-md-center">
          <Col md="auto">
            <h2 className="title-text"> UMKM Pilihan </h2>
            <p className="descrip-text">
              Temukan keindahan Indonesia dengan mengunjungi UMKM pilihan
            </p>
          </Col>
        </Row>
        <Row>
          {UMK.map((value) => (
            <Col lg="3" key={value.id}>
              <Link to={`/destinasi/${value.id}`}>
                <Card className="bg-dark text-white card-destinasi">
                  <Card.Img
                    className="card-image"
                    src={value.gambar}
                    alt={value.nama}
                  />
                  <Card.ImgOverlay>
                    <Card.Text className="text-center">
                      {value.nama}
                    </Card.Text>
                  </Card.ImgOverlay>
                </Card>
              </Link>
            </Col>
          ))}
        </Row>
      </Container>
    );
  }
}

export default MainUMK;
