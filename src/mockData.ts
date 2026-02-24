// Це дані, які пізніше будуть приходити з 1С
export const MOCK_PRODUCTS = [
  {
    id: "77001",
    barcode: "482000000001",
    name: "Sony PlayStation 5 Slim",
    price: 22499,
    quantity: 3,
    status: "active", // active, reserved
    description: "Ігрова консоль нового покоління. 1TB SSD. Підтримка 4K 120Hz.",
    image: "https://gmedia.playstation.com/is/image/SIEPDC/ps5-slim-disc-console-image-block-01-en-16nov23?$1600px$"
  },
  {
    id: "77002",
    barcode: "482000000002",
    name: "Геймпад DualSense White",
    price: 2999,
    quantity: 12,
    status: "active",
    description: "Бездротовий контролер з адаптивними тригерами.",
    image: "https://gmedia.playstation.com/is/image/SIEPDC/dualsense-white-ps5-controller-image-block-01-en-09oct20?$1600px$"
  }
];

export const MOCK_ORDERS = [
  {
    id: "ORD-001",
    type: "Самовивіз",
    client: "Олег Петрович",
    items: ["PS5 Slim"],
    total: 22499,
    time: "10:15",
    isNew: true
  },
  {
    id: "ORD-002",
    type: "Нова Пошта",
    client: "Марія Іванівна",
    items: ["DualSense White", "Fifa 24"],
    total: 4599,
    time: "11:30",
    isNew: false
  }
];