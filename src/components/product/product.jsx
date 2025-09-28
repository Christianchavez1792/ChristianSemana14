import { useState } from "react";

export function Product({ product, description, img }) {

    const defaultProduct = {
        name: "Nombre del Producto",
        category: "Categoría del Producto",
        price: "$999"
    };
    const us = product ? product : defaultProduct;

    const [quantity, setQuantity] = useState(1);
    const [add, setAdd] = useState(false);

    return (
        <article className="border border-gray-300 rounded-2xl p-4 mb-4 w-80 h-auto">
            <header className="flex flex-row justify-between">
                <div className="flex flex-col mb-2">
                    <p className="font-bold">{us.name ? us.name : "Nombre del Producto"}</p>
                    <p className="font-light text-sm text-gray-500">{us.category ? us.category : "Categoría del Producto"}</p>
                </div>
                <div>
                    <p className="font-bold text-xl">{us.price ? us.price : "$999"}</p>
                </div>
            </header>
            <div>
                <p className="mt-4">{description ? description : ""}</p>
            </div>
            <div className="">
                <img className="w-full h-72 object-cover" src={img ? img : "https://www.shutterstock.com/image-vector/product-defect-label-line-icon-600nw-2252869127.jpg"} alt="" />
            </div>
            <footer className="flex flex-row  gap-4 justify-center mt-4">
                <div className="flex flex-row border border-gray-300 rounded-full p-2 gap-4 cursor-pointer">
                    <button onClick={() => setQuantity(quantity - 1)}>-</button>
                    <span>{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>
                <div className="rounded-full p-2 bg-blue-600 hover:bg-green-400">
                    <button onClick={() => setAdd(!add)}
                    className={`${add ? "text-white" : "text-black"} cursor-pointer`}>Añadir al Carrito</button>
                </div>
        </footer>
        </article >

    );
}