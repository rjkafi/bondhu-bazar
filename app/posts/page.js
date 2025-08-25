import getAllProducts from '@/lib/getAllProducts';

import Link from 'next/link';
import React from 'react'

export default async function PostsPage() {
    const posts= await getAllProducts();
    console.log(posts)
  return (
    <>
    <h3 className='my-4 py-4 text-2xl'>Post Page Is Here</h3>
    <ul>
        {
        posts.products.map((post)=><li className='my-3' key={post.id}>
            <Link href={`/posts/${post.id}`} >{post.title}</Link>
        </li>)
    }
    </ul>
    </>
  )
}
