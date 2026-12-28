import React from "react";

import Image from "next/image";

import {
  Box,
  Flex,
  Stack,
  Text,
} from "@chakra-ui/react";

import Expertise from "./Expertise";

import SectionHeader from "./ui/SectionHeader";

import { gridPaper, shortWindow } from "./ui/TabCard";

// The home slide mirrored: from `md` up the picture fills the left and a
// slanted sheet of paper on the right holds the introduction. Below `md` the
// picture runs edge to edge between the title and the text.
const paperWidth = { md: "50%", lg: "46%" };
const paperEdge = "polygon(11% 0, 100% 0, 100% 100%, 0 100%)";

// Placed by the "Zzz", which ends 1285 of 1457 across the picture, so that it
// always clears the paper. As on the home slide, an orange strip runs below,
// behind the tab bar.
const Art = () => (
  <Box
    position="absolute"
    top="0"
    left={{
      base: "0",
      md: "calc(50cqw - var(--art-h) * 1285 / 704)",
      lg: "calc(54cqw - var(--art-h) * 1285 / 704)",
    }}
    w={{ base: "100%", md: "calc(var(--art-h) * 1457 / 704)" }}
    h={{ base: "100%", md: "var(--art-h)" }}
    borderColor="brand"
    borderBottomWidth="4px"
    borderTopWidth={{ base: "4px", md: "0" }}
    css={{
      "--art-h": "max(86cqh, 30cqw)",
      "& img": { objectFit: "cover", objectPosition: "72% 50%" },
    }}
  >
    <Image
      src="/about-nap.jpg"
      alt="Mario Nursalim as an anime character, asleep on a pillow at his desk"
      fill
      sizes="(min-width: 60rem) 115vw, 130vw"
      quality={90}
    />
  </Box>
);

const Paper = () => (
  <>
    <Box
      aria-hidden="true"
      hideBelow="md"
      position="absolute"
      insetY="0"
      right="12px"
      w={paperWidth}
      bg="accent"
      clipPath={paperEdge}
    />
    <Box
      aria-hidden="true"
      hideBelow="md"
      position="absolute"
      insetY="0"
      right="0"
      w={paperWidth}
      bg="surface"
      bgImage={gridPaper}
      bgSize="18px 18px"
      clipPath={paperEdge}
    />
  </>
);

// Space between the skill cards and the tab bar, more of it in taller windows
const cardLift = "clamp(22px, 16svh - 82px, 60px)";

const About = () => (
  <Flex
    as="section"
    flexShrink={0}
    position="relative"
    direction="column"
    justify="center"
    align={{ md: "flex-end" }}
    gap={{ base: "4", md: "0" }}
    minH={{ md: "100svh" }}
    px={{ base: "var(--gutter)", md: "0" }}
    pt={{ base: "var(--section-gap)", md: "0" }}
    pb={{ base: "var(--bar-space)", md: "0" }}
    overflow="hidden"
  >
    <Box
      order={{ base: 2, md: 0 }}
      position={{ base: "relative", md: "absolute" }}
      inset={{ md: "0" }}
      h={{ base: "clamp(150px, 44vw, 420px)", md: "auto" }}
      mx={{ base: "calc(var(--gutter) * -1)", md: "0" }}
      overflow="hidden"
      bg="accent"
      css={{ containerType: "size" }}
    >
      <Art />
      <Paper />
    </Box>

    {/* Below `md` the title and the text sit above and below the picture */}
    <Box
      display={{ base: "contents", md: "block" }}
      position="relative"
      w={paperWidth}
      pt="6"
      // Leaves room for the skill cards and the tab bar
      pb={{
        md: `calc(308px + ${cardLift})`,
        lg: `calc(240px + ${cardLift})`,
        "2xl": `calc(250px + ${cardLift})`,
      }}
      css={{ [shortWindow]: { paddingTop: "14px" } }}
      pl="clamp(64px, 6.5vw, 130px)"
      // From `xl` up the contact buttons stand along the right edge
      pr={{ md: "40px", xl: "136px" }}
    >
      <Box order={{ base: 1, md: 0 }}>
        <SectionHeader lesson="01" title="About Me" />
      </Box>
      <Stack
        order={{ base: 3, md: 0 }}
        gap={{ base: "4", md: "3", lg: "4" }}
        mt={{ md: "5" }}
        maxW="36rem"
        fontSize={{ base: "sm", lg: "md" }}
        lineHeight="1.55"
        css={{
          [shortWindow]: {
            gap: "8px",
            fontSize: { base: "14px", lg: "15px" },
            marginTop: "10px",
          },
        }}
      >
        <Text
          fontFamily="heading"
          fontSize={{ base: "xl", sm: "2xl", md: "xl", "2xl": "2xl" }}
          fontWeight="800"
          lineHeight="1.35"
          letterSpacing="tight"
          color="fg"
        >
          I&apos;m Mario Nursalim. Most people call me Mario or Mar, though a
          few somehow ended up calling me{" "}
          <Box as="span" color="brandHi">
            io
          </Box>{" "}
          (yo).
        </Text>
        <Text>
          I&apos;m an application developer at PT Mayora Indah Tbk. This is
          where I spend most of my time building things, solving problems,
          breaking things, fixing them, and occasionally wondering things.
        </Text>
        <Text>
          I like figuring out how things work, building things that actually
          make sense, and turning &ldquo;why the hell is this broken?&rdquo;
          into something I can learn from.
        </Text>
      </Stack>
    </Box>

    {/* Across the whole window, over the foot of the picture */}
    <Expertise
      order={{ base: 4, md: 0 }}
      position={{ md: "absolute" }}
      bottom={`calc(92px + ${cardLift})`}
      left="0"
      right="0"
      mx={{ md: "auto" }}
      w="100%"
      maxW="1520px"
      px={{ md: "var(--gutter)" }}
    />
  </Flex>
);

export default About;
