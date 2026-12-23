import { useState } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";

export default function NavigationBar() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Navbar className={"border-bottom"} expand={"lg"} expanded={expanded} onToggle={setExpanded}>
      <Container>
        <Navbar.Brand href={"/"}>
          <img alt={""} src={"/icon.png"} width={32} />
          <span className={"ms-2"}>Faker Spotter</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navigation" aria-expanded={expanded} />
        <Navbar.Collapse id="navigation">
          <Nav className={"justify-content-end w-100"}>
            <Nav.Link href={"/about"}>About</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
