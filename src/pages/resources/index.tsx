import { Text } from "@chakra-ui/react";
import Container from "../../components/defaults/Container";
import NavBar from "../../components/defaults/NavBar";

const Resources = () => {
  return (
    <Container>
      <NavBar active="Resources" />
      <Text color="#333">Hello world</Text>
    </Container>
  );
};

export default Resources;
