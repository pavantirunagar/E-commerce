const ProductCard = ({ product }: any) => {
  return (
    <div className="border rounded-xl p-3 shadow hover:scale-105 transition-transform">
      <img src={product.image} alt={product.title} className="h-40 w-full object-contain mb-2" />
      <h3 className="font-medium text-sm line-clamp-2">{product.title}</h3>
      <p className="font-bold text-green-700">${product.price}</p>
    </div>
  );
};

export default ProductCard;
