import React from "react";
import Container from "react-bootstrap/Container";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark">
      <Container>
        <div className="text-light text-center m-0 py-3">
          Coscope © {year}. Toate drepturile rezervate.
          <p className="text-muted text-center small m-0 pb-3">
            This product uses the TMDB API but is not endorsed or certified by
            TMDB.
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
