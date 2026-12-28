import Image from "next/image";

import React, { ReactNode } from "react";
import { Box, chakra, Flex, Heading, Link, Text } from "@chakra-ui/react";

import { projectCount, scrollToWork } from "./Projects";
import { skills } from "./skills";
import { Star } from "./ui/Ornaments";
import Socials from "./ui/Socials";
import {
  CodeIcon,
  GemIcon,
} from "./ui/icons";

// The hero is a game's home screen. From `md` up it fills the window: a tilted
// sheet of grid paper on the left holds the player panel, and the character
// fills the rest. Below `md` the same pieces stack.
const paperWidth = "clamp(340px, 32vw, 520px)";

// Windows too short for the whole panel get a tighter one
const shortWindow = "@media (min-width: 60rem) and (max-height: 780px)";

const gridPaper =
  "linear-gradient(rgba(31, 29, 28, 0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(31, 29, 28, 0.09) 1px, transparent 1px)";

// White lettering with a thick black edge, like a sticker
const stickerText = {
  color: "white",
  css: { WebkitTextStroke: "6px #1f1d1c", paintOrder: "stroke fill" },
} as const;

// The word painted down the collage, one letter at a time. Each glyph is drawn
// in a 36 x 38 box and placed by its center, in the picture's own pixels.
const glyphs: Record<string, string> = {
  P: "M0 38V0H34V21H0",
  O: "M0 0H36V38H0Z",
  R: "M0 38V0H34V21H0M15 21L35 38",
  T: "M0 0H36M18 0V38",
  F: "M35 0H0V38M0 19H28",
  L: "M0 0V38H34",
  I: "M3 0H33M18 0V38M3 38H33",
};

const lettering: [glyph: string, x: number, y: number, turn: number][] = [
  ["P", 990, 96, -12],
  ["O", 1004, 151, 8],
  ["R", 1012, 206, -6],
  ["T", 1016, 261, 7],
  ["F", 1018, 316, -5],
  ["O", 1054, 358, -10],
  ["L", 1100, 394, 14],
  ["I", 1136, 433, 24],
  ["O", 1172, 474, 34],
];

const Lettering = () => (
  <chakra.svg
    aria-hidden="true"
    // On phones the round buttons cover this part of the picture
    hideBelow="sm"
    viewBox="0 0 1350 652"
    position="absolute"
    inset="0"
    w="100%"
    h="100%"
    fill="none"
    strokeWidth="11"
    strokeLinecap="square"
  >
    {["#f2cc8c", "#ec6a22"].map((color, layer) => (
      <g
        key={color}
        stroke={color}
        transform={layer === 0 ? "translate(5 8)" : undefined}
      >
        {lettering.map(([glyph, x, y, turn], i) => (
          <path
            key={i}
            d={glyphs[glyph]}
            transform={`translate(${x} ${y}) rotate(${turn}) translate(-18 -19)`}
          />
        ))}
      </g>
    ))}
  </chakra.svg>
);

// The collage behind everything. It is placed by the face, 780 of 1350 across
// the picture, so the face stays clear of the paper at any window shape. It
// stops short of the bottom, where a solid strip runs behind the tab bar; the
// `cqw` minimum keeps it wide enough to reach the right edge.
const Art = () => (
  <Box
    position="absolute"
    top="0"
    h="var(--art-h)"
    w="calc(var(--art-h) * 1350 / 652)"
    borderBottomWidth="4px"
    borderColor="brand"
    left={{
      base: "calc(54cqw - var(--art-h) * 780 / 652)",
      md: "calc(56cqw - var(--art-h) * 780 / 652)",
      lg: "calc(62cqw - var(--art-h) * 780 / 652)",
    }}
    css={{
      "--art-h": { base: "max(86cqh, 53cqw)", lg: "max(86cqh, 44cqw)" },
    }}
  >
    <Image
      src="/hero-banner.jpg"
      alt="Mario Nursalim as an anime character, winking and framing the view with both hands, a compass hanging in front"
      fill
      sizes="(min-width: 60rem) 115vw, 1200px"
      quality={90}
      priority
    />
    <Lettering />
  </Box>
);

const paperEdge = "polygon(0 0, 89% 0, 100% 100%, 0 100%)";

