import { useState } from "react";
import "./App.css";
import { Container } from "./components/container";
import { cn } from "./lib/utils";
import { Navbar } from "./components/navbar";
import { Hero } from "./components/hero";

function App() {
    const [count, setCount] = useState(0);

    return (
        <div className=" h-screen bg-gradient-to-b from-white via-blue-100 to-white relative">
            <div className=" max-w-5xl mx-auto absolute inset-0 h-full w-full pointer-events-none">
                <div className=" absolute inset-y-0 left-0 h-full w-px bg-gradient-to-b from-neutral-100 via-neutral-200 to-white"></div>
                <div className=" absolute inset-y-0 right-0 h-full w-px bg-gradient-to-b from-neutral-100 via-neutral-200 to-white"></div>
            </div>
            <Container>
                <Navbar />
                <Hero />
            </Container>
            <div className="relative mt-[80px]">
                <div className="h-px w-full bg-neutral-200 absolute inset-x-0 "></div>
                <div className="div max-w-5xl mx-auto p-4">
                    <img
                        src="/src/assets/image.png"
                        alt="banner image"
                        className="w-full h-auto rounded-lg outline-1 outline-neutral-200 mask-b-from-40%"
                    ></img>
                </div>
            </div>
        </div>
    );
}

export default App;
