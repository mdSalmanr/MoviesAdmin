import React from "react";

import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { useEffect } from "react";
import axios from 'axios'

import { useNavigate } from "react-router-dom";

import { Link } from "react-router-dom";


const AddMoviePage = () => {
  const [categorys,setCategorys] = useState([]);
  const [product, setProduct] = useState({
    title: "",
    price: "",
    director: "",
    release: "",
    language: "",
    IMDBRATING: "",
    productImageUrl: "",
    category: "",
    time: new Date().getTime(),
    date: new Date().toLocaleString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }),
  });

  
  
  const navigate = useNavigate();

  const AddMovie = async () => {
    if (
      product.title == "" ||
      product.price == "" ||
      product.director == "" ||
      product.release == "" ||
      product.language == "" ||
      product.IMDBRATING == "" ||
      product.productImageUrl == "" ||
      product.category == ""
    ) {
      return toast.error("all fields are required");
    }

    const Response = await fetch(
      "https://days-test-project-default-rtdb.firebaseio.com/movies.json",
      {
        method: "POST",
        body: JSON.stringify(product),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    toast.success("Movie Added Successfully");
    navigate("/admin-dashbord");
    const data = await Response.json();
    console.log(data);

    
  };
  const fetchCategories = async () => {
    try {
      const res = await fetch('https://days-test-project-default-rtdb.firebaseio.com/categories.json');
      const data =await res.json();
      const loadedCategories = Object.entries(data).map(([id, cat]) => ({
        id,
        title: cat.title,
      }));
      setCategorys(loadedCategories);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  };
  console.log('1');


    useEffect(()=>{
      fetchCategories();
       //fetchMovie ();
       
       

    },[])
  

  return (
    <div>
      <div className="flex justify-center items-center h-screen">
        {/* Login Form  */}
        <div className="login_Form bg-pink-50 px-8 py-6 border border-pink-100 rounded-xl shadow-md">
          {/* Top Heading  */}
          <div className="mb-5">
            <h2 className="text-center text-2xl font-bold text-pink-500 ">
              Add Movie
            </h2>
          </div>

          {/* Input One  */}
          <div className="mb-3">
            <input
              value={product.title}
              onChange={(e) =>
                setProduct({
                  ...product,
                  title: e.target.value,
                })
              }
              type="text"
              name="title"
              placeholder="Movie Name"
              className="bg-pink-50 text-pink-500 border border-pink-200 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-500"
            />
          </div>
          <div className="mb-3">
            <input
              value={product.price}
              onChange={(e) =>
                setProduct({
                  ...product,
                  price: e.target.value,
                })
              }
              type="text"
              name="title"
              placeholder="Movie Actor"
              className="bg-pink-50 text-pink-500 border border-pink-200 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-500"
            />
          </div>

          {/* Input Two  */}
          <div className="mb-3">
            <input
              value={product.director}
              onChange={(e) =>
                setProduct({
                  ...product,
                  director: e.target.value,
                })
              }
              type="text"
              placeholder="Movie Director"
              className="bg-pink-50 text-pink-500 border border-pink-200 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-500"
            />
          </div>
          <div className="mb-3">
            <input
              value={product.release}
              onChange={(e) =>
                setProduct({
                  ...product,
                  release: e.target.value,
                })
              }
              type="date"
              name="title"
              placeholder="Movie Release Date"
              className="bg-pink-50 text-pink-500 border border-pink-200 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-500"
            />
          </div>
          <div className="mb-3">
            <input
              value={product.language}
              onChange={(e) =>
                setProduct({
                  ...product,
                  language: e.target.value,
                })
              }
              type="text"
              name="title"
              placeholder="Movie Language"
              className="bg-pink-50 text-pink-500 border border-pink-200 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-500"
            />
          </div>
          <div className="mb-3">
            <input
              value={product.IMDBRATING}
              onChange={(e) =>
                setProduct({
                  ...product,
                  IMDBRATING: e.target.value,
                })
              }
              type="text"
              name="title"
              placeholder="Movie Rating"
              className="bg-pink-50 text-pink-500 border border-pink-200 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-500"
            />
          </div>

          {/* Input Three  */}
          <div className="mb-3">
            <input
              value={product.productImageUrl}
              onChange={(e) =>
                setProduct({
                  ...product,
                  productImageUrl: e.target.value,
                })
              }
              type="text"
              placeholder="Movie Image Url"
              className="bg-pink-50 text-pink-500 border border-pink-200 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-500"
            />
          </div>

          {/* Input Four  */}
          <div className="mb-3">
            <select
              className="w-full px-1 py-2 text-pink-500 bg-pink-50 border border-pink-200 rounded-md outline-none  "
              value={product.category}
              onChange={(e) =>
                setProduct({
                  ...product,
                  category: e.target.value,
                })
              }
            >
              <option disabled>Select Product Category</option>
              {categorys.map((cat) => {
                
                return (
                  <option
                    className=" first-letter:uppercase"
                    key={cat.id}
                    value={cat.title}
                  >
                    {cat.title}
                  </option>
                );
              })}
            </select>
          </div>

          {/* Input Five  */}

          {/* Add Product Button  */}
          <div className="mb-3">
            <button
              onClick={AddMovie}
              type="button"
              className="bg-pink-500 hover:bg-pink-600 w-full text-white text-center py-2 font-bold rounded-md "
            >
              Add Movie
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddMoviePage;
