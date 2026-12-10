window.SITE = {
  name: "Joanna Zabcheva",
  tagline: "Cinematographer & Visual Artist",
  r2Base: "https://pub-ff245f5fe7564345a5b111dc65c82361.r2.dev",
  heroStart: 6,
  heroEnd: 25,
  about: "Cinematographer and visual artist. Working with moving images, light and atmosphere. Interested in intimate stories, human presence and the poetry of everyday life.",
  email: "joanazaza46@gmail.com",
  instagram: "https://www.instagram.com/sminduh_/",
  vimeo: ""
};
window.mediaUrl = (folder, file) =>
  SITE.r2Base + "/" + [folder, file].map(encodeURIComponent).join("/");
