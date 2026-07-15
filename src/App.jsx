import { useEffect } from "react";
import { useImageStore } from "./store/imageStore";
import { mockImages, product } from "./data/mockImages";
import ThumbnailGrid from "./components/ThumbnailGrid";
import ImageGallery from "./components/ImageGallery";
import NavigationControls from "./components/NavigationControls";
import ZoomViewer from "./components/ZoomViewer";
import { ShoppingCart, Heart } from "lucide-react";

function App() {
  const { setImages } = useImageStore();

  useEffect(() => {
    setImages(mockImages);
  }, [setImages]);

  return (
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
        <button className="bag-button" type="button">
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
              className="favorite-button"
              type="button"
              aria-label="Save product"
            >
              <Heart size={20} />
            </button>
          </div>

          <div
            className="rating-row"
            aria-label={`Rated ${product.rating} out of 5`}
          >
            <span className="stars">★★★★★</span>
            <strong>{product.rating}</strong>
            <a href="#reviews">{product.reviews} reviews</a>
          </div>

          <p className="price">{product.price}</p>
          <p className="description">{product.description}</p>

          <div className="purchase-actions">
            <button className="primary-button" type="button">
              Add to Bag
            </button>
            <button className="secondary-button" type="button">
              Add to WishList
            </button>
          </div>
        </aside>
      </main>
      <ZoomViewer />
    </>
  );
}

export default App;
