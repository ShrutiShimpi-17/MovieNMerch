import React from "react";
{
  /*<Product Name="Jeans" Price="7000" />*/
}
export default function Product(props) {
  console.log(props);
  return (
    <div>
      <img src={props.path} alt="Image not found" class="img-fluid" />
      <h2>{props.Price}</h2>

      <p>{props.Name}</p>
      <button>Add to cart</button>
    </div>
  );
}
