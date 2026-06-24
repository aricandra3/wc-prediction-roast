export async function GET() {
  return Response.json({
    hasAccountId: !!process.env.MEMWAL_ACCOUNT_ID,
    hasDelegateKey: !!process.env.MEMWAL_DELEGATE_KEY,
    hasOpenRouter: !!process.env.OPENROUTER_API_KEY,
    accountIdLen: process.env.MEMWAL_ACCOUNT_ID?.length ?? 0,
    delegateKeyLen: process.env.MEMWAL_DELEGATE_KEY?.length ?? 0,
  });
}
