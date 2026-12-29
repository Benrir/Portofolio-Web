import React, { ReactNode, useEffect, useRef } from "react";
import { Box, chakra, Flex, Heading, Text } from "@chakra-ui/react";

import { SocialsRow } from "./Socials";

// A slide laid out like a game's character select: things to pick are tiles
// round a ring, and the one picked is described beside it.

export interface RingItem {
  // The tile's large mark and the few letters under it
  mark: string;
  short: string;
  name: string;
}

// How long the mouse rests on a tile before it is picked, so that crossing one
// on the way to the text beside the ring doesn't
const restTime = 130;

// Everything on the left is placed in a square of side `--u`, in fractions of
// it, with the ring's middle at the square's. Angles run clockwise from the top.
const ring = { inner: 0.36, outer: 0.485, width: 25, step: 29, first: 233 };

const point = (angle: number, radius: number) => {
  const a = (angle * Math.PI) / 180;
  return { x: 0.5 + radius * Math.sin(a), y: 0.5 - radius * Math.cos(a) };
};

const percent = (n: number) => `${(n * 100).toFixed(2)}%`;

// A piece of the ring, centred on an angle
const tileShape = (angle: number) => {
  const steps = [-0.5, -0.25, 0, 0.25, 0.5].map((f) => angle + f * ring.width);
  const edge = [
    ...steps.map((a) => point(a, ring.outer)),
    ...steps.reverse().map((a) => point(a, ring.inner)),
  ];
  return `polygon(${edge
    .map(({ x, y }) => `${percent(x)} ${percent(y)}`)
    .join(", ")})`;
};

// The first tile is at the lower left, and the rest go round clockwise. There
// is room for eight.
const tileAngle = (i: number) => ring.first + i * ring.step;

const Tile = ({
  item: { mark, short, name },
  angle,
  active,
  onPick,
}: {
  item: RingItem;
  angle: number;
  active: boolean;
  onPick: () => void;
}) => {
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);
  const middle = point(angle, (ring.inner + ring.outer) / 2);
  const out = point(angle, active ? 0.02 : 0);
  return (
    <chakra.button
      type="button"
      aria-label={`Show ${name}`}
      aria-pressed={active}
      onClick={onPick}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") timer.current = setTimeout(onPick, restTime);
      }}
      onPointerLeave={() => clearTimeout(timer.current)}
      position="absolute"
      inset="0"
      bg={active ? "accent" : "#6b645e"}
      color={active ? "fg" : "white"}
      cursor="pointer"
      // The selected one stands out from the ring
      style={{
        clipPath: tileShape(angle),
        transform: `translate(${percent(out.x - 0.5)}, ${percent(out.y - 0.5)})`,
      }}
      transitionProperty="transform, background-color"
      transitionDuration="short"
      // An outline would be clipped off
      _focusVisible={{ outline: "none", bg: "brandLight", color: "fg" }}
    >
      <Box
        as="span"
        position="absolute"
        style={{ left: percent(middle.x), top: percent(middle.y) }}
        transform="translate(-50%, -50%)"
        textAlign="center"
        fontWeight="800"
        lineHeight="1.05"
      >
        <Box as="span" display="block" fontSize="calc(var(--u) * 0.055)">
          {mark}
        </Box>
        <Box
          as="span"
          display="block"
          mt="1"
          fontSize="max(10px, calc(var(--u) * 0.019))"
        >
          {short}
        </Box>
      </Box>
    </chakra.button>
  );
};

// The pale disc, its black rim, behind the tiles
const Disc = () => (
  <chakra.svg
    aria-hidden="true"
    viewBox="0 0 1000 1000"
    position="absolute"
    inset="0"
    w="100%"
    h="100%"
    overflow="visible"
    pointerEvents="none"
  >
    <circle cx="500" cy="500" r="650" fill="#1f1d1c" />
    <circle cx="500" cy="500" r="605" fill="#fbf8f3" />
    <circle cx="500" cy="500" r="540" fill="none" stroke="#f2cc8c" strokeWidth="3" />
    {[
      [58, 90, 16],
      [80, 60, 44],
      [97, 110, 12],
      [118, 60, 26],
    ].map(([angle, length, width]) => (
      <rect
        key={angle}
        x={500 - width / 2}
        y={-130}
        width={width}
        height={length}
        fill="#1f1d1c"
        transform={`rotate(${angle} 500 500)`}
      />
    ))}
  </chakra.svg>
);

