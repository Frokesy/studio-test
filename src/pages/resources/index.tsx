import Container from "../../components/defaults/Container";
import NavBar from "../../components/defaults/NavBar";
import Body from "../../components/resources/Body";
import Hero from "../../components/resources/Hero";

const Resources = () => {
  return (
    <Container>
      <NavBar active="Resources" />
      <Hero />
      <Body />
    </Container>
  );
};

export default Resources;
