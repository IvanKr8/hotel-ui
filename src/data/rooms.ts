import de from "../i18n/de.json";
import en from "../i18n/en.json";
import { roomsConfig } from "./rooms.config";

export interface Room {
  key: string;
  title: string;
  description: string;
  price?: number;
  buttonText: string;
  image: string;
  images: string[];
  features: {
    mini_bar: boolean;
    bathtub: boolean;
    coffee_maker: boolean;
    hair_dryer: boolean;
    laundry_service: boolean;
    widescreen_tv: boolean;
  };
}

const getTranslations = (lang: "de" | "en") => {
  return lang === "de" ? de : en;
};

export const getRoomsData = (lang: "de" | "en"): Room[] => {
  const t = getTranslations(lang);
  const roomsData = t.zimmer.rooms;

  return roomsConfig.map((room) => {
    const tr = roomsData[room.translationKey];

    return {
        key: room.key,
        title: tr.title,
        description: tr.description,
        buttonText: tr.buttonText,
        price: room.price,
        image: room.image,
        images: room.images,
        features: room.features
    };
  });
};

export const getRoomByKey = (
  key: string,
  lang: "de" | "en"
): Room | undefined => {
  const t = getTranslations(lang);
  const roomsData = t.zimmer.rooms;

  const room = roomsConfig.find((r) => r.key === key);
  if (!room) return undefined;

  const tr = roomsData[room.translationKey];

    return {
        key: room.key,
        title: tr.title,
        description: tr.description,
        buttonText: tr.buttonText,
        price: room.price,
        image: room.image,
        images: [...room.images],
        features: room.features
    };
};