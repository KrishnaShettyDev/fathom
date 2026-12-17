import Image from "next/image";

const platforms = [
  ["chatgpt-color", "ChatGPT"],
  ["claude-color", "Claude"],
  ["gemini-color", "Gemini"],
  ["perplexity-color", "Perplexity"],
  ["copilot-color", "Copilot"],
  ["metaai-color", "Meta AI"],
  ["grok", "Grok"],
  ["deepseek-color", "DeepSeek"],
];

export function SearchPlatforms() {
  return (
    <div className="search-platforms">
      <p className="eyebrow">A changing search landscape</p>
      <ul aria-label="AI search platforms">
        {platforms.map(([icon, name]) => (
          <li key={icon}>
            <Image
              src={`/logos/${icon}.svg`}
              alt={`${name} logo`}
              width={28}
              height={28}
              loading="lazy"
            />
            <span>{name}</span>
          </li>
        ))}
      </ul>
      <p className="platform-note">
        The platforms we research are agreed as part of your scope.
      </p>
    </div>
  );
}

export function SearchProject() {
  return (
    <aside className="search-project" aria-label="SEO and GEO work" data-reveal>
      <p className="eyebrow">SEO & GEO · Selected work</p>
      <div>
        <h3>Northern Quick Chip Auto Glass</h3>
        <p>
          Mobile windshield repair and replacement in London and Southwestern
          Ontario.
        </p>
      </div>
      <a className="text-link" href="https://northernautoglasslondon.ca/">
        Visit the website
      </a>
    </aside>
  );
}
