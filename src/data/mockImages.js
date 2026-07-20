const IMAGE_SIZES = {
  thumbnail: 120,
  small: 360,
  medium: 720,
  large: 1080,
  xl: 1440,
  zoom: 1800,
  original: 2200,
};

const captions = ["Lorem Ipsum"];

const generateImageUrl = (id, size) => {
  const pixels = IMAGE_SIZES[size] || IMAGE_SIZES.large;
  return `https://picsum.photos/seed/premium-online-marketplace-${id}/${pixels}/${pixels}`;
};

export const product = {
  id: "premium-product-001",
  brand: "Premium Online Marketplace",
  name: "Product Details Page",
  eyebrow: "Premium Marketplace Exclusive",
  price: "₹ 2000",
  rating: 4.8,
  reviews: 214,
  description:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  finishes: [
    { name: "Graphite", value: "#202324" },
    { name: "Champagne titanium", value: "#c7beb0" },
    { name: "Sage graphite", value: "#6c746d" },
  ],
};

export const mockImages = Array.from({ length: 300 }, (_, index) => {
  const id = index + 1;
  const sizes = Object.keys(IMAGE_SIZES).reduce((acc, size) => {
    acc[size] = generateImageUrl(id, size);
    return acc;
  }, {});

  const caption = captions[index % captions.length];

  return {
    id,
    caption,
    color: `hsl(${(index * 17) % 360} 18% 72%)`,
    alt: `${product.name}, ${caption.toLowerCase()}, image ${id}`,
    sizes,
  };
});
