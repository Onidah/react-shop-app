import React from 'react'

function Products() {
  const products=[
    {
      id:1,
      title:"iphone",
      description:"iphone 18 pro max",
      price:900,
      image:"https://picsum.photos/seed/picsum/200/300"
    },
    {
      id:1,
      title:"iphone",
      description:"iphone 18 pro max",
      price:900,
      image:"https://picsum.photos/seed/picsum/200/300"
    },
    {
      id:1,
      title:"iphone",
      description:"iphone 18 pro max",
      price:900,
      image:"https://picsum.photos/seed/picsum/200/300"
    },
  ]
  return (
    <main className='mx-auto w-full max-w-6xl flex-1 px-4 py-8'>
      <h1>Products</h1>
      {
        products.map((product)=>(
          <div key={product.id}>
            <h1>{product.title}</h1>
            <p>{product.description}</p>
          </div>

        ))
      }
    </main>
  )
}

export default Products  