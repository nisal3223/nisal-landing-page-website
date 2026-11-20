export function getVimeoEmbedUrl(value: string): string | null {
  try {
    const url = new URL(value);
    if (!["http:", "https:"].includes(url.protocol)) return null;
    if (!["vimeo.com", "www.vimeo.com", "player.vimeo.com"].includes(url.hostname)) return null;
    const match = url.pathname.match(/^\/(?:video\/)?(\d+)(?:\/([a-zA-Z0-9]+))?\/?$/);
    if (!match) return null;
    const hash = url.searchParams.get("h") || match[2];
    if (hash && !/^[a-zA-Z0-9]+$/.test(hash)) return null;
    const embed = new URL(`https://player.vimeo.com/video/${match[1]}`);
    if (hash) embed.searchParams.set("h", hash);
    embed.searchParams.set("autoplay", "0");
    embed.searchParams.set("dnt", "1");
    return embed.toString();
  } catch {
    return null;
  }
}
