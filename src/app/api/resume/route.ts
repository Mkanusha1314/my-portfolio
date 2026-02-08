import { generatePDF } from '@/lib/pdf-generator';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const pdfBuffer = await generatePDF();

        return new NextResponse(pdfBuffer, {
            headers: {
                'Content-Type': 'application/pdf',
                'Content-Disposition': 'attachment; filename="Anusha_HM_Resume.pdf"',
            },
        });
    } catch (error) {
        console.error('PDF Generation Error:', error);
        return new NextResponse('Error generating PDF', { status: 500 });
    }
}
