import HeroSection from "../components/ui/HeroSection";
import salonImage from "../assets/salonImage.png";
import Carousel from "../components/ui/Carousel";
import {
  Box,
  Card,
  Heading,
  Image,
  ScrollArea,
  Separator,
  Text,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import service1 from "../assets/serviceImages/service1.png";
import service2 from "../assets/serviceImages/service2.png";
import service3 from "../assets/serviceImages/service3.png";
import service4 from "../assets/serviceImages/service4.png";
import service5 from "../assets/serviceImages/service5.png";

const images = [service1, service2, service3, service4, service5];
export default function MainPage() {
  return (
    <section className="p-10">
      <HeroSection imageSrc={salonImage} />
      <Carousel />
      <Box className="flex flex-col gap-5" p="10">
        <Text fontSize={12}>МЕНЮ КРАСОТЫ</Text>
        <Box className="flex flex-row justify-between items-center">
          <Heading fontSize={68}>Услуги</Heading>
          <Link to="/services">
            <Text fontSize={16}>Все услуги и цены</Text>
          </Link>
        </Box>
        <section id="services" className="scroll-mt-40">
          <ScrollArea.Root id="services">
            <ScrollArea.Viewport>
              <ScrollArea.Content className="flex flex-row gap-5">
                <Card.Root
                  width="500px"
                  height="530px"
                  borderWidth="0px"
                  backgroundColor="var(--monavi-white)"
                >
                  <Card.Body gap="4">
                    <Image src={images[0]} alt="Salon" />
                    <Heading fontSize={42}>Волосы</Heading>
                    <Text>Стрижки, окрашивание и укладка</Text>
                    <Separator borderColor="blackAlpha.300" />
                    <Box className="flex flex-row justify-between">
                      <Text>от 2 500 ₽</Text>
                      <Link to="/services/hair">→</Link>
                    </Box>
                  </Card.Body>
                </Card.Root>
                {}
                <Card.Root
                  width="500px"
                  height="530px"
                  borderWidth="0px"
                  backgroundColor="var(--monavi-white)"
                >
                  <Card.Body gap="4">
                    <Image src={images[1]} alt="Salon" />
                    <Heading fontSize={42}>Ногтевой сервис</Heading>
                    <Text>Маникюр и педикюр</Text>
                    <Separator borderColor="blackAlpha.300" />
                    <Box className="flex flex-row justify-between">
                      <Text>от 2 500 ₽</Text>
                      <Link to="#">→</Link>
                    </Box>
                  </Card.Body>
                </Card.Root>
                <Card.Root
                  width="500px"
                  height="530px"
                  borderWidth="0px"
                  backgroundColor="var(--monavi-white)"
                >
                  <Card.Body gap="4">
                    <Image src={images[1]} alt="Salon" />
                    <Heading fontSize={42}>Макияж</Heading>
                    <Text>Образ для особенного момента</Text>
                    <Separator borderColor="blackAlpha.300" />
                    <Box className="flex flex-row justify-between">
                      <Text>от 2 500 ₽</Text>
                      <Link to="#">→</Link>
                    </Box>
                  </Card.Body>
                </Card.Root>
                <Card.Root
                  width="500px"
                  height="530px"
                  borderWidth="0px"
                  backgroundColor="var(--monavi-white)"
                >
                  <Card.Body gap="4">
                    <Image src={images[2]} alt="Salon" />
                    <Heading fontSize={42}>Косметология</Heading>
                    <Text>Уход за кожей лица</Text>
                    <Separator borderColor="blackAlpha.300" />
                    <Box className="flex flex-row justify-between">
                      <Text>от 2 500 ₽</Text>
                      <Link to="#">→</Link>
                    </Box>
                  </Card.Body>
                </Card.Root>
                <Card.Root
                  width="500px"
                  height="530px"
                  borderWidth="0px"
                  backgroundColor="var(--monavi-white)"
                >
                  <Card.Body gap="4">
                    <Image src={images[3]} alt="Salon" />
                    <Heading fontSize={42}>Брови</Heading>
                    <Text>Коррекция, окрашивание и ламинирование</Text>
                    <Separator borderColor="blackAlpha.300" />
                    <Box className="flex flex-row justify-between">
                      <Text>от 2 500 ₽</Text>
                      <Link to="#">→</Link>
                    </Box>
                  </Card.Body>
                </Card.Root>
              </ScrollArea.Content>
            </ScrollArea.Viewport>
            <ScrollArea.Scrollbar orientation="horizontal" />
            <ScrollArea.Corner />
          </ScrollArea.Root>
        </section>
      </Box>
    </section>
  );
}
