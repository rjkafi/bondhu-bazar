

export default async function getAllProducts() { 
    const result= await fetch('https://dummyjson.com/products?limit=10',{
         cache: 'no-store',
    })
  return result.json();

}
