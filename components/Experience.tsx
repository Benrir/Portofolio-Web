import React, { ReactNode } from "react";
import Image from "next/image";
import { Box, chakra, Flex, Grid, Heading, Link, Text } from "@chakra-ui/react";

import { showWork } from "./Projects";
import { Ground, PaperArrow } from "./ui/Collage";
import { sticker } from "./ui/Ornaments";
import { SlideLabel, slideUnit } from "./ui/RingSlide";
import { ArrowRightIcon } from "./ui/icons";
import { SocialsRow } from "./ui/Socials";

const role = "Application Developer";
const company = "PT Mayora Indah Tbk";

interface Stop {
  numeral: string;
  term: string;
  title: string;
  time?: ReactNode;
  link?: ReactNode;
  // The colour inside the card's outline, and how far it hangs askew
  edge: string;
  tilt: number;
  // The stop still to come has no photo yet
  open?: boolean;
}

const cardLink = {
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  color: "inherit",
  fontWeight: "800",
  textDecoration: "underline",
  textUnderlineOffset: "3px",
  _hover: { color: "inherit", textDecorationThickness: "2px" },
} as const;

// The home slide's "Career stop" counts these: two past, one current, one open
const stops: Stop[] = [
  {
    numeral: "I",
    term: "Intern",
    title: role,
    time: <time dateTime="2024-02/2025-02">Feb 2024 to Feb 2025</time>,
    edge: "white",
    tilt: -5,
  },
  {
    numeral: "II",
    term: "Contract",
    title: role,
    time: <time dateTime="2025-03/2026-03">Mar 2025 to Mar 2026</time>,
    edge: "white",
    tilt: 4,
  },
  {
    numeral: "III",
    term: "Current",
    title: role,
    time: <time dateTime="2026-04">Apr 2026 to present</time>,
    link: (
      <Link href="#projects" onClick={showWork} {...cardLink}>
        See my work projects
        <ArrowRightIcon aria-hidden="true" />
      </Link>
    ),
    edge: "accent",
    tilt: -3,
  },
  {
    numeral: "IV",
    term: "The Road Ahead",
    title: "Could be your company :))",
    link: (
      <Link
        href="https://wa.me/+6287873082860"
        target="_blank"
        rel="noreferrer"
        {...cardLink}
      >
        Let&apos;s talk
        <ArrowRightIcon aria-hidden="true" />
      </Link>
    ),
    edge: "accent",
    tilt: 5,
    open: true,
  },
];

const Pin = () => (
  <chakra.svg
    aria-hidden="true"
    viewBox="0 0 40 48"
    position="absolute"
    zIndex="2"
    // The needle's point is where the string is tied and the card hangs from
    left="calc(50% - 12px)"
    top="-32px"
    w="36px"
    h="43px"
    stroke="#1f1d1c"
    strokeWidth="2.5"
    strokeLinejoin="round"
    strokeLinecap="round"
  >
    <path d="M18 33L13.5 45" fill="none" />
    <g transform="rotate(20 20 20)">
      <path d="M13 13H27L29 25H11Z" fill="#ec7430" />
      <ellipse cx="20" cy="27" rx="13" ry="5.5" fill="#ec7430" />
      <ellipse cx="20" cy="10" rx="11" ry="5.5" fill="#f2cc8c" />
    </g>
  </chakra.svg>
);

// Each card hangs a third of this higher than the one before. On phones, where
// they stand in pairs, the first of a pair hangs lower.
const drop = "clamp(60px, 14svh, 130px)";

// Tied from pin to pin. The pins stand at the middle of four equal columns,
// from the foot of this box up to its top.
const Thread = () => (
  <chakra.svg
    aria-hidden="true"
    hideBelow="md"
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    position="absolute"
    zIndex="1"
    top="0"
    left="0"
    w="100%"
    h={drop}
    overflow="visible"
    pointerEvents="none"
  >
    <path
      d="M12.5 100C17 30 31 5 37.5 66.7C42 -3 56 -28 62.5 33.3C67 -37 81 -62 87.5 0"
      fill="none"
      stroke="#1f1d1c"
      strokeWidth="3"
      vectorEffect="non-scaling-stroke"
    />
  </chakra.svg>
);

// Behind the cards: an orange strip of paper climbing with them, arrows like
// those on the home slide, and the projects slide's black ground
const Backdrop = () => (
  <Box aria-hidden="true" position="absolute" inset="0" pointerEvents="none">
    <Box
      position="absolute"
      inset="0"
      bg="brandLight"
      clipPath="polygon(0 57%, 100% 21%, 100% 67%, 0 96%)"
    />
    <Box
      position="absolute"
      inset="0"
      bg="accent"
      clipPath="polygon(0 60%, 100% 24%, 100% 64%, 0 93%)"
    />
    <PaperArrow
      top="7%"
      left="46%"
      w="clamp(80px, 13svh, 130px)"
      transform="rotate(38deg)"
    />
    <PaperArrow
      bottom="calc(92px + 3svh)"
      right="9%"
      w="clamp(90px, 15svh, 150px)"
      transform="rotate(62deg)"
    />
    <Ground />
  </Box>
);

