import mangoPickle from "../assets/mango-pickle.png";
import amlaPickle from "../assets/amla-pickle.png";
import lemonPickle from "../assets/lemon-pickle.png";
import tomatoPickle from "../assets/tomato-pickle.png";
import gonguraPickle from "../assets/gongura-pickle.png";
import karivepakuPickle from "../assets/karivepaku-pickle.png";
import pudinaPickle from "../assets/pudina-pickle.png";

import chickenPickle from "../assets/chicken-pickle.png";
import bonelessChicken from "../assets/boneless-chicken.png";
import gonguraChicken from "../assets/gongura-chicken.png";
import muttonPickle from "../assets/mutton-pickle.png";
import prawnsPickle from "../assets/prawns-pickle.png";

export const products = [
  {
    id: 1,
    name: "Mango Pickle",
    category: "Veg",
    weight: "250g",
    price: 249,
    image: mangoPickle,
    featured: true,
    bestseller: true,
    description:
      "Traditional Andhra-style mango pickle prepared with fresh mangoes, aromatic spices, and premium oil.",
  },

  {
    id: 2,
    name: "Amla Pickle",
    category: "Veg",
    weight: "250g",
    price: 249,
    image: amlaPickle,
    featured: true,
    bestseller: true,
    description:
      "Healthy and tangy amla pickle packed with authentic homemade flavor and nutrition.",
  },

  {
    id: 3,
    name: "Lemon Pickle",
    category: "Veg",
    weight: "250g",
    price: 229,
    image: lemonPickle,
    featured: true,
    bestseller: false,
    description:
      "Spicy and tangy lemon pickle made using traditional family recipes.",
  },

  {
    id: 4,
    name: "Tomato Pickle",
    category: "Veg",
    weight: "250g",
    price: 229,
    image: tomatoPickle,
    featured: false,
    bestseller: false,
    description:
      "Rich tomato pickle blended with spices for a bold and flavorful taste.",
  },

  {
    id: 5,
    name: "Gongura Pickle",
    category: "Veg",
    weight: "250g",
    price: 249,
    image: gonguraPickle,
    featured: true,
    bestseller: true,
    description:
      "Authentic gongura pickle with a perfect balance of sourness and spice.",
  },

  {
    id: 6,
    name: "Curry Leaf Pickle",
    category: "Veg",
    weight: "250g",
    price: 249,
    image: karivepakuPickle,
    featured: false,
    bestseller: false,
    description:
      "Traditional curry leaf pickle prepared with roasted spices and fresh leaves.",
  },

  {
    id: 7,
    name: "Mint Pickle",
    category: "Veg",
    weight: "250g",
    price: 249,
    image: pudinaPickle,
    featured: false,
    bestseller: false,
    description:
      "Refreshing mint pickle with aromatic herbs and authentic homemade flavor.",
  },

  {
    id: 8,
    name: "Chicken Pickle",
    category: "Non Veg",
    weight: "250g",
    price: 449,
    image: chickenPickle,
    featured: true,
    bestseller: true,
    description:
      "Tender chicken pieces blended with traditional Andhra spices and premium oil.",
  },

  {
    id: 9,
    name: "Boneless Chicken Pickle",
    category: "Non Veg",
    weight: "250g",
    price: 499,
    image: bonelessChicken,
    featured: true,
    bestseller: true,
    description:
      "Premium boneless chicken pickle loaded with rich masala and authentic flavor.",
  },

  {
    id: 10,
    name: "Gongura Chicken Pickle",
    category: "Non Veg",
    weight: "250g",
    price: 549,
    image: gonguraChicken,
    featured: true,
    bestseller: true,
    description:
      "A delicious fusion of spicy chicken pickle and tangy gongura leaves.",
  },

  {
    id: 11,
    name: "Mutton Pickle",
    category: "Non Veg",
    weight: "250g",
    price: 599,
    image: muttonPickle,
    featured: true,
    bestseller: true,
    description:
      "Slow-cooked mutton pickle infused with bold spices and traditional taste.",
  },

  {
    id: 12,
    name: "Prawns Pickle",
    category: "Non Veg",
    weight: "250g",
    price: 649,
    image: prawnsPickle,
    featured: true,
    bestseller: true,
    description:
      "Juicy prawns coated in rich Andhra-style masala for a premium seafood experience.",
  },
];

export const categories = [
  {
    id: 1,
    name: "Veg Pickles",
    count: 7,
  },
  {
    id: 2,
    name: "Non Veg Pickles",
    count: 5,
  },
];