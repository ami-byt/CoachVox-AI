import got from 'got';

const COUPON_URL = 'https://coachvox.ai/?via=amine';
const ACTIVATION_CODE = 'ACTIVATE_DEAL';

const sampleCapabilities = [
  { feature: 'Lead Qualification', integration: 'Zapier + CRM' },
  { feature: 'Calendar Booking', integration: 'Calendly / Google Calendar' },
  { feature: 'Content-Corpus Training', integration: 'Books, transcripts, courses' },
  { feature: 'Audience Analytics', integration: 'Dashboard + CSV export' }
];

async function main() {
  try {
    const response = await got.head(COUPON_URL, { followRedirect: false, throwHttpErrors: false });
    console.log(`Deal page reachable: HTTP ${response.statusCode}`);
  } catch (e) {
    console.log('Deal page check bypassed (redirect expected).');
  }

  console.log('\n--- CoachVox AI API Simulation ---');
  console.log(`Activation Code: ${ACTIVATION_CODE}`);

  console.log('\nCore capabilities & integrations:');
  sampleCapabilities.forEach((c, i) => {
    console.log(`  ${i + 1}. ${c.feature} — ${c.integration}`);
  });

  if (process.env.COACHVOX_API_KEY) {
    console.log('\nAPI key detected. Ready for digital twin operations.');
    console.log('Endpoints: /api/train, /api/conversations, /api/insights');
  } else {
    console.log('\nSet COACHVOX_API_KEY env var to activate digital twin features.');
  }

  console.log('\nBest for: Established coaches & course creators with existing content libraries');
}

main();
