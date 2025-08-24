import { Box, Input, InputGroup, Text } from "@chakra-ui/react";
import { SearchIcon } from "../defaults/Icons";
import { useFilter } from "../../context/FilterContext";

const Hero = () => {
  const { searchTerm, setSearchTerm } = useFilter();

  return (
    <Box
      display={"flex"}
      flexDirection={"column"}
      py={{ base: "5vh", md: "10vh" }}
      alignItems={"center"}
    >
      <Text fontSize={{ base: 40, md: 52 }} color={"#2C3237"} fontWeight={800}>
        Resources
      </Text>
      <Text
        fontSize={16}
        w={{ base: "90%", md: "30%" }}
        py={4}
        textAlign={"center"}
      >
        Consectetur adipiscing elit duis tristique sollicitudin nibh sit amet
        commodo nulla facilisi nullam vehicula ipsum a arcu cursus vitae congue
      </Text>

      <InputGroup
        w={{ base: "90%", md: "45%" }}
        mt={{ base: 6, md: 10 }}
        startElement={<SearchIcon />}
      >
        <Input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          bg="#fff"
          borderColor={{ base: "#fff", md: "#A1A1A1" }}
          py="30px"
          outline="none"
          borderRadius={12}
          color="#333"
          placeholder="Search by title or keyword"
          _placeholder={{ color: "#4F4F4F", fontSize: "16px" }}
        />
      </InputGroup>
    </Box>
  );
};

export default Hero;
