import React from 'react'

const products = [
  {id:1, title:'Loft Sofa', category:'sofas', price:899, img:'/assets/sofa.jpg'},
  {id:2, title:'Arc Lounge Chair', category:'chairs', price:249, img:'/assets/chair.jpg'},
  {id:3, title:'Hearth Dining Table', category:'tables', price:1299, img:'/assets/table.jpg'},
  {id:4, title:'Elm Coffee Table', category:'tables', price:199, img:'/assets/coffee.jpg'},
  {id:5, title:'Stack Storage', category:'storage', price:349, img:'/assets/storage.jpg'},
  {id:6, title:'Recline Sofa', category:'sofas', price:1099, img:'/assets/sofa2.jpg'}
];

export default function App(){
  const [filter, setFilter] = React.useState('all');
  const [sort, setSort] = React.useState('featured');

  let list = products.filter(p => filter === 'all' ? true : p.category === filter);
  if(sort === 'priceAsc') list = [...list].sort((a,b)=>a.price-b.price);
  if(sort === 'priceDesc') list = [...list].sort((a,b)=>b.price-a.price);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Haven</h1>
          <nav className="space-x-4">
            <a href="#" className="text-sm hover:underline">Home</a>
            <a href="#products" className="text-sm hover:underline">Products</a>
            <a href="#contact" className="text-sm hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <section className="bg-gradient-to-r from-slate-800 to-sky-700 text-white rounded-lg p-10 mb-8">
          <h2 className="text-3xl font-bold">Beautiful furniture made for living</h2>
          <p className="mt-3 max-w-xl">Curated collections, mindful materials — designed for real life.</p>
        </section>

        <section id="products" className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <label className="text-sm">Category</label>
              <select value={filter} onChange={e=>setFilter(e.target.value)} className="p-2 border rounded">
                <option value="all">All</option>
                <option value="sofas">Sofas</option>
                <option value="chairs">Chairs</option>
                <option value="tables">Tables</option>
                <option value="storage">Storage</option>
              </select>
            </div>
            <div>
              <label className="text-sm mr-2">Sort</label>
              <select value={sort} onChange={e=>setSort(e.target.value)} className="p-2 border rounded">
                <option value="featured">Featured</option>
                <option value="priceAsc">Price: Low → High</option>
                <option value="priceDesc">Price: High → Low</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map(p => (
              <article key={p.id} className="bg-white rounded-lg shadow overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-sm text-gray-500">{p.category}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-medium">${p.price}</span>
                    <a href="#contact" className="text-sm text-sky-600">Enquire</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="bg-white rounded-lg p-6">
          <h3 className="text-lg font-semibold">Contact</h3>
          <p className="text-sm text-gray-600 mb-4">Email hello@havenfurniture.example for orders and custom pieces.</p>
        </section>
      </main>

      <footer className="bg-white border-t">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between text-sm">
          <span>© 2025 Haven Furniture</span>
          <nav className="space-x-3">
            <a href="#" className="text-gray-600">About</a>
            <a href="#" className="text-gray-600">Privacy</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
