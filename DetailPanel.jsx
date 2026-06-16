const DetailPanel = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.panel} onClick={(e) => e.stopPropagation()}>
        <button style={styles.closeBtn} onClick={onClose}>✕</button>
        <div style={styles.imgWrap}>
          <img
            src={product.image}
            alt={product.name}
            style={styles.img}
            onError={(e) => { e.target.src = "https://placehold.co/400x240?text=Fresh"; }}
          />
        </div>
        <div style={styles.content}>
          <span style={styles.category}>{product.category}</span>
          <h2 style={styles.name}>{product.name}</h2>
          <p style={styles.weight}>{product.weight}</p>
          <div style={styles.ratingRow}>
            {"⭐".repeat(Math.round(product.rating))}
            <span style={styles.ratingNum}>{product.rating} · {product.reviews} reviews</span>
          </div>
          <p style={styles.description}>{product.description}</p>
          <div style={styles.tags}>
            {product.tags?.map((tag) => (
              <span key={tag} style={styles.tag}>{tag}</span>
            ))}
          </div>
          <div style={styles.priceRow}>
            <span style={styles.price}>Rs {product.price}</span>
            {product.originalPrice && (
              <span style={styles.oldPrice}>Rs {product.originalPrice}</span>
            )}
          </div>
          <button
            style={styles.addBtn}
            onClick={() => { onAddToCart(product); onClose(); }}
          >
            🛒 Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.45)",
    zIndex: 200,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backdropFilter: "blur(4px)",
  },
  panel: {
    background: "#fff",
    borderRadius: 20,
    maxWidth: 480,
    width: "100%",
    overflow: "hidden",
    position: "relative",
    boxShadow: "0 8px 48px rgba(0,0,0,0.2)",
    fontFamily: "'Segoe UI', sans-serif",
    maxHeight: "90vh",
    overflowY: "auto",
  },
  closeBtn: {
    position: "absolute",
    top: 14,
    right: 14,
    background: "rgba(255,255,255,0.9)",
    border: "none",
    borderRadius: 50,
    width: 32,
    height: 32,
    fontSize: 14,
    cursor: "pointer",
    zIndex: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    color: "#555",
  },
  imgWrap: { height: 240, background: "#f8faf7", overflow: "hidden" },
  img: { width: "100%", height: "100%", objectFit: "cover" },
  content: {
    padding: "20px 24px 28px",
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  category: {
    fontSize: 11,
    color: "#1a6b3c",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.8px",
  },
  name: { fontSize: 22, fontWeight: 800, color: "#111", margin: 0, lineHeight: 1.2 },
  weight: { fontSize: 13, color: "#888", margin: 0 },
  ratingRow: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    fontSize: 13,
    color: "#f7c948",
  },
  ratingNum: { color: "#777", fontSize: 12 },
  description: { fontSize: 14, color: "#444", lineHeight: 1.6, margin: "4px 0 0" },
  tags: { display: "flex", flexWrap: "wrap", gap: 6 },
  tag: {
    background: "#e8f5ee",
    color: "#1a6b3c",
    fontSize: 11,
    fontWeight: 600,
    borderRadius: 20,
    padding: "4px 12px",
  },
  priceRow: { display: "flex", alignItems: "center", gap: 10, marginTop: 4 },
  price: { fontSize: 26, fontWeight: 800, color: "#1a6b3c" },
  oldPrice: { fontSize: 16, color: "#aaa", textDecoration: "line-through" },
  addBtn: {
    marginTop: 8,
    background: "#1a6b3c",
    color: "#fff",
    border: "none",
    borderRadius: 12,
    padding: "14px 0",
    fontSize: 15,
    fontWeight: 700,
    cursor: "pointer",
    width: "100%",
    fontFamily: "'Segoe UI', sans-serif",
  },
};

export default DetailPanel;