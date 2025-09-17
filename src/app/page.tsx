"use client";
import { Quiz } from "@/components/Quiz";
import { useState } from "react";


export default function Home() {
  const [count, setCount] = useState(0);
  return (
    <div className="bg-blue-500 w-screen h-screen flex justify-center items-center">
      <div className="bg-white w-150 h-150 rounded-2xl flex  items-center">
        <div className="h-full w-full border-2 flex flex-col">
          <h1 className="text-left text-3xl font-bold mt-4 ml-4">Quiz de Culinária</h1>
          <Quiz title='1.Qual ingrediente Não Pode faltar?' id={count} items={['Farinha', 'Corante', 'Água', 'Açucar']} resultado={3}/>
        </div> 
        
      </div>
    </div>
  );
}
