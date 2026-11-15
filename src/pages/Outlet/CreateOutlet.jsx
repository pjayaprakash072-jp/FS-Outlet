
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import outletService from "../../services/outletService";
import managerService from "../../services/managerService";

import { getErrorMessage } from "../../utils/api";
import Loader from "../../components/Common/Loader";

import FormPage from "./OutletForm";

import useManagerContext from "../../context/useManagerContext";

const initialForm = {
  outletName: "",
  description: "",
  cuisine: "",
  foodType: "both",
  openingTime: "09:00",
  closingTime: "18:00",
  isOpen: true,
  status: "active",
  image: null,
};

const CreateOutlet = () => {
  const navigate = useNavigate();

  const { manager } = useManagerContext();

  const [form, setForm] = useState(initialForm);

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);

  const outletId =
    manager?.outlet?._id || manager?.outlet;

  // Handle form changes
  const change = (e) => {
    const { name, value, type, checked, files } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : type === "file"
            ? files[0]
            : value,
    }));
  };

  // Fetch assigned outlet
  useEffect(() => {
    const fetchOutlet = async () => {
      try {
        if (!outletId) {
          setError("No outlet assigned to this manager.");
          return;
        }

        const response = await outletService.getOne(outletId);
        const outlet = response.outlet || response;

        setForm((prev) => ({
          ...prev,
          ...outlet,
          cuisine: (outlet.cuisine || []).join(", "), 
          image: null,
          outletName: outlet.name,
        }));
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    if (manager) {
      fetchOutlet();
    }
  }, [manager, outletId]);

  // Update outlet
  const sendData = async (e) => {
    e.preventDefault();

    setBusy(true);
    setError("");

    try {
      const payload = {
        ...form,
        cuisine: form.cuisine
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean),
      };

      await managerService.updateOutlet(payload);

      toast.success("Outlet updated successfully!");

      navigate(`/outlets/${outletId}`);
    } catch (err) {
      const message = getErrorMessage(err);

      setError(message);
      toast.error(message);
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <Loader />;

  if (!outletId) {
    return (
      <div className="alert error">
        {error || "No outlet assigned to this manager."}
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="content-header">
        <div>
          <p className="content-eyebrow">
            Outlet Management
          </p>

          <h1 className="content-title">
            Update Outlet
          </h1>

          <p className="content-description">
            Update your assigned outlet information.
          </p>
        </div>
      </div>

      {error && (
        <div className="message-error">
          {error}
        </div>
      )}

      <div className="content-body">
        <FormPage
          id={outletId}
          form={form}
          busy={busy}
          change={change}
          sendData={sendData}
          isManagerAuthenticated={true}
        />
      </div>
    </div>
  );
};

export default CreateOutlet;
