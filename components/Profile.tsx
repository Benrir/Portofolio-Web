import Image from "next/image";

import React, { ReactNode } from "react";
import { Box, chakra, Flex, Grid, Heading, Link, Text } from "@chakra-ui/react";

import { intro } from "./About";
import { projectCount } from "./Projects";
import { skillGroups, skills } from "./skills";
import { Star, sticker, stickerText } from "./ui/Ornaments";
import { PaintedLetter, PaintedLetters } from "./ui/PaintedLetters";
import Socials from "./ui/Socials";
import {
  BubbleTail,
  CardTab,
  gridPaper,
  shortWindow,
  tabCard,
} from "./ui/TabCard";
import {
  CodeIcon,
  GemIcon,
} from "./ui/icons";

// The hero is a game's home screen. From `md` up it fills the window: a tilted
// sheet of grid paper on the left holds the player panel, and the character
// fills the rest. Below `md` the same pieces stack.
const paperWidth = "clamp(340px, 32vw, 520px)";

// The word painted down the collage, placed in the picture's own pixels
const lettering: PaintedLetter[] = [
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
  >
    <PaintedLetters letters={lettering} />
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

const Education = () => (
  // Lifted, with room below, for the tail to hang over the next card's edge
  <Box {...tabCard} zIndex="1" mb={{ md: "3" }}>
    <BubbleTail place="bottom" />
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

// What the panel has room for: short windows get the skills as logos only, and the
// longer texts come in as the window grows. Phones, which scroll, show it all.
const upTo = (height: number, width?: string) =>
  `@media (min-width: 60rem) and (max-height: ${height}px)` +
  (width ? ` and (max-width: ${width})` : "");
const hidden = { display: "none" };
const largeLogos = {
  fontSize: "20px",
  gridTemplateColumns: "repeat(9, auto)",
};

const AboutMe = () => (
  <Box fontSize={{ base: "sm", md: "xs" }} lineHeight="1.45">
    <Heading as="h2" fontSize="lg" lineHeight="1.2">
      About me //
    </Heading>
    <Text
      mt="1.5"
      fontSize={{ base: "md", md: "13px", "2xl": "md" }}
      fontWeight="800"
      lineHeight="1.35"
      color="fg"
    >
      {intro.lead}
    </Text>
    <Text
      mt="2"
      css={{ [upTo(859)]: hidden, [upTo(959, "87rem")]: hidden }}
    >
      {intro.job}
    </Text>
    <Text
      mt="2"
      css={{ [upTo(899)]: hidden, [upTo(1099, "79.99rem")]: hidden }}
    >
      {intro.likes}
    </Text>

    <Flex align="center" gap="3" mt="3">
      <Heading as="h3" fontSize="lg" lineHeight="1.2" whiteSpace="nowrap">
        {Object.keys(skills).length} skills
      </Heading>
      <Box flex="1" h="3px" bg="brand" />
    </Flex>
    {/* A line for each group, with the names in a column of their own */}
    <Box
      mt="1"
      css={{ [upTo(799)]: hidden, [upTo(899, "79.99rem")]: hidden }}
    >
      {skillGroups.map(({ label, names }) => (
        <Grid
          key={label}
          templateColumns={{ base: "96px 1fr", md: "80px 1fr" }}
          columnGap="3"
          alignItems="baseline"
          py={{ base: "2", md: "1" }}
          borderBottomWidth="1px"
          borderColor="line"
          lineHeight="1.4"
        >
          <Heading as="h4" fontSize="inherit" fontWeight="800" lineHeight="1.4">
            {label}
          </Heading>
          <Text>{names.join(", ")}</Text>
        </Grid>
      ))}
    </Box>
    {/* On one line in wide windows, and larger where they stand in for the
        names */}
    <Grid
      role="img"
      aria-label={Object.keys(skills).join(", ")}
      templateColumns={{ base: "repeat(9, auto)", xl: "repeat(17, auto)" }}
      justifyContent="space-between"
      rowGap="2"
      mt={{ base: "4", md: "2.5" }}
      color="brand"
      fontSize={{ base: "xl", md: "14px", "2xl": "16px" }}
      css={{
        [upTo(799)]: largeLogos,
        [upTo(899, "79.99rem")]: largeLogos,
      }}
    >
      {skillGroups
        .flatMap(({ names }) => names)
        .map((name) => {
          const { Icon } = skills[name];
          return <Icon key={name} />;
        })}
    </Grid>
  </Box>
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
    {...sticker}
    bgImage="linear-gradient(115deg, #1f1d1c 0 12%, #ec7430 12% 78%, #ffffff 78% 88%, #f2cc8c 88%)"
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
          gap={{ base: "8", md: "clamp(14px, 3svh, 36px)" }}
          css={{ [shortWindow]: { gap: "14px" } }}
        >
          <Education />
          <AboutMe />
        </Flex>
      </Box>
      <Scene />
    </Flex>
  );
};

export default Profile;
