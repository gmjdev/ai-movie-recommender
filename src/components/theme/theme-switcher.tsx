import { faMoon } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button } from "@heroui/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { TiWeatherSunny } from "react-icons/ti";

export function ThemeSwitcher() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div>
      <Button
        isIconOnly
        variant="faded"
        color="warning"
        className="text-stone-600 dark:text-stone-100"
        onPress={() => setTheme(theme == "light" ? "dark" : "light")}
      >
        {theme == "light" ? (
          <TiWeatherSunny size={"1.8em"} />
        ) : (
          <FontAwesomeIcon icon={faMoon} size="xl" fixedWidth />
        )}
      </Button>
    </div>
  );
}
