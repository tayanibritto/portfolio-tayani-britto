import { Resend } from 'resend';
import { contactSchema } from '@/schemas/contactSchema';
import { z } from 'zod';

function escapeHTML(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[char];
  });
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const validationResult = contactSchema.safeParse(body);

    if (!validationResult.success) {
      return Response.json(
        { success: false, errors: z.flattenError(validationResult.error) },
        { status: 400 }
      );
    }

    const { name, email, message, website } = validationResult.data;

    if (website) {
      return Response.json({ success: true }, { status: 200 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('RESEND_API_KEY não configurada.');
      return Response.json({ success: false }, { status: 500 });
    }

    const resend = new Resend(apiKey);
    const safeName = escapeHTML(name);
    const safeEmail = escapeHTML(email);
    const safeMessage = escapeHTML(message).replace(/\r?\n/g, '<br />');

    const { error } = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to: 'mad.britto@gmail.com',
      subject: `Novo contato de ${name}`,
      html: `
                <h2>Novo contato pelo portfólio</h2>
                
                <p><strong>Nome:</strong> ${safeName}</p>

                <p><strong>E-mail:</strong> ${safeEmail}</p>

                <p><strong>Mensagem:</strong></p>

                <p>${safeMessage}</p>
            `,
    });

    if (error) {
      console.error('Erro ao enviar e-mail: ', error);
      return Response.json({ success: false }, { status: 502 });
    }

    return Response.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Erro inesperado na rota de contato: ', error);
    return Response.json({ success: false }, { status: 500 });
  }
}
