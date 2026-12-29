import React, { useEffect, useRef, useState } from "react";
import { Box, chakra, Flex, Grid, Heading, Stack, Text } from "@chakra-ui/react";

import { skillGroups, skills } from "./skills";
import { SocialsRow } from "./ui/Socials";

// Also shown on the home slide
export const intro = {
  lead: (
    <>
      I&apos;m Mario Nursalim. Most people call me{" "}
      <Box as="span" color="brandHi">
        Mar
      </Box>
      , which I prefer, though a few somehow ended up calling me io (yo).
    </>
  ),
  job: (
    <>
      I&apos;m an application developer at PT Mayora Indah Tbk. This is where
      I spend most of my time building things, solving problems, breaking
      things, fixing them, and occasionally wondering things.
    </>
  ),
  likes: (
    <>
      I like figuring out how things work, building things that actually make
      sense, and turning &ldquo;why the hell is this broken?&rdquo; into
      something I can learn from.
    </>
  ),
};

// The picture's outline: three rounded blocks run together, like fat numerals.
// Drawn for the size it has, so the corners stay round in any window.
const outline = (w: number, h: number) => {
  const k = Math.min(h, w * 0.54) / 341;
  // The outer corners, and the ones either side of the notches
  const R = 112 * k;
  const r = 100 * k;
  // How far a notch's corners reach sideways, and how deep they meet
  const dx = 93.3 * k;
  const d = 64 * k;
  const left = w * 0.338;
  const right = w * 0.662;
  const foot = w * 0.349;
  const outer = (x: number, y: number) => `A${R} ${R} 0 0 1 ${x} ${y}`;
  const inner = (x: number, y: number) => `A${r} ${r} 0 0 1 ${x} ${y}`;
  return [
    `M0 ${R}`,
    outer(R, 0),
    `H${left - dx}`,
    inner(left, d),
    inner(left + dx, 0),
    `H${right - dx}`,
    inner(right, d),
    inner(right + dx, 0),
    `H${w - R}`,
    outer(w, R),
    `H${w - R}`,
    outer(w, 2 * R),
    `V${h - R}`,
    outer(w - R, h),
    `H${right + dx}`,
    inner(right, h - d),
    inner(right - dx, h),
    `H${foot + dx}`,
    inner(foot, h - d),
    `V${h} H0 V${2 * R}`,
    outer(R, R),
    "H0 Z",
  ].join(" ");
};

