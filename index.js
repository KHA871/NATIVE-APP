require('dotenv').config();
const Anthropic = require('@anthropic-ai/sdk');

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

async function main() {
  console.log('Native App Platform - Powered by Claude AI');
  console.log('==========================================\n');

  try {
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: 'Hello Claude! Help me create a native app platform. What are the key features I should consider?',
        },
      ],
    });

    console.log('Claude Response:');
    console.log(message.content[0].text);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

main();
