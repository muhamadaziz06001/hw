const store = {
  name: "Tech Store",
  address: {
    city: "Bishkek",
    street: "Чуй 120"
  },
  products: [
    {
      id: 1,
      title: "iPhone 14",
      price: 900,
      category: "smartphones",
      rating: 4.8,
      info: {
        brand: "Apple",
        stock: 12
      }
    },
    {
      id: 2,
      title: "Samsung Galaxy S23",
      price: 850,
      category: "smartphones",
      rating: 4.7,
      info: {
        brand: "Samsung",
        stock: 7
      }
    },
    {
      id: 3,
      title: "AirPods Pro",
      price: 250,
      category: "accessories",
      rating: 4.9,
      info: {
        brand: "Apple",
        stock: 20
      }
    }
  ],
  user: {
    id: 101,
    name: "Ali",
    contacts: {
      email: "ali@mail.com"
    }
  }
};

const { name, products, user, address: { city, street } } = store;

console.log(name);
console.log(products);
console.log(user);
console.log(city, street);

const list = [...products];

list.push({
  id: 4,
  title: "Xiaomi Power Bank",
  price: 40,
  category: "accessories",
  rating: 4.5,
  info: {
    brand: "Xiaomi",
    stock: 15
  }
});

console.log(list);

function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}

console.log(sum(100, 200, 300));