const Paper = () => (
  <>
    <Box
      aria-hidden="true"
      hideBelow="md"
      position="absolute"
      insetY="0"
      left="12px"
      w={paperWidth}
      bg="accent"
      clipPath={paperEdge}
    />
    <Box
      aria-hidden="true"
      hideBelow="md"
      position="absolute"
      insetY="0"
      left="0"
      w={paperWidth}
      bg="surface"
      bgImage={gridPaper}
      bgSize="18px 18px"
      clipPath={paperEdge}
      pointerEvents="none"
    >
      <Text
        position="absolute"
        top="4"
        left="1"
        whiteSpace="nowrap"
        fontSize="clamp(2.25rem, 3.4vw, 3.25rem)"
        fontWeight="500"
        lineHeight="1.1"
        color="brand"
        opacity={0.75}
        css={{ writingMode: "vertical-rl" }}
      >
        Mario Nursalim - Portfolio
      </Text>
    </Box>
  </>
);

interface MeterProps {
  label: string;
  value: string;
  max: string;
  percent: number;
  color: string;
  ink: string;
}

const Meter = ({ label, value, max, percent, color, ink }: MeterProps) => (
  <Box flex="1" minW="0">
    <Text fontSize="sm" fontWeight="700" lineHeight="1.2" color="fg">
      {label}
    </Text>
    <Flex align="center" gap="2">
      <Text fontSize="2xl" fontWeight="800" lineHeight="1.2" color={ink}>
        {value}
      </Text>
      <Box
        position="relative"
        flex="1"
        h="26px"
        overflow="hidden"
        borderRadius="full"
        borderWidth="3px"
        borderColor="brand"
        bg="fg"
      >
        <Box position="absolute" insetY="0" left="0" w={`${percent}%`} bg={color} />
        <Text
          position="relative"
          textAlign="center"
          fontSize="xs"
          fontWeight="800"
          lineHeight="20px"
          color="fg"
        >
          of {max}
        </Text>
      </Box>
    </Flex>
  </Box>
);

const PlayerPanel = () => (
  <Box order={{ base: 1, md: 0 }}>
    <Flex align="center" gap="3">
      <Box
        position="relative"
        flexShrink={0}
        w={{ base: "64px", lg: "76px" }}
        h={{ base: "64px", lg: "76px" }}
        overflow="hidden"
        borderRadius="full"
        borderWidth="4px"
        borderColor="brand"
        boxShadow="0 5px 0 {colors.accent}"
      >
        <Image
          src="/avatar.jpg"
          alt="Mario Nursalim"
          fill
          sizes="160px"
          style={{ objectFit: "cover" }}
        />
      </Box>
      <Box minW="0" flex="1">
        <Heading
          as="h1"
          fontSize={{ base: "2xl", md: "clamp(1.375rem, 2vw, 2rem)" }}
          lineHeight="1.15"
          pb="1"
          borderBottomWidth="2px"
          borderColor="brand"
        >
          Mario Nursalim
        </Heading>
        <Text mt="1" fontSize="sm" fontWeight="700" color="brandHi">
          Application Developer
        </Text>
      </Box>
    </Flex>

    <Flex
      direction={{ base: "row", md: "column" }}
      gap={{ base: "4", md: "2" }}
      mt="4"
      transform={{ md: "rotate(-2deg)" }}
    >
      <Meter
        label="GPA"
        value="3.84"
        max="4.00"
        percent={96}
        color="accent"
        ink="brandHi"
      />
      <Meter
        label="Career stop"
        value="3"
        max="4"
        percent={75}
        color="brandLight"
        ink="brandHi"
      />
    </Flex>
  </Box>
);

