// Array of products
const products = [
  { name: "Laptop", price: 15000, category: "Electronics", rating: 4.6, inStock: true },
  { name: "Mouse", price: 250, category: "Electronics", rating: 4.2, inStock: false },
  { name: "Keyboard", price: 900, category: "Electronics", rating: 4.7, inStock: true },
  { name: "Shoes", price: 800, category: "Fashion", rating: 4.8, inStock: true },
  { name: "T-Shirt", price: 300, category: "Fashion", rating: 4.1, inStock: false },
  { name: "Phone", price: 5000, category: "Electronics", rating: 4.9, inStock: true },
  { name: "bed", price: 4000, category: "furnture", rating: 2.9, inStock: false } ];

// 1) المنتجات المتوفرة فقط (inStock = true)
const inStockProducts = products.filter(p => p.inStock);

// 2) المنتجات اللي سعرها أقل من 1000 جنيه
const under1000 = products.filter(p => p.price < 1000);

// 3) المنتجات ذات التقييم العالي (rating >= 4.5)
const highRating = products.filter(p => p.rating >= 4.5);

// 4) منتجات من نوع معين وسعرها أقل من 5000 ومتوفره
const categoryFilter = products.filter(p => 
  p.category === "Electronics" && 
  p.price < 5000 &&
  p.inStock
);

// Printing results
console.log("1) Available Products:", inStockProducts);
console.log("2) Price < 1000:", under1000);
console.log("3) Rating >= 4.5:", highRating);
console.log("4) Category Electronics & price < 5000 & inStock:", categoryFilter);