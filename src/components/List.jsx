import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/ProductsSlice.js";
import { selectProduct } from "../redux/SelectedProductSlice.js";

export default function List() {
  const dispatch = useDispatch();
  const { data, isLoading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (error) {
    return (
      <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
        {error}
      </p>
    );
  }
  if (isLoading) {
    return (
      <p className="rounded-md border border-sky-200 bg-sky-50 px-3 py-2 text-sm text-sky-700">
        Loading products...
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {data.map((p) => (
        <li key={p.id}>
          <button
            type="button"
            onClick={() => dispatch(selectProduct(p))}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 p-4 text-left transition duration-200 hover:border-sky-300 hover:bg-sky-50"
          >
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500">
              Product #{p.id}
            </p>
            <p className="line-clamp-2 text-sm font-medium text-slate-800">
              {p.title}
            </p>
          </button>
        </li>
      ))}
    </ul>
  );
}
