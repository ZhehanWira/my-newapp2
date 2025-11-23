import Link from 'next/link';
import { blogPosts } from '../data/blog';
import { arrayPorto } from '../data/portofolio';



export default function Portofolio({ searchParams }: { searchParams: { category?: string } }) {
    const category = searchParams.category;


const filteredPorto = category
     ? arrayPorto.filter(porto => porto.category.toLowerCase() === category.toLowerCase())
     : arrayPorto;

 return (
   <main className="container mx-auto">
       <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8 h-screen">
           <h1 className="text-3xl font-bold mb-8 text-white">Blog Posts</h1>
           <div className="grid gap-6">
               {blogPosts.map((post) => (
               <div key={post.id} className="border text-white border-white p-4 rounded-lg">
                   <Link href={`/blog/${post.slug}`}>
                   <h2 className="text-xl font-semibold mb-2 text-white hover:underline">
                       {post.title}
                       <div className="mt-4 mb-6 text-white flex justify-center space-x-4">
     <Link href="/portofolio" className={`text-white ${!category ? 'font-bold' : ''}`}>All</Link>
     <Link href="/portofolio?category=website" className={`text-white ${category === 'website' ? 'font-bold' : ''}`}>Web</Link>
     <Link href="/portofolio?category=mobile" className={`text-white ${category === 'mobile' ? 'font-bold' : ''}`}>Mobile</Link>
</div>

                   </h2>
                   </Link>
                   <p className="text-white text-sm font-semibold mb-2">{post.date}</p>
                   <p>{post.excerpt}</p>
               </div>
               ))}
           </div>
       </div>
   </main>
 );
}
