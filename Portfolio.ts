// Edit this file directly or use the visual editor at /admin.
// mediaType: "image" (default), "youtube", "video", "audio" or "instagram".
// For Instagram, paste a public post or reel URL in mediaUrl.
export type Category = "Creations" | "Blog";

export interface SiteSettings {
  name: string;
  tagline: string;
  bio: string;
  linkedin: string;
  instagram: string;
}

export interface Item {
  id: string;
  title: string;
  category: Category;
  label: string;
  thumbnail: string;
  date?: string;
  mediaType?: "image" | "youtube" | "video" | "audio" | "instagram";
  mediaUrl?: string;
  body: string;
  link?: { label: string; url: string };
}

export const site: SiteSettings = {
  "name": "Loles Marston",
  "tagline": "Turning bold visuals, AI experiments, and sharp marketing instincts into creative drops.",
  "bio": "Personal space for AI creations, visual and audio experiments, and casual blog notes.",
  "linkedin": "https://www.linkedin.com/in/lolesmarston",
  "instagram": "https://www.instagram.com/l0lesmarst0n/"
};

export const items: Item[] = [
  {
    "id": "red-dog",
    "title": "Red Dog",
    "category": "Creations",
    "label": "Instagram",
    "thumbnail": "https://www.instagram.com/p/CSpYwYON9fH/media/?size=l",
    "mediaType": "instagram",
    "mediaUrl": "https://www.instagram.com/p/CSpYwYON9fH/",
    "body": "Red Dog | #drawing #drawingdigital #drawingdogs",
    "link": {
      "label": "View on Instagram",
      "url": "https://www.instagram.com/p/CSpYwYON9fH/"
    }
  },
  {
    "id": "neon-dreamscapes",
    "title": "Neon Dreamscapes",
    "category": "Creations",
    "label": "AI Visual",
    "thumbnail": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=75",
    "body": "A series of abstract AI-generated landscapes exploring color, light and soft gradients. Each piece started from a one-line prompt and was refined over a handful of iterations."
  },
  {
    "id": "motion-study-01",
    "title": "Motion Study 01",
    "category": "Creations",
    "label": "Video",
    "thumbnail": "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1200&q=75",
    "mediaType": "youtube",
    "mediaUrl": "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    "body": "A short motion experiment combining generated stills with simple camera moves. Placeholder video — swap the URL for your own.",
    "link": {
      "label": "Watch on YouTube",
      "url": "https://www.youtube.com/watch?v=aqz-KE-bpKQ"
    }
  },
  {
    "id": "ambient-loop",
    "title": "Ambient Loop No. 3",
    "category": "Creations",
    "label": "Audio",
    "thumbnail": "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=75",
    "mediaType": "audio",
    "mediaUrl": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    "body": "A calm, looping ambient sketch built from AI-assisted textures and a few hand-played notes. Placeholder track."
  },
  {
    "id": "portrait-series",
    "title": "Synthetic Portraits",
    "category": "Creations",
    "label": "AI Visual",
    "thumbnail": "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=75",
    "body": "Portrait studies generated with diffusion models, focusing on soft lighting and editorial framing."
  },
  {
    "id": "simple-ideas",
    "title": "Big ideas are usually simple",
    "category": "Blog",
    "label": "Note",
    "date": "Dec 2026",
    "thumbnail": "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=75",
    "body": "Most of the ideas I come back to are the simplest ones. A single prompt, a single color, a single question.\n\nThis space is my attempt to keep things that way: a small archive, no noise, just experiments and notes."
  },
  {
    "id": "simple-archive",
    "title": "Building a simple archive",
    "category": "Blog",
    "label": "Essay",
    "date": "Nov 2026",
    "thumbnail": "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1200&q=75",
    "body": "Why I keep my creative work in a plain list of items instead of a heavy platform. Images and media live where they already are — YouTube, audio hosts, image links — and this page simply points to them."
  }
];
