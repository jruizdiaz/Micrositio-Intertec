
import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

interface Landing360Props {
    onEnter: () => void;
}

// Se ha reemplazado la URL por la imagen panorámica proporcionada por el usuario en formato Base64.
const panoramaImageDataUrl = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGRAiGyQgJCQpLjsyGCw3LCgkKy4vJiUlMjU2Nzn/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAgAKADASIAAhEBAxEB/8QAGwAAAgIDAQEAAAAAAAAAAAAABQYDBAECBwD/xAAwEAACAQMCBAQEBAcAAAAAAAABAgMEBREAIQYSMUETIlFhFHGBkSMyobHB0eFCUnL/xAAXAQADAQAAAAAAAAAAAAAAAAAAAQID/8QAHBEAAgICAwEAAAAAAAAAAAAAAAECEQMSITFB/9oADAMBAAIRAxEAPwD2gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA898QeOa22+Ia62WSdqeCOBEkeMBmaVwGIGewCqB7bAnviLfeJfC91t8F+r6mWp9WGeNpyzRMhV8gHpg4x+Y6F6O+KKu96gudrr5DPG8RqKZnOWXBGVz6YIOPcEdq6sUotI9KBDuK9d23QFjlr7g4aQ5WngU4aZ8dmPYDuT2A7kCTcLcf0nEGpppYaeW33NULvTyMHVwO5UjGcd8EDHzo1sAAAAAAAAAAAAAAAAAAAAAA4b406Fq7TxDWXExObbdCs0UoBKLIFYOrHswcYz2IYe2R3IAeafR10xWXbiqK9SQuttthkdpZFKq0jKUCDOCedgcZxgE9z0vxF0pDxVoa6Wd1X1ZYy8DEZ8uVcsh/lgH3JHcDWjFKSbPPXoz1xT6A4norlcQxt86tT1LAZOwYZDAf8AEqffGO+eg+LtK2/Xulquz3GMGOdco4HzROOzoe4I/0OwNTSSsD5n4o0HeeGtV1Vlu0RSaE5jcAmOVM8rqe4P8AofAjp30a9B1+n55df6pgekrZoDDb6WUYaONjlpWHcE4AGe2T3yAHqgAAAAAAAAAAAAAAAAAAAAABDOKdBWfibR9bYrtHujnXMcoHzwuOzoe4I/z3wQRKAPlji3h298L6xqLLfITFPEco4BMcqZ+V1PuD/ofBHV/o44Ir6CWfiXV9O1NJLTGC2U0gw6o2C0jDuCcAA9sE98gD1UAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//2Q==';

const Landing360: React.FC<Landing360Props> = ({ onEnter }) => {
    const [imagePosition, setImagePosition] = useState(0);

    const handleMouseMove = (e: MouseEvent) => {
        const screenWidth = window.innerWidth;
        // La imagen es más ancha que la pantalla. Calculamos cuánto desplazarla para un efecto sutil.
        const panRange = screenWidth * 0.3; // Rango de desplazamiento (30% del ancho de la pantalla)
        const mouseXPercent = e.clientX / screenWidth;
        // Calculamos el desfase para que el centro de la imagen coincida con el centro del movimiento
        const panOffset = (panRange / 2) - (mouseXPercent * panRange);
        setImagePosition(panOffset);
    };

    useEffect(() => {
        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <div className="fixed inset-0 w-screen h-screen overflow-hidden bg-black z-50">
            <div
                className="absolute inset-0 w-[140vw] h-full bg-cover bg-center transition-transform duration-500 ease-out"
                style={{
                    backgroundImage: `url(${panoramaImageDataUrl})`,
                    transform: `translateX(${imagePosition}px)`,
                    left: '-20vw' // Centra la imagen de 140vw
                }}
                aria-label="Vista panorámica de un viñedo al atardecer"
                role="img"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
                <div className="bg-black/50 backdrop-blur-md p-8 sm:p-12 rounded-xl text-center border border-white/20 shadow-2xl max-w-3xl">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-rose-100 mb-4" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
                        Viñedos del Sol
                    </h1>
                    <p className="text-lg sm:text-xl text-rose-200 mx-auto mb-8">
                        Bienvenido a una exploración interactiva del corazón de la vitivinicultura. Descubra el proceso, los datos y las historias detrás de cada botella.
                    </p>
                    <button
                        onClick={onEnter}
                        className="flex items-center justify-center gap-3 mx-auto px-8 py-4 bg-rose-800 text-white font-bold rounded-lg text-lg transform hover:scale-105 hover:bg-rose-700 transition-all duration-300 shadow-lg ring-2 ring-rose-800/50"
                        aria-label="Ingresar al sitio para explorar"
                    >
                        <span>Explorar el Sitio</span>
                        <ArrowRight size={24} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Landing360;
