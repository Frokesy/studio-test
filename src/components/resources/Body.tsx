import { Box, Grid, GridItem, Image, Text } from "@chakra-ui/react";
import Filters from "./Filters";
import { LinkIcon, PDFIcon, YoutubeIcon } from "../defaults/Icons";
import { useFilter } from "../../context/FilterContext";
import { motion, AnimatePresence } from "framer-motion";

const MotionGridItem = motion(GridItem);

const Body = () => {
  const { selectedFilters, searchTerm } = useFilter();

  const bodyItems = [
    {
      id: 1,
      icon: <LinkIcon />,
      title: "The ultimate guide to workplace chat",
      docType: "Link",
      subtext: "Sample Topic",
      buttonText: "Learning Organization",
      bgAttachment: "/assets/red_bg_attachment.svg",
    },
    {
      id: 2,
      icon: <YoutubeIcon />,
      title: "The ultimate guide to workplace chat",
      docType: "Video",
      subtext: "Sample Topic",
      buttonText: "Secure Base",
      bgAttachment: "/assets/green_bg_attachment.svg",
    },
    {
      id: 3,
      icon: <LinkIcon />,
      title: "The ultimate guide to workplace chat",
      docType: "Link",
      subtext: "Sample Topic",
      buttonText: "Mission and Vision",
      bgAttachment: "/assets/red_bg_attachment.svg",
    },
    {
      id: 4,
      icon: <YoutubeIcon />,
      title: "The ultimate guide to workplace chat",
      docType: "Video",
      subtext: "Sample Topic",
      buttonText: "Wellbeing",
      bgAttachment: "/assets/orange_bg_attachment.svg",
    },
    {
      id: 5,
      icon: <PDFIcon />,
      title: "The ultimate guide to workplace chat",
      docType: "PDF",
      subtext: "Sample Topic",
      buttonText: "Sense of Appreciation",
      bgAttachment: "/assets/yellow_bg_attachment.svg",
    },
    {
      id: 6,
      icon: <PDFIcon />,
      title: "Taking stock of mental health in your workplace",
      docType: "PDF",
      subtext: "Sample Topic",
      buttonText: "Secure Base",
      bgAttachment: "/assets/cyan_bg_attachment.svg",
    },
  ];

  const filteredItems = bodyItems.filter((item) => {
    const passesFilters = Object.entries(selectedFilters).every(
      ([key, values]) => {
        if (!values || values.length === 0) return true;
        if (key === "topics") return values.includes(item.buttonText);
        if (key === "docTypes") return values.includes(item.docType);
        return true;
      }
    );

    const passesSearch =
      searchTerm.trim() === "" ||
      item.title.toLowerCase().includes(searchTerm.toLowerCase());

    return passesFilters && passesSearch;
  });

  return (
    <Box bg={"#fff"} py={10}>
      <Box
        w={{ base: "90vw", md: "80vw" }}
        mx={"auto"}
        display={"flex"}
        flexDirection={{ base: "column", md: "row" }}
        justifyContent={"space-between"}
        alignItems={"start"}
      >
        <Filters />
        <Grid
          as={motion.div}
          w={{ base: "100%", md: "70%" }}
          mt={{ base: 10, md: 0 }}
          templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(3, 1fr)" }}
          gap={6}
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <MotionGridItem
                key={item.id}
                border="2px solid #f1f1f1"
                overflow={"hidden"}
                position="relative"
                borderRadius={15}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Box position={"absolute"} top={0} right={0} zIndex={0}>
                  <Image
                    src={item.bgAttachment}
                    w={{ base: "100vw", md: "80vw" }}
                  />
                </Box>
                <Box w="100%" px={6}>
                  <Box mt={10} position={"relative"} w={"100%"}>
                    {item.icon}
                  </Box>

                  <Text
                    mt={{ base: 20, md: 16 }}
                    position={"relative"}
                    fontSize={18}
                    fontWeight={600}
                    zIndex={20}
                  >
                    {item.title}
                  </Text>
                  <Text my={6} fontSize={14} color={"#828282"}>
                    {item.subtext}
                  </Text>

                  <Box display={"flex"}>
                    <Box
                      bg={"#F2F2F2"}
                      color={"#222"}
                      fontSize={12}
                      px={3}
                      py={1}
                      mb={8}
                      borderRadius={50}
                    >
                      {item.buttonText}
                    </Box>
                  </Box>
                </Box>
              </MotionGridItem>
            ))}
          </AnimatePresence>
        </Grid>
      </Box>
    </Box>
  );
};

export default Body;
