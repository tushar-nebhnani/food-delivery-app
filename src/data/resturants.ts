import { Resturant } from "../types/types.ts";

const resturants: Resturant[] = [
  {
    id: "1",
    name: "Burger Palace",
    cuisine: "American • Burgers",
    rating: 4.5,
    deliveryTime: "20-30 min",
    deliveryFee: 2.99,
    image: "🍔",
    items: [
      {
        id: "b1",
        name: "Classic Burger",
        price: 8.99,
        description: "Beef patty with lettuce & tomato",
      },
      {
        id: "b2",
        name: "Cheese Burger",
        price: 9.99,
        description: "Double cheese with special sauce",
      },
      {
        id: "b3",
        name: "Crispy Fries",
        price: 3.49,
        description: "Golden crispy fries with seasoning",
      },
      {
        id: "b4",
        name: "Milkshake",
        price: 4.99,
        description: "Thick creamy vanilla shake",
      },
    ],
  },
  {
    id: "2",
    name: "Pizza Heaven",
    cuisine: "Italian • Pizza",
    rating: 4.8,
    deliveryTime: "25-35 min",
    deliveryFee: 1.99,
    image: "🍕",
    items: [
      {
        id: "p1",
        name: "Margherita",
        price: 11.99,
        description: "Classic tomato sauce & mozzarella",
      },
      {
        id: "p2",
        name: "Pepperoni",
        price: 13.99,
        description: "Loaded with spicy pepperoni",
      },
      {
        id: "p3",
        name: "BBQ Chicken",
        price: 14.99,
        description: "Smoky BBQ with grilled chicken",
      },
      {
        id: "p4",
        name: "Garlic Bread",
        price: 4.49,
        description: "Toasted with herb butter",
      },
    ],
  },
  {
    id: "3",
    name: "Sushi Express",
    cuisine: "Japanese • Sushi",
    rating: 4.6,
    deliveryTime: "30-45 min",
    deliveryFee: 3.49,
    image: "🍣",
    items: [
      {
        id: "s1",
        name: "California Roll",
        price: 7.99,
        description: "Crab, avocado, cucumber",
      },
      {
        id: "s2",
        name: "Spicy Tuna Roll",
        price: 9.99,
        description: "Fresh tuna with spicy mayo",
      },
      {
        id: "s3",
        name: "Salmon Sashimi",
        price: 12.99,
        description: "6 pieces of fresh salmon",
      },
      {
        id: "s4",
        name: "Miso Soup",
        price: 2.99,
        description: "Traditional Japanese miso",
      },
    ],
  },
  {
    id: "4",
    name: "Taco Fiesta",
    cuisine: "Mexican • Tacos",
    rating: 4.3,
    deliveryTime: "15-25 min",
    deliveryFee: 0.99,
    image: "🌮",
    items: [
      {
        id: "t1",
        name: "Beef Taco",
        price: 3.99,
        description: "Seasoned beef with salsa",
      },
      {
        id: "t2",
        name: "Chicken Burrito",
        price: 9.99,
        description: "Grilled chicken with rice & beans",
      },
      {
        id: "t3",
        name: "Nachos Supreme",
        price: 8.49,
        description: "Chips with cheese & jalapeños",
      },
      {
        id: "t4",
        name: "Guacamole",
        price: 3.49,
        description: "Fresh homemade guacamole",
      },
    ],
  },
  {
    id: "5",
    name: "Noodle House",
    cuisine: "Asian • Noodles",
    rating: 4.4,
    deliveryTime: "20-35 min",
    deliveryFee: 1.49,
    image: "🍜",
    items: [
      {
        id: "n1",
        name: "Ramen Bowl",
        price: 12.99,
        description: "Rich broth with noodles & egg",
      },
      {
        id: "n2",
        name: "Pad Thai",
        price: 11.99,
        description: "Stir-fried noodles with peanuts",
      },
      {
        id: "n3",
        name: "Spring Rolls",
        price: 5.99,
        description: "Crispy veggie spring rolls",
      },
      {
        id: "n4",
        name: "Dumplings",
        price: 7.99,
        description: "Steamed pork dumplings x6",
      },
    ],
  },
  {
    id: "123",
    name: "Demo Restaurant",
    cuisine: "International • All Day",
    rating: 4.9,
    deliveryTime: "10-20 min",
    deliveryFee: 0.0,
    image: "🍽️",
    items: [
      {
        id: "d1",
        name: "Signature Dish",
        price: 15.99,
        description: "Our most popular item",
      },
      {
        id: "d2",
        name: "Chef Special",
        price: 18.99,
        description: "Daily chef recommendation",
      },
    ],
  },
];

export default resturants;
