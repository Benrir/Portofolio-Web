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

import { Sparkle, Star, sticker, stickerText } from "./ui/Ornaments";
import {
  ArrowUpRightIcon,
  CloseIcon,
  PointerIcon,
} from "./ui/icons";
import SkillTile from "./ui/SkillTile";
import { SocialsRow } from "./ui/Socials";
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
  summary?: string;
  stack?: SkillName[];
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

// Stands in for a screenshot until one is added. `fill` covers the large
// picture, which has its own border and a notch to stay clear of.
const ScreenshotPlaceholder = ({ fill }: { fill?: boolean }) => (
  <Flex
    direction="column"
    align="center"
    justify="center"
    gap="3"
    {...(fill
      ? { h: "100%", pb: "14", bgColor: "surface" }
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

// The page is laid out as a wide picture of one project, over its description
// and the two groups. Picking a group puts its projects in the picture.
const groups = { personal, work };
type Group = keyof typeof groups;

const allSkills = Array.from(
  new Set([...personal, ...work].flatMap(({ stack }) => stack ?? []))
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

// The round button in the notch, with its label running around the rim
const DetailsButton = ({
  name,
  onClick,
}: {
  name: string;
  onClick: () => void;
}) => (
  <chakra.button
    type="button"
    aria-label={`View details of ${name}`}
    aria-haspopup="dialog"
    onClick={onClick}
    position="absolute"
    zIndex="2"
    left="50%"
    bottom="-56px"
    ml="-58px"
    w="116px"
    h="116px"
    borderRadius="full"
    borderWidth="4px"
    borderColor="brand"
    bg="accent"
    color="fg"
    cursor="pointer"
    transitionProperty="background-color"
    transitionDuration="short"
    _hover={{ bg: "brandLight" }}
    css={{
      "& .rim": { transition: "transform 900ms cubic-bezier(0.16, 1, 0.3, 1)" },
      "&:hover .rim": { transform: "rotate(180deg)" },
    }}
  >
    <chakra.svg
      className="rim"
      aria-hidden="true"
      viewBox="0 0 108 108"
      position="absolute"
      inset="0"
      w="100%"
      h="100%"
    >
      <path
        id="details-rim"
        d="M54 54 m-39 0 a39 39 0 1 1 78 0 a39 39 0 1 1 -78 0"
        fill="none"
      />
      <text fontSize="12" fontWeight="800" fill="currentColor">
        {/* Just short of the rim's length, 245 */}
        <textPath href="#details-rim" textLength="240">
          View details ✦ View details ✦
        </textPath>
      </text>
    </chakra.svg>
    <Flex align="center" justify="center" fontSize="3xl">
      <PointerIcon aria-hidden="true" />
    </Flex>
  </chakra.button>
);

// Bites a round notch out of the picture's lower edge, redrawing its border
const Notch = () => (
  <chakra.svg
    aria-hidden="true"
    viewBox="0 0 260 94"
    position="absolute"
    zIndex="1"
    left="50%"
    bottom="0"
    ml="-130px"
    w="260px"
    h="94px"
    color="bg"
    overflow="visible"
  >
    <path
      d="M0 95 V92 H18 C48 92 58 81 66.6 62.4 A70 70 0 0 1 193.4 62.4 C202 81 212 92 242 92 H260 V95 Z"
      fill="currentColor"
    />
    <path
      d="M0 92 H18 C48 92 58 81 66.6 62.4 A70 70 0 0 1 193.4 62.4 C202 81 212 92 242 92 H260"
      fill="none"
      stroke="#1f1d1c"
      strokeWidth="4"
    />
  </chakra.svg>
);

interface FeaturedProps {
  group: Group;
  index: number;
  onPick: (index: number) => void;
  shot: number;
  onShot: (index: number) => void;
  onOpen: () => void;
}

const Featured = ({
  group,
  index,
  onPick,
  shot,
  onShot,
  onOpen,
}: FeaturedProps) => {
  const projects = groups[group];
  const many = projects.length > 3;
  const { name, date, link, images = [] } = projects[index];
  const others = images
    .map((image, i) => ({ ...image, i }))
    .filter(({ i }) => i !== shot)
    .slice(0, 2);
  return (
    <Box position="relative" flex="1" minH={{ base: "320px", md: "200px" }}>
      <Box
        position="absolute"
        inset="0"
        overflow="hidden"
        borderRadius="28px"
        borderWidth="4px"
        borderColor="brand"
        bg="brand"
      >
        {images[shot] ? (
          <Image
            key={images[shot].src}
            src={images[shot].src}
            alt={images[shot].alt}
            fill
            sizes="(min-width: 60rem) 1400px, 200vw"
            style={{ objectFit: "cover", objectPosition: "50% 0" }}
          />
        ) : (
          <ScreenshotPlaceholder fill />
        )}
      </Box>
      <Notch />
      <DetailsButton name={name} onClick={onOpen} />

      <Flex position="absolute" zIndex="1" top="4" left="4" gap="2" align="center" maxW="calc(100% - 32px)">
        <Flex
          align="center"
          h="44px"
          pl="4"
          pr={date ? "0" : "4"}
          borderRadius="full"
          borderWidth="3px"
          borderColor="brand"
          bg="surface"
          minW="0"
          overflow="hidden"
          fontSize="sm"
          fontWeight="800"
          whiteSpace="nowrap"
        >
          <Text as="span" truncate>
            {name}
          </Text>
          {date && (
            <Flex
              align="center"
              flexShrink={0}
              h="100%"
              ml="3"
              px="3"
              bg="accent"
              color="fg"
            >
              {date}
            </Flex>
          )}
        </Flex>
        {link && (
          <Box hideBelow="md">
            <VisitLink href={link} />
          </Box>
        )}
      </Flex>

      <Grid
        role="group"
        aria-label={`${group === "work" ? "Work" : "Personal"} projects`}
        position="absolute"
        zIndex="1"
        left="4"
        top="calc(50% + 28px)"
        transform="translateY(-50%)"
        // Six won't fit in one column
        gridAutoFlow="column"
        templateRows={`repeat(${many ? 3 : projects.length}, auto)`}
        gap="2"
      >
        {projects.map((project, i) => (
          <chakra.button
            key={project.name}
            type="button"
            aria-label={`Show ${project.name}`}
            aria-pressed={i === index}
            onClick={() => onPick(i)}
            w={many ? "36px" : "44px"}
            h={many ? "36px" : "clamp(48px, 8svh, 64px)"}
            borderRadius="full"
            borderWidth="3px"
            borderColor="brand"
            bg={i === index ? "accent" : "surface"}
            color="fg"
            fontSize="sm"
            fontWeight="800"
            cursor="pointer"
            transitionProperty="background-color"
            transitionDuration="short"
            _hover={{ bg: i === index ? "accent" : "brandSoft" }}
          >
            {`0${i + 1}`}
          </chakra.button>
        ))}
      </Grid>

      <Stack
        position="absolute"
        zIndex="1"
        top={{ base: "72px", xl: "4" }}
        bottom="4"
        right="4"
        w={{ base: "92px", md: "150px", xl: "180px" }}
        gap="2.5"
        justify="flex-end"
      >
        {others.map(({ src, label, i }, slot) => (
          <chakra.button
            // By place, so the pressed one keeps the focus when they swap
            key={slot}
            type="button"
            aria-label={`Show ${name} screenshot: ${label}`}
            onClick={() => onShot(i)}
            position="relative"
            flex="1"
            minH="0"
            maxH="140px"
            overflow="hidden"
            borderRadius="18px"
            borderWidth="1px"
            borderColor="white"
            bg="brand"
            cursor="pointer"
            css={{
              "& img": { transition: "transform 400ms" },
              "&:hover img": { transform: "scale(1.06)" },
            }}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="300px"
              style={{ objectFit: "cover", objectPosition: "50% 0" }}
            />
            <Text
              as="span"
              position="absolute"
              left="50%"
              bottom="1.5"
              transform="translateX(-50%)"
              px="2.5"
              borderRadius="full"
              bg="surface"
              color="fg"
              fontSize="xs"
              fontWeight="800"
              lineHeight="20px"
              whiteSpace="nowrap"
            >
              {label}
            </Text>
          </chakra.button>
        ))}
      </Stack>
    </Box>
  );
};

// How many projects a group has. Pressing it puts them in the large picture.
const CountSticker = ({
  count,
  label,
  active,
  tilt,
  onClick,
}: {
  count: number;
  label: string;
  active: boolean;
  tilt: number;
  onClick: () => void;
}) => (
  <chakra.button
    type="button"
    aria-label={`${count} ${label.toLowerCase()} projects`}
    aria-pressed={active}
    onClick={onClick}
    position="relative"
    py={{ base: "2.5", xl: "3" }}
    {...sticker}
    // Only the black outline, without the orange shadow
    boxShadow="0 0 0 4px {colors.brand}"
    // Orange while its projects are in the picture, cream otherwise
    bgImage={
      active
        ? "linear-gradient(115deg, #1f1d1c 0 12%, #ec7430 12% 78%, #ffffff 78% 88%, #f2cc8c 88%)"
        : "linear-gradient(115deg, #1f1d1c 0 12%, #f2cc8c 12% 78%, #ffffff 78% 88%, #ec7430 88%)"
    }
    transform={`rotate(${tilt}deg)`}
    textAlign="center"
    cursor="pointer"
    transitionProperty="transform"
    transitionDuration="short"
    _hover={{ transform: `rotate(${tilt / 2}deg) scale(1.04)` }}
  >
    <Text
      as="span"
      display="block"
      fontSize={{ base: "md", xl: "lg" }}
      fontWeight="800"
      lineHeight="1.2"
      {...stickerText}
    >
      {label}
    </Text>
    <Text
      as="span"
      display="block"
      fontSize={{ base: "2.5rem", xl: "3.25rem" }}
      fontWeight="900"
      lineHeight="1"
      {...stickerText}
    >
      {count}
    </Text>
    <Text
      as="span"
      display="block"
      fontSize={{ base: "sm", xl: "md" }}
      fontWeight="800"
      lineHeight="1.3"
      {...stickerText}
    >
      projects
    </Text>
    <Box position="absolute" top="-5" right="-3" transform="rotate(12deg)">
      <Star size={28} />
    </Box>
    <Box position="absolute" bottom="-4" left="-3" transform="rotate(-14deg)">
      <Star size={22} />
    </Box>
  </chakra.button>
);

// For links to the work projects, which show once their group is picked
const showWorkEvent = "show-work-projects";
export const showWork = () => window.dispatchEvent(new Event(showWorkEvent));

const Projects = () => {
  const [group, setGroup] = useState<Group>("personal");
  const [featured, setFeatured] = useState(0);
  const [shot, setShot] = useState(0);
  // The popup keeps its project while it closes
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(personal[0]);
  const [openedShot, setOpenedShot] = useState(0);

  const show = (project: Project, at = 0) => {
    setOpened(project);
    setOpenedShot(at);
    setOpen(true);
  };

  const pick = (nextGroup: Group, index = 0) => {
    setGroup(nextGroup);
    setFeatured(index);
    setShot(0);
  };

  useEffect(() => {
    const onShowWork = () => pick("work");
    window.addEventListener(showWorkEvent, onShowWork);
    return () => window.removeEventListener(showWorkEvent, onShowWork);
  }, []);

  const project = groups[group][featured];

  return (
    <Flex
      as="section"
      direction="column"
      flexShrink={0}
      gap="4"
      minH={{ md: "100svh" }}
      w="100%"
      // From `xl` up, clear of the contact buttons along the right edge
      maxW={{ xl: "min(100% - 256px, 1400px)" }}
      mx="auto"
      px={{ base: "var(--gutter)", xl: "0" }}
      pt={{ base: "var(--section-gap)", md: "5" }}
      pb={{ base: "var(--bar-space)", md: "92px" }}
    >
      <Flex position="relative" direction="column" flex="1" gap="4">
        <SocialsRow
          hideFrom="xl"
          position={{ md: "absolute" }}
          zIndex="2"
          top="4"
          right="5"
        />
        <Featured
          group={group}
          index={featured}
          onPick={(i) => pick(group, i)}
          shot={shot}
          onShot={setShot}
          onOpen={() => show(project, shot)}
        />
      </Flex>

      <Grid
        templateColumns={{ base: "minmax(0, 1fr)", md: "minmax(0, 1.35fr) minmax(0, 1fr)" }}
        templateAreas={{
          base: '"intro" "wide"',
          md: '"intro wide"',
        }}
        columnGap="5"
        rowGap="5"
        pt={{ base: "14", md: "0" }}
      >
        {/* About the project in the large picture */}
        <Box gridArea="intro">
          <Box aria-live="polite">
            <Heading
              as="h2"
              // Long names would take up to four lines at full size
              fontSize={project.name.length > 24 ? "3xl" : undefined}
              lineHeight="1.15"
              textWrap="balance"
              // Clear of the round button
              pr={{ md: "calc((100% + 20px) * 0.13 + 66px)" }}
            >
              {project.name}
            </Heading>
            <Text mt="2.5" fontSize="sm" lineHeight="1.55">
              {project.summary ?? "Description coming soon."}
            </Text>
          </Box>
          <Flex
            align="center"
            gap="3"
            mt="4"
            fontSize="sm"
            fontWeight="800"
            color="fg"
          >
            Built with
            <StackDots names={project.stack ?? []} max={5} />
          </Flex>
          {project.link && (
            <Box hideFrom="md" mt="4">
              <VisitLink href={project.link} />
            </Box>
          )}
        </Box>

        <Grid
          gridArea="wide"
          alignContent="center"
          justifyContent="end"
          templateColumns="repeat(2, minmax(0, 150px))"
          gap={{ base: "7", xl: "9" }}
          // Room for the tilted corner and its star
          pr="2"
          py={{ base: "5", md: "0" }}
        >
          <CountSticker
            count={personal.length}
            label="Personal"
            active={group === "personal"}
            tilt={-5}
            onClick={() => pick("personal")}
          />
          <CountSticker
            count={work.length}
            label="Work"
            active={group === "work"}
            tilt={4}
            onClick={() => pick("work")}
          />
          <Flex
            gridColumn="1 / -1"
            wrap="wrap"
            align="center"
            justify="space-between"
            gap="2"
          >
            <Box>
              <Text fontWeight="800" color="fg" lineHeight="1.2">
                <Box as="span" fontSize="2xl">
                  {projectCount}
                </Box>{" "}
                projects
              </Text>
              <Text fontSize="xs" color="muted">
                {personal.length} personal, {work.length} at work
              </Text>
            </Box>
            <StackDots names={allSkills} max={4} />
          </Flex>
        </Grid>
      </Grid>

      <ProjectDialog
        project={opened}
        open={open}
        onClose={() => setOpen(false)}
        active={openedShot}
        onSelect={setOpenedShot}
      />
    </Flex>
  );
};

export default Projects;