// A white card with its title on a tab over the top edge
const tabCard = {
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

const CardTab = ({ children }: { children: ReactNode }) => (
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

const Education = () => (
  <Box {...tabCard}>
    <CardTab>Education</CardTab>
    <Flex align="center" gap="3">
      {/* The Indonesian name for a bachelor's degree */}
      <Text
        flexShrink={0}
        color="brand"
        fontSize="3xl"
        fontWeight="900"
        lineHeight="1"
      >
        S1
      </Text>
      <Box fontSize="sm" lineHeight="1.4">
        <Text fontWeight="700" color="fg">
          Bina Nusantara University
        </Text>
        <Text fontWeight="700" color="brandHi">
          Computer Science
        </Text>
      </Box>
    </Flex>
  </Box>
);

const Workplace = () => (
  <Link
    href="#experiences"
    position="relative"
    display="flex"
    flexDirection="column"
    alignItems="stretch"
    justifyContent="flex-end"
    gap="0"
    h={{ base: "140px", md: "clamp(104px, 18svh, 220px)" }}
    css={{ [shortWindow]: { height: "clamp(80px, 30svh - 118px, 112px)" } }}
    overflow="hidden"
    borderRadius="24px"
    borderWidth="4px"
    borderColor="brand"
    bg="linear-gradient(225deg, {colors.accent} 32px, {colors.brandLight} 33px 58px, {colors.surface} 59px)"
    color="fg"
    boxShadow="-4px 7px 0 {colors.accent}"
    transform={{ md: "rotate(-2deg)" }}
    transitionProperty="transform"
    transitionDuration="short"
    _hover={{
      color: "fg",
      transform: "rotate(0deg) scale(1.02)",
      textDecoration: "none",
    }}
  >
    <Text
      position="absolute"
      top="0"
      left="0"
      px="4"
      borderBottomRightRadius="14px"
      bg="accent"
      color="fg"
      fontSize="sm"
      fontWeight="800"
      lineHeight="28px"
    >
      Now working at
    </Text>
    <Box position="relative" flex="1" minH="0" mt="9" mb="3" mx="4">
      <Image
        src="/mayora-logo.svg"
        alt="PT Mayora Indah Tbk"
        fill
        style={{ objectFit: "contain" }}
      />
    </Box>
    <Text
      position="relative"
      px="4"
      py="1.5"
      bg="brand"
      color="white"
      fontSize="sm"
      fontWeight="700"
      lineHeight="1.3"
      // Already said under the name at the top of the panel
      css={{ [shortWindow]: { display: "none" } }}
    >
      Application Developer
    </Text>
  </Link>
);

const notableWork = [
  "Warehouse Management System",
  "Career Management System",
  "MyCosmo",
];

const NotableWork = () => (
  <Link
    href="#projects"
    onClick={scrollToWork}
    {...tabCard}
    display="block"
    color="fg"
    transitionProperty="transform"
    transitionDuration="short"
    _hover={{
      color: "fg",
      transform: "rotate(0deg) scale(1.02)",
      textDecoration: "none",
    }}
  >
    <CardTab>Notable work</CardTab>
    <Flex align="center" gap="3">
      {/* The narrowest panel only has room for the names */}
      <Box
        flexShrink={0}
        display={{ md: "none", lg: "block" }}
        color="brand"
        fontSize="3xl"
      >
        <CodeIcon aria-hidden="true" />
      </Box>
      <Box
        as="ul"
        listStyleType="none"
        fontSize={{ base: "sm", md: "xs", xl: "sm" }}
        fontWeight="700"
        lineHeight="1.5"
        whiteSpace="nowrap"
      >
        {notableWork.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </Box>
    </Flex>
  </Link>
);

const Counter = ({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) => (
  <Flex
    align="center"
    gap="2"
    h="34px"
    pl="1.5"
    pr="4"
    borderRadius="full"
    borderWidth="2px"
    borderColor="white"
    bg="fg"
    color="white"
    fontSize="sm"
    fontWeight="800"
    whiteSpace="nowrap"
  >
    <Flex
      aria-hidden="true"
      align="center"
      justify="center"
      w="24px"
      h="24px"
      borderRadius="full"
      bg="white"
      color="brand"
    >
      {icon}
    </Flex>
    {children}
  </Flex>
);

const Bubble = () => (
  <Box
    position="absolute"
    zIndex="2"
    bottom={{ base: "6", md: "120px" }}
    left={{ base: "3", md: `calc(${paperWidth} + 20px)` }}
    w={{ base: "156px", md: "clamp(180px, 18vw, 300px)" }}
    transform={{ md: "rotate(-3deg)" }}
    px={{ base: "4", lg: "6" }}
    py={{ base: "3", lg: "5" }}
    borderRadius="32px"
    bg="surface"
    color="fg"
    // Traces the tail as well as the bubble, which a border would not
    filter="drop-shadow(3px 0 0 #1f1d1c) drop-shadow(-3px 0 0 #1f1d1c) drop-shadow(0 -3px 0 #1f1d1c) drop-shadow(0 3px 0 #1f1d1c) drop-shadow(0 6px 0 #ec7430)"
  >
    <Text
      fontSize={{ base: "sm", lg: "lg" }}
      fontWeight="800"
      lineHeight="1.4"
    >
      I like building things that actually{" "}
      <Box as="span" color="brandHi">
        make sense.
      </Box>
    </Text>
    {/* The bubble's lightning tail, pointing up at the character */}
    <Box
      aria-hidden="true"
      position="absolute"
      bottom="calc(100% - 2px)"
      left="60%"
      w="44px"
      h="30px"
      bg="surface"
      transform="scale(-1, -1)"
      clipPath="polygon(45% 0, 100% 0, 62% 42%, 78% 48%, 0 100%, 34% 52%, 18% 46%)"
    />
  </Box>
);

// The file lives in /public, so replacing it there updates the download
const cvFile = "/Mario-Nursalim-CV.pdf";

const DownloadButton = () => (
  <Link
    href={cvFile}
    download
    position="absolute"
    zIndex="3"
    right={{ base: "4", md: "7" }}
    bottom={{ base: "5", md: "120px" }}
    display="block"
    px={{ base: "7", lg: "10" }}
    py={{ base: "2", lg: "4" }}
    borderRadius="28px"
    borderWidth="5px"
    borderColor="white"
    bgImage="linear-gradient(115deg, #1f1d1c 0 12%, #ec7430 12% 78%, #ffffff 78% 88%, #f2cc8c 88%)"
    boxShadow="0 0 0 4px {colors.brand}, 0 8px 0 4px {colors.accent}"
    transform="rotate(-5deg)"
    textAlign="center"
    transitionProperty="transform"
    transitionDuration="short"
    _hover={{ transform: "rotate(-2deg) scale(1.05)", textDecoration: "none" }}
  >
    <Text
      as="span"
      display="block"
      fontSize={{ base: "lg", lg: "2xl" }}
      fontWeight="800"
      lineHeight="1.2"
      {...stickerText}
    >
      Download
    </Text>{" "}
    <Text
      as="span"
      display="block"
      fontSize={{ base: "2.25rem", lg: "3.75rem" }}
      fontWeight="900"
      lineHeight="1"
      {...stickerText}
    >
      CV
    </Text>
    <Box position="absolute" top="-5" right="-4" transform="rotate(12deg)">
      <Star size={40} />
    </Box>
    <Box position="absolute" bottom="-4" left="-4" transform="rotate(-14deg)">
      <Star size={32} />
    </Box>
  </Link>
);

const Scene = () => (
  <Box
    order={{ base: 2, md: 0 }}
    position={{ base: "relative", md: "absolute" }}
    inset={{ md: "0" }}
    h={{ base: "max(420px, 58svh)", md: "auto" }}
    mx={{ base: "calc(var(--gutter) * -1)", md: "0" }}
    overflow="hidden"
    bg="accent"
    css={{ containerType: "size" }}
  >
    <Art />
    <Paper />

    <Flex
      hideBelow="md"
      gap="3"
      position="absolute"
      zIndex="2"
      top="5"
      right={{ md: "116px", lg: "136px" }}
    >
      <Counter icon={<CodeIcon />}>{projectCount} projects</Counter>
      <Counter icon={<GemIcon />}>{Object.keys(skills).length} skills</Counter>
    </Flex>

    <Bubble />
    {/* The deck shows its own, on every slide, from `xl` up */}
    <Socials hideFrom="xl" />
    <DownloadButton />
  </Box>
);

const Profile = () => {
  return (
    <Flex
      as="section"
      flexShrink={0}
      position="relative"
      direction="column"
      gap={{ base: "5", md: "0" }}
      h={{ md: "100svh" }}
      minH={{ md: "660px" }}
      px={{ base: "var(--gutter)", md: "0" }}
      pt={{ base: "5", md: "0" }}
      pb={{ base: "var(--bar-space)", md: "0" }}
      overflow="hidden"
    >
      {/* Below `md` the panel's two halves sit above and below the scene */}
      <Box
        display={{ base: "contents", md: "flex" }}
        flexDirection="column"
        gap="clamp(14px, 3svh, 36px)"
        position="relative"
        zIndex="2"
        w={paperWidth}
        pt="clamp(20px, 4svh, 40px)"
        pl="clamp(64px, 5.6vw, 92px)"
        pr="clamp(40px, 4vw, 64px)"
      >
        <PlayerPanel />
        <Flex
          order={{ base: 3, md: 0 }}
          direction="column"
          gap={{ base: "6", md: "clamp(14px, 3svh, 36px)" }}
          css={{ [shortWindow]: { gap: "14px" } }}
        >
          <Education />
          <Workplace />
          <NotableWork />
        </Flex>
      </Box>
      <Scene />
    </Flex>
  );
};

export default Profile;
