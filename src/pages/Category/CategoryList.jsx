
import { useEffect, useState } from "react";

import { Link, useSearchParams } from "react-router-dom";

import { Plus } from "lucide-react";

import CategoryCard from "../../components/Cards/CategoryCard";
import SearchBar from "../../components/Common/SearchBar";
import EmptyState from "../../components/Common/EmptyState";
import CategoryCardSkeleton from "../../components/Skeletons/CategoryCardSkeleton";

import managerService from "../../services/managerService";

import useManagerContext from "../../context/useManagerContext";

const arr = (x) =>
  Array.isArray(x) ? x : x?.menuCategories || [];

const CategoryList = () => {
  const { manager, isManagerAuthenticated } = useManagerContext();

  const [params] = useSearchParams();
  const outletFilter = params.get("outlet");

  const [categories, setCategories] = useState([]);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(true);

  const selectedOutlet = manager?.outlet;

  const filtered = categories.filter((c) =>
    `${c.name} ${c.description || ""}`
      .toLowerCase()
      .includes(q.toLowerCase())
  );

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const c = await managerService.getAllCategories(outletFilter);

        setCategories(arr(c.menuCategories));
      } catch (error) {
        console.log(error);
      } finally {
        setBusy(false);
      }
    };

    if (isManagerAuthenticated) {
      fetchCategories();
    }
  }, [outletFilter, isManagerAuthenticated]);

  const addCategoryUrl = outletFilter
    ? `/category/new?outlet=${outletFilter}`
    : "/category/new";

  return (
    <div className="page-container">

      {/* Header */}
      <div className="content-header">
        <div>
          <p className="content-eyebrow">
            Outlet
          </p>

          <h1 className="content-title">
            {selectedOutlet?.name || "Outlet"} Categories
          </h1>

          <p className="content-description">
            Manage categories for {selectedOutlet?.name || "your assigned outlet"}
          </p>
        </div>

        <div className="category-actions">
          <Link className="primary-button" to={addCategoryUrl}>
            <Plus size={19} />
            Add Category
          </Link>
        </div>
      </div>

      {/* Search */}
      <div className="content-body">
        <div className="category-toolbar">
          <SearchBar
            value={q}
            onChange={setQ}
            placeholder="Search Categories by name or description..."
          />
        </div>

        {busy ? (
          <div className="category-grid">
            {Array.from({ length: 4 }).map((_, index) => (
              <CategoryCardSkeleton key={index} />
            ))}
          </div>
        ) : filtered.length ? (
          <div className="category-grid">
            {filtered.map((c) => (
              <CategoryCard
                key={c._id}
                menuCategory={c}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title={
              `No categories for ${selectedOutlet?.name || "this outlet"}`
            }
            text={
              q
                ? "Try a different search"
                : "Create your first category"
            }
            action={
              <Link className="primary-button" to={addCategoryUrl}>
                Add Category
              </Link>
            }
          />
        )}
      </div>
    </div>
  );
};

export default CategoryList;
