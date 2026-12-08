
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import useManagerContext from "../../context/useManagerContext";
import managerService from "../../services/managerService";

import SearchBar from "../../components/Common/SearchBar";
import OrderCard from "../../components/Cards/OrderCard";
import EmptyState from "../../components/Common/EmptyState";
import OrderCardSkeleton from "../../components/Skeletons/OrderCardSkeleton";

import { socket } from "../../services/socket";


const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [busy, setBusy] = useState(true);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const {
    isManagerAuthenticated,
    manager,
    setOrdersNum
  } = useManagerContext();

  const outletId = manager?.outlet?._id;


  const loadOrders = async (showLoader = true) => {
    try {
      if (showLoader) {
        setBusy(true);
      }

      if (!isManagerAuthenticated || !outletId) {
        setOrders([]);
        setOrdersNum(0);
        return;
      }

      const response = await managerService.getOrders();
      console.log(response)
      setOrders(response?.orders || []);
      setOrdersNum(response?.orders?.length || 0);

    } catch (error) {
      console.log("Failed to load orders", error);
    } finally {
      setBusy(false);
    }
  };


  useEffect(() => {
    loadOrders(true);
  }, [isManagerAuthenticated, outletId]);


  // Socket.IO: Listen for new orders belonging to assigned outlet
  useEffect(() => {
    if (!isManagerAuthenticated || !outletId) return;

    console.log("Connecting socket...");

    if (!socket.connected) {
      socket.connect();
    }

    const joinRoom = () => {
      console.log("Joining outlet room:", outletId);
      socket.emit("join-outlet", outletId);
    };

    const handleNewOrder = (data) => {
      console.log("NEW ORDER RECEIVED", data);

      if (String(data.outletId) !== String(outletId)) return;

      toast.success("New order received!", {
        description: `Order # ${String(data.orderId).slice(-6)}`
      });

      loadOrders(false);
    };

    socket.on("new-order", handleNewOrder);
    socket.on("connect", joinRoom);

    if (socket.connected) {
      joinRoom();
    }

    return () => {
      socket.off("new-order", handleNewOrder);
      socket.off("connect", joinRoom);
    };

  }, [isManagerAuthenticated, outletId]);


  const filtered = orders.filter((o) =>
    `${o.deliveryAddress}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );


  return (
    <div className="page-container">

      <div className="content-header">
        <div>
          <p className="content-eyebrow">Management</p>

          <h1 className="content-title">Orders</h1>

          <p className="content-description">
            Receive and manage every order
          </p>
        </div>

        <div className="orders-toolbar">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search Orders"
          />

          <span className="outlet-count">
            {orders.length} Orders
          </span>
        </div>
      </div>


      <div className="content-body">

        {busy ? (
          <div className="order-grid">
            {Array.from({ length: 3 }).map((_, index) => (
              <OrderCardSkeleton key={index} />
            ))}
          </div>

        ) : filtered.length ? (
          <div className="order-grid">
            {filtered.map((o) => (
              <OrderCard
                key={o._id}
                order={o}
                onClick={() =>
                  navigate(`/manager/orders/${o._id}`)
                }
              />
            ))}
          </div>

        ) : (
          <EmptyState
            title="No orders found"
            text={
              search
                ? "Try a different search"
                : "There are no orders yet."
            }
          />
        )}

      </div>
    </div>
  );
};

export default Orders;
