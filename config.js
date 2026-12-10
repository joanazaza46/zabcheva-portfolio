// ===== EDIT THESE =====
window.SITE = {
  name: "Joanna Zabcheva",
  tagline: "Cinematographer & Visual Artist",
  // Public URL of your R2 bucket, NO trailing slash
  r2Base: "https://pub-ff245f5fe7564345a5b111dc65c82361.r2.dev",
  // Folder inside the bucket that holds all project folders (use "" if none)
  r2Prefix: "projects",
  heroStart: 6,   // seconds into Wild Heart where the looping showreel starts
  heroEnd: 25,    // seconds where it loops back
  about: "Cinematographer and visual artist. Working with moving images, light and atmosphere. Interested in intimate stories, human presence and the poetry of everyday life.",
  email: "joanazaza46@gmail.com",
  instagram: "https://www.instagram.com/sminduh_/",
  vimeo: ""
};
// Builds e.g. https://.../projects/wild-heart/Wild%20Heart.mp4
window.mediaUrl = (folder, file) =>
  [SITE.r2Base, ...(SITE.r2Prefix ? [encodeURIComponent(SITE.r2Prefix)] : []), encodeURIComponent(folder), encodeURIComponent(file)].join("/");
