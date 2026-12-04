/*
  ───────────────────────────────────────────────────────────────
  YOUR PORTFOLIO LIST  —  this is the only file you need to edit
  ───────────────────────────────────────────────────────────────

  Each project is one block between { and }.
  The order here is the order on the page.

  client  – the name shown on the card ("Personal project" is fine)
  title   – the project name
  role    – one or two lines about what you did (shown when the video opens)
  tags    – your roles, shown as small labels on the card. Use these words
            so the cards stay consistent:
              Director · Creative direction · Pre-production ·
              Project management · Scriptwriting · Filming · Sound ·
              Editing · Animation · Illustration · Voiceover · Screen recording
            (Pre-production = brainstorm, idea, script, storyboard, planning)
  videos  – one or more links. Paste them exactly as you copy them from
            Google Drive, YouTube or Instagram. The site turns them into a
            player and picks the cover picture by itself.
            Add  label: "..."  when there is more than one video.
            Add  ratio: "9:16"  (or "4:5", "1:1"…) when the video is not
            the usual wide 16:9, so the player takes the video's exact
            shape with no black bars.
  still   – optional: your own cover picture, e.g. "assets/stills/ikea.jpg".
            Leave it out to use the video's own picture.
  image   – for an illustration instead of a video: the picture, e.g.
            "assets/stills/my-drawing.jpg", plus  ratio: "4:5"  (its shape).
            Leave out  videos  for these.
  preview – optional: a short silent clip that plays on the card when
            someone points at it (or scrolls to it on a phone),
            e.g. "assets/previews/pergami.mp4". Keep the still as well:
            it shows before the clip loads.

  Tip: keep the commas and quote marks exactly as they are.
*/

