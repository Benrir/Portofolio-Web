"use client";

import React, { PointerEvent, useEffect, useRef, useState } from "react";
import { Box, chakra, Flex, Heading, Text } from "@chakra-ui/react";

import Image from "next/image";

import { Ground, PaperArrow } from "./ui/Collage";
import { sticker } from "./ui/Ornaments";
import { SlideLabel, slideUnit } from "./ui/RingSlide";
import { SocialsRow } from "./ui/Socials";

interface Hobby {
  title: string;
  label: string;
  imgpath: string;
  kind: string;
}

const hobby: Hobby[] = [
  {
    title: "Granblue Fantasy",
    label:
      "My favorite game right now, i have playing this game since 2017. Very simple game but it is so addicting and the characters design is so great",
    imgpath: "/gbf.jpeg",
    kind: "Game",
  },
  {
    title: "Blue Lock",
    label:
      "My favorite manga of all times, i have reread this so many times. The psychology battle, clashing ideas, egoist concept, and so many amazing moments feels amazing to me !!!",
    imgpath: "/bluelock.jpeg",
    kind: "Manga",
  },
  {
    title: "About You - The 1975",
    label:
      "Goated song ever fr fr. The melody, the lyrics, and the memories everything remind me of her. I listen to this every single day since the first time i heard it.",
    imgpath: "/aboutyou.jpeg",
    kind: "Song",
  },
];

// The hobbies go round the wheel more than once, to fill it with cards
const cardCount = hobby.length * 4;
const cardAngle = 360 / cardCount;

const mod = (n: number, by: number) => ((n % by) + by) % by;

// How many places round from the top a card is, the short way
const placesFrom = (turn: number, card: number) =>
  mod(card - turn + cardCount / 2, cardCount) - cardCount / 2;

// The hub, which stays still while the cards turn round it
const Hub = ({ turn }: { turn: number }) => {
  const { title, label, kind } = hobby[mod(turn, hobby.length)];
  return (
    <Flex
      position="absolute"
      zIndex="1"
      left="calc(var(--r) * -0.66)"
      top="calc(var(--r) * -0.66)"
      w="calc(var(--r) * 1.32)"
      h="calc(var(--r) * 1.32)"
      direction="column"
      align="center"
      // Only its top half shows
      pt="calc(var(--r) * 0.07)"
      borderRadius="full"
      // The black rim and pale face of the projects slide's disc
      borderWidth="max(7px, calc(var(--r) * 0.03))"
      borderColor="brand"
      bg="bg"
      textAlign="center"
    >
      <chakra.svg
        aria-hidden="true"
        viewBox="-100 -100 200 200"
        position="absolute"
        inset="0"
        w="100%"
        h="100%"
        color="accent"
        style={{ transform: `rotate(${-turn * cardAngle}deg)` }}
        transition="transform 800ms cubic-bezier(0.16, 1, 0.3, 1)"
      >
        <circle
          r="96"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          pathLength="180"
          strokeDasharray="0.3 0.7"
        />
      </chakra.svg>
      <Box
        aria-hidden="true"
        w="14px"
        h="11px"
        bg="accent"
        clipPath="polygon(50% 0, 100% 100%, 0 100%)"
      />
      <Box aria-live="polite" position="relative" maxW="66%">
        <Text
          mt="1"
          fontSize="xs"
          fontWeight="800"
          lineHeight="1.3"
          color="brandHi"
        >
          {kind}
        </Text>
        <Heading
          as="h3"
          fontSize="clamp(1.125rem, calc(var(--r) * 0.056), 2rem)"
          lineHeight="1.2"
        >
          {title.replace(" - ", ", ")}
        </Heading>
        <Text
          mt="1.5"
          fontSize="clamp(12px, calc(var(--r) * 0.032), 17px)"
          lineHeight="1.4"
          textWrap="balance"
        >
          {label}
        </Text>
      </Box>
    </Flex>
  );
};

// Behind the wheel: a strip of orange paper across the window, and arrows
const Backdrop = () => (
  <Box aria-hidden="true" position="absolute" inset="0" pointerEvents="none">
    <Box
      position="absolute"
      inset="0"
      bg="brandLight"
      clipPath="polygon(0 57%, 100% 37%, 100% 79%, 0 96%)"
    />
    <Box
      position="absolute"
      inset="0"
      bg="accent"
      clipPath="polygon(0 60%, 100% 40%, 100% 76%, 0 93%)"
    />
    <PaperArrow
      top="7%"
      right="17%"
      w="clamp(80px, 13svh, 130px)"
      transform="rotate(-38deg)"
    />
    <PaperArrow
      top="33%"
      left="3%"
      w="clamp(80px, 13svh, 130px)"
      transform="rotate(48deg)"
    />
  </Box>
);

// How long the mouse rests on a card before it is brought up, so that crossing
// one on the way to another doesn't turn the wheel
const restTime = 130;

