"use client";

import React, { PropsWithChildren } from "react";
import { Link } from "@chakra-ui/react";

import Provider from "@/components/ui/provider";

const Layout = ({ children }: PropsWithChildren) => {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <head>
        <title>Mario Nursalim</title>
        <meta content="width=device-width, initial-scale=1" name="viewport" />
        <meta
          name="description"
          content="Mario Nursalim Personal Portfolio Website"
        />
        <meta name="theme-color" content="#1f1d1c" />
        <link rel="icon" href="/Ayamayam.jpg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@500;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Provider>
          <Link
            href="#main"
            position="absolute"
            left="4"
            top="-24"
            zIndex="skipLink"
            py="2"
            px="4"
            borderRadius="full"
            bg="brand"
            color="white"
            _focusVisible={{ top: "4" }}
          >
            Skip to content
          </Link>
          {children}
        </Provider>
      </body>
    </html>
  );
};

export default Layout;
