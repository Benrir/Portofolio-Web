import React, { ReactNode } from "react";
import { chakra, Text } from "@chakra-ui/react";

// Shared by the home and about slides' paper panels

// Windows too short for the whole paper panel get a tighter one
export const shortWindow = "@media (min-width: 60rem) and (max-height: 780px)";

export const gridPaper =
  "linear-gradient(rgba(31, 29, 28, 0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(31, 29, 28, 0.09) 1px, transparent 1px)";

// The home panel's cards are speech bubbles, like the one beside the character
export const bubbleCard = {
  position: "relative",
  borderRadius: "28px",
  borderWidth: "3px",
  borderColor: "brand",
  bg: "surface",
  color: "fg",
  transform: { md: "rotate(-2deg)" },
} as const;

// One with its title on a tab over the top edge
export const tabCard = {
  ...bubbleCard,
  mt: "4",
  px: "5",
  pt: "7",
  pb: "5",
  css: { [shortWindow]: { paddingTop: "20px", paddingBottom: "10px" } },
} as const;

const tailPoints = "1.5,13 12,6 10.5,14 24,3 15.5,22 17,15.5 1.5,32";

// Where the tail sits on its bubble. It is drawn on the right with its tip up,
// and turned for the other edges.
const tailPlaces = {
  // Toward the character: to the right of the panel, or above it on phones
  side: {
    top: { base: "auto", md: "calc(50% - 20px)" },
    bottom: { base: "calc(100% - 5px)", md: "auto" },
    left: { base: "auto", md: "100%" },
    right: { base: "40px", md: "auto" },
    transform: { base: "rotate(-90deg) scaleY(-1)", md: "none" },
  },
  // Clear of the next card's title, on its right
  bottom: {
    top: "calc(100% - 5px)",
    right: "180px",
    transform: "rotate(90deg)",
  },
} as const;

// A lightning tail, drawn over the bubble's border, with a flat orange shadow
export const BubbleTail = ({
  place = "side",
}: {
  place?: keyof typeof tailPlaces;
}) => (
  <chakra.svg
    aria-hidden="true"
    viewBox="0 0 26 36"
    position="absolute"
    w="26px"
    h="36px"
    {...tailPlaces[place]}
    overflow="visible"
  >
    {/* Clipped to stay off the bubble. The offset turns with the tail. */}
    <g style={{ clipPath: "polygon(3px -20px, 60px -20px, 60px 60px, 3px 60px)" }}>
      <polygon
        points={tailPoints}
        transform={place === "bottom" ? "translate(4 4)" : "translate(1 6)"}
        fill="#ec7430"
        stroke="#ec7430"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </g>
    <polygon points={`-1,13 ${tailPoints} -1,32`} fill="#ffffff" />
    <polyline
      points={tailPoints}
      fill="none"
      stroke="#1f1d1c"
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  </chakra.svg>
);

export const CardTab = ({
  side = "left",
  highlight,
  children,
}: {
  side?: "left" | "right";
  // Orange instead of black
  highlight?: boolean;
  children: ReactNode;
}) => (
  <Text
    position="absolute"
    top="-4"
    {...{ [side]: "5" }}
    px="4"
    borderRadius="10px 10px 4px 4px"
    bg={highlight ? "accent" : "brand"}
    color={highlight ? "fg" : "white"}
    fontSize="sm"
    fontWeight="800"
    lineHeight="28px"
    whiteSpace="nowrap"
  >
    {children}
  </Text>
);