// The top half of a wheel of cards. Resting the mouse on a card, or picking it,
// turns the wheel to bring it to the top.
const HobbyCarousel = () => {
  // Counts on past a full circle, so the wheel never has to spin back
  const [turn, setTurn] = useState(0);
  const centre = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  // Places round from the top. Turning puts another card under a mouse that
  // hasn't moved on, which shouldn't turn it again, so the last is remembered.
  const resting = useRef<number | null>(null);
  const settled = useRef<number | null>(null);

  const stopResting = () => {
    clearTimeout(timer.current);
    resting.current = null;
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !centre.current) return;
    if (!(e.target as Element).closest("button")) return stopResting();
    const { left, top } = centre.current.getBoundingClientRect();
    const angle = Math.atan2(e.clientX - left, top - e.clientY) * (180 / Math.PI);
    const place = Math.round(angle / cardAngle);
    if (place === settled.current) return stopResting();
    if (place === resting.current) return;
    stopResting();
    resting.current = place;
    timer.current = setTimeout(() => {
      resting.current = null;
      settled.current = place;
      setTurn((now) => now + place);
    }, restTime);
  };

  const onPointerLeave = () => {
    stopResting();
    settled.current = null;
  };

  return (
    <Flex
      as="section"
      position="relative"
      direction="column"
      flexShrink={0}
      minH="100svh"
      pt={{ base: "var(--section-gap)", md: "72px" }}
      pb="var(--bar-space)"
      // Cuts off the lower half of the wheel
      overflow="hidden"
      aria-labelledby="hobby-title"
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
      {/* The corner the wheel leaves free */}
      <Box
        position={{ base: "relative", md: "absolute" }}
        zIndex="1"
        top="0"
        left="0"
        mb={{ base: "5", md: "0" }}
      >
        <Box
          id="hobby-title"
          position="relative"
          h={{ base: "36px", md: "calc(var(--u) * 0.09)" }}
        >
          <SlideLabel>Hobbies</SlideLabel>
        </Box>
        <Text
          mt="2"
          px={{ base: "var(--gutter)", md: "5" }}
          maxW={{ md: "21rem" }}
          color="fg"
          fontSize={{ base: "md", xl: "lg" }}
          fontWeight="800"
          lineHeight="1.35"
        >
          Things i like to do when im not working or in weekends
        </Text>
      </Box>

      <Box
        position="relative"
        flex="1"
        minH={{ base: "440px", md: "420px" }}
      >
        {/* Its own box, as the units read zero from a stretched flex item */}
        <Box position="absolute" inset="0" css={{ containerType: "size" }}>
          {/* A point at the middle of the wheel, on the window's bottom edge.
              `--r` runs from there to the middle of a card. */}
          <Box
            ref={centre}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            position="absolute"
            left="50%"
            bottom="calc(var(--foot) * -1)"
            css={{
              // From the foot of this box down to that of the window. Phones need
              // the room for the text, so there the middle is above the tab bar.
              "--foot": { base: "0px", md: "var(--bar-space)" },
              "--r": {
                base: "min(73cqh, 70cqw)",
                md: "min(calc((100cqh + var(--foot)) / 1.36), 60cqw)",
              },
              "--card-w": "calc(var(--r) * 0.47)",
              "--card-h": "calc(var(--r) * 0.62)",
            }}
          >
            <Box
              style={{ transform: `rotate(${-turn * cardAngle}deg)` }}
              transition="transform 800ms cubic-bezier(0.16, 1, 0.3, 1)"
            >
              {Array.from({ length: cardCount }, (_, i) => {
                const { title, imgpath } = hobby[i % hobby.length];
                const places = placesFrom(turn, i);
                const near = Math.abs(places) <= 1;
                return (
                  <chakra.button
                    key={i}
                    type="button"
                    // The rest are repeats, for the look of it
                    aria-hidden={near ? undefined : true}
                    tabIndex={near ? undefined : -1}
                    aria-label={`Show ${title}`}
                    aria-pressed={places === 0}
                    onClick={(e) => {
                      // Under the mouse, its card has come up already. Keys
                      // and touch count as no mouse.
                      if (e.detail && settled.current !== null) return;
                      stopResting();
                      setTurn(turn + places);
                    }}
                    position="absolute"
                    zIndex={cardCount - Math.abs(places)}
                    left="calc(var(--card-w) / -2)"
                    top="calc(var(--card-h) / -2)"
                    w="var(--card-w)"
                    h="var(--card-h)"
                    overflow="hidden"
                    // Like the experience slide's cards, with orange for the
                    // one picked
                    {...sticker}
                    borderColor={places === 0 ? "accent" : "white"}
                    boxShadow="0 0 0 4px {colors.brand}"
                    bg="white"
                    cursor="pointer"
                    style={{
                      transform: `rotate(${i * cardAngle}deg) translateY(calc(var(--r) * -1))`,
                    }}
                    _focusVisible={{
                      outline: "3px solid",
                      outlineColor: "accent",
                      outlineOffset: "5px",
                    }}
                  >
                    <Image
                      fill
                      sizes="240px"
                      src={imgpath}
                      alt=""
                      style={{ objectFit: "cover" }}
                    />
                  </chakra.button>
                );
              })}
            </Box>
            <Hub turn={turn} />
          </Box>
        </Box>
      </Box>
      <Ground />
    </Flex>
  );
};

export default HobbyCarousel;
