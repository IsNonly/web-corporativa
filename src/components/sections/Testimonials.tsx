"use client";

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Carlos Martínez",
        role: "Director de Operaciones, Logística Global",
        content: "La instalación de más de 40 cámaras IP se realizó en tiempo récord y sin interrumpir nuestras operaciones diarias. La calidad de video y el soporte posterior han sido excelentes.",
        rating: 5
    },
    {
        name: "Ana Salazar",
        role: "Administradora, Clínica SaludPlus",
        content: "Reestructuraron toda nuestra red de datos solucionando años de problemas de conectividad. Ahora el sistema de pacientes vuela y el WiFi para visitas es super estable.",
        rating: 5
    },
    {
        name: "Roberto Fernández",
        role: "CEO, TechInnovation Startup",
        content: "Su servicio de soporte TI 24/7 nos ha salvado de varios problemas críticos. Responden rápido, solucionan de forma remota y si hace falta, envían a un técnico al instante.",
        rating: 5
    }
];

export function Testimonials() {
    return (
        <section id="testimonios" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
                        Lo que dicen nuestros clientes
                    </h2>
                    <p className="text-foreground/70 text-lg">
                        Resultados que generan confianza. Únete a las empresas que ya optimizaron su infraestructura con nosotros.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-card border border-border rounded-2xl p-8 relative hover:-translate-y-2 transition-transform duration-300"
                        >
                            <Quote className="absolute top-6 right-6 w-10 h-10 text-primary-500/10" />

                            <div className="flex gap-1 mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                                ))}
                            </div>

                            <p className="text-foreground/80 mb-8 italic relative z-10">
                                "{testimonial.content}"
                            </p>

                            <div className="flex items-center gap-4 border-t border-border/50 pt-6">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-600 to-accent flex items-center justify-center text-white font-bold text-lg">
                                    {testimonial.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                                    <p className="text-sm text-foreground/60">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
