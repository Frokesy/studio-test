import { Box, Checkbox, Text, VStack } from "@chakra-ui/react";
import { FilterIcon } from "../defaults/Icons";
import { useFilter } from "../../context/FilterContext";

interface FilterItemProps {
  id: number;
  type: string;
  key: string;
  items: string[];
}

const Filters = () => {
  const { selectedFilters, toggleFilter } = useFilter();

  const filterItems: FilterItemProps[] = [
    {
      id: 1,
      type: "Key Foundational Principles",
      key: "topics",
      items: [
        "Secure Base",
        "Sense of Appreciation",
        "Learning Organization",
        "Mission and Vision",
        "Wellbeing",
      ],
    },
    {
      id: 2,
      type: "Document type",
      key: "docTypes",
      items: ["DOC", "Link", "PDF", "Video"],
    },
    {
      id: 3,
      type: "Categories",
      key: "categories",
      items: ["Sample", "Sample", "Sample", "Sample", "Sample"],
    },
  ];

  return (
    <Box w={{ base: "100%", md: "20%" }}>
      <Text
        fontSize={16}
        borderBottom={"2px solid #ccc"}
        fontWeight={600}
        pb={6}
        display={{ base: "none", md: "block" }}
      >
        Filter
      </Text>

      <Box
        display={{ base: "flex", md: "none" }}
        alignItems={"center"}
        w={"100%"}
        spaceX={3}
        bg={"#f2f2f2"}
        py={4}
        justifyContent={"center"}
      >
        <FilterIcon />
        <Text fontWeight={500}>Show Filters</Text>
      </Box>

      <VStack display={{ base: "none", md: "block" }}>
        {filterItems.map((item) => (
          <Box key={item.id} w="100%">
            <Text fontSize={16} fontWeight={600} my={6}>
              {item.type}
            </Text>
            <VStack>
              {item.items.map((i, index) => (
                <Checkbox.Root
                  key={index}
                  checked={selectedFilters[item.key]?.includes(i) || false}
                  onChange={() => toggleFilter(item.key, i)}
                  mt={2}
                  w="100%"
                >
                  <Checkbox.HiddenInput />
                  <Checkbox.Control />
                  <Checkbox.Label>{i}</Checkbox.Label>
                </Checkbox.Root>
              ))}
            </VStack>
          </Box>
        ))}
      </VStack>
    </Box>
  );
};

export default Filters;
