import { Box, Checkbox, Text, VStack } from "@chakra-ui/react";

interface FilterItemProps {
  id: number;
  type: string;
  items: string[];
}

const Filters = () => {
  const filterItems: FilterItemProps[] = [
    {
      id: 1,
      type: "Key Foundational Principles",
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
      items: ["DOC", "Link", "PDF", "Video"],
    },
    {
      id: 3,
      type: "Categories",
      items: ["Sample", "Sample", "Sample", "Sample", "Sample"],
    },
  ];
  return (
    <Box w="20%">
      <Text
        fontSize={16}
        borderBottom={"2px solid #ccc"}
        fontWeight={600}
        pb={6}
      >
        Filter
      </Text>

      <VStack>
        {filterItems.map((item) => (
          <Box key={item.id} w="100%">
            <Text fontSize={16} fontWeight={600} my={6}>
              {item.type}
            </Text>
            <VStack>
              {item.items.map((i, index) => (
                <Checkbox.Root key={index} mt={2} w="100%">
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
