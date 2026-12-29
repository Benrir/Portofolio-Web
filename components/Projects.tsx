import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  Box,
  chakra,
  Dialog,
  Flex,
  Grid,
  Heading,
  Link,
  Portal,
  Stack,
  Text,
} from "@chakra-ui/react";

import { Sparkle } from "./ui/Ornaments";
import {
  ArrowUpRightIcon,
  CloseIcon,
  PointerIcon,
} from "./ui/icons";
import SkillTile from "./ui/SkillTile";
import RingSlide, { Stat } from "./ui/RingSlide";
import { Skill, skills, SkillName } from "./skills";

interface Screenshot {
  src: string;
  alt: string;
  // Names it on its thumbnail
  label: string;
}

// Fill in `summary`, `stack` and `images` (files in /public, the first
// one shown large) as each project's details and screenshots come in. `stack`
// takes skill names from skills.ts, e.g. ["Flutter", "Dart", "Oracle"].
interface Project {
  name: string;
  // On its tile round the ring
  short: string;
  summary?: string;
  stack?: SkillName[];
  images?: Screenshot[];
  date?: string;
  link?: string;
}

const personal: Project[] = [
  {
    name: "Workload Analysis",
    short: "Workload",
    date: "Dec 2026",
    summary:
      "A web dashboard that compares a plant's production output with its direct labour hours, to track labour hours per ton. Data comes in from Excel or CSV files, which are checked before they are saved.",
    stack: ["Next.js", "TypeScript"],
    link: "https://clover-wla.vercel.app/",
    images: [
      {
        src: "/projects/workload-overview.jpg",
        label: "Overview",
        alt: "The overview, with labour hours per ton, output and the best production lines",
      },
      {
        src: "/projects/workload-data-check.jpg",
        label: "Data check",
        alt: "The data check, listing entries to confirm by month and by line",
      },
      {
        src: "/projects/workload-upload.jpg",
        label: "Upload",
        alt: "The start page, with steps to download the template and upload it",
      },
    ],
  },
  {
    name: "Personal Portfolio",
    short: "Portfolio",
    date: "Sep 2025",
    summary:
      "The site you're looking at. It brings my projects, skills and experience together, on desktop and mobile.",
    stack: ["Next.js", "React", "TypeScript"],
    link: "https://marionursalim.vercel.app/",
    images: [
      {
        src: "/projects/portfolio-home-v2.jpg",
        label: "Home",
        alt: "The home slide, with my profile on the left and an anime character framing the shot with his hands",
      },
    ],
  },
];

const work: Project[] = [
  {
    name: "Warehouse Management System Dashboard",
    short: "WMS Web",
    stack: ["Next.js", "Node.js", "Java", "PostgreSQL", "Oracle"],
  },
  {
    name: "Warehouse Management System Mobile",
    short: "WMS Mobile",
    stack: ["Flutter", "Node.js", "Java", "PostgreSQL", "Oracle"],
  },
  {
    name: "Career Management System",
    short: "Career",
    stack: ["Next.js", "Node.js", "Java", "PostgreSQL", "Oracle"],
  },
  { name: "MyCosmo", short: "MyCosmo", stack: ["Flutter", "Node.js", "PostgreSQL"] },
  { name: "Thesis Online", short: "Thesis", stack: ["Next.js", "Node.js", "PostgreSQL"] },
  {
    name: "Online Test Assessment",
    short: "Test",
    stack: ["Next.js", "Node.js", "PostgreSQL"],
  },
];

export const projectCount = personal.length + work.length;

