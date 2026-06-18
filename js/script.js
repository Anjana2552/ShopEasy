const products = [
  {
    id: 1,
    name: "Casual Saree",
    brand: "Seetha",
    price: 599,
    category: "Women",
    image: "img/product/p1.jpg"
  },
  {
    id: 2,
    name: "Black Saree",
    brand: "Seetha",
    price: 1499,
    category: "Women",
    image: "img/product/p2.jpg"
  },
  {
    id: 3,
    name: "Wedding Lehenga",
    brand: "Vivaha",
    price: 3799,
    category: "Women",
    image: "img/product/p3.jpg"
  },
  {
    id: 4,
    name: "Skirt & Top",
    brand: "Trends",
    price: 1299,
    category: "Women",
    image: "img/product/p4.jpg"
  },
  {
    id: 5,
    name: "Bodycon Dress",
    brand: "Trends",
    price: 1299,
    category: "Women",
    image: "img/product/p5.jpg"
  },
    {
    id: 6,
    name: "Skirt & Top",
    brand: "Trends",
    price: 1299,
    category: "Women",
    image: "img/product/p6.jpg"
  },
    {
    id: 7,
    name: "Shirt & Jeans",
    brand: "Adidas",
    price: 2299,
    category: "Men",
    image: "img/product/p15.jpg"
  },
    {
    id: 8,
    name: "Half Saree",
    brand: "Traditional",
    price: 1250,
    category: "Women",
    image: "img/product/p13.jpg"
  },
    {
    id: 9,
    name: "Short Frock",
    brand: "Trends",
    price: 999,
    category: "Women",
    image: "img/product/p12.jpg"
  },
    {
    id: 10,
    name: "BodyconShort Frock ",
    brand: "Trends",
    price: 1599,
    category: "Women",
    image: "img/product/p11.jpg"
  },
    {
    id: 11,
    name: "Three Piece Suite",
    brand: "Trends",
    price: 3215,
    category: "Women",
    image: "img/product/p9.jpg"
  },
    {
    id: 12,
    name: "Maxi Dress",
    brand: "Western",
    price: 1559,
    category:"women",
    image: "img/product/p8.jpg"
  },
    {
    id: 13,
    name: "Three Piece Dress",
    brand: "Max",
    price: 2666,
    category:"women",
    image: "img/product/p7.jpg"
  },
    {
    id: 14,
    name: "T-Shirt & Jeans",
    brand: "Trends",
    price: 2999,
    category: "Men",
    image: "img/product/p18.jpg"
  },
    {
    id: 15,
    name: "Shirt & Jeans",
    brand: "Adidas",
    price: 3999,
    category: "Men",
    image: "img/product/p19.jpg"
  },
    {
    id: 16,
    name: "Shirt & Trousers",
    brand: "Trends",
    price: 999,
    category: "Men",
    image: "img/product/p20.jpg"
  }
];

const featuredContainer = document.getElementById("productsContainerFeatured");
const newArrivalContainer = document.getElementById("productsContainerNew");
const featuredLimit = 8;

products.forEach((product, index) => {
  const productHTML = `
    <div class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-details">
        <span class="product-brand">${product.brand || 'Brand'}</span>
        <h5>${product.name}</h5>
        <div class="product-rating">
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
          <i class="fas fa-star-half-alt"></i>
        </div>
      </div>
      <div class="product-meta">
        <p class="price">₹${product.price}</p>
        <i class="far fa-shopping-cart cart-icon"></i>
      </div>
    </div>
  `;

  if (index < featuredLimit) {
    if (featuredContainer) featuredContainer.innerHTML += productHTML;
  } else {
    if (newArrivalContainer) newArrivalContainer.innerHTML += productHTML;
  }
});