import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="
      flex items-center justify-center
      w-full h-14 bg-white dark:bg-gray-900 mt-auto
    ">
      {t(`rights`, { year: new Date().getFullYear() })}
    </footer>
  )
}