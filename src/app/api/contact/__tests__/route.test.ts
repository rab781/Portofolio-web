/** @jest-environment node */
import { POST } from '../route';

function makeRequest(body: Record<string, unknown>, ip = '10.0.0.1') {
  return new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-forwarded-for': ip,
    },
    body: JSON.stringify(body),
  });
}

describe('POST /api/contact', () => {
  const originalEnv = process.env;
  const originalFetch = global.fetch;

  beforeEach(() => {
    jest.resetAllMocks();
    process.env = { ...originalEnv };
    delete process.env.RESEND_API_KEY;
  });

  afterAll(() => {
    process.env = originalEnv;
    global.fetch = originalFetch;
  });

  it('returns 400 when required fields are missing', async () => {
    const res = await POST(makeRequest({ name: 'Test', email: 'a@b.com' }, '10.0.0.2'));
    expect(res.status).toBe(400);
  });

  it('returns 400 for invalid email', async () => {
    const res = await POST(
      makeRequest(
        { name: 'Test', email: 'invalid-email', subject: 'Hi', message: 'Hello' },
        '10.0.0.3'
      )
    );
    expect(res.status).toBe(400);
  });

  it('silently accepts honeypot spam submissions without calling Resend', async () => {
    global.fetch = jest.fn();
    process.env.RESEND_API_KEY = 'test-key';

    const res = await POST(
      makeRequest(
        {
          name: 'Bot',
          email: 'bot@spam.test',
          subject: 'Spam',
          message: 'Buy stuff',
          website: 'http://spam.example',
        },
        '10.0.0.4'
      )
    );

    expect(res.status).toBe(200);
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('returns 503 when RESEND_API_KEY is not configured', async () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const res = await POST(
      makeRequest(
        {
          name: 'Recruiter',
          email: 'hr@company.com',
          subject: 'Internship',
          message: 'Let us chat.',
        },
        '10.0.0.5'
      )
    );

    expect(res.status).toBe(503);
    warnSpy.mockRestore();
  });

  it('dispatches email via Resend API when configured', async () => {
    process.env.RESEND_API_KEY = 're_test_123';
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => '{"id":"email_123"}',
    } as Response);

    const res = await POST(
      makeRequest(
        {
          name: 'Recruiter',
          email: 'hr@company.com',
          subject: 'AI Intern',
          message: 'Interested in your YOLOv8 work.',
        },
        '10.0.0.6'
      )
    );

    expect(res.status).toBe(200);
    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.resend.com/emails',
      expect.objectContaining({
        method: 'POST',
      })
    );
  });

  it('rate limits by cf-connecting-ip even when x-forwarded-for keeps changing', async () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const send = (forwardedFor: string) =>
      POST(
        new Request('http://localhost/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'cf-connecting-ip': '203.0.113.9',
            'x-forwarded-for': forwardedFor,
          },
          body: JSON.stringify({
            name: 'Bot',
            email: 'bot@spam.test',
            subject: 'Hi',
            message: 'Hello',
          }),
        })
      );

    for (let i = 0; i < 5; i += 1) {
      await send(`198.51.100.${i}`);
    }
    const res = await send('198.51.100.99');

    expect(res.status).toBe(429);
    warnSpy.mockRestore();
  });
});
