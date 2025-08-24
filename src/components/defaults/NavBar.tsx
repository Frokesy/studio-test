import { Avatar, Box, HStack, Switch, Text } from "@chakra-ui/react";
import { CaretDown, HamburgerIcon, Logo } from "./Icons";
import { NavLink } from "react-router-dom";

interface NavBarProps {
  active: string;
}

interface NavLinkItem {
  id: number;
  label: string;
  href: string;
}

const NavBar = ({ active }: NavBarProps) => {
  const links: NavLinkItem[] = [
    { id: 1, label: "Dashboard", href: "/dashboard" },
    { id: 2, label: "Resources", href: "/" },
    { id: 3, label: "Toolkit", href: "/toolkit" },
  ];
  return (
    <>
      <Box bg="#fff" py={4}>
        <Box
          mx="auto"
          w="90vw"
          alignItems={"center"}
          display={"flex"}
          justifyContent="space-between"
        >
          <Box
            display={"flex"}
            alignItems={"center"}
            color={"#333"}
            spaceX={20}
          >
            <HStack>
              <Logo />
              <Text color="#404040" ml="2" fontSize="23px" fontWeight="600">
                LOGO
              </Text>
            </HStack>

            <HStack display={{ base: "none", md: "flex" }} fontSize={14}>
              {links.map((item) => (
                <NavLink key={item.id} to={item.href}>
                  <Box
                    pt={3}
                    pb={3}
                    px={6}
                    borderBottom={
                      active === item.label
                        ? "3px solid #314EF9"
                        : "3px solid transparent"
                    }
                    color={active === item.label ? "#314EF9" : "#2C3237"}
                    fontWeight={active === item.label ? "600" : "400"}
                    transition="all 0.2s"
                  >
                    {item.label}
                  </Box>
                </NavLink>
              ))}
            </HStack>
          </Box>

          <Box
            display={{ base: "none", md: "flex" }}
            alignItems={"center"}
            spaceX={4}
          >
            <Switch.Root colorPalette="blue">
              <Switch.HiddenInput />
              <Switch.Control
                bg="#314EF9"
                _checked={{ bg: "#314EF9" }}
                borderColor="#314EF9"
              />
              <Switch.Label
                fontWeight={"bold"}
                fontSize={14}
                py={3}
                pr={4}
                borderRight={"3px solid #E4E4E4"}
              >
                Switch to Employee
              </Switch.Label>
            </Switch.Root>

            <HStack spaceX={2}>
              <Avatar.Root colorPalette={"green"} variant={"solid"} size={"xs"}>
                {" "}
                <Avatar.Fallback name="Jonathan Adigun" />{" "}
              </Avatar.Root>
              <HStack>
                <Text fontWeight="600" fontSize={14} color="#333">
                  Jonathan
                </Text>
                <CaretDown />
              </HStack>
            </HStack>
          </Box>

          {/* mobile */}
          <Box
            display={{ base: "flex", md: "none" }}
            alignItems={"center"}
            spaceX={4}
          >
            <Switch.Root
              colorPalette="blue"
              borderRight={"3px solid #E4E4E4"}
              px="4"
            >
              <Switch.HiddenInput />
              <Switch.Control
                bg="#314EF9"
                _checked={{ bg: "#314EF9" }}
                borderColor="#314EF9"
              />
            </Switch.Root>
            <Avatar.Root colorPalette={"green"} variant={"solid"} size={"xs"}>
              <Avatar.Fallback name="Jonathan Adigun" />{" "}
            </Avatar.Root>

            <HamburgerIcon />
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default NavBar;
