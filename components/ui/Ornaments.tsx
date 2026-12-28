import React from "react";
import { Box, BoxProps } from "@chakra-ui/react";

// A four-point star, a small recurring mark.
export const Sparkle = ({ size = 12 }: { size?: number | string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M12 0C12.6 7.4 16.6 11.4 24 12C16.6 12.6 12.6 16.6 12 24C11.4 16.6 7.4 12.6 0 12C7.4 11.4 11.4 7.4 12 0Z" />
  </svg>
);

// Small stars tucked into the four corners of a card's inner frame.
export const CardCorners = ({ inset = "12px", ...props }: BoxProps & { inset?: string }) => {
  const spots = [
    { top: inset, left: inset },
    { top: inset, right: inset },
    { bottom: inset, left: inset },
    { bottom: inset, right: inset },
  ];
  return (
    <>
      {spots.map((spot, i) => (
        <Box
          key={i}
          aria-hidden="true"
          position="absolute"
          zIndex="1"
          color="brandHi"
          opacity={0.55}
          lineHeight="0"
          pointerEvents="none"
          {...spot}
          {...props}
        >
          <Sparkle size={8} />
        </Box>
      ))}
    </>
  );
};

// A puffy five-point star sticker, outlined in black
export const Star = ({ size = 32 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="#ffffff"
    stroke="#1f1d1c"
    strokeWidth="2"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M12 2.5L14.9 8.6L21.5 9.5L16.7 14.1L17.9 20.7L12 17.5L6.1 20.7L7.3 14.1L2.5 9.5L9.1 8.6Z" />
  </svg>
);

// The tilted, striped buttons: Download CV and the project counts
export const sticker = {
  borderRadius: "28px",
  borderWidth: "5px",
  borderColor: "white",
  boxShadow: "0 0 0 4px {colors.brand}, 0 8px 0 4px {colors.accent}",
} as const;

// White lettering with a thick black edge, like a sticker
export const stickerText = {
  color: "white",
  css: { WebkitTextStroke: "6px #1f1d1c", paintOrder: "stroke fill" },
} as const;
