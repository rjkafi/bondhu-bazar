import Link from 'next/link'
import React from 'react'

export default function UsersPage() {
    const users = [
        {
            id:1,
            name:"Karim",
            title:"dkdjkjds",
            age:12
        },
        {
            id:2,
            name:"Sahakal",
            title:"ssssssssss",
            age:15
        },
        {
            id:3,
            name:"Habib",
            title:"hhhhhhhhhhhhh",
            age:13
        },
    ]
  return (
    <main>
        <h4>Blogs Is Here</h4>
        <ul>
            {
                users.map(user=><li 
                    key={user.id}
                    className='mt-3'
                    >
                        <Link href={`/users/${user.id}`}>{user.name}</Link>
                    </li>)
            }
        </ul>
    </main>
  )
}
