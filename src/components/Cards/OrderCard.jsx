const OrderCard = ({ order, onClick,single }) => {
    const orderId = order._id?.slice(-8);

    const date = new Date(order.createdAt).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });

    return (
    <div
    onClick={!single ? onClick : undefined}
    className={
        single ? "order-container-single" : "order-container"}
    >
        {/* Header */}
        <div className="order-header">
            <h3>Order #{orderId}</h3>

            <span className="order-status">
            <span className="order-status-indicator"></span>
            {order.orderStatus}
            </span>
        </div>

        {/* Date */}
        <p className="order-date">{date}</p>

        <div className="order-divider"></div>
        <div className="order-items-scroll-section">
            <p className="order-items-heading">
                Ordered Items
            </p>
            <div className={single ?"order-items-table-scroll" :"order-items-scroll"}>
                {single ?(
                    <table className="order-items-table">
                        <thead>
                            <tr>

                                <th>S.No</th>
                                <th>Item</th>
                                <th>Qty</th>
                                <th>Price</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                order.items?.map(
                                    (item,index)=>(
                                        <tr key={item._id}>
                                            <td>{index+1}</td>
                                            <td>{item.name}</td>
                                            <td>{item.quantity}</td>
                                            <td>₹{item.price}</td>
                                            <td>₹{item.price*item.quantity}</td>
                                        </tr>
                                    )
                                )
                            }
                        </tbody>
                    </table>
                ): (
                    order.items?.map(
                        (item,index)=>(
                            <div className="order-food-item"
                            key={item._id}
                            >
                                <div className="order-food-image">
                                    {
                                        item.image?(
                                            <>
                                                <img src={item.image}
                                                    alt={item.name}
                                                    />
                                                <p>{index+1}</p>
                                            </>
                                        ):(
                                            <span>🍽️</span>
                                        )
                                    }
                                </div>
                                <div className="order-food-info">
                                    <p>{item.name}</p>
                                    <span>Qty:{item.quantity}</span>
                                    <strong>₹ {item.price*item.quantity}</strong>
                                </div>
                            </div>
                        )
                    )
                )
            }
            </div>
        </div>
    {
        !single && (
            <>
                <div className="order-divider"></div>
                {/* Order Summary */}
                <div className="order-summary">
                    <p>{order.items?.length || 0} items</p>

                    <p>
                    {order.paymentMethod} <span>•</span>{" "}
                    <span
                        className={
                        order.paymentStatus === "paid"
                            ? "text-success"
                            : "text-danger"
                        }
                    >
                        {order.paymentStatus}
                    </span>
                    </p>
                </div>

                <div className="order-divider"></div>

                {/* Total */}
                <div className="order-total">
                    <p>Total</p>
                    <p>₹{order.totalAmount}</p>
                </div>

                {/* View Order */}
                <button
                    onClick={(e) => {
                    e.stopPropagation();
                    onClick?.();
                    }}
                    className="primary-button full-width"
                >
                    View Order <span>→</span>
                </button>
            
            </>
        )
    }
    </div>
    );
};

export default OrderCard;