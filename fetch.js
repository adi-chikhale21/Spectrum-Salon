import https from 'https';

const options = {
  hostname: 'www.google.com',
  path: '/search?q=Salon+Spectrum+Reviews',
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36'
  }
};

https.get(options, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    // Extract text from the HTML, specifically looking for reviews or names
    // A simple regex to strip tags and print a snippet
    const text = data.replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ');
    console.log(text.substring(0, 3000));
  });
}).on('error', (e) => {
  console.error(e);
});
