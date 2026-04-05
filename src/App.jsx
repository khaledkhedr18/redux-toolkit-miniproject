import Details from "./components/Details.jsx";
import List from "./components/List.jsx";

function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <main className="mx-auto grid max-w-6xl gap-4 p-4 md:grid-cols-2 md:gap-6 md:p-8">
        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
          <h1 className="mb-4 border-b border-slate-100 pb-2 text-xl font-semibold text-slate-700">
            Product List
          </h1>
          <List />
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
          <h2 className="mb-4 border-b border-slate-100 pb-2 text-xl font-semibold text-slate-700">
            Product Details
          </h2>
          <Details />
        </section>
      </main>
    </div>
  );
}

export default App;
