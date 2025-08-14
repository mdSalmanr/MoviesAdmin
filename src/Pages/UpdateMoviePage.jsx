import { useNavigate, useParams } from "react-router";

import { useContext, useEffect, useState } from "react";
import { Timestamp, doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../Firebase/firebaseconfig";
import toast from "react-hot-toast";



const UpdateMoviePage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  console.log(id);
  const [categoryList, setCategoryList] = useState([]);
  // movie state
  const [product, setProduct] = useState({
    title: "",
    price: "",
    director: "",
    release: "",
    language: "",
    IMDBRATING: "",
    productImageUrl: "",
    category: "",
    time: Timestamp.now(),
    date: new Date().toLocaleString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }),
  });

  
  const fetchMovie = async () => {
    try {
      const response = await fetch(`https://days-test-project-default-rtdb.firebaseio.com/movies/${id}.json`);
      if (!response.ok) {
        throw new Error("Failed to fetch movie");
      }
      const data = await response.json();
      if (data) {
        setProduct(data);
      } else {
        toast.error("Movie not found!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch movie details!");
    }
  };

  
  const updateMovie = async () => {
    try {
      const response = await fetch(`https://days-test-project-default-rtdb.firebaseio.com/movies/${id}.json`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      });

      if (!response.ok) {
        throw new Error("Failed to update movie");
      }

      toast.success("Movie updated successfully!");
      navigate("/admin-dashbord");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update movie!");
    }
  };
  const fetchCategories = async () => {
      try {
        const res = await fetch('https://days-test-project-default-rtdb.firebaseio.com/categories.json');
        const data =await res.json();
        const loadedCategories = Object.entries(data).map(([id, cat]) => ({
          id,
          title: cat.title,
        }));
        setCategoryList(loadedCategories);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      }
    };

    console.log('1');


    useEffect(()=>{
      fetchCategories();
       fetchMovie ();
       console.log('5');
       return ()=>{
        console.log('3')
       }

    },[])
  console.log('2');
 

  return (
    <div>
      <div className="flex justify-center items-center h-screen">
        {/* Login Form  */}
        <div className="login_Form bg-pink-50 px-8 py-6 border border-pink-100 rounded-xl shadow-md">
          {/* Top Heading  */}
          <div className="mb-5">
            <h2 className="text-center text-2xl font-bold text-pink-500 ">
              Update Movie
            </h2>
          </div>

          {/* Input One  */}
          <div className="mb-3">
            <input
              type="text"
              name="title"
              value={product.title}
              onChange={(e) => {
                setProduct({
                  ...product,
                  title: e.target.value,
                });
              }}
              placeholder="Movie Name"
              className="bg-pink-50 border text-pink-300 border-pink-200 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-300"
            />
          </div>

          {/* Input Two  */}
          <div className="mb-3">
            <input
              type="text"
              name="price"
              value={product.price}
              onChange={(e) => {
                setProduct({
                  ...product,
                  price: e.target.value,
                });
              }}
              placeholder="Movie Actor"
              className="bg-pink-50 border text-pink-300 border-pink-200 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-300"
            />
          </div>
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
              className="bg-pink-50 text-pink-300 border border-pink-200 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-300"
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
              className="bg-pink-50 text-pink-300 border border-pink-200 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-300"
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
              className="bg-pink-50 text-pink-300 border border-pink-200 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-300"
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
              className="bg-pink-50 text-pink-300 border border-pink-200 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-300"
            />
          </div>

          {/* Input Three  */}
          <div className="mb-3">
            <input
              type="text"
              name="productImageUrl"
              value={product.productImageUrl}
              onChange={(e) => {
                setProduct({
                  ...product,
                  productImageUrl: e.target.value,
                });
              }}
              placeholder="Product Image Url"
              className="bg-pink-50 border text-pink-300 border-pink-200 px-2 py-2 w-96 rounded-md outline-none placeholder-pink-300"
            />
          </div>

          {/* Input Four  */}
          <div className="mb-3">
            <select
              value={product.category}
              onChange={(e) => {
                setProduct({
                  ...product,
                  category: e.target.value,
                });
              }}
              className="w-full px-1 py-2 text-pink-300 bg-pink-50 border border-pink-200 rounded-md outline-none  "
            >
              <option disabled>Select Product Category</option>
              {categoryList.map((value, index) => {
                const { name } = value;
                return (
                  <option
                    className=" first-letter:uppercase"
                    key={index}
                    value={name}
                  >
                    {name}
                  </option>
                );
              })}
            </select>
          </div>

          {/* Input Five  */}

          {/* Update Product Button  */}
          <div className="mb-3">
            <button
              onClick={updateMovie}
              type="button"
              className="bg-pink-500 hover:bg-pink-600 w-full text-white text-center py-2 font-bold rounded-md "
            >
              Update Movie
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateMoviePage;
