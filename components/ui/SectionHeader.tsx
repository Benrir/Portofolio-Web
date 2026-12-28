import React, { ReactNode } from "react";
import { Heading, Stack, Text } from "@chakra-ui/react";

import { SocialsRow } from "./Socials";

// The title that opens each section, with the contact buttons beside it, or
// above it on phones, where the longer titles need the full width.
interface SectionHeaderProps {
  title: ReactNode;
  id?: string;
  children?: ReactNode;
}

const SectionHeader = ({ title, id, children }: SectionHeaderProps) => {
  return (
    <Stack gap="4" position="relative">
      <SocialsRow
        hideFrom="xl"
        position={{ md: "absolute" }}
        top="1"
        right="1"
      />
      <Heading as="h2" id={id}>
        {title}
      </Heading>
      {children && <Text textStyle="lead" maxW="52rem">{children}</Text>}
    </Stack>
  );
};

export default SectionHeader;
