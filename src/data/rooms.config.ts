import room1 from "../assets/images/room-1.jpg";
import room2 from "../assets/images/Komfort-zimmer-4.jpg";
import room3 from "../assets/images/Komfort-zimmer-1.jpg";
import room4 from "../assets/images/Komfort-zimmer-3.jpg";

export const roomsConfig = [
  {
    key: "comfort",
    translationKey: "comfort",
    price: 89,
    image: room3.src,
    images: ["comfort-bg-2.jpg", "comfort-bg.jpg"] as string[],
    features: {
      mini_bar: true,
      bathtub: false,
      coffee_maker: true,
      hair_dryer: true,
      laundry_service: true,
      widescreen_tv: true
    }
  },
  {
    key: "business",
    translationKey: "business",
    price: 103,
    image: room2.src,
    images: ["business-bg-2.jpg", "business-bg.jpg"] as string[],
    features: {
      mini_bar: false,
      bathtub: false,
      coffee_maker: true,
      hair_dryer: true,
      laundry_service: true,
      widescreen_tv: true
    }
  },
  {
    key: "skyline-suite",
    translationKey: "skyline",
    price: 175,
    image: room4.src,
    images: ["skyline-suite-bg-2.jpg", "Komfort-zimmer-3.jpg"] as string[],
    features: {
      mini_bar: false,
      bathtub: false,
      coffee_maker: true,
      hair_dryer: true,
      laundry_service: true,
      widescreen_tv: true
    }
  },
  {
    key: "longstay-apartments",
    translationKey: "longstay",
    price: undefined,
    image: room1.src,
    images: ["longstay-apartments-bg-2.jpg", "room-1.jpg"] as string[],
    features: {
      mini_bar: true,
      bathtub: true,
      coffee_maker: true,
      hair_dryer: true,
      laundry_service: true,
      widescreen_tv: true
    }
  }
] as const;