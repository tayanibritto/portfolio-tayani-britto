/** @jest-environment node */
import { POST } from '@/app/api/contact/route';
import { Resend } from 'resend';

jest.mock('resend', () => ({
  Resend: jest.fn(),
}));

const sendMock = jest.fn();
const mockedResend = Resend as jest.Mock;
const validBody = {
  name: 'Ana Banana',
  email: 'ana@banana.com',
  message: 'Esta é uma mensagem para teste válido com mais de 20 caracteres.',
};

function post(body: unknown) {
  return POST(
    new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
  );
}

describe('POST /api/contact', () => {
  const originalKey = process.env.RESEND_API_KEY;

  beforeEach(() => {
    jest.clearAllMocks();
    process.env.RESEND_API_KEY = 're_test_only';
    mockedResend.mockImplementation(() => ({ emails: { send: sendMock } }));
    sendMock.mockResolvedValue({ data: { id: 'email_123 ' }, error: null });
  });

  afterAll(() => {
    if (originalKey == undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = originalKey;
  });

  it('envia e retorna sucesso quando o Resend confirma', async () => {
    const response = await post(validBody);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true });
    expect(sendMock).toHaveBeenCalledTimes(1);
  });

  it('retorna 502 quando o Resend devolver error', async () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    sendMock.mockResolvedValue({ data: null, error: { message: 'Rejected' } });
    const response = await post(validBody);
    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ success: false });
    spy.mockRestore();
  });

  it('retorna 400 e não envia dados inválidos', async () => {
    const response = await post({ name: 'A', email: 'qqcoisa', message: 'abc' });
    expect(response.status).toBe(400);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('não envia e-mail quando o honeypot é preenchido', async () => {
    const response = await post({ ...validBody, website: 'spam.exemplo.com' });
    expect(response.status).toBe(200);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('escape de HTML malicioso na mensagem', async () => {
    await post({ ...validBody, message: '<script>alert("teste")</script> Mensagem válida. ' });
    const payload = sendMock.mock.calls[0][0];
    expect(payload.html).toContain('&lt;script&gt;');
    expect(payload.html).not.toContain('<script>');
  });

  it('retorna 500 sem chave e não envia e-mail', async () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    delete process.env.RESEND_API_KEY;
    const response = await post(validBody);
    expect(response.status).toBe(500);
    expect(sendMock).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
