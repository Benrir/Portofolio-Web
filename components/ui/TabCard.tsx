import React, { ReactNode } from "react";
import { Text } from "@chakra-ui/react";

// Shared by the home and about slides' paper panels

// Windows too short for the whole paper panel get a tighter one
export const shortWindow = "@media (min-width: 60rem) and (max-height: 780px)";

export const gridPaper =
  "linear-gradient(rgba(31, 29, 28, 0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(31, 29, 28, 0.09) 1px, transparent 1px)";

// A white card with its title on a tab over the top edge
export const tabCard = {
  position: "relative",
  mt: "4",
  px: "4",
  pt: "6",
  pb: "4",
  css: { [shortWindow]: { paddingTop: "18px", paddingBottom: "8px" } },
  borderRadius: "20px",
  borderWidth: "4px",
  borderColor: "brand",
  bg: "surface",
  boxShadow: "-4px 7px 0 {colors.accent}",
  transform: { md: "rotate(-2deg)" },
} as const;

export const CardTab = ({ children }: { children: ReactNode }) => (
  <Text
    position="absolute"
    top="-4"
    left="50%"
    transform="translateX(-50%)"
    px="6"
    borderRadius="10px 10px 4px 4px"
    bg="brand"
    color="white"
    fontSize="sm"
    fontWeight="800"
    lineHeight="28px"
    whiteSpace="nowrap"
  >
    {children}
  </Text>
);
