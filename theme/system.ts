import {
  createSystem,
  defaultConfig,
  defineConfig,
  defineRecipe,
} from "@chakra-ui/react";

// A bright game menu: white cards on grid paper, thick black outlines and
// flat orange offset shadows, in the colors of the hero's collage (hero-banner.jpg).
const focusRing = {
  outline: "2px solid",
  outlineColor: "brandHi",
  outlineOffset: "3px",
};

const rounded =
  '"M PLUS Rounded 1c", ui-rounded, "Hiragino Maru Gothic ProN", system-ui, sans-serif';

const button = defineRecipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    gap: "2",
    borderRadius: "full",
    fontFamily: "body",
    fontWeight: "800",
    whiteSpace: "nowrap",
    textDecoration: "none",
    cursor: "pointer",
    transitionProperty: "background-color, border-color, box-shadow, transform",
    transitionDuration: "short",
    transitionTimingFunction: "out",
    _hover: { textDecoration: "none" },
    _active: { transform: "translateY(1px)" },
    _focusVisible: focusRing,
    _disabled: { opacity: 0.5, cursor: "not-allowed", transform: "none" },
  },
  variants: {
    variant: {
      solid: {
        bg: "brand",
        color: "white",
        boxShadow: "glow",
        _hover: { bg: "brandHover", boxShadow: "glowStrong" },
      },
      outline: {
        bg: "surface",
        color: "fg",
        borderWidth: "3px",
        borderColor: "brand",
        _hover: { bg: "brandSoft", borderColor: "brandHi" },
      },
    },
    size: {
      md: { h: "40px", px: "4", fontSize: "sm" },
      lg: { h: "48px", px: "6", fontSize: "md" },
    },
  },
  defaultVariants: { variant: "solid", size: "lg" },
});

const heading = defineRecipe({
  base: {
    fontFamily: "heading",
    fontWeight: "800",
    color: "fg",
    letterSpacing: "tight",
    lineHeight: 1.15,
    textWrap: "balance",
    overflowWrap: "break-word",
    minW: 0,
  },
  variants: {
    size: {
      section: { fontSize: "section", letterSpacing: "tighter" },
      card: { fontSize: "xl", lineHeight: 1.25 },
      sm: { fontSize: "lg", lineHeight: 1.3 },
    },
  },
  defaultVariants: { size: "section" },
});

const container = defineRecipe({
  base: {
    position: "relative",
    w: "100%",
    maxW: "76rem",
    mx: "auto",
    px: "var(--gutter)",
  },
});

const config = defineConfig({
  theme: {
    breakpoints: {
      sm: "40rem",
      md: "60rem",
      lg: "80rem",
      xl: "90rem",
      "2xl": "96rem",
    },
    tokens: {
      colors: {
        surface: { value: "#ffffff" },
        surface2: { value: "#f4eee5" },
        line: { value: "rgba(31, 29, 28, 0.25)" },
        lineStrong: { value: "rgba(31, 29, 28, 0.5)" },
        fg2: { value: "#45403c" },
        muted: { value: "#6b645e" },
        brand: { value: "#1f1d1c" },
        brandHover: { value: "#3b3633" },
        brandHi: { value: "#b0440d" },
        // Too light for text on white: use it as a fill or a shadow
        accent: { value: "#ec7430" },
        brandLight: { value: "#f2cc8c" },
        brandSoft: { value: "#fbe9d2" },
        brandLine: { value: "rgba(31, 29, 28, 0.6)" },
      },
      fonts: {
        heading: { value: rounded },
        label: { value: rounded },
        body: { value: rounded },
      },
      fontSizes: {
        xs: { value: "0.75rem" },
        sm: { value: "0.875rem" },
        md: { value: "1rem" },
        lg: { value: "1.125rem" },
        xl: { value: "1.375rem" },
        "2xl": { value: "1.625rem" },
        "3xl": { value: "1.875rem" },
        lead: { value: "clamp(1.125rem, 0.4vw + 1rem, 1.3125rem)" },
        section: { value: "clamp(2.125rem, 2.5vw + 1rem, 3.25rem)" },
        figure: { value: "clamp(3.75rem, 9vw, 6rem)" },
      },
      letterSpacings: {
        tight: { value: "-0.01em" },
        tighter: { value: "-0.02em" },
        caps: { value: "0.02em" },
      },
      radii: {
        card: { value: "20px" },
        inner: { value: "12px" },
      },
      shadows: {
        glow: {
          value:
            "0 4px 0 #ec7430",
        },
        glowStrong: {
          value:
            "0 6px 0 #ec7430",
        },
        card: { value: "0 7px 0 #ec7430" },
        lift: {
          value:
            "0 12px 0 #ec7430",
        },
      },
      durations: {
        short: { value: "200ms" },
        long: { value: "400ms" },
      },
      easings: {
        out: { value: "cubic-bezier(0.16, 1, 0.3, 1)" },
      },
    },
    // Chakra ships its own semantic `bg` and `fg`, which win over plain tokens
    semanticTokens: {
      colors: {
        bg: { DEFAULT: { value: "#fbf8f3" } },
        fg: { DEFAULT: { value: "#1f1d1c" } },
      },
    },
    textStyles: {
      lead: { value: { fontSize: "lead", lineHeight: 1.55, color: "fg2" } },
      eyebrow: {
        value: {
          fontFamily: "label",
          fontSize: "sm",
          fontWeight: "800",
          letterSpacing: "caps",
          color: "brandHi",
        },
      },
      meta: {
        value: {
          fontFamily: "label",
          fontSize: "sm",
          fontWeight: "700",
          color: "muted",
        },
      },
    },
    layerStyles: {
      card: {
        value: {
          position: "relative",
          bg: "surface",
          borderWidth: "4px",
          borderColor: "brand",
          borderRadius: "card",
          boxShadow: "card",
        },
      },
    },
    recipes: { button, heading, container },
  },
  globalCss: {
    ":root": {
      colorScheme: "light",
      "--gutter": { base: "20px", sm: "32px", md: "48px" },
      "--section-gap": { base: "32px", md: "40px" },
      // Room for the bar fixed to the bottom
      "--bar-space": "96px",
    },
    "html, body": { overflowX: "clip" },
    html: {
      bg: "bg",
      scrollbarColor: "{colors.brand} {colors.surface2}",
    },
    body: {
      bg: "bg",
      color: "fg2",
      fontFamily: "body",
      fontSize: "md",
      fontWeight: "500",
      lineHeight: 1.65,
      // Grid paper
      backgroundImage:
        "linear-gradient(rgba(31, 29, 28, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(31, 29, 28, 0.06) 1px, transparent 1px)",
      backgroundSize: "24px 24px",
    },
    "::selection": { bg: "{colors.accent}", color: "fg" },
    ":focus-visible": {
      outline: "2px solid",
      outlineColor: "brandHi",
      outlineOffset: "2px",
    },
    a: { color: "inherit" },
    p: { textWrap: "pretty" },
    "*, *::before, *::after": {
      _motionReduce: {
        animationDuration: "0.01ms !important",
        animationIterationCount: "1 !important",
        transitionDuration: "0.01ms !important",
        scrollBehavior: "auto !important",
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
