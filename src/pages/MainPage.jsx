import { Product } from "../components/product/product";

export function MainPage() {
    return (
        <>
            <h1 className="flex bg-blue-600 text-white font-bold text-2xl p-8 justify-center">Tienda Online de Christian</h1>
            <section className="flex flex-row flex-wrap gap-4 justify-center mt-30">
                <Product
                    product={{ name: "Laptop", category: "Electrónica", price: "$1200" }}
                    description="Una laptop potente para todas tus necesidades."
                    img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrwyi_0m0OeuoPfDA3-34IDf5JL7J0-1vKog&s"
                />

                <Product
                    product={{ name: "Celular", category: "Telecomunicaciones", price: "$1200" }}
                    description="Un celular de última generación."
                    img="https://promart.vteximg.com.br/arquivos/ids/7757568-700-700/image-926751c46387419e8e05eb4024d7182e.jpg?v=638394838903400000"
                />

                <Product
                    product={{ name: "Audifonos", category: "Electrónica", price: "$1200" }}
                    description="Unos audífonos de alta calidad."
                    img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwUekMt9_Mn4IdGe6viAnYWexoo9PV_cghVw&s"
                />

                <Product
                    product={{ name: "Televisor", category: "Electrónica", price: "$1200" }}
                    description="Un televisor de última generación."
                    img="https://media.falabella.com/tottusPE/43529101_1/w=800,h=800,fit=pad"
                />

                <Product
                    product={{ name: "PS5", category: "Electrónica", price: "$1200" }}
                    description="Una consola de videojuegos de última generación."
                    img="https://pesonyb2c.vtexassets.com/arquivos/ids/224927-800-800?v=638660539931800000&width=800&height=800&aspect=true"
                />
            </section>

        </>
    );
}