import { Box, Flex, Heading, Text, Image, Link } from "@chakra-ui/react";

interface HeroSectionProps {
  imageSrc: string;
}

export default function HeroSection({ imageSrc }: HeroSectionProps) {
  return (
    <Box as="section" overflow="hidden" p="10">
      <Box
        display="grid"
        gridTemplateColumns={{
          base: "1fr",
          md: "minmax(0, 1.1fr) minmax(0, 0.9fr)",
        }}
        alignItems="center"
        gap={{ base: 12, md: 8, lg: 12 }}
        maxW="1440px"
        w="100%"
        mx="auto"
      >
        {/* Левая часть */}
        <Box w="100%" minW={0} position="relative" zIndex={1}>
          <Text
            fontSize="xs"
            letterSpacing="0.18em"
            textTransform="uppercase"
            mb={5}
          >
            Пространство вашей красоты
          </Text>

          <Heading
            as="h1"
            fontFamily="Prata, serif"
            fontWeight="400"
            fontSize="clamp(38px, 5vw, 76px)"
            lineHeight="1.15"
            letterSpacing="-0.035em"
            maxW="760px"
            overflowWrap="break-word"
          >
            Помогаем создать ваш идеальный образ
          </Heading>

          <Text
            mt={6}
            color="var(--monavi-pink)"
            fontSize={{ base: "sm", md: "md" }}
            maxW="430px"
          >
            Бережный уход, внимание к деталям и немного магии. Место, где всё
            начинается с вас.
          </Text>

          <Flex mt={10} gap={6} align="center" wrap="wrap">
            <Link
              href="#booking"
              bg="var(--monavi-red)"
              color="var(--monavi-white)"
              px={5}
              py={4}
              minW="230px"
              textAlign="center"
              fontSize="sm"
              _hover={{ bg: "#65052b" }}
              transition="0.2s"
            >
              Выбрать время для себя →
            </Link>

            <Link
              href="#services"
              fontSize="sm"
              color="var(--monavi-red)"
              _hover={{ opacity: 0.65 }}
            >
              Услуги и цены ↓
            </Link>
          </Flex>
        </Box>

        {/* Правая часть */}
        <Box
          w="100%"
          minW={0}
          position="relative"
          aspectRatio={{ base: "1 / 1", md: "0.95 / 1" }}
          maxH="650px"
        >
          <Image
            src={imageSrc}
            alt="Интерьер салона Monavi"
            position="absolute"
            top={0}
            right={0}
            w="100%"
            h="100%"
            objectFit="cover"
            objectPosition="center"
            borderRadius="50% 50% 0 0"
          />

          {/* Декоративная плашка */}
          <Box
            position="absolute"
            bottom={{ base: "-16px", md: "-24px" }}
            left={{ base: 0, md: "-12%" }}
            bg="var(--monavi-pink)"
            color="var(--monavi-red)"
            p={5}
            maxW="230px"
            zIndex={2}
          >
            <Text fontFamily="Prata, serif" fontSize="sm" lineHeight="1.4">
              Маленький ритуал. Большая любовь к себе.
            </Text>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
