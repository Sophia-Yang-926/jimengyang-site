const PROJECTS = {
  "intimacy": {
    "year": "2026",
    "title": "A Scale for Intimacy",
    "dates": "March–September 2026",
    "type": "Interactive installation",
    "role": "Individual Project",
    "cover": "assets/p1-narrative/at-the-console.webp?v=8e6d8803480a",
    "preview": "assets/p1-narrative/console-response.mp4?v=6bf47143842c",
    "coverAlt": "A woman adjusts a slider beneath two mechanical hands threaded with red cord.",
    "short": "How do matchmaking algorithms shape the way we judge ourselves?\n\nVisitors rate themselves using four sliders. Their ratings determine whether two mechanical figures clasp hands or turn away.",
    "definition": "An interactive installation exploring how algorithmic matchmaking shapes self-worth and intimate relationships.",
    "intro": "I wanted to understand how the standards promoted on dating apps and social media in China come to feel like our own. Visitors rate themselves on four sliders. My algorithm compares each visitor with a fictional partner, giving more weight to wealth for men and appearance for women. If the algorithm finds a match, two mechanical figures clasp hands and pull the red threads taut. Otherwise, they turn away.",
    "audience": "Young adults navigating dating and family expectations in China.",
    "aim": "I want visitors to ask whose standards they’re using when they wonder if they’re good enough for someone.",
    "secondary": "assets/p1-narrative/thread-tension.jpg",
    "secondaryCaption": "Red threads press into the gloved hands.",
    "note": "How might we use a mechanical installation to reveal the feedback loop in algorithmic matchmaking?",
    "sections": [
      {
        "id": "encounter",
        "title": "Entering the system",
        "copy": "Participants move four physical sliders and hold their ratings steady for five seconds. The system compares their weighted score with that of a fictional candidate and moves the heads and hands in response.",
        "image": "assets/p1-input-polished.webp",
        "caption": "A visitor setting their attributes with physical sliders"
      },
      {
        "id": "decisions",
        "title": "Making judgment tangible",
        "copy": "An anonymous survey, eight interviews and field research informed the installation. I chose self-assessment so participants could feel what it means to turn a life into a score.",
        "image": "assets/p1-hands-polished.webp",
        "caption": "Material tension becomes part of the interaction"
      },
      {
        "id": "making",
        "title": "Building the response",
        "copy": "I tested the lift under tension, rerouted the threads and added slack so the platform could complete its descent.",
        "image": "assets/p1-mechanism-polished.webp",
        "caption": "The head mechanism during physical development"
      }
    ],
    "reflection": "I made the calculation visible so visitors could trace a seemingly objective score back to choices about which traits matter and how much weight each carries. I hope they question those choices and resist judging themselves or others by the same standards.",
    "next": "authorship",
    "tools": [["Blender","blender.svg"],["Arduino","arduino.svg"],["JavaScript","javascript.svg"],["Node.js","nodejs.svg"],["MediaPipe","mediapipe.svg"]],
    "links": [
      {
        "url": "https://youtu.be/vrtlrc0b4iY",
        "label": "Watch project film (1:20)"
      }
    ],
    "film": {
      "id": "vrtlrc0b4iY",
      "time": "1:20",
      "poster": "assets/p1-narrative/at-the-console.webp?v=8e6d8803480a",
      "alt": "A visitor adjusts a slider below two mechanical figures linked by red thread."
    }
  },
  "authorship": {
    "year": "2026–present",
    "title": "Authorship in the Making",
    "dates": "July 2026–present",
    "type": "Painting, custom software and ceramics",
    "role": "Artist, interaction designer and developer",
    "cover": "assets/cases/p3-wall-original.webp",
    "coverAlt": "Original painting of white blossoms crossing a wall-like grid",
    "short": "I built a painting workbench to help artists explore new compositions with AI and recognize their visual language.\n\nI recorded what I kept, changed and rejected, then repainted eight studies on ceramic tiles.",
    "intro": "In this single-artist study, I traced the lines and colors I recognized as my own through digital variations and eight hand-painted tiles. I then tried the method with four other artists.",
    "definition": "I built a painting workbench to explore new compositions with AI. Recording what I kept, changed and rejected made my authorship visible.",
    "aim": "I want artists to find a direction they hadn’t imagined and recognize a visual choice they can make deliberately in their next work.",
    "secondary": "assets/cases/p3-wall-fired.webp",
    "secondaryCaption": "Glaze-fired tile developed from the white-blossom study",
    "note": "How might we help artists explore new directions with AI and use a record of their decisions to recognize their visual language and trace their authorship?",
    "sections": [
      {
        "id": "encounter",
        "title": "Keeping a visual language alive",
        "copy": "I distinguish between vertical exploration, which retains a subject and visual language while developing its composition, and horizontal exploration, which gives a familiar visual relationship a new function. Each adopted study can become the starting point for another branch.",
        "images": [
          {
            "src": "assets/p3-evidence/fruit-01-original.webp",
            "caption": "Original painting"
          },
          {
            "src": "assets/p3-evidence/fruit-02-horizontal.webp",
            "caption": "A new compositional direction"
          },
          {
            "src": "assets/p3-evidence/fruit-03-horizontal-then-vertical.webp",
            "caption": "Further development of that direction"
          }
        ],
        "caption": "One continuous branch, from the original painting through two selected studies"
      },
      {
        "id": "decisions",
        "title": "Making decisions visible",
        "copy": "I compare a proposal with my response and its next revision. The workbench records the part I changed and tests whether the rest stayed intact. I also trained an optional LoRA on my paintings to study which relationships it could carry forward.",
        "image": "assets/cases/p3-reference-035.webp",
        "caption": "The study I chose for the blue leaves, with the reference influence set to 0.35"
      },
      {
        "id": "making",
        "title": "Returning to material",
        "copy": "On clay, I reconsider the spacing of each mark, the edge of the composition and the colors I can mix. Comparing the painted and fired surfaces shows which relationships survived another change of medium.",
        "images": [
          {
            "src": "assets/p3-evidence/glaze-fired-IMG_9139.webp",
            "caption": "Glaze-fired ceramic study"
          },
          {
            "src": "assets/p3-evidence/glaze-fired-IMG_9148.webp",
            "caption": "Glaze-fired ceramic study"
          }
        ],
        "caption": "Two recent fired studies, shown as individual works"
      }
    ],
    "reflection": "A variation can take me far from my subject and still reveal how I paint. My decisions about what to develop, discard and redraw show how I made the work my own.",
    "links": [
      {
        "url": "https://github.com/Sophia-Yang-926/authorship-in-the-making#readme",
        "label": "Code and studies on GitHub"
      }
    ],
    "next": "not-mine",
    "tools": [
      [
        "Gemini",
        "gemini.png"
      ],
      [
        "Stable Diffusion",
        "stability.webp"
      ],
      [
        "ComfyUI",
        "comfyui.svg"
      ],
      [
        "Python",
        "python.png"
      ],
      [
        "TypeScript",
        "typescript.png"
      ],
      [
        "Paint",
        "paint.svg"
      ],
      [
        "Clay and underglaze",
        "clay.svg"
      ]
    ],
    "audience": "Artists exploring their own work with AI and designers of creative tools.",
  },
  "not-mine": {
    "year": "2026",
    "title": "NOT MINE",
    "dates": "May–October 2026",
    "type": "Interactive storytelling installation",
    "role": "Individual project",
    "cover": "assets/not-mine/cover-protagonists.svg?v=d575082f69ef",
    "preview": "assets/not-mine/subway-preview.mp4?v=0e48ed06bb5f",
    "coverAlt": "The four illustrated protagonists frame a photograph of a player holding the paper mouth against the projected subway scene.",
    "short": "Four projected stories explore different ways to respond to sexual harassment.\n\nAt each pause, players move or flip paper props to set a boundary, ask for help, or step in for someone else.",
    "intro": "There’s no single right way to respond to sexual harassment. It can happen at home or in public, with a friend or a stranger. Across four projected stories, players move paper props to speak up, create distance or step in safely as a bystander. Freezing is natural, too. The final story explores self-care and puts the blame back on the person who crossed the boundary.",
    "aim": "I want girls to feel able to set boundaries and ask for help, and those around them to recognize when to offer support.",
    "audience": "Girls and young women, alongside their peers and caregivers.",
    "secondary": "assets/p2-props.webp",
    "secondaryCaption": "Illustrated props connect physical actions with narrative choices",
    "note": "How can a child show that someone is too close before she has the words to say so?",
    "sections": [
      {
        "id": "encounter",
        "title": "A two-sided prop",
        "copy": "Moving the X interrupts the monster. Turning it over reveals a bandage.",
        "image": "assets/not-mine/flip.webp",
        "caption": "The reverse of the paper X in After the Rain.",
        "small": true
      },
      {
        "id": "decisions",
        "title": "On the Subway",
        "copy": "A rider looks at her phone as the protagonist asks a man to stop touching her.",
        "image": "assets/cases/p2-evidence-subway.webp",
        "caption": "The subway scene with the mouth prop in its starting position."
      },
      {
        "id": "making",
        "title": "A moment on the subway",
        "copy": "Whether players place the paper mouth on the protagonist or on the man beside her, she tells him to stop.",
        "video": "assets/p2-speaking-animation.mp4",
        "poster": "assets/p2-game-scene.webp",
        "caption": "Animation excerpt from the subway scene"
      }
    ],
    "reflection": "When I think back to that subway ride, I remember the relief I felt when a stranger took my discomfort seriously. I wanted players to recognize moments like that from either side of the encounter.",
    "links": [
      {
        "url": "https://editor.p5js.org/Sophia-Yang-926/full/_sWkkWtyg",
        "label": "Play the game (camera and props required)"
      },
      {
        "url": "https://youtu.be/4JVBSQnNw_U",
        "label": "Watch the film (2:13)"
      },
      {
        "url": "https://editor.p5js.org/Sophia-Yang-926/sketches/_sWkkWtyg",
        "label": "Full p5.js code"
      }
    ],
    "next": "intimacy",
    "tools": [
      ["After Effects", "after-effects.svg"],
      ["Illustrator", "illustrator.svg"],
      ["p5.js", "p5js.svg"],
      ["Teachable Machine", "teachable-machine-icon.png"]
    ],
    "film": {
      "id": "4JVBSQnNw_U",
      "poster": "assets/not-mine/cover-board.webp",
      "alt": "A player moves a paper prop in front of the projected subway scene.",
      "time": "2:13"
    }
  }
};
