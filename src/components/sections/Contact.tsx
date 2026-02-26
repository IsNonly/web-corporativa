"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Send, Mail, MapPin, Phone, Loader2 } from 'lucide-react';

export function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus('idle');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contacto" className="py-24 bg-background">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="flex flex-col lg:flex-row gap-16">

                    {/* Contact Info */}
                    <div className="lg:w-5/12">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
                                ¿Listo para mejorar tu infraestructura?
                            </h2>
                            <p className="text-foreground/70 text-lg mb-8">
                                Déjanos un mensaje detallando tus necesidades o solicita una visita técnica sin compromiso. Nuestro equipo de expertos te contactará a la brevedad.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center shrink-0">
                                        <Phone className="w-6 h-6 text-primary-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-foreground mb-1">Llámanos</h4>
                                        <p className="text-foreground/70">Soporte y Ventas: +1 (555) 123-4567</p>
                                        <p className="text-foreground/70 text-sm">Lunes a Viernes, 9:00 - 18:00</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                                        <Mail className="w-6 h-6 text-accent" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-foreground mb-1">Escríbenos</h4>
                                        <p className="text-foreground/70">contacto@sysnetpro.com</p>
                                        <p className="text-foreground/70 text-sm">Respuesta en menos de 24h</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center shrink-0">
                                        <MapPin className="w-6 h-6 text-primary-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-foreground mb-1">Visítanos</h4>
                                        <p className="text-foreground/70">Av. Tecnológica 1234, Piso 4</p>
                                        <p className="text-foreground/70 text-sm">Centro Empresarial Innova</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:w-7/12">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-card border border-border p-8 md:p-10 rounded-2xl shadow-xl relative overflow-hidden"
                        >
                            {/* Form abstract background accent */}
                            <div className="absolute top-0 right-0 -translate-y-10 translate-x-10 w-40 h-40 bg-accent/5 rounded-full blur-2xl pointer-events-none" />

                            <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-medium text-foreground/80">Nombre Completo</label>
                                        <input
                                            type="text"
                                            id="name"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full h-12 px-4 rounded-xl bg-background border border-border focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors outline-none"
                                            placeholder="Ej. Juan Pérez"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-medium text-foreground/80">Correo Electrónico</label>
                                        <input
                                            type="email"
                                            id="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full h-12 px-4 rounded-xl bg-background border border-border focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors outline-none"
                                            placeholder="correo@empresa.com"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium text-foreground/80">¿En qué podemos ayudarte?</label>
                                    <textarea
                                        id="message"
                                        required
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full min-h-[150px] p-4 rounded-xl bg-background border border-border focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors outline-none resize-y"
                                        placeholder="Necesito cotizar instalación de 8 cámaras IP y reestructuración de la red WiFi..."
                                    ></textarea>
                                </div>

                                <Button type="submit" disabled={isSubmitting} size="lg" className="w-full group">
                                    {isSubmitting ? (
                                        <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Enviando mensaje...</>
                                    ) : (
                                        <>Enviar Mensaje <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" /></>
                                    )}
                                </Button>

                                {status === 'success' && (
                                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-accent/10 border border-accent/20 rounded-xl text-accent text-sm text-center font-medium">
                                        ¡Gracias! Tu mensaje ha sido enviado correctamente.
                                    </motion.div>
                                )}

                                {status === 'error' && (
                                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm text-center font-medium">
                                        Hubo un error al enviar el mensaje. Por favor intenta más tarde o contáctanos por WhatsApp.
                                    </motion.div>
                                )}
                            </form>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}
