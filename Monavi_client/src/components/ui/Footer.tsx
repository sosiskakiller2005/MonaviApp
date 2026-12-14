import { Box, Heading, List, Text, Separator, Link } from "@chakra-ui/react";
import { NavLink } from "react-router-dom";

const navLinks = [
  { to: "/main", label: "Главная" },
  { to: "/hair", label: "Волосы" },
  { to: "/cosmetology", label: "Косметология" },
  { to: "/services", label: "Все услуги" },
  { to: "/contacts", label: "Контакты" },
];
export default function Footer() {
  return (
    <Box className="flex flex-col" pr="10" pl="10">
      <Box w="100%" pt={10} pb={10} borderRadius="xl" overflow="hidden">
        <iframe
          src="https://yandex.ru/map-widget/v1/?um=constructor%3Ab2fd83e0b3edc95b509feab1da64f15d2b5f040185f1d66d3a3e88be9a9d54d7&source=constructor"
          width="100%"
          height="400"
          title="Monavi — Яндекс Карты"
          loading="lazy"
          style={{
            border: 0,
            display: "block",
          }}
        />
      </Box>

      <Box className="flex flex-row justify-between" pb="2">
        <NavLink to="/" className="p-10 block self-center">
          <Heading fontSize={80}>монави</Heading>
          <Text color="var(--monavi-pink)">
            Помогаем создать ваш идеальный образ
          </Text>
        </NavLink>
        <Box className="flex flex-col" gap="2">
          <Text fontSize={11}>ИССЛЕДУЙТЕ</Text>
          <List.Root unstyled={true} fontSize={16}>
            {navLinks.map(({ to, label }) => (
              <List.Item key={to} pb="2" pt="2">
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    isActive
                      ? "font-bold underline underline-offset-4"
                      : "hover:underline underline-offset-4"
                  }
                >
                  {label}
                </NavLink>
              </List.Item>
            ))}
          </List.Root>
        </Box>
        <Box gap="4" className="flex flex-col">
          <Text fontSize={11}>ОСТАВАЙТЕСЬ НА СВЯЗИ</Text>
          <ul className="flex flex-col gap-4">
            <li>
              <Link href="https://t.me/monavi_salon">Telegram</Link>
            </li>
            <li>Ежедневно</li>
            <li>9:00 — 21:00</li>
            <li>+7 (966) 140-18-00</li>
          </ul>
        </Box>
        <Box gap="4" className="flex flex-col">
          <Text fontSize={11}>АКТУАЛЬНЫЕ ВАКАНСИИ</Text>
          <ul className="flex flex-col gap-4">
            <li>Бровист</li>
            <li>Косметолог</li>
            <li>Визажист</li>
          </ul>
        </Box>
      </Box>
      <Separator borderColor="blackAlpha.300" />
      <Box
        className="flex flex-row justify-between text-gray-400"
        fontSize="sm"
      >
        <Text>© Монави, 2026</Text>
        <Text>Политика конфиденциальности</Text>
        <Text>Публичная оферта</Text>
      </Box>
    </Box>
  );
}
