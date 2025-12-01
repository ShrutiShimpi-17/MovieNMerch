import React from "react";
import Product from "./Product";

export default function Home() {
  return (
    <div class="container text-center">
      <div class="row">
        <div class="col">
          <Product
            path="https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/i/2/r/s-satin14-deemoon-original-imahckprq6td5kgm.jpeg?q=70"
            Name="Shirt"
            Price="1000"
          />
        </div>
        <div class="col">
          <Product
            path="https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/u/3/l/xxl-ssario08-dimmy-original-imahcfd4mfnheaf3.jpeg?q=70"
            Name="Shirt"
            Price="5000"
          />
        </div>
        <div class="col">
          <Product
            path="https://rukminim2.flixcart.com/image/612/612/xif0q/jean/l/v/p/-original-imahfhm7cuarh5ky.jpeg?q=70"
            Name="Jeans"
            Price="7000"
          />
        </div>
      </div>
    </div>
  );
}
