import { useState } from "react";
import { ProductCard } from "./components/common/ProductCard";
import { useFetch } from "./hooks/useFetch";

function App() {
  const API_URL = `https://dummyjson.com/products?limit=100`;
  const { data: products, isLoading, error } = useFetch(API_URL);
  const [page, setPage] = useState(1);

  if (isLoading)
    return (
      <div className="w-full h-svh flex items-center justify-center">
        Loading product data...
      </div>
    );
  if (error)
    return (
      <div className="w-full h-svh flex items-center justify-center">
        Error fetching data: {error}
      </div>
    );
  if (!products)
    return (
      <div className="w-full h-svh flex items-center justify-center">
        No product details found.
      </div>
    );

  function handlePage(selectedPage) {
    setPage(selectedPage);
  }
  const total_page = products.products.length / 10;
  return (
    <div className="mb-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
        {products.products.slice(page * 10 - 10, page * 10).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="w-full mx-auto max-w-2xl flex items-center gap-x-4 ">
        <button
          className="h-8 w-fit px-2 bg-blue-200 cursor-pointer rounded-md disabled:bg-gray-200 disabled:cursor-not-allowed"
          onClick={() => {
            setPage(page - 1);
          }}
          disabled={page === 1}
        >
          Prev
        </button>
        {Array.from({ length: total_page }).map((_, i) => (
          <button
            className={`size-8 bg-blue-200 cursor-pointer rounded-md ${page === i + 1 ? "bg-blue-500" : ""}`}
            key={i}
            onClick={() => {
              handlePage(i + 1);
            }}
          >
            {i + 1}
          </button>
        ))}
        <button
          className="h-8 w-fit px-2 bg-blue-200 cursor-pointer rounded-md disabled:bg-gray-200 disabled:cursor-not-allowed"
          onClick={() => {
            setPage(page + 1);
          }}
          disabled={page === total_page}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
