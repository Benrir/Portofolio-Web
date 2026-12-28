import React, { useState } from "react";
import Image from "next/image";
import {
  Box,
  chakra,
  Container,
  Dialog,
  Flex,
  Grid,
  Heading,
  Link,
  Portal,
  Stack,
  Text,
} from "@chakra-ui/react";

import { CardCorners, Sparkle } from "./ui/Ornaments";
import SectionHeader from "./ui/SectionHeader";
import { ArrowUpRightIcon, CloseIcon } from "./ui/icons";
import SkillTile from "./ui/SkillTile";
import { skills, SkillName } from "./skills";

interface Screenshot {
  src: string;
  alt: string;
}

// Fill in `summary`, `stack`, `tags` and `images` (files in /public, the first
// one shown large) as each project's details and screenshots come in. `stack`
// takes skill names from skills.ts, e.g. ["Flutter", "Dart", "Oracle"].
interface Project {
  name: string;
  summary?: string;
  stack?: SkillName[];
  tags?: string[];
  images?: Screenshot[];
  date?: string;
  link?: string;
}

const personal: Project[] = [
  {
    name: "Workload Analysis",
    date: "Dec 2026",
    summary:
      "A web dashboard that compares a plant's production output with its direct labour hours, to track labour hours per ton. Data comes in from Excel or CSV files, which are checked before they are saved.",
    stack: ["Next.js", "TypeScript"],
    link: "https://clover-wla.vercel.app/",
    images: [
      {
        src: "/projects/workload-overview.jpg",
        alt: "The overview, with labour hours per ton, output and the best production lines",
      },
      {
        src: "/projects/workload-data-check.jpg",
        alt: "The data check, listing entries to confirm by month and by line",
      },
      {
        src: "/projects/workload-upload.jpg",
        alt: "The start page, with steps to download the template and upload it",
      },
    ],
  },
  {
    name: "Personal Portfolio",
    date: "Sep 2025",
    summary:
      "The site you're looking at. It brings my projects, skills and experience together, on desktop and mobile.",
    stack: ["Next.js", "React", "TypeScript"],
    link: "https://marionursalim.vercel.app/",
    images: [
      {
        src: "/projects/portfolio-home-v2.jpg",
        alt: "The home slide, with my profile on the left and an anime character framing the shot with his hands",
      },
    ],
  },
];

const work: Project[] = [
  {
    name: "Warehouse Management System Dashboard",
    stack: ["Next.js", "Node.js", "Java", "PostgreSQL", "Oracle"],
  },
  {
    name: "Warehouse Management System Mobile",
    stack: ["Flutter", "Node.js", "Java", "PostgreSQL", "Oracle"],
  },
  {
    name: "Career Management System",
    stack: ["Next.js", "Node.js", "Java", "PostgreSQL", "Oracle"],
  },
  { name: "MyCosmo", stack: ["Flutter", "Node.js", "PostgreSQL"] },
  { name: "Thesis Online", stack: ["Next.js", "Node.js", "PostgreSQL"] },
  {
    name: "Online Test Assessment",
    stack: ["Next.js", "Node.js", "PostgreSQL"],
  },
];

export const projectCount = personal.length + work.length;

const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

// Stands in for a screenshot until one is added
const ScreenshotPlaceholder = () => (
  <Flex
    direction="column"
    align="center"
    justify="center"
    gap="3"
    aspectRatio="16 / 10"
    borderRadius="inner"
    borderWidth="1px"
    borderStyle="dashed"
    borderColor="lineStrong"
    backgroundImage="repeating-linear-gradient(45deg, rgba(31, 29, 28, 0.12) 0 1px, transparent 1px 9px)"
    color="brandHi"
  >
    <Sparkle size={18} />
    <Text textStyle="meta" fontSize="xs">
      Screenshot coming soon
    </Text>
  </Flex>
);

