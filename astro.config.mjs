import { defineConfig } from 'astro/config';
import { rehypeFields } from './src/rehype-fields.mjs';
import { rehypeExternalLinks } from './src/rehype-external-links.mjs';

export default defineConfig({
  site: 'https://waynekimdesigns.com',
  // Old Framer URLs (linked from the resume) keep working.
  redirects: { '/work/cloffice-desk': '/play/cloffice-desk/', '/preview/turtle-buoy': '/work/turtle-buoy/', '/for/games': '/for/mattel/', '/for/games/archive': '/for/mattel/archive/', '/disco': '/play/disco-never-died/#try-it', '/work/mirrored-canvas': '/play/mirrored-canvas/', '/work/disco-never-died': '/play/disco-never-died/', '/work/larvae-lagoon': '/play/larvae-lagoon/', '/work/a-serious-fan': '/play/a-serious-fan/', '/experiments': '/play/', '/experiments/tamer-kebap': '/play/tamer-kebap/', '/living-fm': '/work/living-fm/', '/glorify-groups': '/work/glorify-groups/', '/room_tone': '/work/room-tone/', '/tamerkebab': '/play/tamer-kebap/', '/linee': '/work/linee/', '/mirrored_canvas': '/play/mirrored-canvas/', '/lume': '/work/lume/', '/larvae-lagoon': '/play/larvae-lagoon/', '/disciplifan': '/play/a-serious-fan/', '/experiments/a-serious-fan': '/play/a-serious-fan/', '/workshop_facilitation': '/work/facilitation/', '/how-i-can-help': '/collaborate/', '/play/ever-yours': '/play/dear-theo/', '/play/ever-yours-live': '/play/dear-theo-live/' },
  markdown: { rehypePlugins: [rehypeFields, rehypeExternalLinks], shikiConfig: { theme: 'github-light' } },
});
