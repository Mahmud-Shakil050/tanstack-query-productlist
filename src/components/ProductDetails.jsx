

/*
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react';

const fetchData = async ({ queryKey }) => {
  const response = await axios.get(
    `http://localhost:7000/${queryKey[0]}/${queryKey[1]}`
  );
  return response.data;
};
const ProductDetails = ({ productId }) => {
  const {
    data: product,
    error,
    isLoading,
  } = useQuery({
    queryKey: ['products', productId],
    queryFn: fetchData,
  });
  // console.log('product', product);
  if (isLoading) return <div>fetching Product Details</div>;
  if (error) return <div>An Error occured</div>;
  //console.log(product);

  return (
    <div className="flex flex-row justify-center items-center">
      <h1 className="text-3xl py-2">products details</h1>
      <div className=" border bg-gray-100 p-1 text-md rounded flex flex-col">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="object-cover h-24 border rounded-full m-auto"
        />
        <p>{product.title}</p>
        <p>{product.description}</p>
        <p>{product.price}</p>
        <p>{product.rating}/5</p>
      </div>
    </div>
  );
};

export default ProductDetails;
*/


import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react';

const fetchData = async ({ queryKey }) => {
  const [, productId] = queryKey;
  const response = await axios.get(
    `http://localhost:7000/products/${productId}`
  );
  return response.data;
};

const ProductDetails = ({ productId }) => {
  const {
    data: product,
    error,
    isLoading,
  } = useQuery({
    queryKey: ['products', productId],
    queryFn: fetchData,
    enabled: !!productId,
  });

  if (isLoading)
    return <div className="text-center mt-4">Fetching product details...</div>;
  if (error)
    return <div className="text-center text-red-500">An error occurred</div>;

  return (
    <div className="max-w-3xl mx-auto mt-8">
      <h2 className="text-2xl font-bold text-center mb-6">Product Details</h2>

      <div className="flex flex-col sm:flex-row gap-6 items-center bg-gray-300 shadow-lg rounded-lg p-6">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-40 h-40 object-cover rounded-md border"
        />

        <div className="flex flex-col space-y-2 text-center sm:text-left">
          <h3 className="text-xl font-semibold text-gray-800">
            {product.title}
          </h3>
          <p className="text-gray-600">{product.description}</p>
          <p className="text-green-600 font-bold text-lg">${product.price}</p>
          <p className="text-yellow-600 font-medium">
            Rating: {product.rating} / 5
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;



