import { Link } from "@tanstack/react-router";
import { Container, Nav, Navbar } from "react-bootstrap";

export default function NavigationBar() {
  return (
    <Navbar className={"border-bottom"} expand>
      <Container>
        <Link className={"navbar-brand fw-semibold"} to={"/"} activeOptions={{ exact: true }}>
          <img alt={""} src={"/icon.png"} width={32} height={32} />
          <span className={"ms-2"}>Faker Spotter</span>
        </Link>
        <Nav className={"ms-auto"}>
          <Link className={"nav-link"} to={"/about"}>
            About
          </Link>
        </Nav>
      </Container>
    </Navbar>
  );
}
