import https from 'https';

https.get('https://html.duckduckgo.com/html/?q=Salon+Spectrum+Reviews', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    // extract text from html
    const text = data.replace(/<[^>]*>?/gm, ' ');
    console.log(text.substring(0, 2000));
  });
});