const Picture = () => {
  const box = useRef<HTMLDivElement>(null);
  const [{ w, h }, setSize] = useState({ w: 885, h: 341 });

  useEffect(() => {
    if (!box.current) return;
    const observer = new ResizeObserver(([{ contentRect }]) => {
      const { width, height } = contentRect;
      if (width && height) setSize({ w: width, h: height });
    });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  // The picture is 1457 x 704. It is moved up to centre on the sleeping face,
  // a fifth of its width down, and as far left as it goes.
  const imageW = Math.max(w, h * 2.857);
  const imageH = (imageW * 704) / 1457;
  const y = Math.min(0, Math.max(h - imageH, h / 2 - imageW * 0.2));
  const path = outline(w, h);

  return (
    <Box
      ref={box}
      position="relative"
      flex={{ md: "1" }}
      h={{ base: "clamp(180px, 50vw, 380px)", md: "auto" }}
      minH={{ md: "200px" }}
      maxH={{ md: "42vw" }}
    >
      <chakra.svg
        role="img"
        aria-label="Mario Nursalim as an anime character, asleep on a pillow at his desk"
        viewBox={`0 0 ${w} ${h}`}
        position="absolute"
        inset="0"
        w="100%"
        h="100%"
        overflow="visible"
      >
        <clipPath id="about-outline">
          <path d={path} />
        </clipPath>
        <image
          href="/about-nap.jpg"
          x={w - imageW}
          y={y}
          width={imageW}
          height={imageH}
          preserveAspectRatio="none"
          clipPath="url(#about-outline)"
        />
        <path
          d={path}
          fill="none"
          stroke="#1f1d1c"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </chakra.svg>
    </Box>
  );
};

const Intro = () => (
  <Stack gap="3">
    <Heading
      as="h2"
      fontSize={{ base: "3xl", md: "2xl", xl: "3xl" }}
      lineHeight="1.2"
      letterSpacing="tight"
    >
      About me //
      <Flex as="span" align="center" justify="space-between" gap="3">
        <Box
          as="span"
          aria-hidden="true"
          px="1.5"
          bg="brand"
          color="white"
          fontSize="xs"
          lineHeight="20px"
          letterSpacing="normal"
        >
          02
        </Box>
        Mario Nursalim
      </Flex>
    </Heading>
    <Text
      fontSize={{ base: "lg", md: "sm", xl: "md" }}
      fontWeight="800"
      lineHeight="1.4"
      color="fg"
    >
      {intro.lead}
    </Text>
    <Stack
      gap="2"
      fontSize={{ base: "sm", md: "xs", xl: "sm" }}
      lineHeight="1.5"
    >
      <Text>
        {intro.job}
      </Text>
      <Text>
        {intro.likes}
      </Text>
    </Stack>
  </Stack>
);

const Skills = () => (
  <Stack gap="3">
    <Flex align="flex-start" justify="space-between" gap="6">
      <Text
        px="2"
        bg="accent"
        color="fg"
        fontSize="xs"
        fontWeight="800"
        lineHeight="22px"
      >
        Toolbox
      </Text>
      <Box flex="1" maxW="190px" pt="2" borderTopWidth="3px" borderColor="brand">
        <Heading as="h3" fontSize="xl" lineHeight="1.1" textAlign="right">
          {Object.keys(skills).length} skills
        </Heading>
      </Box>
    </Flex>
    {/* Spreads out to the height of the introduction beside it */}
    <Grid
      flex="1"
      alignContent="space-evenly"
      templateColumns="1fr 1fr"
      columnGap="6"
      rowGap="3"
    >
      {skillGroups.map(({ label, names }, i) => (
        <Box key={label} textAlign={i % 2 ? "right" : "left"}>
          <Heading as="h4" fontSize={{ base: "sm", xl: "md" }} fontWeight="800" lineHeight="1.3">
            {label}
          </Heading>
          <Text fontSize={{ base: "xs", xl: "sm" }} lineHeight="1.4">
            {names.join(", ")}
          </Text>
        </Box>
      ))}
    </Grid>
    <Flex
      aria-hidden="true"
      wrap="wrap"
      justify="space-between"
      gap="1.5"
      color="brand"
      fontSize={{ base: "lg", md: "md", xl: "xl" }}
    >
      {skillGroups
        .flatMap(({ names }) => names)
        .map((name) => {
          const { Icon } = skills[name];
          return <Icon key={name} />;
        })}
    </Flex>
  </Stack>
);

const About = () => (
  <Flex
    as="section"
    position="relative"
    direction="column"
    justify="center"
    flexShrink={0}
    gap="5"
    minH={{ md: "100svh" }}
    w="100%"
    // From `xl` up, clear of the contact buttons along the right edge
    maxW={{ xl: "min(100% - 256px, 1400px)" }}
    mx="auto"
    px={{ base: "var(--gutter)", xl: "0" }}
    pt={{ base: "var(--section-gap)", md: "5" }}
    pb={{ base: "var(--bar-space)", md: "92px" }}
  >
    <SocialsRow
      hideFrom="xl"
      position={{ md: "absolute" }}
      zIndex="1"
      top="5"
      right="var(--gutter)"
    />
    <Picture />
    <Grid
      templateColumns={{
        base: "minmax(0, 1fr)",
        md: "repeat(2, minmax(0, 1fr))",
      }}
      columnGap={{ md: "10", xl: "16" }}
      rowGap="8"
    >
      <Intro />
      <Skills />
    </Grid>
  </Flex>
);

export default About;
