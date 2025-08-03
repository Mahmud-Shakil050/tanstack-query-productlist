/*
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React, { useState } from 'react';
import ProductDetails from './ProductDetails';
// fetchin data using axios
const fetchProductsData = async ({ queryKey }) => {
  //const response = await axios.get(`http://localhost:7000/${queryKey[0]}`);
  const response = await axios.get(
    `http://localhost:7000/products?_page=${queryKey[1].page}&_per_page=6`
  );
  
  //console.log(queryKey);

  //console.log(response.data);
  return response.data;
};

const ProductList = () => {
  const [page, setPage] = useState(1);
  const [selectedId, setSeletedId] = useState(null);
  const {
    data: products,
    error,
    isLoading,
  } = useQuery({
    queryKey: ['products', { page }],
    queryFn: fetchProductsData,
  });

  if (isLoading) {
    <div>Data is Loading</div>;
  }
  if (error) return <div>Error: {error.message}</div>;

  //console.log(products);
  return (
    <>
      <div className="flex flex-col max-w-1/2 justify-center items-center mb-4">
        <div className=" flex-col ">
          <h1 className="md:text-2xl my-2 text-content font-semibold py-1 text-center ">
            This is the product list
          </h1>
          <ul className="md:grid grid-cols-2 items-center justify-center gap-1">
            {products &&
              products.data &&
              products.data.map(product => (
                <li key={product.id} className="">
                  <img
                    src={product.thumbnail}
                    alt={product.description}
                    width="200px"
                    className="rounded-md"
                  />
                  <p className="py-1.5 uppercase font-semi-bold md:text-xl text-sm">
                    {product.title}
                  </p>
                  <button
                    onClick={() => setSeletedId(product.id)}
                    className="bg-red-600 py-1 px-1 text-white rounded-md hover:bg-red-700 duration-300 ml-2.5"
                  >
                    Show details
                  </button>
                </li>
              ))}
          </ul>
        </div>
        <div className="flex justify-end">
          {products && products.prev && (
            <button
              onClick={() => setPage(products.prev)}
              className="p-1 mx-1 bg-gray-400 border cursor-pointer rounded-md"
            >
              Previous
            </button>
          )}
          {products && products.next && (
            <button
              onClick={() => setPage(products.next)}
              className="p-1 mx-1 bg-gray-400 border cursor-pointer rounded-md"
            >
              {' '}
              Next
            </button>
          )}
        </div>
        <div>{selectedId && <ProductDetails productId={selectedId} />}</div>
      </div>
    </>
  );
};

export default ProductList;
*/

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React, { useState } from 'react';
import ProductDetails from './ProductDetails';

// Fetch product data using axios
const fetchProductsData = async ({ queryKey }) => {
  const response = await axios.get(
    `http://localhost:7000/products?_page=${queryKey[1].page}&_per_page=6`
  );
  return response.data;
};

const ProductList = () => {
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState(null);

  const {
    data: products,
    error,
    isLoading,
  } = useQuery({
    queryKey: ['products', { page }],
    queryFn: fetchProductsData,
  });

  if (isLoading) {
    return (
      <div className="text-center text-lg font-medium">Loading products...</div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500">Error: {error.message}</div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-6">Our Products</h1>

      {/* Product Grid */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products?.data?.map(product => (
          <li
            key={product.id}
            className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <img
              src={product.thumbnail}
              alt={product.description}
              className="w-40 h-30  object-cover rounded-md mb-3"
            />
            <h2 className="text-lg font-semibold mb-1">{product.title}</h2>
            <button
              onClick={() => setSelectedId(product.id)}
              className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md mt-2 transition-colors duration-300"
            >
              Show Details
            </button>
          </li>
        ))}
      </ul>

      {/* Pagination */}
      <div className="flex justify-center mt-6 space-x-4">
        {products?.prev && (
          <button
            onClick={() => setPage(products.prev)}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Previous
          </button>
        )}
        {products?.next && (
          <button
            onClick={() => setPage(products.next)}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Next
          </button>
        )}
      </div>

      {/* Product Details */}
      {/* Modal */}
      {selectedId && (
        <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-gray-300 rounded-md p-6 w-full max-w-md relative shadow-lg">
            <button
              className="absolute top-2 right-3 text-gray-500 hover:text-gray-800 text-2xl font-bold"
              onClick={() => setSelectedId(null)}
            >
              ×
            </button>
            <ProductDetails productId={selectedId} />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;
