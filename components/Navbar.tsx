"use client";

import React from "react";
import { Box, chakra, Flex, Link } from "@chakra-ui/react";

import { projectCount } from "./Projects";
import {
  // AboutIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CodeIcon,
  ExperienceIcon,
  HobbyIcon,
  HomeIcon,
  PublicationIcon,
} from "./ui/icons";

interface Section {
  id: string;
  label: string;
  short: string;
  Icon: React.ElementType;
  // Shown as a badge on the icon
  badge?: number;
}

// `short` is used on phones, where the tabs share the width
const sections: Section[] = [
  { id: "profile", label: "Home", short: "Home", Icon: HomeIcon },
  // Hidden along with its slide in app/page.tsx
  // { id: "about", label: "About", short: "About", Icon: AboutIcon },
  {
    id: "projects",
    label: "Projects",
    short: "Projects",
    Icon: CodeIcon,
    badge: projectCount,
  },
  { id: "experiences", label: "Experience", short: "Work", Icon: ExperienceIcon },
  { id: "publications", label: "Publication", short: "Paper", Icon: PublicationIcon },
  { id: "hobbies", label: "Hobbies", short: "Hobby", Icon: HobbyIcon },
];

// Turns one slide, from either end of the bar
const StepButton = ({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <chakra.button
    type="button"
    data-step=""
    aria-label={label}
    // Not `disabled`, which would drop keyboard focus at either end
    aria-disabled={disabled}
    onClick={onClick}
    display="flex"
    alignItems="center"
    justifyContent="center"
    flexShrink={0}
    w={{ base: "28px", md: "60px" }}
    bg="accent"
    color="fg"
    fontSize="xl"
    cursor="pointer"
    transitionProperty="background-color"
    transitionDuration="short"
    _hover={{ bg: "brandLight" }}
    _disabled={{ bg: "surface2", color: "muted", cursor: "default", opacity: 1 }}
    _focusVisible={{
      outline: "3px solid",
      outlineColor: "brand",
      outlineOffset: "-5px",
      borderRadius: "full",
    }}
  >
    {children}
  </chakra.button>
);

interface NavbarProps {
  active: string;
  index: number;
  count: number;
  onStep: (direction: number) => void;
}

const Navbar = ({ active, index, count, onStep }: NavbarProps) => {
  return (
    <Box
      as="nav"
      aria-label="Sections"
      position="fixed"
      zIndex="sticky"
      left="50%"
      bottom="calc(env(safe-area-inset-bottom) + 14px)"
      transform="translateX(-50%)"
      w="min(100% - 20px, 1160px)"
    >
      <Flex
        overflow="hidden"
        borderRadius={{ base: "22px", md: "full" }}
        borderWidth="4px"
        borderColor="brand"
        bg="surface"
      >
        <StepButton
          label="Previous slide"
          disabled={index === 0}
          onClick={() => onStep(-1)}
        >
          <ChevronLeftIcon aria-hidden="true" />
        </StepButton>
        <Flex as="ul" listStyleType="none" flex="1" minW="0">
          {sections.map(({ id, label, short, Icon, badge }) => {
            const isActive = id === active;
            return (
              <Box
                as="li"
                key={id}
                flex="1"
                minW="0"
                borderLeftWidth="2px"
                borderColor="line"
                _first={{ borderLeftWidth: "0" }}
              >
                <Link
                  href={`#${id}`}
                  aria-label={badge ? `${label} (${badge})` : label}
                  aria-current={isActive ? "true" : undefined}
                  display="flex"
                  flexDirection={{ base: "column", md: "row" }}
                  alignItems="center"
                  justifyContent="center"
                  gap={{ base: "0.5", md: "2" }}
                  h={{ base: "54px", md: "52px" }}
                  bg={isActive ? "brand" : "transparent"}
                  color={isActive ? "white" : "fg"}
                  fontSize={{ base: "0.625rem", md: "sm", lg: "md" }}
                  fontWeight="800"
                  lineHeight="1.2"
                  whiteSpace="nowrap"
                  textDecoration="none"
                  transitionProperty="background-color, color"
                  transitionDuration="short"
                  _hover={{
                    bg: isActive ? "brand" : "brandSoft",
                    textDecoration: "none",
                  }}
                  _focusVisible={{
                    outline: "3px solid",
                    outlineColor: "accent",
                    outlineOffset: "-5px",
                    borderRadius: "full",
                  }}
                >
                  <Box
                    as="span"
                    position="relative"
                    fontSize="lg"
                    // Keeps the badge clear of the label beside it
                    mr={{ md: badge ? "1.5" : "0" }}
                    aria-hidden="true"
                  >
                    <Icon />
                    {badge && (
                      <Box
                        as="span"
                        position="absolute"
                        top={{ base: "-8px", md: "-9px" }}
                        right="-12px"
                        minW="16px"
                        px="1"
                        borderRadius="full"
                        bg="accent"
                        color="fg"
                        fontSize="0.625rem"
                        fontWeight="800"
                        lineHeight="16px"
                        textAlign="center"
                      >
                        {badge}
                      </Box>
                    )}
                  </Box>
                  <Box as="span" hideFrom="md">
                    {short}
                  </Box>
                  <Box as="span" hideBelow="md">
                    {label}
                  </Box>
                </Link>
              </Box>
            );
          })}
        </Flex>
        <StepButton
          label="Next slide"
          disabled={index === count - 1}
          onClick={() => onStep(1)}
        >
          <ChevronRightIcon aria-hidden="true" />
        </StepButton>
      </Flex>
    </Box>
  );
};

export default Navbar;
