import { Box } from "@chakra-ui/react";
import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";

const MotionBox = motion.create(Box);

const pageVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

interface ContainerProps {
  children: ReactNode;
}
const Container = ({ children }: ContainerProps) => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Box bg="#f1f1f1" color={"#2C3237"} minH="100vh" overflowX="hidden">
        <MotionBox
          key={location.pathname}
          variants={pageVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {children}
        </MotionBox>
      </Box>
    </AnimatePresence>
  );
};

export default Container;