// Stands in for the stack tiles until a project's stack is filled in
const StackPlaceholder = () => (
  <>
    {[0, 1, 2].map((i) => (
      <Flex
        as="li"
        key={i}
        direction="column"
        align="center"
        gap="2"
        w="60px"
        aria-hidden="true"
      >
        <Flex
          align="center"
          justify="center"
          w="44px"
          h="44px"
          borderRadius="12px"
          borderWidth="1px"
          borderStyle="dashed"
          borderColor="lineStrong"
          color="muted"
          fontFamily="label"
          fontSize="sm"
        >
          ?
        </Flex>
        <Text fontSize="xs" color="muted" lineHeight="1.3">
          Soon
        </Text>
      </Flex>
    ))}
  </>
);

// One large screenshot, with the rest to pick from below it
interface GalleryProps {
  name: string;
  images: Screenshot[];
  active: number;
  onSelect: (index: number) => void;
  // How wide the large screenshot gets
  sizes: string;
}

const Gallery = ({ name, images, active, onSelect, sizes }: GalleryProps) => {
  return (
    <Stack gap="3">
      <Box asChild w="100%" h="auto" borderRadius="inner">
        <Image
          src={images[active].src}
          alt={images[active].alt}
          width={1920}
          height={1021}
          sizes={sizes}
        />
      </Box>
      {images.length > 1 && (
        <Grid
          templateColumns={`repeat(${images.length}, minmax(0, 140px))`}
          gap="2"
        >
          {images.map(({ src }, i) => (
            <chakra.button
              key={src}
              type="button"
              aria-label={`Show ${name} screenshot ${i + 1}`}
              aria-pressed={i === active}
              onClick={() => onSelect(i)}
              // The rest of the card lets clicks through to open the popup
              pointerEvents="auto"
              overflow="hidden"
              borderRadius="10px"
              borderWidth="3px"
              borderColor={i === active ? "accent" : "line"}
              cursor="pointer"
              transitionProperty="border-color"
              transitionDuration="short"
              _hover={{ borderColor: "accent" }}
            >
              <Box asChild display="block" w="100%" h="auto">
                <Image
                  src={src}
                  alt=""
                  width={1920}
                  height={1021}
                  sizes="(min-width: 60rem) 15vw, 33vw"
                />
              </Box>
            </chakra.button>
          ))}
        </Grid>
      )}
    </Stack>
  );
};

const StackList = ({ stack }: { stack?: SkillName[] }) => (
  <Flex as="ul" listStyleType="none" wrap="wrap" gap="2">
    {stack && stack.length > 0 ? (
      stack.map((skill) => (
        <SkillTile key={skill} {...skills[skill]} size="sm" />
      ))
    ) : (
      <StackPlaceholder />
    )}
  </Flex>
);

const pill = {
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  py: "2",
  px: "5",
  borderRadius: "full",
  borderWidth: "3px",
  borderColor: "brand",
  bg: "surface",
  color: "fg",
  fontSize: "sm",
  fontWeight: "800",
  transitionProperty: "background-color",
  transitionDuration: "short",
} as const;

const VisitLink = ({ href }: { href: string }) => (
  <Link
    href={href}
    target="_blank"
    rel="noreferrer"
    {...pill}
    // Above the card's stretched button
    position="relative"
    zIndex="1"
    textDecoration="none"
    _hover={{ bg: "brandSoft", textDecoration: "none" }}
  >
    Visit site
    <ArrowUpRightIcon aria-hidden="true" />
  </Link>
);

interface ProjectDialogProps {
  project: Project;
  open: boolean;
  onClose: () => void;
  active: number;
  onSelect: (index: number) => void;
}