// Stands in for a screenshot until one is added. `fill` covers the
// frame it is in, which has a border of its own.
const ScreenshotPlaceholder = ({ fill }: { fill?: boolean }) => (
  <Flex
    direction="column"
    align="center"
    justify="center"
    gap="3"
    {...(fill
      ? { h: "100%", bgColor: "surface" }
      : {
          aspectRatio: "16 / 10",
          borderRadius: "inner",
          borderWidth: "1px",
          borderStyle: "dashed",
        })}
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

// Overlapping round logos
const StackDots = ({ names, max }: { names: SkillName[]; max: number }) => {
  const rest = names.length - max;
  const dot = {
    align: "center",
    justify: "center",
    w: "34px",
    h: "34px",
    borderRadius: "full",
    borderWidth: "2px",
    borderColor: "white",
    _notFirst: { ml: "-2" },
  } as const;
  return (
    <Flex role="img" aria-label={`Built with ${names.join(", ")}`}>
      {names.slice(0, max).map((name) => {
        const { Icon, color, bg } = skills[name] as Skill;
        return (
          <Flex key={name} {...dot} bg={bg ?? "surface2"} color={color}>
            <Icon />
          </Flex>
        );
      })}
      {rest > 0 && (
        <Flex {...dot} bg="accent" color="fg" fontSize="xs" fontWeight="800">
          +{rest}
        </Flex>
      )}
    </Flex>
  );
};

// For links to the work projects, which pick the first of them
const showWorkEvent = "show-work-projects";
export const showWork = () => window.dispatchEvent(new Event(showWorkEvent));

const projects = [...personal, ...work];

const Projects = () => {
  const [index, setIndex] = useState(0);
  // The popup keeps its project while it closes
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(projects[0]);
  const [openedShot, setOpenedShot] = useState(0);

  useEffect(() => {
    const onShowWork = () => setIndex(personal.length);
    window.addEventListener(showWorkEvent, onShowWork);
    return () => window.removeEventListener(showWorkEvent, onShowWork);
  }, []);

  const project = projects[index];
  const { name, summary, stack = [], images, date, link } = project;

  const show = () => {
    setOpened(project);
    setOpenedShot(0);
    setOpen(true);
  };

  return (
    <>
      <RingSlide
        title="Projects"
        items={projects.map((item, i) => ({
          mark: `0${i + 1}`,
          short: item.short,
          name: item.name,
        }))}
        index={index}
        onPick={setIndex}
        middle={
          <chakra.button
            type="button"
            aria-label={`View details of ${name}`}
            aria-haspopup="dialog"
            onClick={show}
            position="relative"
            display="block"
            w="100%"
            h="100%"
            overflow="hidden"
            borderRadius="full"
            borderWidth="4px"
            borderColor="brand"
            bg="surface"
            cursor="pointer"
          >
            {images ? (
              <Image
                key={images[0].src}
                src={images[0].src}
                alt=""
                fill
                sizes="(min-width: 60rem) 700px, 60vw"
                style={{ objectFit: "cover", objectPosition: "50% 0" }}
              />
            ) : (
              <ScreenshotPlaceholder fill />
            )}
          </chakra.button>
        }
      >
        <Heading
          as="h3"
          fontSize={{ base: "3xl", md: "clamp(1.5rem, 2.7vw, 3rem)" }}
          fontWeight="900"
          lineHeight="1.1"
          textWrap="balance"
        >
          {name}
        </Heading>
        <Flex
          wrap="wrap"
          justify={{ base: "flex-start", md: "flex-end" }}
          columnGap={{ base: "7", md: "4", xl: "7" }}
          rowGap="2"
        >
          <Stat label="Project">
            {index + 1} / {projects.length}
          </Stat>
          <Stat label="Type">{index < personal.length ? "Personal" : "Work"}</Stat>
          {date && <Stat label="Date">{date}</Stat>}
        </Flex>
        <Text fontSize={{ base: "sm", md: "xs", xl: "sm" }} lineHeight="1.55">
          {summary ?? "Description coming soon."}
        </Text>
        <Flex align="center" gap="3" fontSize="sm" fontWeight="800" color="fg">
          Built with
          <StackDots names={stack} max={5} />
        </Flex>
        <Flex
          wrap="wrap"
          justify={{ base: "flex-start", md: "flex-end" }}
          gap="2"
        >
          <chakra.button
            type="button"
            aria-haspopup="dialog"
            onClick={show}
            {...pill}
            bg="accent"
            cursor="pointer"
            _hover={{ bg: "brandLight" }}
          >
            View details
            <PointerIcon aria-hidden="true" />
          </chakra.button>
          {link && <VisitLink href={link} />}
        </Flex>
      </RingSlide>

      <ProjectDialog
        project={opened}
        open={open}
        onClose={() => setOpen(false)}
        active={openedShot}
        onSelect={setOpenedShot}
      />
    </>
  );
};

export default Projects;
