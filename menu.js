import express from "express";

const app = express();
const PORT = 4000;
export const MENU = [
  {
    id: 1,
    name: "Бууз",
    emoji: "🥟",
    type: "main",
    typeName: "Үндсэн хоол",
    price: 9000,
    popular: true,
  },
  {
    id: 2,
    name: "Хуушуур",
    emoji: "🥟",
    type: "main",
    typeName: "Үндсэн хоол",
    price: 8000,
    popular: true,
  },
  {
    id: 3,
    name: "Цуйван",
    emoji: "🍝",
    type: "main",
    typeName: "Үндсэн хоол",
    price: 12000,
    popular: true,
  },
  {
    id: 4,
    name: "Гуляш",
    emoji: "🍛",
    type: "main",
    typeName: "Үндсэн хоол",
    price: 13000,
    popular: false,
  },
  {
    id: 5,
    name: "Хорхог",
    emoji: "🍖",
    type: "main",
    typeName: "Үндсэн хоол",
    price: 25000,
    popular: false,
  },
  {
    id: 6,
    name: "Банштай шөл",
    emoji: "🍲",
    type: "soup",
    typeName: "Шөл",
    price: 10000,
    popular: true,
  },
  {
    id: 7,
    name: "Гурилтай шөл",
    emoji: "🍜",
    type: "soup",
    typeName: "Шөл",
    price: 9000,
    popular: false,
  },
  {
    id: 8,
    name: "Ногоотой шөл",
    emoji: "🥣",
    type: "soup",
    typeName: "Шөл",
    price: 7000,
    popular: false,
  },
  {
    id: 9,
    name: "Сүүтэй цай",
    emoji: "🍵",
    type: "drink",
    typeName: "Ундаа",
    price: 2000,
    popular: true,
  },
  {
    id: 10,
    name: "Айраг",
    emoji: "🥛",
    type: "drink",
    typeName: "Ундаа",
    price: 5000,
    popular: false,
  },
  {
    id: 11,
    name: "Жүүс",
    emoji: "🧃",
    type: "drink",
    typeName: "Ундаа",
    price: 4000,
    popular: false,
  },
  {
    id: 12,
    name: "Боорцог",
    emoji: "🍪",
    type: "dessert",
    typeName: "Амттан",
    price: 3000,
    popular: false,
  },
];

app.get("/", (req, res) => {
  res.send("🍜 Хоолны цэсний server ажиллаж байна!");
});

app.get("/menu", (req, res) => {
  res.json(MENU);
});

app.get("/count", (req, res) => {
  const length = MENU.length;
  res.json(length);
});

app.get("/names", (req, res) => {
  const names = MENU.map((menu) => {
    return menu.name;
  });
  res.json(names);
});

app.get("/drinks", (req, res) => {
  const drinks = MENU.filter((menu) => {
    return menu.type === "drink";
  });
  res.json(drinks);
});

app.get("/cheap", (req, res) => {
  const cheap = MENU.filter((menu) => {
    return menu.price <= 5000;
  });
  res.json(cheap);
});

app.get("/popular", (req, res) => {
  const popular = MENU.filter((menu) => {
    return menu.popular === true;
  });
  res.json(popular);
});

app.get("/random", (req, res) => {
  const random = Math.floor(Math.random() * MENU.length);
  const randomFood = MENU.filter((menu) => {
    return menu.id === random;
  });
  res.json(randomFood);
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`🐾 Server: http://localhost:${PORT}`);
});
