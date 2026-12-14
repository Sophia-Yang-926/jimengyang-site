const PROJECTS = {
  "intimacy": {
    "number": "01",
    "title": "A Scale for Intimacy",
    "dates": "March–September 2026",
    "type": "Interactive installation",
    "role": "Individual project",
    "cover": "assets/p1-narrative/1-3.jpg",
    "coverAlt": "Two mechanical figures connected by red threads",
    "short": "Four sliders ask you to rate yourself as a potential partner. A matchmaking algorithm turns those ratings into a gesture between two mechanical figures.",
    "intro": "You rate yourself on four sliders, and a program compares you with a fictional partner. When it finds a match, two mechanical figures turn toward each other and clasp hands. The red thread that brings them together pulls tight enough to leave a mark.",
    "secondary": "assets/p1-narrative/thread-tension.jpg",
    "secondaryCaption": "Red threads press into the gloved hands.",
    "note": "How can the pressure to make a good match be felt in the movement of two hands?",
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
        "copy": "A survey of 109 respondents, eight interviews and field research informed the installation. I chose self-assessment so participants could feel what it means to turn a life into a score.",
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
    "reflection": "Mo recognised a match from the hands and threads but wanted to understand how each rating counted. Wu distinguished consideration from letting a partner decide. I would reveal the deciding rule as the hands move and invite participants to rewrite one criterion in a second round.",
    "next": "not-mine",
    "tools": "Blender, Arduino, JavaScript, Node.js and MediaPipe",
    "links": [
      {
        "url": "https://youtu.be/xnOfUm2SJfw",
        "label": "Watch project film (1:20)"
      }
    ],
    "film": {
      "id": "xnOfUm2SJfw",
      "time": "1:20",
      "poster": "assets/p1-input-polished.webp",
      "alt": "A visitor adjusts one of four sliders on the installation."
    },
    "source": {
      "url": "https://drive.google.com/drive/folders/16w_SCb-ltv8b9sNa5lfOaZFVKpxxfXJ-",
      "download": "assets/a-scale-for-intimacy-source.zip",
      "label": "Browse source code"
    }
  },
  "not-mine": {
    "number": "02",
    "title": "NOT MINE",
    "dates": "June–December 2026",
    "type": "Interactive storytelling installation",
    "role": "Concept, illustration, animation, and interaction development",
    "cover": "assets/cases/p2-projection.webp",
    "coverAlt": "During filming, a hand positions the mouth prop in front of the projected subway scene. The camera on the right faces the projection.",
    "short": "Moving a paper cutout changes who can step in when someone faces harassment. Four projected stories explore how to offer help while leaving room for refusal.",
    "intro": "In four projected stories about sexual harassment, you can reach into a scene and move a paper cutout. At a party, sliding a friend across the room lets him ask a guest if she wants him to stay. Only she can answer.",
    "secondary": "assets/p2-props.webp",
    "secondaryCaption": "Illustrated props connect physical actions with narrative choices",
    "note": "How can someone step in while leaving the person they approach free to decide what happens next?",
    "sections": [
      {
        "id": "encounter",
        "title": "A story within reach",
        "copy": "The camera reads printed props against a projected scene. Each gesture can change who is able to offer support.",
        "image": "assets/cases/p2-evidence-rain.webp",
        "caption": "The rain scene before the participant moves the red X.",
        "small": true
      },
      {
        "id": "decisions",
        "title": "Giving each response a voice",
        "copy": "I built the characters in Illustrator, animated them in After Effects and synchronized dialogue, portraits and camera input in p5.js.",
        "image": "assets/cases/p2-evidence-subway.webp",
        "caption": "The subway scene with the mouth prop in its starting position."
      },
      {
        "id": "making",
        "title": "A moment on the subway",
        "copy": "Moving a paper mouth onto either the woman or the man prompts the woman to speak. Both placements lead to the same response.",
        "video": "assets/p2-speaking-animation.mp4",
        "poster": "assets/p2-game-scene.webp",
        "caption": "Animation excerpt from the subway scene"
      }
    ],
    "reflection": "I kept coming back to the moment at the party when the friend asks whether he should stay. The participant can move him across the room. Only the guest can answer him. In future sessions with young people and caregivers, I want to ask when they felt able to make a choice and when they felt rushed.",
    "links": [
      {
        "url": "https://editor.p5js.org/Sophia-Yang-926/full/_sWkkWtyg",
        "label": "Open prototype (camera and props required)"
      },
      {
        "url": "https://youtu.be/u8uljMI6gTw",
        "label": "Watch the film (2:13)"
      },
      {
        "url": "https://editor.p5js.org/Sophia-Yang-926/sketches/_sWkkWtyg",
        "label": "Full p5.js code"
      }
    ],
    "next": "authorship",
    "tools": "Illustrator, After Effects, Teachable Machine, TensorFlow.js, p5.js, printed cutouts and projection",
    "film": {
      "id": "u8uljMI6gTw",
      "time": "2:13",
      "poster": "assets/cases/p2-projection.webp",
      "alt": "During filming, a hand positions the mouth prop in front of the projected subway scene. The camera on the right faces the projection."
    }
  },
  "authorship": {
    "number": "03",
    "title": "Authorship in the Making",
    "dates": "July 2026–present",
    "type": "Human–AI co-creation",
    "role": "Painting, model experiments, creative workbench and ceramics",
    "cover": "assets/cases/p3-wall-original.webp",
    "coverAlt": "Original painting of white blossoms crossing a wall-like grid",
    "short": "A cluster of white blossoms travels from a painting through AI-generated variations to a fired tile. I trace which decisions survive each change of medium.",
    "intro": "I asked an image model to rework a painting of white blossoms. One variation turned the flowers into marks joining two bands of color. I kept that connection and redrew it on clay, where the brush and the kiln changed it again.",
    "secondary": "assets/cases/p3-wall-fired.webp",
    "secondaryCaption": "Glaze-fired tile developed from the white-blossom study",
    "note": "When a model or a material takes a work in an unexpected direction, how do I account for what I choose to keep?",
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
    "reflection": "My authorship lies in deciding which visual relationships to carry forward, which to change and how to remake them on another surface. The current workflow develops one work at a time; tracing relationships across bodies of work remains a future ambition.",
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
    "tools": "Painting, Gemini, ComfyUI, LoRA, IP-Adapter and ceramics"
  }
};
