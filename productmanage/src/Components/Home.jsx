import React, { useEffect, useState } from "react";
import ProductService from "../service/ProductService";
import { Link } from "react-router-dom";

function Home() {
  const [productlist, setProductlist] = useState([]);
 const [msg,setMsg] =useState("");
  // When component loads, fetch products
  useEffect(() => {
   init();
  }, []);

  //delet product:
  const deleteproduct = ((id) => {
    ProductService. deleteProduct(id).then((res)=> {
       setMsg("product deleted successfully");
       init();
    })
    .catch((error) => {
        console.log(error);
    })
  })
//separate userdefined method which is call inside useeffect.
    const init =() => {
       ProductService.getAllProducts()
      .then((res) => {
        setProductlist(res.data);       // ✅ update state
        //console.log("API Response:", res.data);
      })
      .catch((error) => {
        console.log("Error fetching products:", error);
      });
    }

  return (
    <div>
      <h1 className="text-xl font-bold mb-4 text-center">ALL PRODUCTS LIST</h1>
             {
                <p className="text-green-800 text-center">{msg}</p>
              }
      <div className="overflow-x-auto">
        <table className="table-auto border-collapse border border-gray-400 w-full">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-400 px-4 py-2">SL No</th>
              <th className="border border-gray-400 px-4 py-2">Product Name</th>
              <th className="border border-gray-400 px-4 py-2">Description</th>
              <th className="border border-gray-400 px-4 py-2">Price</th>
              <th className="border border-gray-400 px-4 py-2">Status</th>
              <th className="border border-gray-400 px-4 py-2">Action</th>
            </tr>
              
          </thead>

          <tbody>
            {productlist.length > 0 ? (
              productlist.map((m, num) => {
                return (
                  <tr key={m.id || num}>
                    <td className="border border-gray-400 px-4 py-2">{num + 1}</td>
                    <td className="border border-gray-400 px-4 py-2">{m.productname}</td>
                    <td className="border border-gray-400 px-4 py-2">{m.description}</td>
                    <td className="border border-gray-400 px-4 py-2">{m.price}</td>
                    <td className="border border-gray-400 px-4 py-2">{m.status}</td>
                    <td className="border border-gray-400 px-4 py-2">
                      <Link
                        to={'editproduct/'+m.id}
                        className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded"
                      >
                        Edit
                      </Link>
                      <Link
                        onClick={() => deleteproduct(m.id)}
                        className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded ml-2"
                      >
                        Delete
                      </Link>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-4 text-gray-500 border border-gray-400"
                >
                  No products available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Home;