const StopCard = ({
  numeral,
  term,
  title,
  time,
  link,
  edge,
  tilt,
  open,
}: Stop) => (
  <Box
    position="relative"
    w="calc(100% - 16px)"
    maxW="270px"
    p="3"
    pt="4"
    // The Download CV button's edge and outline, with the colour on the edge
    {...sticker}
    boxShadow="0 0 0 4px {colors.brand}"
    borderColor={edge}
    borderStyle={open ? "dashed" : "solid"}
    bg="white"
    color="fg"
    style={{ transform: `rotate(${tilt}deg)`, transformOrigin: "50% 0" }}
  >
    <Pin />
    <Flex
      position="relative"
      align="center"
      justify="center"
      h={{ base: "120px", md: "clamp(104px, 21svh, 210px)" }}
      overflow="hidden"
      borderRadius="12px"
      bg={open ? "brandSoft" : "surface2"}
      color="fg"
    >
      {open ? (
        <Text aria-hidden="true" fontSize="6xl" fontWeight="900" color="accent">
          ?
        </Text>
      ) : (
        <Image
          src="/mayora-logo.svg"
          alt={company}
          fill
          style={{ objectFit: "contain", padding: "18px 20px 6px" }}
        />
      )}
      <Text
        position="absolute"
        top="0"
        left="0"
        px="2.5"
        borderBottomRightRadius="10px"
        bg="brandLight"
        color="fg"
        fontSize="xs"
        fontWeight="800"
        lineHeight="22px"
      >
        Stop {numeral}
      </Text>
    </Flex>
    <Box pt="3.5" pb="1.5" textAlign="center" fontSize={{ base: "xs", lg: "sm" }}>
      <Heading
        as="h3"
        fontSize={{ base: "lg", lg: "xl" }}
        lineHeight="1.25"
        color="inherit"
      >
        {term}
      </Heading>
      <Text mt="1.5" color="inherit" lineHeight="1.45">
        {title}
      </Text>
      {time && (
        <Text color="inherit" lineHeight="1.45">
          {time}
        </Text>
      )}
      {link && <Box mt="2.5">{link}</Box>}
    </Box>
  </Box>
);

const Experience = () => (
  <Flex
    as="section"
    position="relative"
    direction="column"
    justify="center"
    flexShrink={0}
    minH="100svh"
    w="100%"
    pt={{ base: "var(--section-gap)", md: "112px" }}
    pb={{ base: "var(--bar-space)", md: "92px" }}
    overflow="hidden"
    css={{ "--u": slideUnit }}
  >
    <Backdrop />
    <SocialsRow
      hideFrom="xl"
      position={{ base: "relative", md: "absolute" }}
      zIndex="2"
      top={{ md: "5" }}
      right={{ md: "var(--gutter)" }}
      px={{ base: "var(--gutter)", md: "0" }}
      mb={{ base: "4", md: "0" }}
    />
    {/* The corner the first cards leave free */}
    <Box
      position={{ base: "relative", md: "absolute" }}
      top="0"
      left="0"
      mb={{ base: "16", md: "0" }}
    >
      <Box position="relative" h={{ base: "36px", md: "calc(var(--u) * 0.09)" }}>
        <SlideLabel>Experience</SlideLabel>
      </Box>
      <Text
        mt="2"
        px={{ base: "var(--gutter)", md: "5" }}
        maxW={{ md: "27rem" }}
        color="fg"
        fontSize={{ base: "md", xl: "lg" }}
        fontWeight="800"
        lineHeight="1.35"
      >
        From intern to developer at {company}, one stop at a time.
      </Text>
    </Box>

    <Box
      position="relative"
      w="100%"
      // From `xl` up, clear of the contact buttons along the right edge
      maxW={{ xl: "min(100% - 256px, 1280px)" }}
      mx="auto"
      px={{ base: "var(--gutter)", xl: "0" }}
    >
      <Box position="relative">
        <Thread />
        <Grid
          as="ul"
          listStyleType="none"
          templateColumns={{ base: "1fr 1fr", md: "repeat(4, 1fr)" }}
          rowGap="14"
          // Room for the lower cards, which hang past their row
          pb={drop}
        >
          {stops.map((stop, i) => (
            <Flex
              as="li"
              key={stop.numeral}
              justify="center"
              align="flex-start"
              position="relative"
              top={{
                base: i % 2 ? "0" : "56px",
                md: `calc(${drop} * ${(stops.length - 1 - i) / (stops.length - 1)})`,
              }}
            >
              <StopCard {...stop} />
            </Flex>
          ))}
        </Grid>
      </Box>
    </Box>
  </Flex>
);

export default Experience;
