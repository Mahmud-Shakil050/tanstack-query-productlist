/*
import React from 'react';
import ProductList from './components/ProductList';
import AddProduct from './components/AddProduct';
//import ProductDetails from './components/ProductDetails';

const App = () => {
  return (
    <div className='flex gap-3 mt-5.5'>
      <AddProduct/>
      <ProductList />
    </div>
  );
};

export default App;
*/



import React from 'react';
import ProductList from './components/ProductList';
import AddProduct from './components/AddProduct';

const App = () => {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left panel: Add product */}
        <div className="lg:w-1/3 w-full">
          <AddProduct />
        </div>

        {/* Right panel: Product list */}
        <div className="lg:w-2/3 w-full">
          <ProductList />
        </div>
      </div>
    </div>
  );
};

export default App;
