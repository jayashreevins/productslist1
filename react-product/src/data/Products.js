import bluetooth from "../assets/bluetooth.jpg";
import foodChopper from "../assets/food chopper.jpg";
import fridge from "../assets/frige.jpg";
import headphone from "../assets/headphone.jpg";
import induction from "../assets/induction.jpg";
import iphone from "../assets/iphone.jpg";
import mixer from "../assets/mixcy.jpg";
import oledTv from "../assets/oled tv.jpg";
import smartwatch from "../assets/smartwatch.jpg";
import whiskMixer from "../assets/whik mixer.jpg";

const products = [
  {
    id: 1,
    name: "Bluetooth Speaker",
    description: "Wireless Bluetooth Speaker",
    price: 999,
    category: "bluetooth",
    image: bluetooth,
  },
  {
    id: 2,
    name: "Headphone",
    description: "Wireless Headphone",
    price: 1499,
    category: "headphone",
    image: headphone,
  },
  {
    id: 3,
    name: "Smart Watch",
    description: "Fitness Smart Watch",
    price: 2499,
    category: "smartwatch",
    image: smartwatch,
  },
  {
    id: 4,
    name: "iPhone",
    description: "Latest iPhone",
    price: 69999,
    category: "iphone",
    image: iphone,
  },
  {
    id: 5,
    name: "Refrigerator",
    description: "Double Door Refrigerator",
    price: 28999,
    category: "fridge",
    image: fridge,
  },
  {
    id: 6,
    name: "Induction Stove",
    description: "Electric Induction Stove",
    price: 2499,
    category: "induction",
    image: induction,
  },
  {
    id: 7,
    name: "Food Chopper",
    description: "Vegetable Food Chopper",
    price: 799,
    category: "foodChopper",
    image: foodChopper,
  },
  {
    id: 8,
    name: "Mixer Grinder",
    description: "Kitchen Mixer Grinder",
    price: 3999,
   category: "mixer",
   image: mixer,
  },
  {
    id: 9,
    name: "Whisk Mixer",
    description: "Electric Whisk Mixer",
    price: 1499,
    category: "whiskMixer",
    image: whiskMixer,
  },
  {
    id: 10,
    name: "OLED TV",
    description: "55 Inch OLED Smart TV",
    price: 54999,
    category: "oledTv",
    image: oledTv,
  },
];

export default products;