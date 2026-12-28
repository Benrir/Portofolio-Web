import React, { ReactNode } from "react";
import Image from "next/image";
import {
  Box,
  Button,
  Container,
  Flex,
  Grid,
  Heading,
  Link,
  Stack,
  Text,
} from "@chakra-ui/react";

import { scrollToWork } from "./Projects";
import SectionHeader from "./ui/SectionHeader";
import { CardCorners } from "./ui/Ornaments";
import { ArrowRightIcon } from "./ui/icons";

const role = "Application Developer";
const company = "PT Mayora Indah Tbk";

// The home slide's "Career stop" counts these: two past, one current, one open
const current = {
  numeral: "III",
  time: "Apr 2026 to present",
  datetime: "2026-04",
};

const past = [
  {
    numeral: "I",
    year: "2024",
    term: "Intern",
    time: "Feb 2024 to Feb 2025",
    datetime: "2024-02/2025-02",
  },
  {
    numeral: "II",
    year: "2025",
    term: "Contract",
    time: "Mar 2025 to Mar 2026",
    datetime: "2025-03/2026-03",
  },
];

const tag = {
  px: "3",
  py: "1",
  borderRadius: "full",
  borderWidth: "1px",
  fontFamily: "label",
  fontSize: "xs",
} as const;

// Where I am now, laid out like a project
const CurrentStop = () => (
  <Grid
    layerStyle="card"
    templateColumns={{ base: "1fr", md: "1fr 1fr" }}
    gap={{ base: "6", md: "12" }}
    alignItems="center"
    px={{ base: "5", sm: "8", md: "10" }}
    py={{ base: "6", md: "7" }}
    overflow="hidden"
  >
    <CardCorners inset="16px" />
    <Stack gap="4" minW="0">
      <Flex wrap="wrap" gap="2">
        <Text
          as="span"
          {...tag}
          borderColor="brandLine"
          bg="brandSoft"
          color="brandHi"
        >
          Current
        </Text>
        <Text as="span" {...tag} borderColor="line" bg="surface" color="fg2">
          <time dateTime={current.datetime}>{current.time}</time>
        </Text>
      </Flex>
      <Box>
        <Text textStyle="eyebrow" color="brandHi">
          Stop {current.numeral}
        </Text>
        <Heading as="h3" size="card" fontSize="3xl" mt="1">
          {role}
        </Heading>
        <Text mt="1">{company}</Text>
      </Box>
      <Box>
        <Button asChild variant="outline">
          <a href="#projects" onClick={scrollToWork}>
            See my work projects
            <ArrowRightIcon aria-hidden="true" />
          </a>
        </Button>
      </Box>
    </Stack>

    <Box
      as="figure"
      p="3"
      borderRadius="16px"
      bg="surface2"
      borderWidth="1px"
      borderColor="line"
      transform={{ md: "rotate(1.5deg)" }}
      boxShadow="card"
    >
      <Box
        position="relative"
        h={{ base: "120px", md: "168px" }}
        borderRadius="inner"
        bg="surface"
      >
        <Image
          src="/mayora-logo.svg"
          alt={company}
          fill
          style={{ objectFit: "contain", padding: "24px 32px" }}
        />
      </Box>
    </Box>
  </Grid>
);

interface StopCardProps {
  label: string;
  badge: string;
  title: string;
  text: string;
  footer: ReactNode;
  // The stop still to come is drawn as an outline
  open?: boolean;
}

const StopCard = ({ label, badge, title, text, footer, open }: StopCardProps) => (
  <Flex
    as="li"
    layerStyle="card"
    direction="column"
    overflow="hidden"
    {...(open && { borderStyle: "dashed", boxShadow: "none" })}
  >
    <Flex
      align="center"
      justify="space-between"
      gap="3"
      px={{ base: "4", lg: "6" }}
      py="2.5"
      bg={open ? "surface2" : "brand"}
      color={open ? "fg" : "white"}
      fontWeight="800"
    >
      {label}
      <Text
        as="span"
        minW="7"
        px="2.5"
        borderRadius="full"
        bg="accent"
        color="fg"
        fontSize="xs"
        fontWeight="800"
        lineHeight="22px"
        textAlign="center"
      >
        {badge}
      </Text>
    </Flex>
    <Box px={{ base: "4", lg: "6" }} py="4">
      <Heading as="h3" size="card" fontSize="xl">
        {title}
      </Heading>
      <Text fontSize="sm">{text}</Text>
      <Box mt="2" textStyle="meta" fontSize="sm">
        {footer}
      </Box>
    </Box>
  </Flex>
);

const Experience = () => {
  return (
    <Box as="section" my="auto" pt="var(--section-gap)" pb="var(--bar-space)">
      <Container>
        <Box mb={{ base: "10", md: "8" }}>
          <SectionHeader lesson="03" title="Experience">
            From intern to developer at PT Mayora Indah Tbk, one stop at a time.
          </SectionHeader>
        </Box>

        <CurrentStop />

        <Grid
          as="ul"
          listStyleType="none"
          templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }}
          gap="6"
          mt="7"
        >
          {past.map(({ numeral, year, term, time, datetime }) => (
            <StopCard
              key={numeral}
              label={`Stop ${numeral}: ${term}`}
              badge={year}
              title={role}
              text={company}
              footer={<time dateTime={datetime}>{time}</time>}
            />
          ))}
          <StopCard
            open
            label="Stop IV: Upcoming"
            badge="?"
            title="The Road Ahead"
            text="Could be your company :))"
            footer={
              <Link
                href="https://wa.me/+6287873082860"
                target="_blank"
                rel="noreferrer"
                display="inline-flex"
                alignItems="center"
                gap="2"
                color="brandHi"
                _hover={{ color: "fg" }}
              >
                Let&apos;s talk
                <ArrowRightIcon aria-hidden="true" />
              </Link>
            }
          />
        </Grid>
      </Container>
    </Box>
  );
};

export default Experience;
