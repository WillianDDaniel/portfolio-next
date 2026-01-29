import { useTranslations } from "next-intl";

export default function Menu() {
  const t = useTranslations("Menu");

	return (
    <ul className="
      flex items-center gap-6
      text-gray-800 dark:text-gray-200
      font-medium
    ">
      <li>{t('home')}</li>
      <li>{t('about')}</li>
      <li>{t('projects')}</li>
      <li>{t('contact')}</li>
    </ul>
	)
}