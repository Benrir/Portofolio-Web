import React from "react";
import { Box, BoxProps } from "@chakra-ui/react";

// Pieces of the home slide's collage, for behind the other slides

// A torn paper arrow. It points up until it is turned.
export const PaperArrow = (props: BoxProps) => (
  <Box position="absolute" hideBelow="lg" {...props}>
    <svg viewBox="0 0 108 108" width="100%" aria-hidden="true">
      <path
        d="M58 8L108 58H78V108H38V58H8Z"
        fill="#f2cc8c"
      />
      <path d="M50 0L100 50H70V100H30V50H0Z" fill="#ec7430" />
    </svg>
  </Box>
);

// The jagged black ground, which the tab bar stands on
export const Ground = (props: BoxProps) => (
  <Box
    aria-hidden="true"
    pointerEvents="none"
    position="absolute"
    bottom="-1px"
    left="0"
    w="100%"
    h="clamp(70px, 11svh, 110px)"
    bg="brand"
    clipPath="polygon(0 45%, 22% 14%, 24% 34%, 47% 0, 50% 28%, 78% 8%, 80% 30%, 100% 18%, 100% 100%, 0 100%)"
    {...props}
  />
);
