import { Box, List, Separator, Image, Button, Text } from "@chakra-ui/react";
import { NavLink } from "react-router-dom";
import logo from "../../assets/logo.png";

const navLinks = [
  { to: "/main", label: "Главная" },
  { to: "/hair", label: "Волосы" },
  { to: "/cosmetology", label: "Косметология" },
  { to: "/services", label: "Все услуги" },
  { to: "/contacts", label: "Контакты" },
];
console.log("HEADER RENDER", Date.now());
export default function Header() {
  return (
    <Box className="flex-col" pl="10" pr="10">
      <Box className="flex flex-row justify-between" pb="1" alignItems="center">
        <NavLink to="/" className="block">
          <Image src={logo} alt="Monavi" width="100px" />
        </NavLink>
        <List.Root className="flex flex-row gap-10" unstyled={true}>
          {navLinks.map(({ to, label }) => (
            <List.Item key={to}>
              <NavLink
                to={to}
                style={{ color: "var(--potGreen)" }}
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
        <Button variant="outline" borderColor="var(--monavi-red)" size="sm">
          <Box className="flex flex-row gap-5">
            <Text>Записаться</Text>
            <Text>→</Text>
          </Box>
        </Button>
      </Box>
      <Separator borderColor="blackAlpha.300" />
    </Box>
  );
}
