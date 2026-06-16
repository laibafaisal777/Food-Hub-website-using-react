const CartModal = ({ cart, onClose, onRemove, onUpdateQty }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <h2 style={styles.title}>🛒 Your Cart</h2>
          <button style={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        {cart.length === 0 ? (
          <div style={styles.empty}>
            <div style={styles.emptyIcon}>🛍️</div>
            <p style={styles.emptyText}>Your cart is empty</p>
            <p style={styles.emptySubText}>Add fresh items to get started</p>
          </div>
        ) : (
          <>
            <div style={styles.itemList}>
              {cart.map((item) => (
                <div key={item.id} style={styles.item}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={styles.itemImg}
                    onError={(e) => { e.target.src = "https://placehold.co/60x60?text=🛒"; }}
                  />
                  <div style={styles.itemInfo}>
                    <p style={styles.itemName}>{item.name}</p>
                    <p style={styles.itemWeight}>{item.weight}</p>
                    <p style={styles.itemPrice}>Rs {item.price} each</p>
                  </div>
                  <div style={styles.qtyControl}>
                    <button style={styles.qtyBtn} onClick={() => onUpdateQty(item.id, item.qty - 1)}>−</button>
                    <span style={styles.qty}>{item.qty}</span>
                    <button style={styles.qtyBtn} onClick={() => onUpdateQty(item.id, item.qty + 1)}>+</button>
                  </div>
                  <div style={styles.itemRight}>
                    <p style={styles.lineTotal}>Rs {item.price * item.qty}</p>
                    <button style={styles.removeBtn} onClick={() => onRemove(item.id)}>🗑</button>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.footer}>
              <div style={styles.summaryRow}>
                <span style={styles.summaryLabel}>Subtotal</span>
                <span style={styles.summaryVal}>Rs {total}</span>
              </div>
              <div style={styles.summaryRow}>
                <span style={styles.summaryLabel}>Delivery</span>
                <span style={{ ...styles.summaryVal, color: "#1a6b3c" }}>Free</span>
              </div>
              <div style={styles.divider} />
              <div style={styles.summaryRow}>
                <span style={styles.totalLabel}>Total</span>
                <span style={styles.totalVal}>Rs {total}</span>
              </div>
              <button style={styles.checkoutBtn}>Proceed to Checkout →</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.45)",
    zIndex: 300,
    display: "flex",
    justifyContent: "flex-end",
    backdropFilter: "blur(4px)",
  },
  modal: {
    background: "#fff",
    width: "100%",
    maxWidth: 420,
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    fontFamily: "'Segoe UI', sans-serif",
    boxShadow: "-4px 0 32px rgba(0,0,0,0.15)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 24px",
    borderBottom: "1.5px solid #f0f0f0",
    position: "sticky",
    top: 0,
    background: "#fff",
    zIndex: 10,
  },
  title: { margin: 0, fontSize: 20, fontWeight: 800, color: "#1a1a1a" },
  closeBtn: {
    background: "#f4f4f4",
    border: "none",
    borderRadius: 50,
    width: 32,
    height: 32,
    fontSize: 14,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    color: "#555",
  },
  empty: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
    gap: 8,
  },
  emptyIcon: { fontSize: 56 },
  emptyText: { fontSize: 18, fontWeight: 700, color: "#222", margin: 0 },
  emptySubText: { fontSize: 14, color: "#888", margin: 0 },
  itemList: {
    flex: 1,
    overflowY: "auto",
    padding: "12px 16px",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    background: "#f9fdf9",
    borderRadius: 14,
    padding: 12,
    border: "1.5px solid #e8f5ee",
  },
  itemImg: {
    width: 60,
    height: 60,
    borderRadius: 10,
    objectFit: "cover",
    flexShrink: 0,
    background: "#e8f5ee",
  },
  itemInfo: { flex: 1, minWidth: 0 },
  itemName: {
    margin: 0,
    fontSize: 13,
    fontWeight: 700,
    color: "#1a1a1a",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  itemWeight: { margin: "2px 0 0", fontSize: 11, color: "#888" },
  itemPrice: { margin: "2px 0 0", fontSize: 12, color: "#1a6b3c", fontWeight: 600 },
  qtyControl: { display: "flex", alignItems: "center", gap: 6 },
  qtyBtn: {
    background: "#1a6b3c",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    width: 26,
    height: 26,
    fontSize: 16,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
  },
  qty: { fontSize: 14, fontWeight: 700, color: "#222", minWidth: 16, textAlign: "center" },
  itemRight: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 },
  lineTotal: { margin: 0, fontSize: 14, fontWeight: 800, color: "#1a1a1a" },
  removeBtn: { background: "none", border: "none", cursor: "pointer", fontSize: 16, opacity: 0.6, padding: 0 },
  footer: {
    padding: "16px 24px 28px",
    borderTop: "1.5px solid #f0f0f0",
    display: "flex",
    flexDirection: "column",
    gap: 10,
    background: "#fff",
  },
  summaryRow: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  summaryLabel: { fontSize: 14, color: "#777" },
  summaryVal: { fontSize: 14, fontWeight: 600, color: "#222" },
  divider: { borderTop: "1.5px dashed #e0e0e0", margin: "4px 0" },
  totalLabel: { fontSize: 16, fontWeight: 800, color: "#111" },
  totalVal: { fontSize: 20, fontWeight: 800, color: "#1a6b3c" },
  checkoutBtn: {
    marginTop: 4,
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

export default CartModal;