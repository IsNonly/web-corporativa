"use client";

import { motion } from 'framer-motion';
import { ShieldCheck, Network, Cpu, ArrowRight } from 'lucide-react';

const services = [
    {
        title: "Cámaras de Vigilancia",
        description: "Instalación profesional de sistemas CCTV análogos e IP, configuración de DVR/NVR y visualización remota desde cualquier dispositivo móvil o PC.",
        icon: ShieldCheck,
        features: ["Resolución 4K/Full HD", "Visión Nocturna Avanzada", "Detección de Movimiento"]
    },
    {
        title: "Redes Informáticas",
        description: "Diseño e implementación de cableado estructurado, configuración de routers empresariales, switches gestionables y sistemas WiFi Mesh.",
        icon: Network,
        features: ["Cableado Cat 6/6A", "Balanceo de Carga Multi-WAN", "Cobertura WiFi Sin Zonas Muertas"]
    },
    {
        title: "Soporte Técnico Especializado",
        description: "Mantenimiento preventivo y correctivo de equipos informáticos. Asistencia remota de primera línea y visitas presenciales para resolver incidencias críticas.",
        icon: Cpu,
        features: ["Limpieza de Hardware", "Optimización de SO", "Respaldo y Recuperación de Datos"]
    }
];

export function Services() {
    return (
        <section id="servicios" className="py-24 bg-card/30">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
                        Nuestros Especialidades
                    </h2>
                    <p className="text-foreground/70 text-lg">
                        Cubrimos todas las necesidades tecnológicas de tu empresa para que operes con máxima eficiencia y seguridad.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative bg-card border border-border p-8 rounded-2xl hover:border-primary-500/50 transition-colors overflow-hidden"
                        >
                            {/* Accento visual de fondo en hover */}
                            <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-32 h-32 bg-primary-500/10 rounded-full blur-2xl group-hover:bg-primary-500/20 transition-all duration-500" />

                            <div className="w-14 h-14 bg-background border border-border rounded-xl flex items-center justify-center mb-6 text-accent group-hover:text-primary-500 group-hover:scale-110 transition-all duration-300">
                                <service.icon className="w-7 h-7" />
                            </div>

                            <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                            <p className="text-foreground/70 mb-6 leading-relaxed">
                                {service.description}
                            </p>

                            <ul className="space-y-3 mb-8">
                                {service.features.map(feature => (
                                    <li key={feature} className="flex items-center text-sm text-foreground/80">
                                        <div className="w-1.5 h-1.5 rounded-full bg-accent mr-3" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <a href="#contacto" className="inline-flex items-center text-sm font-semibold text-primary-500 hover:text-primary-600 transition-colors group/link mt-auto">
                                Saber más <ArrowRight className="ml-1 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
