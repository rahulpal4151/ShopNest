import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const ProductCard = ({ product }) => {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-[12px] border border-white/[0.03] bg-[#18181b] shadow-[0_4px_20px_rgba(0,0,0,0.3)] transition-all duration-[400ms] [transition-timing-function:cubic-bezier(0.175,0.885,0.32,1.275)] hover:-translate-y-2 hover:border-orange-500/30 hover:shadow-[0_12px_30px_rgba(0,0,0,0.5),0_0_0_1px_rgba(249,115,22,0.3)]">
      
      {/* Image Wrapper */}
      <div className="h-[240px] w-full overflow-hidden bg-zinc-950">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Product Info */}
      <div className="relative z-[2] flex flex-1 flex-col justify-between bg-gradient-to-t from-[#18181b] via-[#18181b]/80 to-transparent p-5 text-left">
        <h3 className="mb-2.5 truncate text-[1.1rem] font-semibold text-white">
          {product.name}
        </h3>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-[22px] font-bold text-[#f97316]">
            ₹{Number(product.price).toFixed(2)}
          </span>

          <Link
            to={`/products/${product._id}`}
            className="inline-flex items-center gap-1 text-[15px] font-medium text-white transition-colors duration-200 hover:text-[#f97316]"
          >
            View Details
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

    </div>
  );
};

export default ProductCard;