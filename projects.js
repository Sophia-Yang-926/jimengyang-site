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
    "short": "I designed A Scale for Intimacy to explore how matchmaking algorithms shape the way we judge ourselves. Visitors rate themselves using four sliders. Two mechanical figures clasp hands or turn away, giving a numerical score the emotional weight of acceptance or rejection.",
    "definition": "An interactive installation exploring how algorithmic matchmaking shapes self-worth and intimate relationships.",
    "intro": "A Scale for Intimacy asks why a compatibility score can feel like a judgment of personal worth. Visitors use four sliders to rate themselves against standards drawn from contemporary Chinese matchmaking. My algorithm compares their ratings with a fictional partner’s profile. A match brings two mechanical hands together. Only then do the red threads tighten, revealing the pressure behind the gesture.",
    "audience": "People who use dating apps or watch matchmaking livestreams.",
    "aim": "I want visitors to question which standards they have absorbed and how those standards shape what they expect from themselves and a partner.",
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
      "poster": "assets/p1-hands-polished.webp",
      "alt": "The installation pulls red threads tight across two clasped hands."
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
    "short": "I built this painting workbench to help artists discover their own visual language. They compare AI variations on their paintings, direct changes to line and color, and trace those choices from brushstrokes to marks on clay.",
    "intro": "I wanted artists to see how their choices shape a composition as AI suggests new directions. They upload a photograph of their painting, review proposals and describe what to keep or change. The workbench links their notes to each draft so they can trace a decision across revisions. I repainted eight studies on round ceramic tiles, deciding where each line would meet the rim.",
    "definition": "An interactive painting workbench exploring authorship in human–AI collaboration.",
    "aim": "I want artists to notice a visual choice they make instinctively and use it deliberately in their next painting, with or without AI.",
    "secondary": "assets/cases/p3-wall-fired.webp",
    "secondaryCaption": "Glaze-fired tile developed from the white-blossom study",
    "note": "How might we help artists recognize what they value in an AI proposal and direct the next revision on their own terms?",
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
    "reflection": "A proposal can change my intention. I trace my contribution by following what I did in response and looking for its effects in the work.",
    "links": [
      {
        "url": "https://github.com/Sophia-Yang-926/authorship-in-the-making#readme",
        "label": "Explore the workflow and code on GitHub"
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
    "audience": "Artists working with generative AI and designers building tools for creative collaboration."
  },
  "not-mine": {
    "year": "2026",
    "title": "NOT MINE",
    "dates": "May–October 2026",
    "type": "Interactive storytelling installation",
    "role": "Individual project",
    "cover": "assets/not-mine/cover-protagonists.svg?v=d575082f69ef",
    "coverAlt": "The four illustrated protagonists frame a photograph of a player holding the paper mouth against the projected subway scene.",
    "short": "I designed NOT MINE to help people recognize and respond to sexual harassment. In four projected stories, players move and flip paper props to see how setting a boundary, asking for help or stepping in can change the outcome.",
    "intro": "NOT MINE challenges the idea that there’s one right way to respond to sexual harassment. I built a pause into each of the four projected stories so players could make a choice without speaking. By moving paper props on a magnetic board, they can help the protagonist express discomfort, find support or let go of self-blame.",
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
    "next": "intimacy",
    "tools": [
      ["After Effects", "after-effects.svg"],
      ["Illustrator", "illustrator.svg"],
      ["p5.js", "p5js.svg"],
      ["Teachable Machine", "teachable-machine-icon.png"]
    ],
    "film": {
      "id": "4JVBSQnNw_U",
      "time": "2:13"
    }
  }
};
