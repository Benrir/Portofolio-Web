import React, { ElementType } from "react";
import { Box, Flex, Grid, Heading, Text } from "@chakra-ui/react";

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

// Two cards per row. The fuller one gets the wider column, on alternate sides,
// so that every group's tiles fit on one line from `md` up.
const rows: { columns: string; groups: ExpertiseGroup[] }[] = [
  {
    columns: "1.4fr 1fr",
    groups: [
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
    ],
  },
  {
    columns: "1fr 1.4fr",
    groups: [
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
    ],
  },
];

const ExpertiseCard = ({ label, Icon, skills: names }: ExpertiseGroup) => (
  <Box as="section" layerStyle="card" overflow="hidden">
    <Flex
      align="center"
      gap="3"
      px={{ base: "4", lg: "6" }}
      py="2.5"
      bg="brand"
      color="white"
    >
      <Box aria-hidden="true" color="accent" fontSize="lg">
        <Icon />
      </Box>
      <Heading as="h4" fontSize="md" fontWeight="800" color="white">
        {label}
      </Heading>
      <Text
        as="span"
        aria-hidden="true"
        ml="auto"
        minW="7"
        px="2"
        borderRadius="full"
        bg="accent"
        color="fg"
        fontSize="xs"
        fontWeight="800"
        lineHeight="22px"
        textAlign="center"
      >
        {names.length}
      </Text>
    </Flex>
    <Flex
      as="ul"
      listStyleType="none"
      wrap="wrap"
      rowGap="4"
      columnGap={{ base: "1", sm: "3", md: "2", lg: "3" }}
      px={{ base: "4", lg: "6" }}
      py={{ base: "5", lg: "6" }}
    >
      {names.map((name) => (
        <SkillTile key={name} {...skills[name]} />
      ))}
    </Flex>
  </Box>
);

const Expertise = () => {
  return (
    <Grid id="expertise" gap="6">
      {rows.map(({ columns, groups }) => (
        <Grid
          key={columns}
          templateColumns={{ base: "minmax(0, 1fr)", md: columns }}
          gap="6"
        >
          {groups.map((group) => (
            <ExpertiseCard key={group.label} {...group} />
          ))}
        </Grid>
      ))}
    </Grid>
  );
};

export default Expertise;
