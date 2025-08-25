import React from 'react';
import {
  Box,
  Container,
  Stack,
  VStack,
  Heading,
  Text,
  Button,
  Image,
  HStack,
  SimpleGrid,
} from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { CgGoogle, CgYoutube } from 'react-icons/cg';
import { SiCoursera, SiUdemy } from 'react-icons/si';
import { DiAws } from 'react-icons/di';

import vg from '../../assets/images/bg.png';
import introVideo from '../../assets/videos/intro.mp4';

const Home = () => {
  return (
    <Box bg="gray.950" color="white" minH="100vh">
      <Box
        minH="100vh"
        bgGradient="linear(to-br, #0f0c29, #302b63, #24243e)" // dark violet gradient
        display="flex"
        alignItems="center"
        justifyContent="center"
        px={6}
      >
        <Container maxW="7xl">
          <Stack
            direction={['column', 'row']}
            spacing={[12, 24]}
            align="center"
            justify="space-between"
          >
            {/* Left Content */}
            <VStack
              spacing={6}
              align={['center', 'flex-start']}
              textAlign={['center', 'left']}
            >
              <Heading
                size="3xl"
                fontWeight="extrabold"
                bgGradient="linear(to-r, cyan.300, blue.400)"
                bgClip="text"
              >
                Upgrade Your Skills
              </Heading>

              <Text fontSize="xl" opacity={0.9}>
                High-quality courses taught by industry experts. Learn anytime,
                anywhere and take the next step in your career 🚀
              </Text>

              <Link to="/courses">
                <Button
                  size="lg"
                  px={10}
                  py={6}
                  rounded="full"
                  bgGradient="linear(to-r, cyan.400, blue.500)"
                  color="white"
                  shadow="lg"
                  _hover={{
                    bgGradient: 'linear(to-r, blue.500, cyan.400)',
                    transform: 'scale(1.08)',
                  }}
                  transition="0.3s"
                >
                  Explore Courses
                </Button>
              </Link>
            </VStack>

            {/* Right Illustration */}
            <Image
              src={vg}
              boxSize={['250px', '400px']}
              objectFit="contain"
              filter="drop-shadow(0 12px 25px rgba(0,0,0,0.4))"
            />
          </Stack>
        </Container>
      </Box>

      {/* ===== Brands Section ===== */}
      <Box py={20} bg="gray.900">
        <Heading
          textAlign="center"
          fontWeight="extrabold"
          mb={12}
          bgGradient="linear(to-r, cyan.400, blue.400)"
          bgClip="text"
        >
          Our Learning Partners
        </Heading>

        <HStack
          spacing={[10, 20]}
          justify="center"
          wrap="wrap"
          fontSize="6xl"
          color="whiteAlpha.900"
        >
          <CgGoogle />
          <CgYoutube />
          <SiCoursera />
          <SiUdemy />
          <DiAws />
        </HStack>
      </Box>

      {/* ===== Video Section ===== */}
      <Box
        py={24}
        bgGradient="linear(to-r, gray.800, gray.900)"
        display="flex"
        justifyContent="center"
      >
        <Box
          maxW="6xl"
          w="full"
          rounded="2xl"
          overflow="hidden"
          shadow="2xl"
          border="4px solid"
          borderColor="blue.400"
        >
          <video
            autoPlay
            loop
            muted
            controls
            src={introVideo}
            style={{ width: '100%', height: 'auto' }}
            controlsList="nodownload noremoteplayback"
            disablePictureInPicture
            disableRemotePlayback
          />
        </Box>
      </Box>

      {/* ===== Features Section ===== */}
      <Box py={24} bg="gray.950">
        <Container maxW="6xl">
          <Heading
            textAlign="center"
            mb={16}
            size="2xl"
            fontWeight="bold"
            bgGradient="linear(to-r, cyan.300, blue.400)"
            bgClip="text"
          >
            Why Choose Us?
          </Heading>

          <SimpleGrid columns={[1, 3]} spacing={10}>
            <Box
              p={8}
              bg="whiteAlpha.100"
              rounded="xl"
              shadow="lg"
              backdropFilter="blur(10px)"
              _hover={{ transform: 'translateY(-6px)', transition: '0.3s' }}
            >
              <Heading size="md" mb={4} color="cyan.300">
                Expert Mentors
              </Heading>
              <Text opacity={0.85}>
                Learn from top industry professionals with years of real-world
                experience.
              </Text>
            </Box>

            <Box
              p={8}
              bg="whiteAlpha.100"
              rounded="xl"
              shadow="lg"
              backdropFilter="blur(10px)"
              _hover={{ transform: 'translateY(-6px)', transition: '0.3s' }}
            >
              <Heading size="md" mb={4} color="blue.300">
                Curated Content
              </Heading>
              <Text opacity={0.85}>
                High-quality structured courses tailored for maximum learning
                impact.
              </Text>
            </Box>

            <Box
              p={8}
              bg="whiteAlpha.100"
              rounded="xl"
              shadow="lg"
              backdropFilter="blur(10px)"
              _hover={{ transform: 'translateY(-6px)', transition: '0.3s' }}
            >
              <Heading size="md" mb={4} color="purple.300">
                Flexible Learning
              </Heading>
              <Text opacity={0.85}>
                Learn at your own pace from anywhere in the world, anytime.
              </Text>
            </Box>
          </SimpleGrid>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