const ProjectDialog = ({
  project: { name, summary, stack, images, date, link },
  open,
  onClose,
  active,
  onSelect,
}: ProjectDialogProps) => (
  <Dialog.Root
    open={open}
    onOpenChange={(e) => !e.open && onClose()}
    placement="center"
    scrollBehavior="inside"
    lazyMount
    unmountOnExit
  >
    <Portal>
      <Dialog.Backdrop bg="rgba(31, 29, 28, 0.7)" />
      <Dialog.Positioner p={{ base: "3", md: "6" }}>
        <Dialog.Content
          m="0"
          w="100%"
          maxW="960px"
          maxH="100%"
          overflow="hidden"
          bg="surface"
          color="fg2"
          borderWidth="4px"
          borderColor="brand"
          borderRadius="card"
          boxShadow="0 8px 0 {colors.accent}"
        >
          <Dialog.Header
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            gap="4"
            py="4"
            px={{ base: "4", md: "6" }}
            borderBottomWidth="2px"
            borderColor="line"
          >
            <Box minW="0">
              {date && <Text textStyle="eyebrow">{date}</Text>}
              <Dialog.Title
                fontFamily="heading"
                fontSize={{ base: "xl", md: "2xl" }}
                fontWeight="800"
                lineHeight="1.25"
                color="fg"
              >
                {link ? (
                  <Link
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    display="inline-flex"
                    alignItems="center"
                    gap="2"
                    color="brandHi"
                    textDecoration="underline"
                    textDecorationThickness="2px"
                    textUnderlineOffset="4px"
                    _hover={{ color: "fg" }}
                  >
                    {name}
                    <ArrowUpRightIcon aria-hidden="true" />
                  </Link>
                ) : (
                  name
                )}
              </Dialog.Title>
            </Box>
            <Dialog.CloseTrigger asChild position="static">
              <chakra.button
                type="button"
                aria-label="Close"
                display="flex"
                alignItems="center"
                justifyContent="center"
                flexShrink={0}
                w="11"
                h="11"
                borderRadius="full"
                bg="brand"
                color="white"
                fontSize="lg"
                cursor="pointer"
                _hover={{ bg: "brandHover" }}
              >
                <CloseIcon aria-hidden="true" />
              </chakra.button>
            </Dialog.CloseTrigger>
          </Dialog.Header>
          <Dialog.Body
            p={{ base: "4", md: "6" }}
            overflowY="auto"
            overscrollBehavior="contain"
          >
            {images ? (
              <Gallery
                name={name}
                images={images}
                active={active}
                onSelect={onSelect}
                sizes="(min-width: 60rem) 900px, 100vw"
              />
            ) : (
              <Box maxW="420px">
                <ScreenshotPlaceholder />
              </Box>
            )}
            <Stack gap="6" mt="6">
              <Text color={summary ? "fg2" : "muted"}>
                {summary ?? "Description coming soon."}
              </Text>
              <Box>
                <Text textStyle="eyebrow" color="muted" mb="3">
                  Built with
                </Text>
                <StackList stack={stack} />
              </Box>
            </Stack>
          </Dialog.Body>
        </Dialog.Content>
      </Dialog.Positioner>
    </Portal>
  </Dialog.Root>
);

