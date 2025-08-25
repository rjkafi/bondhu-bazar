import RatingStars from '@/app/components/RatingStars';
import getSingleProduct from '@/lib/getSingleProduct';


export default async function SingleProduct({ params }) {
  const { id } = params;
  const product = await getSingleProduct(id);

  if (!product) {
    return <div className="p-6 text-red-500">❌ Product not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto p-6 my-4 bg-white shadow-lg">
      {/* Title & Brand */}
      <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
      <p className="text-gray-600 mb-4">
        Brand: <span className="font-semibold">{product.brand}</span>
      </p>

      {/* Image Gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover border-none"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
          {product.images.map((img, index) => (
            <div
  key={index}
  className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 p-1 border rounded cursor-pointer transition-transform hover:scale-105"
>
  <img
    src={img}
    alt={`${product.title}-${index}`}
    className="w-full h-full object-cover rounded"
  />
</div>      
          ))}
        </div>
      </div>

      {/* Details */}
      <p className="text-lg mb-4">{product.description}</p>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Price:</strong> ${product.price}</p>
        <p><strong>Discount:</strong> {product.discountPercentage}%</p>
        <p><strong>Stock:</strong> {product.stock}</p>

        {/* ✅ Dynamic Rating */}
        <div className="flex items-center gap-2">
          <span><strong>Rating:</strong></span>
          <RatingStars rating={product.rating} size="sm" name={`product-${product.id}-rating`} />
          <span className="text-gray-600 text-xs">({product.rating})</span>
        </div>

        <p><strong>SKU:</strong> {product.sku}</p>
        <p><strong>Weight:</strong> {product.weight} kg</p>
        <p><strong>Min. Order:</strong> {product.minimumOrderQuantity}</p>
        <p><strong>Availability:</strong> {product.availabilityStatus}</p>
      </div>

      {/* Dimensions */}
      <div className="mt-4 text-sm">
        <p>
          <strong>Dimensions:</strong> {product.dimensions.width} x {product.dimensions.height} x{" "}
          {product.dimensions.depth} cm
        </p>
      </div>

      {/* Extra Info */}
      <div className="mt-6">
        <p><strong>Warranty:</strong> {product.warrantyInformation}</p>
        <p><strong>Shipping:</strong> {product.shippingInformation}</p>
        <p><strong>Return Policy:</strong> {product.returnPolicy}</p>
      </div>

      {/* Tags */}
      <div className="mt-6">
        <strong>Tags:</strong>
        <div className="flex flex-wrap gap-2 mt-2">
          {product.tags.map((tag, i) => (
            <span
              key={i}
              className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Meta Info */}
      <div className="mt-6 text-sm text-gray-500">
        <p>Barcode: {product.meta.barcode}</p>
        <img src={product.meta.qrCode} alt="QR Code" className="w-20 mt-2" />
        <p>Created At: {new Date(product.meta.createdAt).toLocaleDateString()}</p>
        <p>Updated At: {new Date(product.meta.updatedAt).toLocaleDateString()}</p>
      </div>
    </div>
  );
}
