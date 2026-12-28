import React, { ReactNode } from "react";
import { Box, Heading, Stack, Text } from "@chakra-ui/react";

import { SocialsRow } from "./Socials";

// Each section opens with a tilted lesson tag, numbered on from the hero's.
interface SectionHeaderProps {
  lesson: string;
  title: ReactNode;
  id?: string;
  children?: ReactNode;
}

const SectionHeader = ({ lesson, title, id, children }: SectionHeaderProps) => {
  return (
    <Stack gap="4" position="relative">
      <SocialsRow hideFrom="xl" position="absolute" top="-1" right="1" />
      <Box>
        <Text
          as="span"
          display="inline-block"
          px="4"
          borderRadius="full"
          bg="brand"
          color="white"
          fontSize="sm"
          fontWeight="800"
          lineHeight="30px"
          transform="rotate(-3deg)"
          boxShadow="0 4px 0 {colors.accent}"
        >
          Lesson:{lesson}
        </Text>
      </Box>
      <Heading as="h2" id={id}>
        {title}
      </Heading>
      {children && <Text textStyle="lead" maxW="52rem">{children}</Text>}
    </Stack>
  );
};

export default SectionHeader;
