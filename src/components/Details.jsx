import { useSelector } from "react-redux";

export default function Details() {
  const product = useSelector((state) => state.selectedProduct.product);

  if (!product) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
        Please select a product from the list.
      </div>
    );
  }

  return (
    <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-4">
      <div>
        <p className="text-xs uppercase tracking-wide text-slate-500">Title</p>
        <p className="mt-1 text-lg font-semibold text-slate-800">
          {product.title}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm">
        <p className="rounded-md bg-slate-100 px-3 py-2 text-slate-700">
          ID: {product.id}
        </p>
        <p className="rounded-md bg-slate-100 px-3 py-2 text-slate-700">
          Category: {product.categoryId}
        </p>
        <p className="rounded-md bg-slate-100 px-3 py-2 text-slate-700">
          Count: {product.count}
        </p>
        <p className="rounded-md bg-slate-100 px-3 py-2 text-slate-700">
          Price: ${product.price}
        </p>
      </div>

      <p
        className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
          product.isInCart
            ? "bg-emerald-100 text-emerald-700"
            : "bg-amber-100 text-amber-700"
        }`}
      >
        In cart: {product.isInCart ? "Yes" : "No"}
      </p>
    </div>
  );
}
