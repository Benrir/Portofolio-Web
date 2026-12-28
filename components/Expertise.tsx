import React, { ElementType } from "react";
import { Box, BoxProps, chakra, Flex, Grid, Heading, Text } from "@chakra-ui/react";

import { PaintedLetter, PaintedLetters } from "./ui/PaintedLetters";
import SkillTile from "./ui/SkillTile";
import {
  CodeIcon,
  DatabaseIcon,
  FrameworkIcon,
  ToolIcon,
} from "./ui/icons";
import { skills, SkillName } from "./skills";

interface ExpertiseGroup {
  label: string;
  Icon: ElementType;
  skills: SkillName[];
}

const groups: ExpertiseGroup[] = [
  {
    label: "Languages",
    Icon: CodeIcon,
    skills: ["Dart", "JavaScript", "SQL", "TypeScript", "Java", "Python"],
  },
  {
    label: "Frameworks",
    Icon: FrameworkIcon,
    skills: ["Flutter", "React", "Next.js", "Node.js"],
  },
  {
    label: "Databases",
    Icon: DatabaseIcon,
    skills: ["PostgreSQL", "Oracle", "MySQL"],
  },
  {
    label: "Tools",
    Icon: ToolIcon,
    skills: ["DBeaver", "Postman", "GitHub", "Figma"],
  },
];

const ExpertiseCard = ({ label, Icon, skills: names }: ExpertiseGroup) => (
  <Box as="section" layerStyle="card" overflow="hidden">
    <Flex align="center" gap="2.5" px="4" py="1.5" bg="brand" color="white">
      <Box aria-hidden="true" color="accent">
        <Icon />
      </Box>
      <Heading as="h4" fontSize="sm" fontWeight="800" color="white">
        {label}
      </Heading>
      <Text
        as="span"
        aria-hidden="true"
        ml="auto"
        minW="6"
        px="2"
        borderRadius="full"
        bg="accent"
        color="fg"
        fontSize="xs"
        fontWeight="800"
        lineHeight="20px"
        textAlign="center"
      >
        {names.length}
      </Text>
    </Flex>
    <Flex
      as="ul"
      listStyleType="none"
      wrap="wrap"
      justify={{ lg: "space-around" }}
      rowGap="2"
      px="3"
      py="3"
    >
      {names.map((name) => (
        <SkillTile key={name} {...skills[name]} />
      ))}
    </Flex>
  </Box>
);

const lettering: PaintedLetter[] = [
  ["S", 34, 42, -9],
  ["K", 88, 36, 6],
  ["I", 138, 42, -5],
  ["L", 188, 36, 8],
  ["L", 238, 42, -6],
  ["S", 292, 38, 9],
];

// One row of four cards from `md` up. On wide windows each is as wide as its
// skills need, which keeps them all on one line.
const Expertise = (props: BoxProps) => (
  <Box {...props}>
    <Box position="relative">
      {/* From `lg` up it stands on the first card, over the picture. At `md`
          that would cover the face, so it moves to the paper beside it. */}
      <Box
        as="h3"
        position={{ md: "absolute" }}
        bottom="100%"
        left={{ base: "1", md: "calc(50% + 60px)", lg: "1" }}
        mb={{ base: "2", md: "0", lg: "1.5" }}
        pointerEvents="none"
      >
        <chakra.svg
          role="img"
          aria-label="Skills"
          viewBox="0 0 326 80"
          h={{ base: "56px", md: "36px", lg: "64px", "2xl": "76px" }}
          w="auto"
        >
          <PaintedLetters letters={lettering} />
        </chakra.svg>
      </Box>
      <Grid
        templateColumns={{
          base: "1fr",
          md: "repeat(4, 1fr)",
          lg: "repeat(4, auto)",
        }}
        gap="4"
      >
        {groups.map((group) => (
          <ExpertiseCard key={group.label} {...group} />
        ))}
      </Grid>
    </Box>
  </Box>
);

export default Expertise;
