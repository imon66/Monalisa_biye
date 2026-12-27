/** srcset for a photo that has a 720px-wide `small` copy. */
export const srcSetOf = (p) => (p.small ? `${p.small} 720w, ${p.src} ${p.w}w` : undefined);
