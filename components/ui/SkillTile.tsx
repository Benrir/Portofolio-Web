import React from "react";
import { Flex, Text } from "@chakra-ui/react";

import type { Skill } from "../skills";

// The full-size tile used in Field of Expertise, and a compact one for the
// stack row on each project card
const sizes = {
  // From `lg` up, sized so that all 17 fit across the window in one line
  md: {
    item: { base: "66px", md: "60px", lg: "58px", xl: "66px", "2xl": "73px" },
    tile: { base: "52px", md: "44px", xl: "50px", "2xl": "56px" },
    icon: { base: "26px", md: "22px", xl: "26px", "2xl": "28px" },
    radius: "14px",
  },
  sm: {
    item: "60px",
    tile: "44px",
    icon: "22px",
    radius: "12px",
  },
};

const SkillTile = ({
  name,
  Icon,
  color,
  bg,
  size = "md",
}: Skill & { size?: keyof typeof sizes }) => {
  const s = sizes[size];
  return (
    <Flex as="li" direction="column" align="center" gap="1.5" w={s.item}>
      <Flex
        aria-hidden="true"
        align="center"
        justify="center"
        w={s.tile}
        h={s.tile}
        borderRadius={s.radius}
        bg={bg ?? "surface2"}
        color={color}
        fontSize={s.icon}
        borderWidth={bg ? "0" : "1px"}
        borderColor="line"
        boxShadow="inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 3px 0 rgba(24, 24, 24, 0.2)"
      >
        <Icon />
      </Flex>
      <Text
        fontSize={size === "md" ? { base: "xs", md: "0.6875rem", xl: "xs" } : "xs"}
        color="fg2"
        textAlign="center"
        lineHeight="1.3"
      >
        {name}
      </Text>
    </Flex>
  );
};

export default SkillTile;
