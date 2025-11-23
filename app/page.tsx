import Image from "next/image";

export default function Portofolio ({ searchParams }: { searchParams: { category?: string } }) {

  
  return (
    <div className="container mx-auto flex justify-center items-center h-screen">
      <p className="justify-center text-4xl font-sans font-bold mb-50"> Hello!</p>
      <p className="flex absolute text-2xl justify-center font-sans font-light italic mb-50 mt-20"> Welcome to My Portofolio</p>
    
    </div>
  );
}
