import "./Page404.css";
import Container from "react-bootstrap/Container";

function Page404() {
  return (
    <div className="Page 404 bg-primary text-white d-flex flex-column justify-content-center align-items-center">
      <Container>
        <p>Pagina pe care ai incercat sa o accesezi nu exista.</p>

        <p className="h4 text-center">
          Hai inapoi pe site sa iti alegi filmul preferat.
        </p>
      </Container>
    </div>
  );
}

export default Page404;
