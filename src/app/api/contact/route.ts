import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, message } = body;

        // Validación básica
        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'Faltan campos por completar' },
                { status: 400 }
            );
        }

        // Aquí iría la integración real con Resend, Nodemailer, SendGrid, etc.
        // Simulamos un retraso de procesamiento para dar feedback al usuario
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // Retornamos éxito simulado
        return NextResponse.json(
            { message: 'Mensaje enviado correctamente' },
            { status: 200 }
        );
    } catch (error) {
        return NextResponse.json(
            { error: 'Error procesando la solicitud' },
            { status: 500 }
        );
    }
}
