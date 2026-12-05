// BRAND
export const brand = [
  { id: 1, image: require("../../assets/images/BrandLumora-Black.png"), name: "Lumora" },
];

// Store
export const store = {
  id: 1,
  image: require("../../assets/images/Store2.jpg"),
  name: "Lumora",
}

// BANNER
export const banner = [
  { id: 1, image: require("../../assets/images/MainBanner.jpg") },
  { id: 2, image: require("../../assets/images/SeccondBanner.jpg") },
  { id: 3, image: require("../../assets/images/ThirdBanner.jpg") },
];

// Gender
export const gender = [
  { id: 1, image: require("../../assets/images/Menwear.jpg"), name: "Men" },
  { id: 2, image: require("../../assets/images/Womenwear.jpg"), name: "Women" },
];

// Campaign
export const campaign = [
  { id: 1, image: require("../../assets/images/Campaign1.jpg") },
  { id: 2, image: require("../../assets/images/Campaign2.jpg") },
  { id: 3, image: require("../../assets/images/Campaign3.jpg") },
];

// PRODUCT
export const product = [
  {
    id: 1,
    image: require("../../assets/images/Product1.jpg"),
    image2: require("../../assets/images/Hover1.jpg"),
    name: "Lorem Ipsum 1",
    price: 250000,
    weight: 300,
    discount: 45,
    stock: 10,
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    color: "Black",
    size: "S",
  },
  {
    id: 2,
    image: require("../../assets/images/Product2.jpg"),
    image2: require("../../assets/images/Hover2.jpg"),
    name: "Lorem Ipsum 2",
    price: 250000,
    weight: 300,
    discount: 45,
    stock: 0,
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    color: "Black",
    size: "S",
  },
  {
    id: 3,
    image: require("../../assets/images/Product3.jpg"),
    image2: require("../../assets/images/Hover3.jpg"),
    name: "Lorem Ipsum 3",
    price: 250000,
    weight: 300,
    discount: 0,
    stock: 5,
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    color: "Black",
    size: "S",
  },
  {
    id: 4,
    image: require("../../assets/images/Product4.jpg"),
    image2: require("../../assets/images/Hover4.jpg"),
    name: "Lorem Ipsum 4",
    price: 250000,
    weight: 300,
    discount: 0,
    stock: 3,
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    color: "Black",
    size: "S",
  },
  {
    id: 5,
    image: require("../../assets/images/Product5.jpg"),
    image2: require("../../assets/images/Hover5.jpg"),
    name: "Lorem Ipsum 5",
    price: 250000,
    weight: 300,
    discount: 0,
    stock: 2,
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    color: "Black",
    size: "S",
  },
  {
    id: 6,
    image: require("../../assets/images/Product6.jpg"),
    image2: require("../../assets/images/Hover6.jpg"),
    name: "Lorem Ipsum 6",
    price: 250000,
    weight: 300,
    discount: 45,
    stock: 1,
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    color: "Black",
    size: "S",
  },
  {
    id: 7,
    image: require("../../assets/images/Product7.jpg"),
    image2: require("../../assets/images/Hover7.jpg"),
    name: "Lorem Ipsum 7",
    price: 250000,
    weight: 300,
    discount: 45,
    stock: 1,
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    color: "Black",
    size: "S",
  },
  {
    id: 8,
    image: require("../../assets/images/Product8.jpg"),
    image2: require("../../assets/images/Hover8.jpg"),
    name: "Lorem Ipsum 8",
    price: 250000,
    weight: 300,
    discount: 0,
    stock: 1,
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    color: "Black",
    size: "S",
  },
];

// COLLECTION
export const collection = [
  { id: 1, image: require("../../assets/images/Collection1.jpg"), key: "all" as const },
  { id: 2, image: require("../../assets/images/Collection2.jpg"), key: "summer" as const },
  { id: 3, image: require("../../assets/images/Collection3.jpg"), key: "spring" as const },
  { id: 4, image: require("../../assets/images/Collection4.jpg"), key: "tshirt" as const },
  { id: 5, image: require("../../assets/images/Collection5.jpg"), key: "dress" as const },
  { id: 6, image: require("../../assets/images/Collection6.jpg"), key: "accessories" as const },
];

export type Product = (typeof product)[number];
