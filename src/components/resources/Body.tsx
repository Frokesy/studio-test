import { Box, Grid, GridItem, Image, Text } from "@chakra-ui/react";
import Filters from "./Filters";
import { LinkIcon, PDFIcon, YoutubeIcon } from "../defaults/Icons";

const Body = () => {
  const bodyItems = [
    {
      id: 1,
      icon: <LinkIcon />,
      title: "The ultimate guide to workplace chat",
      subtext: "Sample Topic",
      buttonText: "Secure Base",
      bgAttachment: "/assets/red_bg_attachment.svg",
    },
    {
      id: 2,
      icon: <YoutubeIcon />,
      title: "The ultimate guide to workplace chat",
      subtext: "Sample Topic",
      buttonText: "Secure Base",
      bgAttachment: "/assets/green_bg_attachment.svg",
    },
    {
      id: 3,
      icon: <LinkIcon />,
      title: "The ultimate guide to workplace chat",
      subtext: "Sample Topic",
      buttonText: "Secure Base",
      bgAttachment: "/assets/red_bg_attachment.svg",
    },
    {
      id: 4,
      icon: <YoutubeIcon />,
      title: "The ultimate guide to workplace chat",
      subtext: "Sample Topic",
      buttonText: "Wellbeing",
      bgAttachment: "/assets/orange_bg_attachment.svg",
    },
    {
      id: 5,
      icon: <PDFIcon />,
      title: "The ultimate guide to workplace chat",
      subtext: "Sample Topic",
      buttonText: "Secure Base",
      bgAttachment: "/assets/yellow_bg_attachment.svg",
    },
    {
      id: 6,
      icon: <PDFIcon />,
      title: "Taking stock of mental health in your workplace",
      subtext: "Sample Topic",
      buttonText: "Secure Base",
      bgAttachment: "/assets/cyan_bg_attachment.svg",
    },
  ];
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
          w={{ base: "100%", md: "70%" }}
          mt={{ base: 10, md: 0 }}
          templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(3, 1fr)" }}
          gap={6}
        >
          {bodyItems.map((item) => (
            <GridItem
              key={item.id}
              border="2px solid #f1f1f1"
              overflow={"hidden"}
              position="relative"
              borderRadius={15}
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
                  mt={{ base: 20, md: 10 }}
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
            </GridItem>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default Body;
