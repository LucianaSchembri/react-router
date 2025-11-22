import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function Prodotti() {
       const [products, setProducts] = useState([]);
  useEffect(() => {
     axios
        .get("https://fakestoreapi.com/products")
      .then((resp) => setProducts(resp.data));
  }, []);    

return (
     <>
      <section className="container pt-5">
      <h1>Lista prodotti</h1>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
        {products.map((product) => (
          <div className="col" key={product.id}>
            <img src={product.image} alt="" className="card-image card-img-top img-thumbnail"/>
            <div className="card-body">
                <h3>{product.title}</h3>
              </div>
            
          </div>
        ))}
      </div>
    </section>
     </>  
    );

}