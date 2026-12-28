import React from "react";
import { Flex, FlexProps, Link, Text } from "@chakra-ui/react";

import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./icons";

const socials = [
  {
    label: "WhatsApp",
    href: "https://wa.me/+6287873082860",
    Icon: WhatsappIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mario-nursalim-722a73278/",
    Icon: LinkedinIcon,
  },
  { label: "GitHub", href: "https://github.com/Benrir", Icon: GithubIcon },
];

// The large round buttons in the top right corner
const Socials = (props: FlexProps) => (
  <Flex
    direction="column"
    gap={{ base: "3", md: "4" }}
    position="absolute"
    top={{ base: "4", md: "5" }}
    right={{ base: "4", md: "6" }}
    zIndex="2"
    {...props}
  >
    {socials.map(({ label, href, Icon }) => (
      <Link
        key={label}
        href={href}
        target="_blank"
        rel="noreferrer"
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        gap="0"
        w={{ base: "68px", lg: "80px" }}
        h={{ base: "68px", lg: "80px" }}
        borderRadius="full"
        borderWidth="3px"
        borderColor="white"
        bg="brand"
        color="white"
        boxShadow="0 0 0 3px {colors.brand}, 0 6px 0 3px {colors.accent}"
        fontSize={{ base: "2xl", lg: "3xl" }}
        transitionProperty="transform"
        transitionDuration="short"
        _hover={{ transform: "translateY(-3px)", textDecoration: "none" }}
      >
        <Icon aria-hidden="true" />
        <Text as="span" fontSize={{ base: "0.625rem", lg: "0.6875rem" }} fontWeight="800" lineHeight="1.3">
          {label}
        </Text>
      </Link>
    ))}
  </Flex>
);

// A small row for section headers, where the window has no margin to spare for
// the large ones
export const SocialsRow = (props: FlexProps) => (
  <Flex gap="2" {...props}>
    {socials.map(({ label, href, Icon }) => (
      <Link
        key={label}
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={label}
        display="flex"
        alignItems="center"
        justifyContent="center"
        w="44px"
        h="44px"
        borderRadius="full"
        borderWidth="2px"
        borderColor="white"
        bg="brand"
        color="white"
        boxShadow="0 0 0 2px {colors.brand}, 0 4px 0 2px {colors.accent}"
        fontSize="xl"
        transitionProperty="transform"
        transitionDuration="short"
        _hover={{ color: "white", transform: "translateY(-2px)", textDecoration: "none" }}
      >
        <Icon aria-hidden="true" />
      </Link>
    ))}
  </Flex>
);

export default Socials;
