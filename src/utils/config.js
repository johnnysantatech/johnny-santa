// ============================================
// JOHNNY SANTA — CONFIGURATION
// Update these values before launch
// ============================================

export const CONFIG = {
  // Token Info
  ticker: '$SINTA',
  name: 'Johnny Santa',
  tagline: 'JOHNNY SANTA IS HERE. $SINTA IS NOT.',
  
  // Solana Mint Address (UPDATE BEFORE LAUNCH)
  mintAddress: 'PASTE_YOUR_MINT_ADDRESS_HERE',
  
  // Official Links (UPDATE BEFORE LAUNCH)
  pumpfunUrl: 'https://pump.fun/token/PASTE_YOUR_TOKEN_ID',
  solscanUrl: 'https://solscan.io/token/PASTE_YOUR_MINT_ADDRESS_HERE',
  
  // Social Links
  xProfileUrl: 'https://x.com/YOUR_HANDLE',
  telegramUrl: null, // Optional: 'https://t.me/your_group'
  discordUrl: null,  // Optional: 'https://discord.gg/your_invite'
  
  // Site
  siteUrl: 'https://johnnysanta.xyz',
  
  // Share Text Templates
  shareText: {
    tweet: 'Just discovered $SINTA — Johnny Santa is here and he\'s NOT messing around 🎅🔥\n\nOfficial Pump.fun:',
    hashtags: '#SINTA #JohnnySanta #Solana',
  }
};

// Helper: Shorten mint address for display
export function shortenAddress(address, chars = 4) {
  if (!address) return '';
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}
