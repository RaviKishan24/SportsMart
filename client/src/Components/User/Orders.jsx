import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Package,
  Calendar,
  ShoppingCart,
  CheckCircle,
  XCircle,
  Hourglass,
  Trash2,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import "./Orders.css";

const STATUS_ICON = {
  pending: Hourglass,
  completed: CheckCircle,
  cancelled: XCircle,
};

function Orders() {
  const navigate = useNavigate();
  const user = useSelector((s) => s.userGS.user);
  const orders = user?.orders || [];
  const [confirmId, setConfirmId] = useState(null);

  // Newest orders first
  const sortedOrders = [...orders].sort((a, b) => {
    const da = a.orderDate ? new Date(a.orderDate).getTime() : 0;
    const db = b.orderDate ? new Date(b.orderDate).getTime() : 0;
    return db - da;
  });

  const handleCancelOrder = (orderId) => {
    // ⚠️ Backend route not implemented yet — wire this when you add it:
    //   dispatch(cancelOrderAction(orderId));
    //   backend: router.patch("/orders/:id/cancel", authUser, cancelOrder)
    //   controller: find user, find order by _id, set status = "Cancelled", save
    toast.info("Cancel order is not implemented yet");
    setConfirmId(null);
  };

  // ---------- Empty state ----------
  if (sortedOrders.length === 0) {
    return (
      <div className="ord-empty">
        <div className="ord-empty-icon">
          <Package size={32} />
        </div>
        <h3>No orders yet</h3>
        <p>When you place your first order, it'll show up here.</p>
        <button
          type="button"
          className="btn"
          onClick={() => navigate("/")}
        >
          Start shopping
          <ArrowRight size={14} />
        </button>
      </div>
    );
  }

  return (
    <div className="ord-page">
      <header className="ord-header">
      
        <h2 className="ord-title">
          <ShoppingCart size={20} />
          Your Orders
        </h2>
        <p className="ord-subtitle">
          {sortedOrders.length}{" "}
          {sortedOrders.length === 1 ? "order" : "orders"}
        </p>
      </header>

      <div className="ord-list">
        {sortedOrders.map((order) => {
          const status = (order.status || "pending").toLowerCase();
          const StatusIcon = STATUS_ICON[status] || Hourglass;
          const orderDate = order.orderDate
            ? new Date(order.orderDate).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })
            : "—";
          const orderIdDisplay =
            order.orderId || (order._id ? `#${order._id.slice(-8)}` : "—");
          const products = order.products || [];

          return (
            <article className="ord-card" key={order._id}>
              <header className="ord-card-header">
                <div>
                  <span className="ord-card-label">Order ID</span>
                  <p className="ord-card-id">
                    <Package size={14} />
                    {orderIdDisplay}
                  </p>
                </div>

                <span className={`ord-status ord-status--${status}`}>
                  <StatusIcon size={14} />
                  {status}
                </span>
              </header>

              <div className="ord-card-meta">
                <div>
                  <span className="ord-card-label">Ordered</span>
                  <p className="ord-card-value">
                    <Calendar size={14} />
                    {orderDate}
                  </p>
                </div>

                {order.deliveryDate && (
                  <div>
                    <span className="ord-card-label">Delivery</span>
                    <p className="ord-card-value">
                      <Calendar size={14} />
                      {order.deliveryDate}
                    </p>
                  </div>
                )}

                <div className="ord-card-meta-total">
                  <span className="ord-card-label">Total</span>
                  <p className="ord-card-value ord-card-total">
                    ₹{order.totalAmount}
                  </p>
                </div>
              </div>

              <div className="ord-products">
                <h4 className="ord-products-title">
                  Items ({products.length})
                </h4>

                <ul className="ord-products-list">
                  {products.map((product, idx) => (
                    <li
                      className="ord-product"
                      key={product.productId || product._id || idx}
                    >
                      {product.thumbnail && (
                        <img
                          src={product.thumbnail}
                          alt={product.title}
                          className="ord-product-img"
                          loading="lazy"
                        />
                      )}

                      <div className="ord-product-info">
                        <p className="ord-product-title">{product.title}</p>
                        <p className="ord-product-meta">
                          {product.quantity && `Qty ${product.quantity} · `}
                          ₹{product.price - (product.discount || 0)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {status === "pending" && (
                <div className="ord-card-actions">
                  <button
                    type="button"
                    className="ord-cancel-btn"
                    onClick={() => setConfirmId(order._id)}
                  >
                    <Trash2 size={14} />
                    Cancel order
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {confirmId && (
        <div
          className="ord-modal-overlay"
          onClick={() => setConfirmId(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ord-modal-title"
        >
          <div
            className="ord-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="ord-modal-title">Cancel this order?</h3>
            <p>This action cannot be undone.</p>

            <div className="ord-modal-actions">
              <button
                type="button"
                className="btn ord-modal-keep"
                onClick={() => setConfirmId(null)}
              >
                Keep order
              </button>
              <button
                type="button"
                className="btn ord-modal-confirm"
                onClick={() => handleCancelOrder(confirmId)}
              >
                Yes, cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;