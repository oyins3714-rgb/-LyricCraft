const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' })
    };
  }

  try {
    const { theme, genre, mood, keywords, structure, rhymeScheme, bpm, pov, artistStyle } = JSON.parse(event.body);

    const prompt = `You are a professional songwriter. Generate original song lyrics with these specifications:

Theme/Subject: ${theme}
Genre: ${genre}
Mood: ${mood}
Keywords to include: ${keywords || 'none specified'}
Song Structure: ${structure}
${rhymeScheme ? `Rhyme Scheme: ${rhymeScheme}` : ''}
${bpm ? `Tempo: ${bpm} BPM` : ''}
Point of View: ${pov}
${artistStyle ? `Style Inspiration: ${artistStyle}` : ''}

Requirements:
1. Create original, creative lyrics
2. Follow the specified structure exactly (mark sections like [Verse 1], [Chorus], etc.)
3. Incorporate the theme naturally
4. Match the mood and genre
5. Use the keywords organically if provided
6. Make it singable and rhythmic
7. Keep verses 4-6 lines, chorus 4-6 lines, bridge 4-6 lines

Generate only the lyrics, properly formatted with section labels.`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-5-20250929',
        max_tokens: 2048,
        messages: [{
          role: 'user',
          content: prompt
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const data = await response.json();
    const lyrics = data.content[0].text;

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ lyrics })
    };

  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        error: 'Failed to generate lyrics', 
        details: error.message 
      })
    };
  }
};

module.exports = { handler };