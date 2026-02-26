import { ShieldCheck, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
    return (
        <footer className="bg-card border-t border-border pt-16 pb-8">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <ShieldCheck className="w-8 h-8 text-accent" />
                            <span className="text-xl font-bold tracking-tight">Sys<span className="text-accent">Net</span>Pro</span>
                        </Link>
                        <p className="text-foreground/70 text-sm mb-6 leading-relaxed">
                            Especialistas en soluciones tecnológicas para empresas. Seguridad, redes y soporte técnico con los más altos estándares de calidad.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" aria-label="Facebook" className="p-2 bg-background rounded-full hover:text-primary-500 transition-colors"><Facebook className="w-4 h-4" /></a>
                            <a href="#" aria-label="Twitter" className="p-2 bg-background rounded-full hover:text-primary-500 transition-colors"><Twitter className="w-4 h-4" /></a>
                            <a href="#" aria-label="Instagram" className="p-2 bg-background rounded-full hover:text-primary-500 transition-colors"><Instagram className="w-4 h-4" /></a>
                            <a href="#" aria-label="LinkedIn" className="p-2 bg-background rounded-full hover:text-primary-500 transition-colors"><Linkedin className="w-4 h-4" /></a>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold text-lg mb-4">Servicios</h3>
                        <ul className="space-y-3 text-sm text-foreground/70">
                            <li><Link href="#servicios" className="hover:text-primary-500 transition-colors">Cámaras CCTV & IP</Link></li>
                            <li><Link href="#servicios" className="hover:text-primary-500 transition-colors">Redes Estructuradas</Link></li>
                            <li><Link href="#servicios" className="hover:text-primary-500 transition-colors">Mantenimiento de Servidores</Link></li>
                            <li><Link href="#servicios" className="hover:text-primary-500 transition-colors">Soporte TI 24/7</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-lg mb-4">Empresa</h3>
                        <ul className="space-y-3 text-sm text-foreground/70">
                            <li><Link href="#beneficios" className="hover:text-primary-500 transition-colors">Por qué elegirnos</Link></li>
                            <li><Link href="#proyectos" className="hover:text-primary-500 transition-colors">Proyectos exitosos</Link></li>
                            <li><Link href="#testimonios" className="hover:text-primary-500 transition-colors">Clientes y Casos</Link></li>
                            <li><Link href="#contacto" className="hover:text-primary-500 transition-colors">Trabaja con nosotros</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-lg mb-4">Contacto</h3>
                        <ul className="space-y-4 text-sm text-foreground/70">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-accent shrink-0" />
                                <span>Av. Tecnológica 1234, Edificio Corporativo Piso 4, Ciudad M</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-accent shrink-0" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-accent shrink-0" />
                                <span>contacto@sysnetpro.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-foreground/50">
                        &copy; {new Date().getFullYear()} SysNetPro. Todos los derechos reservados.
                    </p>
                    <div className="flex gap-6 text-sm text-foreground/50">
                        <Link href="#" className="hover:text-foreground transition-colors">Políticas de Privacidad</Link>
                        <Link href="#" className="hover:text-foreground transition-colors">Términos de Servicio</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
