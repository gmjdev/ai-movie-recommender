"use client";

import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ThemeSwitcher } from "../theme/theme-switcher";

export default function Footer() {
  return (
    <>
      <footer className="text-center w-full bottom-0 py-3.5 z-20">
        <div className="flex flex-col">
          <div className="">
            <div className="float-right mr-3">
              <ThemeSwitcher />
            </div>
            <p className="text-small">
              Built with
              <FontAwesomeIcon
                icon={faHeart}
                fixedWidth
                className="text-red-500 mx-2"
              />
              from gm.jdev
            </p>
            <p className="text-xs">
              Copyright &copy; 2025, All rights are reserved.{" "}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
