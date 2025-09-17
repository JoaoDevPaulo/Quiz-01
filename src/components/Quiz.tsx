"use client";
import React, { useState } from "react";

type Props = {
    id: number;
    title: string;
    items: string[];
    resultado: number;
};

export const Quiz = ({ title, items, resultado }: Props) => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const handleActivate = (index: number) => {
        setActiveIndex(index);
    };

    const getBackgroundColor = (index: number) => {
        if (activeIndex === null) {
            return "bg-blue-200";
        }
        
        if (activeIndex === resultado) {
            if (activeIndex === index) {
                return "bg-green-300";
            } else {
                return "bg-red-300";
            }
        } else {
            if (activeIndex === index) {
                return "bg-red-300";
            } else {
                return "bg-blue-200";
            }
        }
    };

    return (
        <>
            <div className="flex justify-center mt-20 text-2xl font-bold border-4">
                <h1>{title}</h1>
            </div>
            <div className="flex flex-col gap-4 justify-center items-start mt-5 ml-5 mr-5">
                {items.map((item, index) => (
                    <div
                        className={`p-3 w-full text-bold hover:opacity-80 cursor-pointer ${getBackgroundColor(index)}`}
                        key={index}
                        onClick={() => handleActivate(index)}
                    >
                        {item}
                    </div>
                ))}
            </div>
        </>
    );
};