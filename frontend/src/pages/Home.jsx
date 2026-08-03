import React from "react";
import { useTranslation } from "react-i18next";
import Homehero from "../Components/UI/homeui/herosection/Homehero";
import Maincards from "../Components/UI/homeui/homemaincards/Maincards";
import Businesscards from "../Components/UI/homeui/Businesscards/Lastcards";
import Menu from "../Components/UI/homeui/menucard/Menu";
import About from "../Components/UI/homeui/About/About";
import CategoryGrid from "../Components/UI/homeui/Food-section/food";
import PopularRestaurants from "../Components/UI/homeui/Popular-resturant/resturant";
import Track from "../Components/UI/homeui/Track/track";

const Home = () => {
  const { t } = useTranslation();
  return (
    <>
      <Homehero />
      <Maincards />
      <CategoryGrid />
      <PopularRestaurants text={t("home.sections.popularRestaurants")} />
      <Menu />
      <Businesscards />
      <About />
      <Track />
    </>
  );
};

export default Home;
