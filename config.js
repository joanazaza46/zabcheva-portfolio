// ===== EDIT THESE =====
window.SITE = {
  name: "YOUR NAME",                       // shown in header + hero
  tagline: "Cinematographer & Director",
  // Public URL of your R2 bucket (r2.dev URL or custom domain), NO trailing slash
  r2Base: "https://pub-XXXXXXXX.r2.dev",
  heroStart: 5,   // seconds into Wild Heart where the looping showreel starts
  heroEnd: 25,    // seconds where it loops back
  about: "Write 2–3 sentences about yourself here: where you're based, what you shoot, what draws you to the image.",
  email: "you@example.com",
  instagram: "https://instagram.com/yourhandle",
  vimeo: ""
};
window.mediaUrl = (folder, file) =>
  SITE.r2Base + "/" + [folder, file].map(encodeURIComponent).join("/");
