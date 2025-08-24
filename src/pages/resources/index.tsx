import Container from "../../components/defaults/Container";
import NavBar from "../../components/defaults/NavBar";
import Body from "../../components/resources/Body";
import Hero from "../../components/resources/Hero";
import { FilterProvider } from "../../context/FilterContext";

const Resources = () => {
  return (
    <Container>
      <FilterProvider>
        <NavBar active="Resources" />
        <Hero />
        <Body />
      </FilterProvider>
    </Container>
  );
};

export default Resources;
