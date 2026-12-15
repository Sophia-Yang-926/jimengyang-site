const PROJECTS = {
  "intimacy": {
    "number": "01",
    "title": "A Scale for Intimacy",
    "dates": "March–September 2026",
    "type": "Interactive installation",
    "role": "Individual Project",
    "cover": "assets/p1-narrative/1-3.jpg",
    "coverAlt": "Two mechanical figures connected by red threads",
    "short": "Four sliders ask you to rate yourself as a potential partner. A matchmaking algorithm turns those ratings into a gesture between two mechanical figures.",
    "definition": "An interactive installation exploring how algorithmic matchmaking shapes self-worth and intimate relationships",
    "intro": "I turn the practice of rating people by income, appearance and family resources into an interactive installation. Participants rate themselves on four scales using physical sliders, and a programmed matching system evaluates a match with a fictional candidate. Arduino-controlled mechanisms respond to the result. A successful match turns the heads towards each other, brings the hands together and tightens the red threads. If the match fails, the heads turn away and the hands remain apart.",
    "audience": "Users of matchmaking platforms, audiences of dating livestreams, and people affected by the social pressures surrounding partner selection.",
    "aim": "I hope participants will question the standards they absorb and how these shape their sense of self and expectations of intimate relationships over time.",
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
    "next": "not-mine",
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
      "poster": "assets/p1-hands-polished.webp",
      "alt": "The installation pulls red threads tight across two clasped hands."
    },
    "source": {
      "url": "https://drive.google.com/file/d/13kbOHrBe23Ii47FUrFP7k6ad4upLHR_u/view?usp=drivesdk",
      "download": "assets/a-scale-for-intimacy-source.zip",
      "label": "Read the code reference"
    }
  },
  "not-mine": {
    "number": "02",
    "title": "NOT MINE",
    "dates": "May–October 2026",
    "type": "Interactive storytelling installation",
    "role": "Individual project",
    "cover": "assets/not-mine/cover-protagonists.svg?v=d2a1cdc21a8f",
    "coverAlt": "The four illustrated protagonists frame a photograph of a player holding the paper mouth against the projected subway scene.",
    "short": "In four projected stories about sexual harassment, players move paper props to explore how to set a boundary, support someone else and care for themselves afterward.",
    "intro": "Players move, place and flip paper props to shape four stories about sexual harassment and its aftermath. A camera and a machine learning model connect each move to the projected characters’ gestures, expressions and dialogue.",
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
    "reflection": "Across 10 playtests, people recognized situations from their own lives. Watching a player move the paper mouth, I thought about how much harder it can be to say “no” in the moment.",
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
    "next": "authorship",
    "tools": [
      ["After Effects", "after-effects.svg"],
      ["Illustrator", "illustrator.svg"],
      ["p5.js", "p5js.svg"],
      ["Teachable Machine", "teachable-machine-icon.png"]
    ],
    "film": {
      "id": "4JVBSQnNw_U",
      "time": "2:13",
      "poster": "assets/not-mine/cover-protagonists.svg?v=d2a1cdc21a8f",
      "alt": "The four illustrated protagonists frame a photograph of a player holding the paper mouth against the projected subway scene."
    }
  },
  "authorship": {
    "number": "03",
    "title": "Authorship in the Making",
    "dates": "July 2026–present",
    "type": "Human–AI co-creation",
    "role": "Painting, workbench design, model tests and ceramics",
    "cover": "assets/cases/p3-wall-original.webp",
    "coverAlt": "Original painting of white blossoms crossing a wall-like grid",
    "short": "A cluster of white blossoms travels from a painting through AI-generated variations to a fired tile. I trace which decisions survive each change of medium.",
    "intro": "In one study, white blossoms became marks joining two bands of color. I kept the connection and painted it again on clay. To understand how I made that choice, I began tracing what each tool changed and what I changed myself.",
    "definition": "A painting and ceramics project tracing how artists make decisions with AI.",
    "aim": "I built a workbench to compare possibilities, record why I keep or reject them and follow those choices into the next version.",
    "secondary": "assets/cases/p3-wall-fired.webp",
    "secondaryCaption": "Glaze-fired tile developed from the white-blossom study",
    "note": "When a model or a material takes a painting in an unexpected direction, which decisions still feel like mine?",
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
        "copy": "My Workbench submits a source proposal, a Gemini revision and an edit mask to ComfyUI, then saves the composite for review. Alongside this local-revision workflow, I compared a personal LoRA and image-reference weights under controlled conditions.",
        "image": "assets/cases/p3-reference-035.webp",
        "caption": "Reference-guided study at IP-Adapter weight 0.35"
      },
      {
        "id": "making",
        "title": "Returning to material",
        "copy": "Repainting on clay introduces decisions that an image cannot settle: how a brush meets the surface, how color changes through firing and when to stop working. The ceramics continue the inquiry through material, with recently glaze-fired pieces opening another stage of comparison and reflection.",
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
    "reflection": "Trying to teach a model how I paint made me name choices I usually make without thinking. Now I want to know whether a tool can help another artist recognize their own priorities.",
    "links": [
      {
        "url": "https://sophia-yang-926.github.io/authorship-in-the-making/",
        "label": "Open the Workbench"
      },
      {
        "url": "https://sophia-yang-926.github.io/authorship-in-the-making/results/",
        "label": "Browse the process archive"
      },
      {
        "url": "https://sophia-yang-926.github.io/authorship-in-the-making/results/#ceramics",
        "label": "View the ceramic studies"
      },
      {
        "url": "https://github.com/Sophia-Yang-926/authorship-in-the-making",
        "label": "Project repository"
      }
    ],
    "next": "intimacy",
    "tools": "Painting, Gemini, ComfyUI, Stable Diffusion 1.5, LoRA, IP-Adapter, ControlNet, Python, TypeScript, underglaze and ceramics"
  }
};
