import { Box } from "@chakra-ui/react";
import Filters from "./Filters";

const Body = () => {
  return (
    <Box bg={"#fff"} py={10}>
      <Box
        w="85vw"
        mx={"auto"}
        display={"flex"}
        justifyContent={"space-between"}
      >
        <Filters />
      </Box>
    </Box>
  );
};

export default Body;
