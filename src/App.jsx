const generateLyrics = async () => {
  if (!theme) {
    alert('Please enter a theme for your song');
    return;
  }

  setIsGenerating(true);
  
  try {
    const response = await fetch('/.netlify/functions/generate-lyrics', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        theme,
        genre,
        mood,
        keywords,
        structure,
        rhymeScheme,
        bpm,
        pov,
        artistStyle
      })
    });

    const data = await response.json();
    setGeneratedLyrics(data.lyrics);
  } catch (error) {
    console.error('Error generating lyrics:', error);
    alert('Failed to generate lyrics. Please try again.');
  } finally {
    setIsGenerating(false);
  }
};