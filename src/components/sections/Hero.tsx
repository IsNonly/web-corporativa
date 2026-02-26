"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Shield, Wifi, Headset } from 'lucide-react';

export function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
            {/* Background with abstract shapes & image */}
            <div className="absolute inset-0 bg-background overflow-hidden z-0">
                <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop" alt="Hero Tech Background" className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-luminosity" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background" />

                <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-primary-600/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[100px]" />

                {/* Network grid background pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:4rem_4rem]">
                    <div className="absolute inset-0 bg-background/50 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_10%,transparent_100%)]"></div>
                </div>
            </div>

            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border text-sm font-medium text-primary-500 shadow-sm"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
                        </span>
                        Tu Infraestructura Tecnológica Segura y Conectada
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]"
                    >
                        Sistemas Inteligentes para <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent">
                            Empresas del Futuro
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg md:text-xl text-foreground/70 max-w-2xl balance-text leading-relaxed"
                    >
                        Brindamos soluciones integrales en instalación de cámaras de seguridad (CCTV/IP), redes informáticas estructuradas y soporte técnico especializado.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4"
                    >
                        <Button size="lg" className="group" href="#contacto">
                            Solicitar Cotización
                            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        <Button size="lg" variant="secondary" href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer">
                            Contáctanos por WhatsApp
                        </Button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="pt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full"
                    >
                        <div className="flex flex-col items-center justify-center p-4 bg-card/50 backdrop-blur-sm border border-border rounded-xl">
                            <Shield className="w-8 h-8 text-primary-500 mb-3" />
                            <h3 className="font-semibold text-foreground">Seguridad CCTV</h3>
                            <p className="text-sm text-foreground/60 text-center mt-1">Vigilancia 24/7 de alta definición</p>
                        </div>
                        <div className="flex flex-col items-center justify-center p-4 bg-card/50 backdrop-blur-sm border border-border rounded-xl">
                            <Wifi className="w-8 h-8 text-accent mb-3" />
                            <h3 className="font-semibold text-foreground">Redes Estables</h3>
                            <p className="text-sm text-foreground/60 text-center mt-1">Conectividad empresarial sin cortes</p>
                        </div>
                        <div className="flex flex-col items-center justify-center p-4 bg-card/50 backdrop-blur-sm border border-border rounded-xl">
                            <Headset className="w-8 h-8 text-primary-500 mb-3" />
                            <h3 className="font-semibold text-foreground">Soporte TI</h3>
                            <p className="text-sm text-foreground/60 text-center mt-1">Respuesta rápida y asistencia remota</p>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
