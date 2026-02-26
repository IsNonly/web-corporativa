"use client";

import { motion } from 'framer-motion';

const projects = [
    {
        id: 1,
        title: "Planta Industrial Centro",
        category: "CCTV & Control de Acceso",
        size: "large",
        image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "Edificio Corporativo Norte",
        category: "Cableado Estructurado",
        size: "small",
        image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Clínica San Carlos",
        category: "Datacenter y Redes",
        size: "small",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 4,
        title: "Centro Logístico Sur",
        category: "Cámaras IP 4K",
        size: "medium",
        image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 5,
        title: "Oficinas WeWork",
        category: "Soporte y WiFi Mesh",
        size: "medium",
        image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800&auto=format&fit=crop"
    }
];

export function Gallery() {
    return (
        <section id="proyectos" className="py-24 bg-card/30">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
                        Proyectos Destacados
                    </h2>
                    <p className="text-foreground/70 text-lg">
                        La calidad de nuestro trabajo se refleja en cada instalación. Diferentes industrias confían en nosotros.
                    </p>
                </div>

                {/* Bento Grid Concept for Gallery */}
                <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-[800px] md:h-[600px]">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`group relative overflow-hidden rounded-2xl bg-card border border-border flex flex-col justify-end p-6 
                ${project.size === 'large' ? 'md:col-span-2 md:row-span-2' : ''}
                ${project.size === 'medium' ? 'md:col-span-2' : ''}
                ${project.size === 'small' ? 'md:col-span-1' : ''}
              `}
                        >
                            {/* Image Background */}
                            <img src={project.image} alt={project.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />

                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />

                            <div className="relative z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold rounded-full bg-primary-500/80 text-white backdrop-blur-md border border-primary-500/20">
                                    {project.category}
                                </span>
                                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
