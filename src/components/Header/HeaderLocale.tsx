"use client";

import Cookies from "js-cookie";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faLanguage } from "@fortawesome/free-solid-svg-icons";

export default function HeaderLocale({
  currentLocale,
}: {
  currentLocale: string;
}) {
  const [locale, setLocale] = useState(currentLocale);
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const changeLocale = (loc: string) => {
    Cookies.set("locale", loc);
    setLocale(loc);
    router.refresh();
    setIsOpen(false);
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={toggleDropdown}
        className="text-gray-700 border-gray-300 hover:bg-gray-50 inline-flex w-full justify-center rounded-md border bg-white px-4 py-2 text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        id="dropdown-locale"
      >
        Language
      </button>
      {isOpen && (
        <div
          className="absolute right-0 z-10 mt-2 w-48 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="dropdown-locale"
        >
          <div className="py-1" role="none">
            <button
              className={`text-gray-700 block w-full px-4 py-2 text-left text-sm ${locale === "en" ? "bg-gray-100" : ""}`}
              onClick={() => changeLocale("en")}
              role="menuitem"
            >
              English
            </button>
            <button
              className={`text-gray-700 block w-full px-4 py-2 text-left text-sm ${locale === "ja" ? "bg-gray-100" : ""}`}
              onClick={() => changeLocale("ja")}
              role="menuitem"
            >
              日本語
            </button>
            <button
              className={`text-gray-700 block w-full px-4 py-2 text-left text-sm ${locale === "zh" ? "bg-gray-100" : ""}`}
              onClick={() => changeLocale("zh")}
              role="menuitem"
            >
              简体中文
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
