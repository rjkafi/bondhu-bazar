// app/products/page.jsx
import getAllProducts from '@/lib/getAllProducts';
import Link from 'next/link';

const styles = `
  @keyframes fade-in-up {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0px);
    }
  }

  .animate-fade-in-up {
    animation: fade-in-up 0.6s ease-out forwards;
  }
`;

if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}

export default async function ProductsPage() {
  const { products } = await getAllProducts();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-5 gap-6 p-6">
      {products.map((product, index) => (
        <Link href={`/products/${product.id}`} key={product.id}>

          <div

            style={{ animationDelay: `${index * 0.3}s` }} 
            className="card bg-base-100 rounded-none shadow-sm hover:shadow-xl duration-300  hover:-translate-y-2"
          >
            <figure className='overflow-hidden'>
              <img
              className='transition-transform duration-500 ease-in-out transform hover:scale-110'
                src={product.thumbnail}
                alt={product.title} />
            </figure>
            <div className="card-body">
              <h4 className="card-title"> {product.title.length > 16
                ? product.title.slice(0, 17) + "..."
                : product.title}</h4>
      <div className="flex items-center gap-2">
  <p className="text-lg font-semibold"> Tk {product.price}</p>
  <p className="line-through text-gray-400">Tk 250</p>
</div>
              <div className="mt-6">
                <button className="btn text-white transition-all bg-orange-400 btn-block hover:bg-white hover:text-orange-400">Quick Add</button>
              </div>
            </div>
          </div>

        </Link>
      ))}
    </div>
  );
}
