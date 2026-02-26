"use client";

import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Award, Users } from 'lucide-react';

const reasons = [
    {
        title: "Experiencia Verificable",
        description: "Más de 10 años en el mercado respaldan la calidad y durabilidad de nuestras instalaciones.",
        icon: Award
    },
    {
        title: "Soporte 24/7",
        description: "Asistencia técnica continua para asegurar que tus operaciones nunca se detengan.",
        icon: Clock
    },
    {
        title: "Garantía Extendida",
        description: "Ofrecemos garantía real tanto en los equipos instalados como en la mano de obra.",
        icon: CheckCircle2
    },
    {
        title: "Equipo Certificado",
        description: "Técnicos especialistas en las marcas líderes: Hikvision, Dahua, Cisco, Ubiquiti, etc.",
        icon: Users
    }
];

export function WhyChooseUs() {
    return (
        <section id="beneficios" className="py-24 overflow-hidden relative">
            {/* Abstract Background Element */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-600/5 rounded-full blur-[100px] -z-10" />

            <div className="container mx-auto px-6 max-w-7xl">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-6">
                                Por qué somos la mejor elección para tu empresa
                            </h2>
                            <p className="text-foreground/70 text-lg mb-8 leading-relaxed">
                                Entendemos que la seguridad y conectividad de tu empresa no son un gasto, sino una inversión crítica. Trabajamos con estándares rigurosos para garantizar que cada cable y cada cámara funcionen perfectamente cuando más lo necesitas.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-6">
                                {reasons.map((reason, index) => (
                                    <motion.div
                                        key={reason.title}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: index * 0.1 }}
                                        className="flex gap-4"
                                    >
                                        <div className="w-10 h-10 rounded-full bg-primary-500/10 flex items-center justify-center shrink-0">
                                            <reason.icon className="w-5 h-5 text-primary-500" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-foreground mb-1">{reason.title}</h4>
                                            <p className="text-sm text-foreground/70 leading-relaxed">{reason.description}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    <div className="lg:w-1/2 relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative rounded-2xl overflow-hidden aspect-square md:aspect-video lg:aspect-square bg-card border border-border flex items-center justify-center shadow-2xl"
                        >
                            <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1000&auto=format&fit=crop" alt="Equipo técnico trabajando" className="absolute inset-0 w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />

                            <div className="relative z-10 text-center p-8 mt-auto pt-40">
                                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 border border-white/20 backdrop-blur-md shadow-xl mb-6">
                                    <span className="text-3xl font-extrabold text-white">10+</span>
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">Años de Excelencia</h3>
                                <p className="text-white/80">Implementando tecnología de punta</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
