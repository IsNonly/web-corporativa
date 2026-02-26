"use client";

import { useState, useEffect } from 'react';
import { Menu, X, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-md border-b border-border py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <ShieldCheck className="w-8 h-8 text-accent group-hover:text-primary-500 transition-colors" />
                    <span className="text-xl font-bold tracking-tight">Sys<span className="text-accent">Net</span>Pro</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex gap-8 items-center">
                    <Link href="#servicios" className="text-sm font-medium text-foreground/80 hover:text-primary-500 transition-colors">Servicios</Link>
                    <Link href="#beneficios" className="text-sm font-medium text-foreground/80 hover:text-primary-500 transition-colors">Beneficios</Link>
                    <Link href="#proyectos" className="text-sm font-medium text-foreground/80 hover:text-primary-500 transition-colors">Proyectos</Link>
                    <Link href="#testimonios" className="text-sm font-medium text-foreground/80 hover:text-primary-500 transition-colors">Testimonios</Link>
                </nav>

                <div className="hidden md:flex items-center gap-4">
                    <Button variant="outline" size="sm" href="#contacto">Contacto</Button>
                    <Button variant="primary" size="sm" href="#contacto">Cotizar</Button>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-border py-4 px-6 flex flex-col gap-4 shadow-xl">
                    <Link href="#servicios" className="text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Servicios</Link>
                    <Link href="#beneficios" className="text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Beneficios</Link>
                    <Link href="#proyectos" className="text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Proyectos</Link>
                    <Link href="#contacto" className="text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Contacto</Link>
                    <div className="flex flex-col gap-2 mt-2">
                        <Button variant="outline" className="w-full justify-center">Llamar</Button>
                        <Button variant="primary" className="w-full justify-center" href="#contacto">Cotizar ahora</Button>
                    </div>
                </div>
            )}
        </header>
    );
}
