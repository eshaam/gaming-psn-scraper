import { Actor } from 'apify';
import {
  exchangeNpssoForAccessCode,
  exchangeAccessCodeForAuthTokens,
  getUserTitles,
  makeUniversalSearch,
  getUserTrophyProfileSummary
} from 'psn-api';

await Actor.init();

try {
  // 1. INPUTS
  const input = await Actor.getInput();
  const { npsso, username } = input;

  if (!npsso || !username) throw new Error('❌ Missing npsso or username.');

  // 2. AUTH
  console.log('🔑 Authenticating...');
  const accessCode = await exchangeNpssoForAccessCode(npsso);
  const authorization = await exchangeAccessCodeForAuthTokens(accessCode);

  // 3. GET ID
  console.log(`🔍 Finding ID for ${username}...`);
  const searchResponse = await makeUniversalSearch(authorization, username, "SocialAllAccounts");
  const targetAccountId = searchResponse.domainResponses[0]?.results[0]?.socialMetadata?.accountId
    || searchResponse.domainResponses[0]?.results[0]?.id;

  if (!targetAccountId) throw new Error("User not found.");

  // 4. GET USER SUMMARY (Level, etc.)
  // We fetch this once, but we will stamp it onto every game row
  const profile = await getUserTrophyProfileSummary(authorization, targetAccountId);
  const userLevel = profile.trophyLevel;
  const userTotalTrophies = profile.earnedTrophies.bronze + profile.earnedTrophies.silver + profile.earnedTrophies.gold + profile.earnedTrophies.platinum;

  // 5. GET GAMES
  console.log(`🎮 Fetching game list...`);
  const gamesResponse = await getUserTitles(authorization, targetAccountId);
  const games = gamesResponse.trophyTitles;

  console.log(`Processing ${games.length} games for table view...`);

  // 6. TRANSFORM DATA FOR TABLE
  const tableData = games.map(game => {
    return {
      // --- User Columns (Repeated for easy filtering) ---
      "User Name": username,
      "User Level": userLevel,
      "User Total Trophies": userTotalTrophies,

      // --- Game Columns ---
      "Game Title": game.trophyTitleName,
      "Platform": game.trophyTitlePlatform, // e.g., PS5, PS4
      "Progress %": game.progress,

      // --- Trophy Breakdown ---
      "Earned Total": game.earnedTrophies.bronze + game.earnedTrophies.silver + game.earnedTrophies.gold + game.earnedTrophies.platinum,
      "Platinums": game.earnedTrophies.platinum,
      "Golds": game.earnedTrophies.gold,
      "Silvers": game.earnedTrophies.silver,
      "Bronzes": game.earnedTrophies.bronze,

      // --- Dates ---
      "Last Updated": game.lastUpdatedDateTime
    };
  });

  // 7. PUSH TO APIFY (All at once for speed)
  await Actor.pushData(tableData);
  console.log(`✅ Success! Added ${tableData.length} rows to the dataset.`);

} catch (error) {
  console.error('❌ Error:', error.message);
  await Actor.fail(error.message);
}

await Actor.exit();