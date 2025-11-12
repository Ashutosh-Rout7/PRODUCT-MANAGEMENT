import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductService from "../service/ProductService";


function EditProduct()
{
     const [product, setproduct] = useState({
       id:"",
        productname: "",
        description: "",
        price: "",
        status: "",
      });

     const { id } = useParams();
     
    
      useEffect(() => {
  ProductService.getProductById(id)
    .then((res) => {
      setproduct({ ...res.data, id: id }); // ensure id is set
      console.log("Fetched product:", { ...res.data, id: id });
    })
    .catch((error) => console.log(error));
}, [id]);


      const navigate=useNavigate();
    
    //fetch values from fields
      const handlechange = (event) => {
        const value = event.target.value;
        setproduct({ ...product, [event.target.name]: value });
      };
      //set inside databse.
      const productupdate = (event) => {
        event.preventDefault();
        ProductService.editProduct(product).then((res) => {

          navigate("/");
        })
        .catch((error) => {
          console.log(error);
        })
      };
    
      return (
        <div className="bg-blue-400 h-screen">
          <h1 className="text-center font-bold text-3xl text-red-600 relative top-8 left-15">
            EDIT PRODUCT HERE
          </h1>
    
          <div>
            <form
              className="flex flex-col items-center space-y-3 absolute top-50 left-135"
              onSubmit={(event) =>  productupdate(event)}
            >
              <label htmlFor="productname" className="">
                ENTER PRODUCT NAME
              </label>
              <input
                className="border border-gray-800 rounded-lg p-2 w-64"
                type="text"
                name="productname"
                onChange={(event) => handlechange(event)}
                value={product.productname}
              />
    
              <label htmlFor="description">ENTER DESCRIPTION</label>
              <input
                className="border border-gray-800 rounded-lg p-2 w-64"
                type="text"
                name="description"
                onChange={(event) => handlechange(event)}
                value={product.description}
              />
    
              <label htmlFor="price">ENTER PRICE</label>
              <input
                className="border border-gray-800 rounded-lg p-2 w-64"
                type="text"
                name="price"
                onChange={(event) => handlechange(event)}
                value={product.price}
              />
    
              <label htmlFor="status">ENTER STATUS</label>
              <input
                className="border border-gray-800 rounded-lg p-2 w-64"
                type="text"
                name="status"
                onChange={(event) => handlechange(event)}
                value={product.status}
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md ">
                Update
              </button>
            </form>
          </div>
        </div>
      );
}
export default EditProduct;