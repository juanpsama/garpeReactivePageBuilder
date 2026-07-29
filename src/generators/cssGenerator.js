export function generateCSS(config) {
  const { theme } = config

  return `/* Generated Theme */
:root {
  --primary: ${theme.primary};
  --secondary: ${theme.secondary};
  --background: ${theme.background};
  --text: ${theme.text};
  --font: "${theme.font || 'Inter'}";
  --radius: ${theme.radius}px;
  --spacing: ${theme.spacing}px;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: var(--font);
  color: var(--text);
  background: var(--background);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  width: 100%;
}

img {
  max-width: 100%;
  height: auto;
}

@media (max-width: 768px) {
  .container {
    padding: 0 16px;
  }
}
`
}
