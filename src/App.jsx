import { useEffect } from "react";
import { useImageStore } from "./store/imageStore";
import { mockImages, product } from "./data/mockImages";
import ThumbnailGrid from "./components/ThumbnailGrid";
import ImageGallery from "./components/ImageGallery";
import NavigationControls from "./components/NavigationControls";
import ZoomViewer from "./components/ZoomViewer";
import ErrorBoundary from "./components/ErrorBoundary";
import { ShoppingCart, Heart } from "lucide-react";

function App() {
  const { setImages, addToCart, addToWishlist, removeFromWishlist, wishlistItems } = useImageStore();
  const isWishlisted = wishlistItems.some((item) => item.productId === product.id);

  useEffect(() => {
    setImages(mockImages);
  }, [setImages]);

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: mockImages[0]?.sizes?.small,
    });
    alert("Product added to bag!");
  };

  const handleAddToWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist({
        productId: product.id,
        name: product.name,
        price: product.price,
        image: mockImages[0]?.sizes?.small,
      });
    }
  };

  return (
    <ErrorBoundary>
      <>
        <header className="site-header">
          <a className="brand" href="/" aria-label="Premium Online Marketplace">
            {product.brand}
          </a>
          <nav className="nav-links" aria-label="Primary navigation">
            <a href="/">Page 1</a>
            <a href="/">Page 2</a>
            <a href="/">Page 3</a>
          </nav>
          <button className="bag-button" type="button" aria-label="Shopping bag">
            <ShoppingCart size={20} />
          </button>
        </header>

        <main className="product-page">
          <section className="gallery-shell" aria-label="Product image gallery">
            <div className="viewer-column">
              <NavigationControls />
              <ImageGallery />
            </div>
            <ThumbnailGrid />
          </section>

          <aside className="product-info" aria-label="Product information">
            <div className="title-row">
              <div>
                <p className="eyebrow">{product.eyebrow}</p>
                <h1>{product.name}</h1>
              </div>
              <button
                className={`favorite-button ${isWishlisted ? "is-active" : ""}`}
                type="button"
                aria-label={isWishlisted ? "Remove from wishlist" : "Save product"}
                onClick={handleAddToWishlist}
              >
                <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
              </button>
            </div>

            <div
              className="rating-row"
              aria-label={`Rated ${product.rating} out of 5`}
            >
              <span className="stars" aria-hidden="true">★★★★★</span>
              <strong>{product.rating}</strong>
              <a href="#reviews">{product.reviews} reviews</a>
            </div>

            <p className="price">{product.price}</p>
            <p className="description">{product.description}</p>

            <div className="purchase-actions">
              <button 
                className="primary-button" 
                type="button"
                onClick={handleAddToCart}
              >
                Add to Bag
              </button>
              <button 
                className="secondary-button" 
                type="button"
                onClick={handleAddToWishlist}
              >
                {isWishlisted ? "Remove from WishList" : "Add to WishList"}
              </button>
            </div>
          </aside>
        </main>
        <ZoomViewer />
      </>
    </ErrorBoundary>
  );
}

export default App;
