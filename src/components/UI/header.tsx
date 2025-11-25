"use client";

import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button } from "@heroui/react";
import Image from "next/image";
import { useState } from "react";
import RegistrationModal from "./modals/registration.modal";
import LoginModal from "./modals/login.modal";

export const Logo = () => {
  return (
    <Image
      src="/Shop.png"
      alt="shop"
      width={48}
      height={48}
      className="rounded-full border-1 mr-2 border-black-800"
    />
  );
};

export default function Header() {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <Navbar className="bg-amber-300 border-black-600 border-b-1">
      <NavbarBrand>
        <Logo />
        <p className="font-bold text-xl text-inherit text-white">BookStore</p>
      </NavbarBrand>
      {/* Навигация книжного магазина */}
      <NavbarContent className="hidden sm:flex gap-6" justify="center">
        <NavbarItem>
          <Link className="text-white" href="/catalog">
            Каталог
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link className="text-white" href="/genres">
            Жанры
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link className="text-white" href="/new">
            Новинки
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link className="text-white" href="/popular">
            Популярное
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link className="text-white" href="/authors">
            Авторы
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link className="text-white" href="/contacts">
            Контакты
          </Link>
        </NavbarItem>
      </NavbarContent>
      {/* Кнопки справа */}
      <NavbarContent justify="end">
        <NavbarItem className="hidden lg:flex">
          <Button onPress={() => setIsLoginOpen(true)} className="bg-indigo-600 text-white hover:bg-indigo-700">
            Войти
          </Button>
        </NavbarItem>
        <NavbarItem>
          <Button onPress={() => setIsRegistrationOpen(true)} className="bg-green-600 text-white hover:bg-green-700">
            Зарегистрироваться
          </Button>
        </NavbarItem>
      </NavbarContent>

      <RegistrationModal isOpen={isRegistrationOpen} onClose={() => setIsRegistrationOpen(false)}/>
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)}/>

    </Navbar>
  );
}