const ProjectCard = ({
  project,
  index,
}: {
  project: Project;
  index: number;
}) => {
  const { name, summary, stack, tags, images, date, link } = project;
  // Every other card puts its screenshot on the left
  const flipped = index % 2 === 1;
  const [open, setOpen] = useState(false);
  // Shared, so the popup opens on the screenshot picked in the card
  const [active, setActive] = useState(0);

  return (
    <Grid
      as="li"
      layerStyle="card"
      templateColumns={{ base: "1fr", md: "1fr 1fr" }}
      gap={{ base: "8", md: "12" }}
      alignItems="center"
      p={{ base: "5", sm: "8", md: "10" }}
      overflow="hidden"
      transitionProperty="transform, box-shadow"
      transitionDuration="short"
      _hover={{ transform: "translateY(-3px)", boxShadow: "lift" }}
    >
      <CardCorners inset="16px" />
      <Stack gap="5" minW="0" order={{ md: flipped ? 2 : 1 }}>
        <Text textStyle="eyebrow">
          Project {numerals[index]}
          {date && `, ${date}`}
        </Text>
        <Heading as="h4" size="card" fontSize="3xl">
          {name}
        </Heading>
        <Text color={summary ? "fg2" : "muted"}>
          {summary ?? "Description coming soon."}
        </Text>
        <Box>
          <Text textStyle="eyebrow" color="muted" mb="3">
            Built with
          </Text>
          <StackList stack={stack} />
        </Box>
        {tags && tags.length > 0 && (
          <Flex wrap="wrap" gap="2">
            {tags.map((tag) => (
              <Text
                as="span"
                key={tag}
                px="3"
                py="1"
                borderRadius="full"
                borderWidth="1px"
                borderColor="line"
                bg="surface"
                color="fg2"
                fontFamily="label"
                fontSize="xs"
              >
                {tag}
              </Text>
            ))}
          </Flex>
        )}
        <Flex wrap="wrap" gap="3">
          <chakra.button
            type="button"
            aria-label={`View details of ${name}`}
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
            {...pill}
            bg="accent"
            cursor="pointer"
            // Stretched over the whole card, so all of it opens the popup
            _after={{ content: '""', position: "absolute", inset: "0" }}
            _hover={{ bg: "brandLight" }}
          >
            View details
          </chakra.button>
          {link && <VisitLink href={link} />}
        </Flex>
      </Stack>

      <Box
        as="figure"
        position="relative"
        order={{ md: flipped ? 1 : 2 }}
        p="3"
        borderRadius="16px"
        bg="surface2"
        borderWidth="1px"
        borderColor="line"
        transform={{ md: flipped ? "rotate(-1.5deg)" : "rotate(1.5deg)" }}
        boxShadow="card"
        zIndex="1"
        pointerEvents="none"
      >
        {images ? (
          <Gallery
            name={name}
            images={images}
            active={active}
            onSelect={setActive}
            sizes="(min-width: 60rem) 45vw, 100vw"
          />
        ) : (
          <ScreenshotPlaceholder />
        )}
      </Box>

      <ProjectDialog
        project={project}
        open={open}
        onClose={() => setOpen(false)}
        active={active}
        onSelect={setActive}
      />
    </Grid>
  );
};

const Group = ({
  id,
  title,
  items,
}: {
  id?: string;
  title: string;
  items: Project[];
}) => (
  <Box as="section" id={id}>
    <Flex align="center" gap="4" mb="6">
      <Heading as="h3" fontSize={{ base: "2xl", md: "3xl" }}>
        {title}
      </Heading>
      <Box aria-hidden="true" flex="1" h="4px" borderRadius="full" bg="accent" />
    </Flex>
    <Box as="ol" display="grid" gap="6" listStyleType="none">
      {items.map((project, i) => (
        <ProjectCard key={project.name} project={project} index={i} />
      ))}
    </Box>
  </Box>
);

// For links to the Work group: the deck opens Projects at the top, so carry on
// down from there
export const scrollToWork = () =>
  requestAnimationFrame(() => {
    const group = document.getElementById("work-projects");
    const slide = group?.closest("[data-slide]");
    if (!group || !slide) return;
    slide.scrollTop +=
      group.getBoundingClientRect().top - slide.getBoundingClientRect().top - 32;
  });

const Projects = () => (
  <Box as="section" my="auto" pt="var(--section-gap)" pb="var(--bar-space)">
    <Container>
      <Box mb={{ base: "10", md: "8" }}>
        <SectionHeader lesson="02" title="Projects">
          I build mobile-first applications that feel intuitive, responsive, and
          practical to use.
        </SectionHeader>
      </Box>
      <Stack gap={{ base: "14", md: "16" }}>
        <Group title="Personal" items={personal} />
        <Group id="work-projects" title="Work" items={work} />
      </Stack>
    </Container>
  </Box>
);

export default Projects;