// Orange streaks across the paper beside it
const Streaks = () => (
  <Box aria-hidden="true" hideBelow="md" position="absolute" inset="0">
    {[
      { top: "12%", right: "22%", w: "16%", h: "10px", rotate: "-24deg" },
      { top: "21%", right: "4%", w: "9%", h: "4px", rotate: "-14deg" },
      { bottom: "20%", right: "30%", w: "11%", h: "6px", rotate: "28deg" },
      { bottom: "16%", right: "6%", w: "8%", h: "14px", rotate: "-62deg" },
    ].map(({ rotate, ...place }) => (
      <Box
        key={rotate}
        position="absolute"
        bg="accent"
        opacity={0.55}
        transform={`rotate(${rotate})`}
        clipPath="polygon(0 40%, 100% 0, 92% 100%, 4% 80%)"
        {...place}
      />
    ))}
  </Box>
);

export const Stat = ({ label, children }: { label: string; children: ReactNode }) => (
  <Box>
    <Text color="brandHi" fontSize="xs" fontWeight="700" lineHeight="1.4">
      {label}
    </Text>
    <Text
      color="fg"
      fontSize={{ base: "lg", xl: "xl", "2xl": "2xl" }}
      fontWeight="800"
      lineHeight="1.3"
      whiteSpace="nowrap"
    >
      {children}
    </Text>
  </Box>
);

// The slide's title, on a black tab at the window's edge. Sized by `--u`, which
// the slide sets.
export const slideUnit = { base: "100vw", md: "min(100svh, 60vw)" };

export const SlideLabel = ({ children }: { children: ReactNode }) => (
  <Heading
    as="h2"
    position="absolute"
    top={{ base: "0", md: "calc(var(--u) * 0.03)" }}
    left="0"
    pl={{ base: "var(--gutter)", md: "5" }}
    pr="7"
    bg="brand"
    color="white"
    fontSize={{ base: "xl", md: "clamp(1.125rem, calc(var(--u) * 0.032), 2rem)" }}
    lineHeight="1.7"
    clipPath="polygon(0 0, 100% 0, calc(100% - 18px) 100%, 0 100%)"
  >
    {children}
  </Heading>
);

interface RingSlideProps {
  title: string;
  items: RingItem[];
  index: number;
  onPick: (index: number) => void;
  // In the middle of the ring
  middle: ReactNode;
  // Beside it
  children: ReactNode;
}

const RingSlide = ({
  title,
  items,
  index,
  onPick,
  middle,
  children,
}: RingSlideProps) => (
  <Flex
    as="section"
    position="relative"
    direction="column"
    flexShrink={0}
    minH="100svh"
    pt={{ base: "var(--section-gap)", md: "0" }}
    pb={{ base: "var(--bar-space)", md: "0" }}
    overflow="hidden"
    css={{ "--u": slideUnit }}
  >
    <Streaks />
    <SocialsRow
      hideFrom="xl"
      position={{ base: "relative", md: "absolute" }}
      zIndex="2"
      top={{ md: "5" }}
      right={{ md: "var(--gutter)" }}
      px={{ base: "var(--gutter)", md: "0" }}
      mb={{ base: "4", md: "0" }}
    />

    <Box
      position={{ base: "relative", md: "absolute" }}
      left="0"
      bottom={{ md: "0" }}
      flexShrink={0}
      w="var(--u)"
      h="var(--u)"
    >
      <Disc />
      <Box role="group" aria-label={title}>
        {items.map((item, i) => (
          <Tile
            key={item.name}
            item={item}
            angle={tileAngle(i)}
            active={i === index}
            onPick={() => onPick(i)}
          />
        ))}
      </Box>
      <Box position="absolute" top="15.5%" left="15.5%" w="69%" h="69%">
        {middle}
      </Box>
      {/* The ground */}
      <Box
        aria-hidden="true"
        position="absolute"
        bottom="-1px"
        left="-2%"
        w="118%"
        h="11%"
        bg="brand"
        pointerEvents="none"
        clipPath="polygon(0 55%, 30% 22%, 33% 40%, 62% 0, 66% 30%, 84% 22%, 100% 100%, 0 100%)"
      />
      <SlideLabel>{title}</SlideLabel>
    </Box>

    <Flex
      aria-live="polite"
      position={{ base: "relative", md: "absolute" }}
      zIndex="1"
      top={{ md: "0" }}
      bottom={{ md: "92px" }}
      // Past the disc's edge, and clear of the contact buttons from `xl` up
      left={{ md: "calc(var(--u) * 1.17)" }}
      right={{ md: "var(--gutter)", xl: "136px" }}
      direction="column"
      justify="center"
      align={{ base: "flex-start", md: "flex-end" }}
      gap="4"
      px={{ base: "var(--gutter)", md: "0" }}
      pt={{ base: "6", md: "0" }}
      textAlign={{ base: "left", md: "right" }}
    >
      {children}
    </Flex>
  </Flex>
);

export default RingSlide;
