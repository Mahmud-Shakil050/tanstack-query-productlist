//this is the style from chat gpt
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import React, { useState } from 'react';

const AddProduct = () => {
  const queryClient = useQueryClient();

  const [state, setState] = useState({
    title: '',
    description: '',
    thumbnail: '',
    rating: 5,
    price: 0,
  });

  const mutation = useMutation({
    mutationFn: newProductData =>
      axios.post('http://localhost:7000/products', newProductData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      setState({
        title: '',
        description: '',
        thumbnail: '',
        rating: 5,
        price: 0,
      });
    },
  });

  const onSubmitForm = event => {
    event.preventDefault();
    const newProductData = { ...state, id: crypto.randomUUID().toString() };
    mutation.mutate(newProductData);
  };

  const handleChange = event => {
    const { name, type, value, valueAsNumber } = event.target;
    setState(prev => ({
      ...prev,
      [name]: type === 'number' ? valueAsNumber : value,
    }));
  };

  return (
    <div className="bg-white shadow-md rounded-md p-6 w-full">
      <h2 className="text-2xl font-semibold mb-4">Add New Product</h2>

      <form onSubmit={onSubmitForm} className="space-y-4">
        <div>
          <label className="block font-medium mb-1">Title</label>
          <input
            type="text"
            name="title"
            value={state.title}
            onChange={handleChange}
            placeholder="Product title"
            className="w-full px-3 py-2 border rounded-md bg-gray-100 outline-none focus:ring-2 focus:ring-gray-400"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Description</label>
          <textarea
            name="description"
            value={state.description}
            onChange={handleChange}
            placeholder="Product description"
            className="w-full px-3 py-2 border rounded-md bg-gray-100 outline-none focus:ring-2 focus:ring-gray-400"
            rows={3}
            required
          ></textarea>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full">
            <label className="block font-medium mb-1">Rating</label>
            <input
              type="number"
              name="rating"
              value={state.rating}
              onChange={handleChange}
              max={5}
              min={1}
              className="w-full px-3 py-2 border rounded-md bg-gray-100 outline-none focus:ring-2 focus:ring-gray-400 text-center"
              required
            />
          </div>
          <div className="w-full">
            <label className="block font-medium mb-1">Price</label>
            <input
              type="number"
              name="price"
              value={state.price}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-md bg-gray-100 outline-none focus:ring-2 focus:ring-gray-400 text-center"
              required
            />
          </div>
        </div>

        <div>
          <label className="block font-medium mb-1">Image URL</label>
          <input
            type="text"
            name="thumbnail"
            value={state.thumbnail}
            onChange={handleChange}
            placeholder="Image link"
            className="w-full px-3 py-2 border rounded-md bg-gray-100 outline-none focus:ring-2 focus:ring-gray-400"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gray-800 text-white py-2 rounded-md hover:bg-gray-900 transition-colors duration-300"
          disabled={mutation.isLoading}
        >
          {mutation.isLoading ? 'Submitting...' : 'Add Product'}
        </button>

        {/* Feedback */}
        {mutation.isSuccess && (
          <p className="text-green-600 font-medium text-sm mt-2">
            Product added successfully!
          </p>
        )}
        {mutation.isError && (
          <p className="text-red-600 font-medium text-sm mt-2">
            Error: {mutation.error.message}
          </p>
        )}
      </form>
    </div>
  );
};

export default AddProduct;








// this is the actual code
/*
import { QueryClient, useMutation } from '@tanstack/react-query';
import axios from 'axios';
import React, { useState } from 'react';

const AddProduct = () => {
  const queryClient = new QueryClient();
  const [state, setState] = useState({
    title: '',
    description: '',
    thumbnail: '',
    rating: 5,
    price: 0,
  });
  const mutation = useMutation({
    mutationFn: newProductData =>
      axios.post('http://localhost:7000/products', newProductData),
    onSuccess: () => {
      queryClient.invalidateQueries('products');
    },
  });
  const onSubmitForm = event => {
    event.preventDefault();
    //console.log(state);
    const newProductData = { ...state, id: crypto.randomUUID().toString() };
    mutation.mutate(newProductData);
  };
  const handleChange = event => {
    const name = event.target.name;
    const value =
      event.target.type === 'number'
        ? event.target.valueAsNumber
        : event.target.value;
    setState({
      ...state,
      [name]: value,
    });
  };
  if (mutation.isLoading) {
    <span>submitting</span>;
  }
  if (mutation.error) {
    <span>{mutation.error.message}</span>;
  }
  //console.log(state, 'this is the state');
  return (
    <div className="w-1/4  h-1/3py-1.5 h-screen px-5 py-3 shadow-md flex flex-col lg:flex-col gap-2 bg-gray-300  ml-1.5 rounded-md">
      {mutation.isSuccess && alert('Product add Succesfully')}
      <form onSubmit={onSubmitForm}>
        <h1 className="text-xl lg:text-2xl font-semibold">Add Your Product</h1>
        <label htmlFor="">
          {' '}
          Title:
          <input
            type="text"
            value={state.title}
            name="title"
            onChange={handleChange}
            placeholder="Title"
            className="py-1 px-0.5 w-full bg-gray-400 rounded-md outline-none"
          />
        </label>
        <label htmlFor="">
          Description:
          <textarea
            name="description"
            value={state.description}
            onChange={handleChange}
            placeholder="Write description"
            className="py-1 px-0.5 w-full bg-gray-400 rounded-md outline-none"
          ></textarea>
        </label>
        <div className="md:flex-row lg:flex-row">
          <label htmlFor="">
            Rating:
            <input
              type="number"
              name="rating"
              value={state.rating}
              onChange={handleChange}
              max={5}
              className="py-1 px-0.5 w-full bg-gray-400 rounded-md outline-none"
            />
          </label>
          <label htmlFor="">
            {' '}
            Price:
            <input
              type="text"
              name="price"
              value={state.price}
              onChange={handleChange}
              placeholder="Enter your Price"
              className="py-1 px-0.5 w-full bg-gray-400 rounded-md outline-none"
            />
          </label>
        </div>
        <label htmlFor="">
          Image link:
          <input
            type="text"
            value={state.thumbnail}
            name="thumbnail"
            onChange={handleChange}
            className="py-1 px-0.5 w-full bg-gray-400 rounded-md outline-none"
            placeholder="Enter Your Image Url"
          />
        </label>
        <button
          type="submit"
          className="py-1.5 px-1.5 bg-gray-700 hover:bg-gray-800 rounded-md w-full pt-2 mt-2.5 font-semibold text-white"
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
*/
// this is practice components
/*
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import React, { useState } from 'react';

const AddProduct = () => {
  const [state, setState] = useState({
    title: '',
    description: '',
    rating: 5,
    price: 0,
    thumbnail: '',
  });
  const mutation = useMutation({
    mutationFn: newProductData => axios.post('http://localhost:7000/products',newProductData),
  });
  const hanldeSubmit = event => {
    event.preventDefault();
    const newProductData = { ...state, id: crypto.randomUUID().toString() };
    mutation.mutate(newProductData);
  };
  const handleChange = event => {
    const name = event.target.name;
    const value = event.target.type === Number ? event.target.valueAsNumber : event.target.value;
    setState({
      ...state,
      [name] : value
    })
  };
  return (
    <div>
      <h1>Add Your Product</h1>
      <form onSubmit={hanldeSubmit}>
        <label htmlFor=""> 
          <input
            type="text"
            value={state.title}
            onChange={handleChange}
            placeholder="Enter Your Title"
            name="title"
          />
        </label>
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
};

export default AddProduct;
*/