window.WORK = [
  {
    client: "Pergamon",
    title: "Human Driven brand film",
    still: "assets/stills/pergamon-human-driven.jpg",
    role: "Project manager and director. I led pre-production and the idea, directed the shoot, brought in the producers, crew and editors, and guided the edit through revisions.",
    tags: ["Director", "Pre-production", "Project management"],
    videos: [{ url: "https://drive.google.com/file/d/1Ayja5-D88YeA_VVNEYx3ooBwOItymprQ/view?usp=sharing" }]
  },
  {
    client: "Prokope Akademy",
    title: "YouTube workshop films",
    role: "I prepared everything from pre-production to post: the idea, script, flow and shooting board. I filmed, recorded the sound and did all the editing.",
    tags: ["Pre-production", "Filming", "Sound", "Editing"],
    videos: [{ url: "https://www.youtube.com/watch?v=QnlwHylnptk" }]
  },
  {
    client: "Alignia",
    title: "AI training workshop, event and testimonial video",
    still: "assets/stills/alignia.jpg",
    role: "I ran the project from brainstorm to delivery: the creative plan, finding and briefing the crew who filmed the workshop, the edit and all the client follow-up.",
    tags: ["Creative direction", "Pre-production", "Project management", "Editing"],
    videos: [{ url: "https://drive.google.com/file/d/167yhB_qw0KgMATBZx5lITRPffaeeWOK9/view?usp=sharing" }]
  },
  {
    client: "Prokope Akademy",
    title: "Make Your Journey Matter, brand animation",
    role: "I did the brainstorming and creative direction, animated the whole film and edited it.",
    tags: ["Creative direction", "Animation", "Editing"],
    still: "assets/stills/prokope-brand.jpg",
    videos: [{ url: "https://drive.google.com/file/d/1x2k6KfYRO2LqS1kfARIMPMCLiPAGoXcw/view?usp=sharing", ratio: "4:5" }]
  },
  {
    client: "Tap-Map",
    title: "Explainer animation",
    still: "assets/stills/tap-map.jpg",
    role: "I did the brainstorming and creative direction, animated the whole film and edited it.",
    tags: ["Creative direction", "Animation", "Editing"],
    videos: [{ url: "https://drive.google.com/file/d/1JoowOuRQU64CxA9E301jI8nbdG66mFP8/view?usp=sharing" }]
  },
  {
    client: "Pergamon",
    title: "Impala case study",
    still: "assets/stills/pergamon-impala.jpg",
    role: "Director. I wrote the script and idea, ran pre-production, coordinated the film crew, and edited the final video myself.",
    tags: ["Director", "Pre-production", "Project management", "Editing"],
    videos: [{ url: "https://drive.google.com/file/d/18mfLx02YJk7QjAQLNFoeVot5rZLGN-Dk/view?usp=sharing" }]
  },
  {
    client: "Pergamon",
    title: "Product videos",
    still: "assets/stills/pergamon-product.jpg",
    role: "I managed the project, the brainstorm, the brief and the creative, and worked closely with the animator.",
    tags: ["Project management", "Creative direction"],
    videos: [
      { label: "Product video", url: "https://drive.google.com/file/d/1TX6JFcpjpSCNd_Z7rZzpyOAmaIj-2R2P/view?usp=sharing" },
      { label: "AI Scan & Chat", url: "https://drive.google.com/file/d/1T991KIzT0l4yM9eTMJNPygDiKGP3l683/view?usp=sharing" }
    ]
  },
  {
    client: "KLF",
    title: "Project Thrive",
    role: "I did the brainstorming and creative direction, animated the whole video and edited it.",
    tags: ["Creative direction", "Animation", "Editing"],
    still: "assets/stills/klf.jpg",
    videos: [{ url: "https://drive.google.com/file/d/1wVrDby1Oc_LcmAv0eyxPTi0E-mxYtZD_/view?usp=sharing", ratio: "9:16" }]
  },
  {
    client: "Pergamon",
    title: "Podcast-style social video series",
    still: "assets/stills/pergamon-podcast.jpg",
    role: "I brainstormed the ideas, ran pre-production, filmed and directed the series, and did all the editing.",
    tags: ["Director", "Pre-production", "Filming", "Editing"],
    videos: [{ url: "https://drive.google.com/file/d/1imBmZbBrHGCXN7c61X9X7h77Abr3J-Ln/view?usp=sharing" }]
  },
  {
    client: "Pergamon",
    title: "Pergami tutorial video",
    still: "assets/stills/pergami.jpg",
    role: "A one-person production: I did the screen recording, script, editing and voiceover.",
    tags: ["Scriptwriting", "Screen recording", "Editing", "Voiceover"],
    videos: [{ url: "https://drive.google.com/file/d/1stbwmPX4MlS63b17YXPeQGSjz4wE7BV4/view?usp=sharing" }]
  },
  {
    client: "Personal project",
    title: "Doodle reel for an IKEA HK ice cream launch",
    still: "assets/stills/ikea.jpg",
    role: "A self-initiated social media piece: doodle animation on top of the launch, made for Instagram.",
    tags: ["Creative direction", "Animation"],
    videos: [{ url: "https://www.instagram.com/reel/C6u6jWvxy8t/", ratio: "1:1" }]
  },
  {
    client: "Personal project",
    title: "Animated book note on Logan Ury",
    still: "assets/stills/logan-ury.jpg",
    role: "An experiment in creative visual notes for social media, inspired by author Logan Ury.",
    tags: ["Creative direction", "Illustration", "Animation"],
    videos: [{ url: "https://www.instagram.com/reel/C22eFXPxNru/", ratio: "1:1" }]
  },
  {
    client: "Personal project",
    title: "Shavasana, illustration",
    role: "A personal illustration.",
    tags: ["Illustration"],
    image: "assets/stills/shavasana.jpg",
    ratio: "1349:1687"
  },
  {
    client: "Personal project",
    title: "Evanescent Dreams, illustration",
    role: "A personal illustration.",
    tags: ["Illustration"],
    image: "assets/stills/evanescent-dreams.jpg",
    ratio: "1:1"
  }
];
