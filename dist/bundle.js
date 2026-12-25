// src/levels.json
var levels_default = {
  levels: [
    {
      id: "classic",
      index: 1,
      name: "First Twist",
      subtitle: "4 Ice Cubes \xB7 2\xD72 Tray",
      difficulty: "Easy",
      description: "Four classic cubes in a soft silicone tray \u2014 give it a gentle twist into the wide glass.",
      parTwists: 1,
      garnish: "citrus_wedge",
      tray: {
        cols: 2,
        rows: 2,
        layout: "grid",
        halfW: 0.9,
        halfD: 0.76,
        spacingX: 0.57,
        spacingZ: 0.57,
        cavityHalfW: 0.215,
        cavityHalfD: 0.215,
        cavityDepth: 0.28,
        cavityShape: "square",
        stiffness: 0.92,
        releaseThresholdBase: 0.42,
        sweetMin: 0.4,
        sweetMax: 0.9,
        color: "#78bdb0",
        stressColor: "#549c8e",
        sheenColor: "#dcf7f2",
        attenuationColor: "#3a756a"
      },
      ice: {
        shape: "cube",
        count: 4,
        pieceName: "ice cubes",
        size: [
          0.36,
          0.32,
          0.36
        ],
        restitution: 0.23,
        friction: 0.16,
        tableLinearDamping: 1.18,
        tableAngularDamping: 1.22,
        launchSpread: 0.84,
        angularBias: 0.92,
        tint: "#dff5ff"
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.62,
        bottomOuterR: 0.88,
        topOuterR: 1.12,
        wallThickness: 0.08,
        color: "#d8f2f6",
        attenuationColor: "#88cad6",
        rimColor: "#f5fdff"
      }
    },
    {
      id: "gentle-six",
      index: 2,
      name: "Classic Six",
      subtitle: "6 Ice Cubes \xB7 3\xD72 Tray",
      difficulty: "Easy",
      description: "Six crisp ice cubes arranged in two neat rows for an easy, rhythmic pour.",
      parTwists: 2,
      garnish: "citrus_wedge",
      tray: {
        cols: 3,
        rows: 2,
        layout: "grid",
        halfW: 1.185,
        halfD: 0.76,
        spacingX: 0.57,
        spacingZ: 0.57,
        cavityHalfW: 0.215,
        cavityHalfD: 0.215,
        cavityDepth: 0.28,
        cavityShape: "square",
        stiffness: 0.93,
        releaseThresholdBase: 0.423,
        sweetMin: 0.403,
        sweetMax: 0.897,
        color: "#6ea8c9",
        stressColor: "#4c88ab",
        sheenColor: "#d9f1ff",
        attenuationColor: "#356582"
      },
      ice: {
        shape: "cube",
        count: 6,
        pieceName: "ice cubes",
        size: [
          0.36,
          0.32,
          0.36
        ],
        restitution: 0.23,
        friction: 0.16,
        tableLinearDamping: 1.18,
        tableAngularDamping: 1.22,
        launchSpread: 0.847,
        angularBias: 0.92,
        tint: "#dff5ff"
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.62,
        bottomOuterR: 0.873,
        topOuterR: 1.113,
        wallThickness: 0.08,
        color: "#d4ecff",
        attenuationColor: "#6cb0db",
        rimColor: "#f2faff"
      }
    },
    {
      id: "chill-sticks",
      index: 3,
      name: "Chill Sticks",
      subtitle: "4 Ice Sticks \xB7 4\xD71 Tray",
      difficulty: "Easy",
      description: "Four tall ice sticks that tumble cleanly into your glass with a soft flex.",
      parTwists: 2,
      garnish: "citrus_wedge",
      tray: {
        cols: 4,
        rows: 1,
        layout: "grid",
        halfW: 1.21,
        halfD: 0.57,
        spacingX: 0.44,
        spacingZ: 0.74,
        cavityHalfW: 0.15,
        cavityHalfD: 0.31,
        cavityDepth: 0.26,
        cavityShape: "stick",
        stiffness: 0.95,
        releaseThresholdBase: 0.426,
        sweetMin: 0.406,
        sweetMax: 0.894,
        color: "#5ca69b",
        stressColor: "#3c877c",
        sheenColor: "#d1f5ef",
        attenuationColor: "#2a665d"
      },
      ice: {
        shape: "stick",
        count: 4,
        pieceName: "ice sticks",
        size: [
          0.22,
          0.24,
          0.56
        ],
        restitution: 0.26,
        friction: 0.16,
        tableLinearDamping: 1.16,
        tableAngularDamping: 1.2,
        launchSpread: 0.854,
        angularBias: 1.16,
        tint: "#d9f6ff"
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.62,
        bottomOuterR: 0.866,
        topOuterR: 1.106,
        wallThickness: 0.08,
        color: "#d8f2f6",
        attenuationColor: "#88cad6",
        rimColor: "#f5fdff"
      }
    },
    {
      id: "crystal-marbles",
      index: 4,
      name: "Crystal Spheres",
      subtitle: "6 Round Cubes \xB7 3\xD72 Tray",
      difficulty: "Easy",
      description: "Six smooth ice spheres with a playful bounce \u2014 keep your twist steady.",
      parTwists: 2,
      garnish: "cherry",
      tray: {
        cols: 3,
        rows: 2,
        layout: "grid",
        halfW: 1.185,
        halfD: 0.76,
        spacingX: 0.57,
        spacingZ: 0.57,
        cavityHalfW: 0.215,
        cavityHalfD: 0.215,
        cavityDepth: 0.28,
        cavityShape: "round",
        stiffness: 0.96,
        releaseThresholdBase: 0.429,
        sweetMin: 0.409,
        sweetMax: 0.891,
        color: "#5c8bc2",
        stressColor: "#3c6aa1",
        sheenColor: "#d6ebff",
        attenuationColor: "#2b4d78"
      },
      ice: {
        shape: "sphere",
        count: 6,
        pieceName: "round cubes",
        size: [
          0.36,
          0.36,
          0.36
        ],
        restitution: 0.29,
        friction: 0.14,
        tableLinearDamping: 1.08,
        tableAngularDamping: 1.12,
        launchSpread: 0.86,
        angularBias: 1.13,
        tint: "#e2f7ff"
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.63,
        bottomOuterR: 0.86,
        topOuterR: 1.1,
        wallThickness: 0.08,
        color: "#d4ecff",
        attenuationColor: "#6cb0db",
        rimColor: "#f2faff"
      }
    },
    {
      id: "berry-basics",
      index: 5,
      name: "Berry Cubes",
      subtitle: "6 Fruit Cubes \xB7 3\xD72 Tray",
      difficulty: "Easy",
      description: "Six colourful berry ice cubes that splash softly into a pastel glass.",
      parTwists: 2,
      garnish: "cherry",
      tray: {
        cols: 3,
        rows: 2,
        layout: "grid",
        halfW: 1.185,
        halfD: 0.76,
        spacingX: 0.57,
        spacingZ: 0.57,
        cavityHalfW: 0.215,
        cavityHalfD: 0.215,
        cavityDepth: 0.27,
        cavityShape: "square",
        stiffness: 0.98,
        releaseThresholdBase: 0.432,
        sweetMin: 0.412,
        sweetMax: 0.888,
        color: "#de8374",
        stressColor: "#bf6152",
        sheenColor: "#ffe3de",
        attenuationColor: "#8f4438"
      },
      ice: {
        shape: "fruit_cube",
        count: 6,
        pieceName: "fruit cubes",
        size: [
          0.36,
          0.31,
          0.36
        ],
        restitution: 0.26,
        friction: 0.18,
        tableLinearDamping: 1.18,
        tableAngularDamping: 1.22,
        launchSpread: 0.867,
        angularBias: 1.05,
        density: 1.02,
        tint: "#ff7b9c",
        palette: [
          "#ff6b8b",
          "#ffb347",
          "#9c72e8",
          "#6fd68f"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.63,
        bottomOuterR: 0.853,
        topOuterR: 1.093,
        wallThickness: 0.08,
        color: "#ffdce8",
        attenuationColor: "#d17797",
        rimColor: "#fff5f8"
      }
    },
    {
      id: "mango-pops",
      index: 6,
      name: "Mango Popsicles",
      subtitle: "4 Popsicles \xB7 4\xD71 Tray",
      difficulty: "Easy",
      description: "Four fruity mini popsicles \u2014 twist smoothly so their sticks land upright.",
      parTwists: 2,
      garnish: "umbrella",
      tray: {
        cols: 4,
        rows: 1,
        layout: "grid",
        halfW: 1.27,
        halfD: 0.57,
        spacingX: 0.47,
        spacingZ: 0.74,
        cavityHalfW: 0.165,
        cavityHalfD: 0.31,
        cavityDepth: 0.26,
        cavityShape: "popsicle",
        stiffness: 0.99,
        releaseThresholdBase: 0.435,
        sweetMin: 0.415,
        sweetMax: 0.885,
        color: "#e3a55b",
        stressColor: "#c48337",
        sheenColor: "#fff1d9",
        attenuationColor: "#915d1f"
      },
      ice: {
        shape: "popsicle",
        count: 4,
        pieceName: "popsicles",
        size: [
          0.25,
          0.22,
          0.54
        ],
        restitution: 0.26,
        friction: 0.18,
        tableLinearDamping: 1.2,
        tableAngularDamping: 1.24,
        launchSpread: 0.874,
        angularBias: 1.2,
        density: 1,
        tint: "#ff8aa3",
        palette: [
          "#ff7096",
          "#ffb347",
          "#7dd87d",
          "#70c8ff"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.63,
        bottomOuterR: 0.846,
        topOuterR: 1.086,
        wallThickness: 0.08,
        color: "#ffebd4",
        attenuationColor: "#d49557",
        rimColor: "#fff8f0"
      }
    },
    {
      id: "lemon-zest",
      index: 7,
      name: "Lemon Zest",
      subtitle: "6 Citrus Slices \xB7 3\xD72 Tray",
      difficulty: "Easy",
      description: "Six zesty citrus wheels that flip lightly off the silicone mould.",
      parTwists: 2,
      garnish: "citrus_wedge",
      tray: {
        cols: 3,
        rows: 2,
        layout: "grid",
        halfW: 1.185,
        halfD: 0.76,
        spacingX: 0.57,
        spacingZ: 0.57,
        cavityHalfW: 0.215,
        cavityHalfD: 0.215,
        cavityDepth: 0.23,
        cavityShape: "citrus",
        stiffness: 1,
        releaseThresholdBase: 0.438,
        sweetMin: 0.418,
        sweetMax: 0.882,
        color: "#c7b254",
        stressColor: "#a89132",
        sheenColor: "#faf2c8",
        attenuationColor: "#7a681c"
      },
      ice: {
        shape: "citrus",
        count: 6,
        pieceName: "citrus slices",
        size: [
          0.38,
          0.16,
          0.38
        ],
        restitution: 0.29,
        friction: 0.18,
        tableLinearDamping: 1.15,
        tableAngularDamping: 1.18,
        launchSpread: 0.881,
        angularBias: 1.22,
        density: 0.92,
        tint: "#ffe052",
        palette: [
          "#ffe052",
          "#ff9b42",
          "#9be34d"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.63,
        bottomOuterR: 0.839,
        topOuterR: 1.079,
        wallThickness: 0.08,
        color: "#e3f7cf",
        attenuationColor: "#8dc45a",
        rimColor: "#f6ffeb"
      }
    },
    {
      id: "round-cubes",
      index: 8,
      name: "Round Tray",
      subtitle: "7 Round Cubes \xB7 Round Tray",
      difficulty: "Easy",
      description: "Your first circular tray: seven crystal spheres ringing a central pearl.",
      parTwists: 2,
      garnish: "cherry",
      tray: {
        cols: 7,
        rows: 1,
        shape: "round",
        layout: "radial",
        halfW: 1.26,
        halfD: 1.2,
        spacingX: 0.64,
        spacingZ: 0,
        cavityHalfW: 0.215,
        cavityHalfD: 0.215,
        cavityDepth: 0.28,
        cavityShape: "round",
        stiffness: 1.02,
        releaseThresholdBase: 0.441,
        sweetMin: 0.421,
        sweetMax: 0.879,
        color: "#9c84c7",
        stressColor: "#7a5fad",
        sheenColor: "#ece3ff",
        attenuationColor: "#584182"
      },
      ice: {
        shape: "sphere",
        count: 7,
        pieceName: "round cubes",
        size: [
          0.36,
          0.36,
          0.36
        ],
        restitution: 0.3,
        friction: 0.14,
        tableLinearDamping: 1.08,
        tableAngularDamping: 1.12,
        launchSpread: 0.888,
        angularBias: 1.15,
        tint: "#e2f7ff"
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.64,
        bottomOuterR: 0.832,
        topOuterR: 1.072,
        wallThickness: 0.08,
        color: "#ece0ff",
        attenuationColor: "#9978d1",
        rimColor: "#f9f5ff"
      }
    },
    {
      id: "classic-nine",
      index: 9,
      name: "Classic Nine",
      subtitle: "9 Ice Cubes \xB7 3\xD73 Tray",
      difficulty: "Easy",
      description: "A full 3\xD73 tray of nine classic ice cubes \u2014 flex right into the sweet spot.",
      parTwists: 2,
      garnish: "citrus_wedge",
      tray: {
        cols: 3,
        rows: 3,
        layout: "grid",
        halfW: 1.185,
        halfD: 1.045,
        spacingX: 0.57,
        spacingZ: 0.57,
        cavityHalfW: 0.215,
        cavityHalfD: 0.215,
        cavityDepth: 0.28,
        cavityShape: "square",
        stiffness: 1.03,
        releaseThresholdBase: 0.444,
        sweetMin: 0.425,
        sweetMax: 0.875,
        color: "#78bdb0",
        stressColor: "#549c8e",
        sheenColor: "#dcf7f2",
        attenuationColor: "#3a756a"
      },
      ice: {
        shape: "cube",
        count: 9,
        pieceName: "ice cubes",
        size: [
          0.36,
          0.32,
          0.36
        ],
        restitution: 0.24,
        friction: 0.16,
        tableLinearDamping: 1.18,
        tableAngularDamping: 1.22,
        launchSpread: 0.895,
        angularBias: 0.95,
        tint: "#dff5ff"
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.64,
        bottomOuterR: 0.825,
        topOuterR: 1.065,
        wallThickness: 0.08,
        color: "#d9f7ee",
        attenuationColor: "#6cc2a8",
        rimColor: "#f2fffb"
      }
    },
    {
      id: "half-lime-zest",
      index: 10,
      name: "Half-Lime Zest",
      subtitle: "7 Lime Slices \xB7 Round Tray",
      difficulty: "Easy",
      description: "Seven bright half-lime slices on a round tray, featuring your first Golden Bonus piece!",
      parTwists: 2,
      garnish: "citrus_wedge",
      tray: {
        cols: 7,
        rows: 1,
        shape: "round",
        layout: "radial",
        halfW: 1.26,
        halfD: 1.2,
        spacingX: 0.64,
        spacingZ: 0,
        cavityHalfW: 0.21,
        cavityHalfD: 0.2,
        cavityDepth: 0.22,
        cavityShape: "half_lime",
        stiffness: 1.05,
        releaseThresholdBase: 0.447,
        sweetMin: 0.428,
        sweetMax: 0.872,
        color: "#78ad7a",
        stressColor: "#558c57",
        sheenColor: "#dcf7dd",
        attenuationColor: "#3c6b3e"
      },
      ice: {
        shape: "half_lime",
        count: 7,
        pieceName: "lime slices",
        size: [
          0.38,
          0.15,
          0.36
        ],
        restitution: 0.31,
        friction: 0.17,
        tableLinearDamping: 1.12,
        tableAngularDamping: 1.16,
        launchSpread: 0.901,
        angularBias: 1.31,
        density: 0.9,
        tint: "#99e854",
        palette: [
          "#99e854",
          "#b5f268",
          "#7cd943"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.64,
        bottomOuterR: 0.819,
        topOuterR: 1.059,
        wallThickness: 0.08,
        color: "#e3f7cf",
        attenuationColor: "#8dc45a",
        rimColor: "#f6ffeb"
      }
    },
    {
      id: "ice-sticks-six",
      index: 11,
      name: "Six Ice Sticks",
      subtitle: "6 Ice Sticks \xB7 6\xD71 Tray",
      difficulty: "Medium",
      description: "Six slender ice sticks lined across a wider tray \u2014 balance left and right pressure.",
      parTwists: 2,
      garnish: "citrus_wedge",
      tray: {
        cols: 6,
        rows: 1,
        layout: "grid",
        halfW: 1.65,
        halfD: 0.57,
        spacingX: 0.44,
        spacingZ: 0.74,
        cavityHalfW: 0.15,
        cavityHalfD: 0.31,
        cavityDepth: 0.26,
        cavityShape: "stick",
        stiffness: 1.06,
        releaseThresholdBase: 0.45,
        sweetMin: 0.431,
        sweetMax: 0.869,
        color: "#6ea8c9",
        stressColor: "#4c88ab",
        sheenColor: "#d9f1ff",
        attenuationColor: "#356582"
      },
      ice: {
        shape: "stick",
        count: 6,
        pieceName: "ice sticks",
        size: [
          0.22,
          0.24,
          0.56
        ],
        restitution: 0.27,
        friction: 0.16,
        tableLinearDamping: 1.16,
        tableAngularDamping: 1.2,
        launchSpread: 0.908,
        angularBias: 1.19,
        tint: "#d9f6ff"
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.64,
        bottomOuterR: 0.812,
        topOuterR: 1.052,
        wallThickness: 0.08,
        color: "#d4ecff",
        attenuationColor: "#6cb0db",
        rimColor: "#f2faff"
      }
    },
    {
      id: "strawberry-pop",
      index: 12,
      name: "Strawberry Pop",
      subtitle: "6 Strawberries \xB7 Heart Tray",
      difficulty: "Medium",
      description: "Six plump frozen strawberries nestled inside a cosy heart-shaped silicone mould.",
      parTwists: 2,
      garnish: "cherry",
      tray: {
        cols: 6,
        rows: 1,
        shape: "heart",
        layout: "heart",
        halfW: 1.34,
        halfD: 1.26,
        spacingX: 0,
        spacingZ: 0,
        cavityHalfW: 0.2,
        cavityHalfD: 0.215,
        cavityDepth: 0.27,
        cavityShape: "strawberry",
        stiffness: 1.08,
        releaseThresholdBase: 0.453,
        sweetMin: 0.434,
        sweetMax: 0.866,
        color: "#cf6972",
        stressColor: "#b04851",
        sheenColor: "#ffd9dd",
        attenuationColor: "#822e36"
      },
      ice: {
        shape: "strawberry",
        count: 6,
        pieceName: "strawberries",
        size: [
          0.35,
          0.3,
          0.4
        ],
        restitution: 0.28,
        friction: 0.19,
        tableLinearDamping: 1.18,
        tableAngularDamping: 1.22,
        launchSpread: 0.915,
        angularBias: 1.24,
        density: 1.02,
        tint: "#eb3b5a",
        palette: [
          "#eb3b5a",
          "#fc5c65",
          "#d6304c"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.65,
        bottomOuterR: 0.805,
        topOuterR: 1.045,
        wallThickness: 0.08,
        color: "#fad6df",
        attenuationColor: "#c96780",
        rimColor: "#fff2f5"
      }
    },
    {
      id: "berry-popsicles",
      index: 13,
      name: "Berry Popsicles",
      subtitle: "5 Popsicles \xB7 5\xD71 Tray",
      difficulty: "Medium",
      description: "Five chilled fruit popsicles in a firmer tray \u2014 avoid snapping too hard.",
      parTwists: 2,
      garnish: "umbrella",
      tray: {
        cols: 5,
        rows: 1,
        layout: "grid",
        halfW: 1.505,
        halfD: 0.57,
        spacingX: 0.47,
        spacingZ: 0.74,
        cavityHalfW: 0.165,
        cavityHalfD: 0.31,
        cavityDepth: 0.26,
        cavityShape: "popsicle",
        stiffness: 1.09,
        releaseThresholdBase: 0.455,
        sweetMin: 0.437,
        sweetMax: 0.863,
        color: "#d4708f",
        stressColor: "#b54c6d",
        sheenColor: "#ffdce7",
        attenuationColor: "#87334e"
      },
      ice: {
        shape: "popsicle",
        count: 5,
        pieceName: "popsicles",
        size: [
          0.25,
          0.22,
          0.54
        ],
        restitution: 0.27,
        friction: 0.18,
        tableLinearDamping: 1.2,
        tableAngularDamping: 1.24,
        launchSpread: 0.922,
        angularBias: 1.22,
        density: 1,
        tint: "#ff8aa3",
        palette: [
          "#ff7096",
          "#ffb347",
          "#7dd87d",
          "#70c8ff"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.65,
        bottomOuterR: 0.798,
        topOuterR: 1.038,
        wallThickness: 0.08,
        color: "#ffdce8",
        attenuationColor: "#d17797",
        rimColor: "#fff5f8"
      }
    },
    {
      id: "melon-wedge-splash",
      index: 14,
      name: "Watermelon Wedges",
      subtitle: "8 Watermelon Wedges \xB7 4\xD72 Tray",
      difficulty: "Medium",
      description: "Eight juicy watermelon wedges ready to cascade into your summer glass.",
      parTwists: 2,
      garnish: "umbrella",
      tray: {
        cols: 4,
        rows: 2,
        layout: "grid",
        halfW: 1.45,
        halfD: 0.76,
        spacingX: 0.56,
        spacingZ: 0.57,
        cavityHalfW: 0.21,
        cavityHalfD: 0.215,
        cavityDepth: 0.24,
        cavityShape: "watermelon",
        stiffness: 1.1,
        releaseThresholdBase: 0.458,
        sweetMin: 0.44,
        sweetMax: 0.86,
        color: "#63a67d",
        stressColor: "#44875e",
        sheenColor: "#d6f5e2",
        attenuationColor: "#2f6645"
      },
      ice: {
        shape: "watermelon",
        count: 8,
        pieceName: "watermelon wedges",
        size: [
          0.38,
          0.16,
          0.4
        ],
        restitution: 0.3,
        friction: 0.18,
        tableLinearDamping: 1.16,
        tableAngularDamping: 1.2,
        launchSpread: 0.929,
        angularBias: 1.3,
        density: 0.96,
        tint: "#ff5268",
        palette: [
          "#ff5268",
          "#ff6b7d",
          "#eb3d56"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.65,
        bottomOuterR: 0.791,
        topOuterR: 1.031,
        wallThickness: 0.08,
        color: "#d9f7ee",
        attenuationColor: "#6cc2a8",
        rimColor: "#f2fffb"
      }
    },
    {
      id: "sweetheart-chill",
      index: 15,
      name: "Sweetheart Chill",
      subtitle: "6 Heart Cubes \xB7 Heart Tray",
      difficulty: "Medium",
      description: "Six sculpted berry hearts tucked into a matching heart tray.",
      parTwists: 2,
      garnish: "cherry",
      tray: {
        cols: 6,
        rows: 1,
        shape: "heart",
        layout: "heart",
        halfW: 1.34,
        halfD: 1.26,
        spacingX: 0,
        spacingZ: 0,
        cavityHalfW: 0.205,
        cavityHalfD: 0.21,
        cavityDepth: 0.27,
        cavityShape: "heart",
        stiffness: 1.12,
        releaseThresholdBase: 0.461,
        sweetMin: 0.443,
        sweetMax: 0.857,
        color: "#d4708f",
        stressColor: "#b54c6d",
        sheenColor: "#ffdce7",
        attenuationColor: "#87334e"
      },
      ice: {
        shape: "heart",
        count: 6,
        pieceName: "heart cubes",
        size: [
          0.38,
          0.25,
          0.38
        ],
        restitution: 0.28,
        friction: 0.18,
        tableLinearDamping: 1.2,
        tableAngularDamping: 1.25,
        launchSpread: 0.935,
        angularBias: 1.21,
        density: 1.04,
        tint: "#ff7096",
        palette: [
          "#ff5c8a",
          "#ff8fab",
          "#e04f7b"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.65,
        bottomOuterR: 0.785,
        topOuterR: 1.025,
        wallThickness: 0.08,
        color: "#ffdce8",
        attenuationColor: "#d17797",
        rimColor: "#fff5f8"
      }
    },
    {
      id: "golden-honeycomb",
      index: 16,
      name: "Golden Honeycomb",
      subtitle: "7 Honeycombs \xB7 Hex Tray",
      difficulty: "Medium",
      description: "Seven amber honeycomb tiles arranged in a crisp hexagonal mould.",
      parTwists: 2,
      garnish: "umbrella",
      tray: {
        cols: 7,
        rows: 1,
        shape: "hexagon",
        layout: "honeycomb",
        halfW: 1.32,
        halfD: 1.22,
        spacingX: 0.62,
        spacingZ: 0,
        cavityHalfW: 0.21,
        cavityHalfD: 0.21,
        cavityDepth: 0.27,
        cavityShape: "hexagon",
        stiffness: 1.13,
        releaseThresholdBase: 0.464,
        sweetMin: 0.446,
        sweetMax: 0.854,
        color: "#d49a42",
        stressColor: "#b57722",
        sheenColor: "#fff0cc",
        attenuationColor: "#875512"
      },
      ice: {
        shape: "honeycomb",
        count: 7,
        pieceName: "honeycombs",
        size: [
          0.38,
          0.25,
          0.38
        ],
        restitution: 0.27,
        friction: 0.19,
        tableLinearDamping: 1.22,
        tableAngularDamping: 1.25,
        launchSpread: 0.942,
        angularBias: 1.21,
        density: 1.06,
        tint: "#f7b733",
        palette: [
          "#f7b733",
          "#ffd452",
          "#e89623"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.65,
        bottomOuterR: 0.778,
        topOuterR: 1.018,
        wallThickness: 0.08,
        color: "#fff0cc",
        attenuationColor: "#d49e46",
        rimColor: "#fffaf0"
      }
    },
    {
      id: "diamond-fizz",
      index: 17,
      name: "Diamond Fizz",
      subtitle: "7 Diamond Gems \xB7 Hex Tray",
      difficulty: "Medium",
      description: "Seven faceted diamond gems with lively bounce from a hexagon tray.",
      parTwists: 2,
      garnish: "citrus_wedge",
      tray: {
        cols: 7,
        rows: 1,
        shape: "hexagon",
        layout: "honeycomb",
        halfW: 1.32,
        halfD: 1.22,
        spacingX: 0.62,
        spacingZ: 0,
        cavityHalfW: 0.215,
        cavityHalfD: 0.215,
        cavityDepth: 0.28,
        cavityShape: "diamond",
        stiffness: 1.15,
        releaseThresholdBase: 0.467,
        sweetMin: 0.449,
        sweetMax: 0.851,
        color: "#5c8bc2",
        stressColor: "#3c6aa1",
        sheenColor: "#d6ebff",
        attenuationColor: "#2b4d78"
      },
      ice: {
        shape: "diamond",
        count: 7,
        pieceName: "diamond gems",
        size: [
          0.38,
          0.34,
          0.38
        ],
        restitution: 0.3,
        friction: 0.14,
        tableLinearDamping: 1.12,
        tableAngularDamping: 1.18,
        launchSpread: 0.949,
        angularBias: 1.34,
        tint: "#d9f4ff",
        palette: [
          "#c7f0ff",
          "#e8dcff",
          "#ccf7f0"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.66,
        bottomOuterR: 0.771,
        topOuterR: 1.011,
        wallThickness: 0.08,
        color: "#d4ecff",
        attenuationColor: "#6cb0db",
        rimColor: "#f2faff"
      }
    },
    {
      id: "starfruit-sparkle",
      index: 18,
      name: "Starfruit Sparkle",
      subtitle: "7 Starfruit Slices \xB7 Blossom Tray",
      difficulty: "Medium",
      description: "Seven crisp starfruit slices blooming inside a six-petal blossom tray.",
      parTwists: 2,
      garnish: "umbrella",
      tray: {
        cols: 7,
        rows: 1,
        shape: "flower",
        layout: "radial",
        halfW: 1.36,
        halfD: 1.28,
        spacingX: 0.66,
        spacingZ: 0,
        cavityHalfW: 0.215,
        cavityHalfD: 0.215,
        cavityDepth: 0.23,
        cavityShape: "starfruit",
        stiffness: 1.16,
        releaseThresholdBase: 0.47,
        sweetMin: 0.452,
        sweetMax: 0.848,
        color: "#c7b254",
        stressColor: "#a89132",
        sheenColor: "#faf2c8",
        attenuationColor: "#7a681c"
      },
      ice: {
        shape: "starfruit",
        count: 7,
        pieceName: "starfruit slices",
        size: [
          0.39,
          0.15,
          0.39
        ],
        restitution: 0.33,
        friction: 0.17,
        tableLinearDamping: 1.12,
        tableAngularDamping: 1.16,
        launchSpread: 0.956,
        angularBias: 1.4,
        density: 0.91,
        tint: "#e8e04d",
        palette: [
          "#e8e04d",
          "#f5ec69",
          "#d6cf3a"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.66,
        bottomOuterR: 0.764,
        topOuterR: 1.004,
        wallThickness: 0.08,
        color: "#fff0cc",
        attenuationColor: "#d49e46",
        rimColor: "#fffaf0"
      }
    },
    {
      id: "staggered-chill",
      index: 19,
      name: "Staggered Chill",
      subtitle: "8 Fruit Cubes \xB7 Staggered Tray",
      difficulty: "Medium",
      description: "Eight offset fruit cubes in a staggered silicone tray \u2014 aim a smooth twist into the glass.",
      parTwists: 2,
      garnish: "cherry",
      tray: {
        cols: 4,
        rows: 2,
        layout: "staggered",
        halfW: 1.607,
        halfD: 0.76,
        spacingX: 0.57,
        spacingZ: 0.57,
        cavityHalfW: 0.215,
        cavityHalfD: 0.215,
        cavityDepth: 0.27,
        cavityShape: "square",
        stiffness: 1.17,
        releaseThresholdBase: 0.473,
        sweetMin: 0.455,
        sweetMax: 0.845,
        color: "#de8374",
        stressColor: "#bf6152",
        sheenColor: "#ffe3de",
        attenuationColor: "#8f4438"
      },
      ice: {
        shape: "fruit_cube",
        count: 8,
        pieceName: "fruit cubes",
        size: [
          0.36,
          0.31,
          0.36
        ],
        restitution: 0.28,
        friction: 0.18,
        tableLinearDamping: 1.18,
        tableAngularDamping: 1.22,
        launchSpread: 0.963,
        angularBias: 1.11,
        density: 1.02,
        tint: "#ff7b9c",
        palette: [
          "#ff6b8b",
          "#ffb347",
          "#9c72e8",
          "#6fd68f"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.66,
        bottomOuterR: 0.757,
        topOuterR: 0.997,
        wallThickness: 0.08,
        color: "#ffebd4",
        attenuationColor: "#d49557",
        rimColor: "#fff8f0"
      }
    },
    {
      id: "citrus-tilt",
      index: 20,
      name: "Citrus Splash",
      subtitle: "9 Citrus Slices \xB7 3\xD73 Tray",
      difficulty: "Medium",
      description: "Nine lively citrus slices launched cleanly into a chilled tumbler.",
      parTwists: 3,
      garnish: "citrus_wedge",
      tray: {
        cols: 3,
        rows: 3,
        layout: "grid",
        halfW: 1.185,
        halfD: 1.045,
        spacingX: 0.57,
        spacingZ: 0.57,
        cavityHalfW: 0.215,
        cavityHalfD: 0.215,
        cavityDepth: 0.23,
        cavityShape: "citrus",
        stiffness: 1.19,
        releaseThresholdBase: 0.476,
        sweetMin: 0.458,
        sweetMax: 0.842,
        color: "#e3a55b",
        stressColor: "#c48337",
        sheenColor: "#fff1d9",
        attenuationColor: "#915d1f"
      },
      ice: {
        shape: "citrus",
        count: 9,
        pieceName: "citrus slices",
        size: [
          0.38,
          0.16,
          0.38
        ],
        restitution: 0.3,
        friction: 0.18,
        tableLinearDamping: 1.15,
        tableAngularDamping: 1.18,
        launchSpread: 0.97,
        angularBias: 1.27,
        density: 0.92,
        tint: "#ffe052",
        palette: [
          "#ffe052",
          "#ff9b42",
          "#9be34d"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.66,
        bottomOuterR: 0.75,
        topOuterR: 0.99,
        wallThickness: 0.08,
        color: "#e3f7cf",
        attenuationColor: "#8dc45a",
        rimColor: "#f6ffeb"
      }
    },
    {
      id: "sphere-cube-duet",
      index: 21,
      name: "Sphere & Cube Duet",
      subtitle: "9 Spheres & Cubes \xB7 Staggered Tray",
      difficulty: "Tricky",
      description: "Alternating bouncy spheres and steady cubes on a staggered silicone tray.",
      parTwists: 3,
      garnish: "citrus_wedge",
      tray: {
        cols: 3,
        rows: 3,
        layout: "staggered",
        halfW: 1.304,
        halfD: 1.03,
        spacingX: 0.56,
        spacingZ: 0.56,
        cavityHalfW: 0.21,
        cavityHalfD: 0.21,
        cavityDepth: 0.27,
        cavityShape: "round",
        stiffness: 1.2,
        releaseThresholdBase: 0.479,
        sweetMin: 0.461,
        sweetMax: 0.839,
        color: "#6e84a3",
        stressColor: "#4e6485",
        sheenColor: "#dce8fa",
        attenuationColor: "#364863"
      },
      ice: {
        shape: "sphere_cube",
        count: 9,
        pieceName: "spheres & cubes",
        size: [
          0.36,
          0.33,
          0.36
        ],
        restitution: 0.31,
        friction: 0.15,
        tableLinearDamping: 1.12,
        tableAngularDamping: 1.16,
        launchSpread: 0.976,
        angularBias: 1.25,
        tint: "#dff6ff",
        palette: [
          "#d8f4ff",
          "#c7e9ff",
          "#e8f9ff"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.67,
        bottomOuterR: 0.744,
        topOuterR: 0.984,
        wallThickness: 0.08,
        color: "#d4ecff",
        attenuationColor: "#6cb0db",
        rimColor: "#f2faff"
      }
    },
    {
      id: "special-shapes",
      index: 22,
      name: "Star & Hex Bloom",
      subtitle: "7 Star & Hex Ice \xB7 Blossom Tray",
      difficulty: "Tricky",
      description: "Seven star and hex-prism crystals arranged in a blossom mould.",
      parTwists: 2,
      garnish: "umbrella",
      tray: {
        cols: 7,
        rows: 1,
        shape: "flower",
        layout: "radial",
        halfW: 1.36,
        halfD: 1.28,
        spacingX: 0.66,
        spacingZ: 0,
        cavityHalfW: 0.21,
        cavityHalfD: 0.21,
        cavityDepth: 0.27,
        cavityShape: "star",
        stiffness: 1.22,
        releaseThresholdBase: 0.482,
        sweetMin: 0.464,
        sweetMax: 0.836,
        color: "#8d6eb5",
        stressColor: "#6d4d96",
        sheenColor: "#e8dcff",
        attenuationColor: "#4e356e"
      },
      ice: {
        shape: "mixed",
        count: 7,
        pieceName: "star & hex ice",
        size: [
          0.37,
          0.28,
          0.37
        ],
        restitution: 0.31,
        friction: 0.15,
        tableLinearDamping: 1.13,
        tableAngularDamping: 1.17,
        launchSpread: 0.983,
        angularBias: 1.34,
        tint: "#daf5ff"
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.67,
        bottomOuterR: 0.737,
        topOuterR: 0.977,
        wallThickness: 0.08,
        color: "#ece0ff",
        attenuationColor: "#9978d1",
        rimColor: "#f9f5ff"
      }
    },
    {
      id: "berry-citrus-twist",
      index: 23,
      name: "Berry & Citrus Twist",
      subtitle: "10 Berries & Citrus \xB7 Diagonal Tray",
      difficulty: "Tricky",
      description: "Ten mixed berries and citrus wheels along a diagonal tray \u2014 mind the outer corners.",
      parTwists: 3,
      garnish: "citrus_wedge",
      tray: {
        cols: 5,
        rows: 2,
        layout: "diagonal",
        halfW: 1.655,
        halfD: 0.98,
        spacingX: 0.53,
        spacingZ: 0.53,
        cavityHalfW: 0.195,
        cavityHalfD: 0.195,
        cavityDepth: 0.25,
        cavityShape: "citrus",
        stiffness: 1.23,
        releaseThresholdBase: 0.485,
        sweetMin: 0.468,
        sweetMax: 0.833,
        color: "#db835e",
        stressColor: "#bd623d",
        sheenColor: "#ffe2d4",
        attenuationColor: "#8c4324"
      },
      ice: {
        shape: "berry_citrus",
        count: 10,
        pieceName: "berries & citrus",
        size: [
          0.344,
          0.223,
          0.344
        ],
        restitution: 0.31,
        friction: 0.18,
        tableLinearDamping: 1.14,
        tableAngularDamping: 1.18,
        launchSpread: 0.99,
        angularBias: 1.32,
        density: 0.96,
        tint: "#ff8a75",
        palette: [
          "#ff5c7c",
          "#ffd23f",
          "#ff9436",
          "#82d94c"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.67,
        bottomOuterR: 0.73,
        topOuterR: 0.97,
        wallThickness: 0.08,
        color: "#ffebd4",
        attenuationColor: "#d49557",
        rimColor: "#fff8f0"
      }
    },
    {
      id: "twin-sticks",
      index: 24,
      name: "Twin Ice Sticks",
      subtitle: "8 Ice Sticks \xB7 Staggered Tray",
      difficulty: "Tricky",
      description: "Eight staggered ice sticks popping cleanly into the glass.",
      parTwists: 3,
      garnish: "citrus_wedge",
      tray: {
        cols: 4,
        rows: 2,
        layout: "staggered",
        halfW: 1.316,
        halfD: 0.94,
        spacingX: 0.44,
        spacingZ: 0.74,
        cavityHalfW: 0.15,
        cavityHalfD: 0.31,
        cavityDepth: 0.26,
        cavityShape: "stick",
        stiffness: 1.24,
        releaseThresholdBase: 0.488,
        sweetMin: 0.471,
        sweetMax: 0.829,
        color: "#5ca69b",
        stressColor: "#3c877c",
        sheenColor: "#d1f5ef",
        attenuationColor: "#2a665d"
      },
      ice: {
        shape: "stick",
        count: 8,
        pieceName: "ice sticks",
        size: [
          0.22,
          0.24,
          0.56
        ],
        restitution: 0.28,
        friction: 0.16,
        tableLinearDamping: 1.16,
        tableAngularDamping: 1.2,
        launchSpread: 0.997,
        angularBias: 1.23,
        tint: "#d9f6ff"
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.67,
        bottomOuterR: 0.723,
        topOuterR: 0.963,
        wallThickness: 0.08,
        color: "#d8f2f6",
        attenuationColor: "#88cad6",
        rimColor: "#f5fdff"
      }
    },
    {
      id: "gliding-glass",
      index: 25,
      name: "Gliding Glass",
      subtitle: "9 Ice Cubes \xB7 3\xD73 Tray",
      difficulty: "Tricky",
      description: "Your first moving glass! Time your twists as the tumbler glides gently side to side.",
      parTwists: 3,
      garnish: "citrus_wedge",
      tray: {
        cols: 3,
        rows: 3,
        layout: "grid",
        halfW: 1.185,
        halfD: 1.045,
        spacingX: 0.57,
        spacingZ: 0.57,
        cavityHalfW: 0.215,
        cavityHalfD: 0.215,
        cavityDepth: 0.28,
        cavityShape: "square",
        stiffness: 1.26,
        releaseThresholdBase: 0.491,
        sweetMin: 0.474,
        sweetMax: 0.826,
        color: "#6ea8c9",
        stressColor: "#4c88ab",
        sheenColor: "#d9f1ff",
        attenuationColor: "#356582"
      },
      ice: {
        shape: "cube",
        count: 9,
        pieceName: "ice cubes",
        size: [
          0.36,
          0.32,
          0.36
        ],
        restitution: 0.25,
        friction: 0.16,
        tableLinearDamping: 1.18,
        tableAngularDamping: 1.22,
        launchSpread: 1.004,
        angularBias: 1.01,
        tint: "#dff5ff"
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.67,
        bottomOuterR: 0.716,
        topOuterR: 0.956,
        wallThickness: 0.08,
        color: "#d4ecff",
        attenuationColor: "#6cb0db",
        rimColor: "#f2faff",
        motion: {
          type: "swayX",
          amplitude: 0.28,
          speed: 0.78
        }
      }
    },
    {
      id: "crown-jewels",
      index: 26,
      name: "Crown Jewels",
      subtitle: "10 Jewel Treats \xB7 Chevron Tray",
      difficulty: "Tricky",
      description: "Ten faceted diamonds and berry hearts set in a sweeping chevron pattern.",
      parTwists: 3,
      garnish: "cherry",
      tray: {
        cols: 5,
        rows: 2,
        layout: "chevron",
        halfW: 1.655,
        halfD: 0.87,
        spacingX: 0.53,
        spacingZ: 0.53,
        cavityHalfW: 0.195,
        cavityHalfD: 0.195,
        cavityDepth: 0.27,
        cavityShape: "diamond",
        stiffness: 1.27,
        releaseThresholdBase: 0.494,
        sweetMin: 0.477,
        sweetMax: 0.823,
        color: "#8d6eb5",
        stressColor: "#6d4d96",
        sheenColor: "#e8dcff",
        attenuationColor: "#4e356e"
      },
      ice: {
        shape: "gem_heart",
        count: 10,
        pieceName: "jewel treats",
        size: [
          0.344,
          0.26,
          0.344
        ],
        restitution: 0.3,
        friction: 0.16,
        tableLinearDamping: 1.15,
        tableAngularDamping: 1.2,
        launchSpread: 1.01,
        angularBias: 1.33,
        density: 1,
        tint: "#ff8aa8",
        palette: [
          "#c7f0ff",
          "#ff6b8f",
          "#e8dcff"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.68,
        bottomOuterR: 0.71,
        topOuterR: 0.95,
        wallThickness: 0.08,
        color: "#ffdce8",
        attenuationColor: "#d17797",
        rimColor: "#fff5f8"
      }
    },
    {
      id: "lime-berry-spritz",
      index: 27,
      name: "Lime & Berry Spritz",
      subtitle: "10 Limes & Berries \xB7 Staggered Tray",
      difficulty: "Tricky",
      description: "Ten half limes and strawberries dropping into a softly swaying glass.",
      parTwists: 3,
      garnish: "citrus_wedge",
      tray: {
        cols: 5,
        rows: 2,
        layout: "staggered",
        halfW: 1.76,
        halfD: 0.712,
        spacingX: 0.522,
        spacingZ: 0.522,
        cavityHalfW: 0.191,
        cavityHalfD: 0.191,
        cavityDepth: 0.25,
        cavityShape: "round",
        stiffness: 1.29,
        releaseThresholdBase: 0.497,
        sweetMin: 0.48,
        sweetMax: 0.82,
        color: "#cf6972",
        stressColor: "#b04851",
        sheenColor: "#ffd9dd",
        attenuationColor: "#822e36"
      },
      ice: {
        shape: "citrus_berry",
        count: 10,
        pieceName: "limes & berries",
        size: [
          0.335,
          0.223,
          0.335
        ],
        restitution: 0.31,
        friction: 0.18,
        tableLinearDamping: 1.15,
        tableAngularDamping: 1.2,
        launchSpread: 1.017,
        angularBias: 1.35,
        density: 0.96,
        tint: "#ff6b81",
        palette: [
          "#99e854",
          "#eb3b5a",
          "#b5f268",
          "#fc5c65"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.68,
        bottomOuterR: 0.703,
        topOuterR: 0.943,
        wallThickness: 0.08,
        color: "#fad6df",
        attenuationColor: "#c96780",
        rimColor: "#fff2f5",
        motion: {
          type: "swayX",
          amplitude: 0.3,
          speed: 0.82
        }
      }
    },
    {
      id: "popsicle-fiesta",
      index: 28,
      name: "Popsicle Fiesta",
      subtitle: "6 Popsicles \xB7 Chevron Tray",
      difficulty: "Tricky",
      description: "Six colourful popsicles in a chevron line \u2014 twist smoothly into the glass.",
      parTwists: 3,
      garnish: "umbrella",
      tray: {
        cols: 6,
        rows: 1,
        layout: "chevron",
        halfW: 1.74,
        halfD: 0.72,
        spacingX: 0.47,
        spacingZ: 0.74,
        cavityHalfW: 0.165,
        cavityHalfD: 0.31,
        cavityDepth: 0.26,
        cavityShape: "popsicle",
        stiffness: 1.3,
        releaseThresholdBase: 0.5,
        sweetMin: 0.483,
        sweetMax: 0.817,
        color: "#de8374",
        stressColor: "#bf6152",
        sheenColor: "#ffe3de",
        attenuationColor: "#8f4438"
      },
      ice: {
        shape: "popsicle",
        count: 6,
        pieceName: "popsicles",
        size: [
          0.25,
          0.22,
          0.54
        ],
        restitution: 0.28,
        friction: 0.18,
        tableLinearDamping: 1.2,
        tableAngularDamping: 1.24,
        launchSpread: 1.024,
        angularBias: 1.28,
        density: 1,
        tint: "#ff8aa3",
        palette: [
          "#ff7096",
          "#ffb347",
          "#7dd87d",
          "#70c8ff"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.68,
        bottomOuterR: 0.696,
        topOuterR: 0.936,
        wallThickness: 0.08,
        color: "#ffebd4",
        attenuationColor: "#d49557",
        rimColor: "#fff8f0"
      }
    },
    {
      id: "tropical-mix",
      index: 29,
      name: "Tropical Blossom",
      subtitle: "7 Party Treats \xB7 Blossom Tray",
      difficulty: "Tricky",
      description: "Cubes, citrus, and stars bursting from a blossom tray into a gliding glass.",
      parTwists: 3,
      garnish: "umbrella",
      tray: {
        cols: 7,
        rows: 1,
        shape: "flower",
        layout: "radial",
        halfW: 1.36,
        halfD: 1.28,
        spacingX: 0.66,
        spacingZ: 0,
        cavityHalfW: 0.21,
        cavityHalfD: 0.21,
        cavityDepth: 0.26,
        cavityShape: "star",
        stiffness: 1.31,
        releaseThresholdBase: 0.503,
        sweetMin: 0.486,
        sweetMax: 0.814,
        color: "#5ca69b",
        stressColor: "#3c877c",
        sheenColor: "#d1f5ef",
        attenuationColor: "#2a665d"
      },
      ice: {
        shape: "party_mix",
        count: 7,
        pieceName: "party treats",
        size: [
          0.37,
          0.26,
          0.37
        ],
        restitution: 0.33,
        friction: 0.17,
        tableLinearDamping: 1.13,
        tableAngularDamping: 1.18,
        launchSpread: 1.031,
        angularBias: 1.4,
        density: 0.97,
        tint: "#ffe394",
        palette: [
          "#ff6b8b",
          "#ffd23f",
          "#78d5ff",
          "#82d94c"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.68,
        bottomOuterR: 0.689,
        topOuterR: 0.929,
        wallThickness: 0.08,
        color: "#d9f7ee",
        attenuationColor: "#6cc2a8",
        rimColor: "#f2fffb",
        motion: {
          type: "swayX",
          amplitude: 0.32,
          speed: 0.86
        }
      }
    },
    {
      id: "orchard-chevron",
      index: 30,
      name: "Orchard Chevron",
      subtitle: "10 Watermelon Wedges \xB7 Chevron Tray",
      difficulty: "Tricky",
      description: "Ten crisp watermelon wedges in a chevron layout targeting a chilled glass.",
      parTwists: 3,
      garnish: "umbrella",
      tray: {
        cols: 5,
        rows: 2,
        layout: "chevron",
        halfW: 1.655,
        halfD: 0.88,
        spacingX: 0.53,
        spacingZ: 0.54,
        cavityHalfW: 0.195,
        cavityHalfD: 0.2,
        cavityDepth: 0.24,
        cavityShape: "watermelon",
        stiffness: 1.33,
        releaseThresholdBase: 0.506,
        sweetMin: 0.489,
        sweetMax: 0.811,
        color: "#63a67d",
        stressColor: "#44875e",
        sheenColor: "#d6f5e2",
        attenuationColor: "#2f6645"
      },
      ice: {
        shape: "watermelon",
        count: 10,
        pieceName: "watermelon wedges",
        size: [
          0.353,
          0.149,
          0.372
        ],
        restitution: 0.32,
        friction: 0.18,
        tableLinearDamping: 1.16,
        tableAngularDamping: 1.2,
        launchSpread: 1.038,
        angularBias: 1.36,
        density: 0.96,
        tint: "#ff5268",
        palette: [
          "#ff5268",
          "#ff6b7d",
          "#eb3d56"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.69,
        bottomOuterR: 0.682,
        topOuterR: 0.922,
        wallThickness: 0.08,
        color: "#e3f7cf",
        attenuationColor: "#8dc45a",
        rimColor: "#f6ffeb"
      }
    },
    {
      id: "peach-spritz",
      index: 31,
      name: "Peach Fizz Tray",
      subtitle: "12 Fruit Cubes \xB7 4\xD73 Tray",
      difficulty: "Tricky",
      description: "Your first 12-piece tray! Pace your twists so the fizz settles without overflowing.",
      parTwists: 3,
      garnish: "umbrella",
      tray: {
        cols: 4,
        rows: 3,
        layout: "grid",
        halfW: 1.386,
        halfD: 0.982,
        spacingX: 0.528,
        spacingZ: 0.528,
        cavityHalfW: 0.194,
        cavityHalfD: 0.194,
        cavityDepth: 0.27,
        cavityShape: "square",
        stiffness: 1.34,
        releaseThresholdBase: 0.509,
        sweetMin: 0.492,
        sweetMax: 0.808,
        color: "#e3a55b",
        stressColor: "#c48337",
        sheenColor: "#fff1d9",
        attenuationColor: "#915d1f"
      },
      ice: {
        shape: "fruit_cube",
        count: 12,
        pieceName: "fruit cubes",
        size: [
          0.324,
          0.279,
          0.324
        ],
        restitution: 0.29,
        friction: 0.18,
        tableLinearDamping: 1.18,
        tableAngularDamping: 1.22,
        launchSpread: 1.045,
        angularBias: 1.15,
        density: 1.02,
        tint: "#ff7b9c",
        palette: [
          "#ff6b8b",
          "#ffb347",
          "#9c72e8",
          "#6fd68f"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.69,
        bottomOuterR: 0.675,
        topOuterR: 0.915,
        wallThickness: 0.08,
        color: "#ffebd4",
        attenuationColor: "#d49557",
        rimColor: "#fff8f0"
      }
    },
    {
      id: "diagonal-stars",
      index: 32,
      name: "Diagonal Stars",
      subtitle: "10 Star & Hex Ice \xB7 Diagonal Tray",
      difficulty: "Tricky",
      description: "Ten angled star and hex crystals aiming for a briskly swaying glass.",
      parTwists: 3,
      garnish: "citrus_wedge",
      tray: {
        cols: 5,
        rows: 2,
        layout: "diagonal",
        halfW: 1.655,
        halfD: 0.98,
        spacingX: 0.53,
        spacingZ: 0.53,
        cavityHalfW: 0.195,
        cavityHalfD: 0.195,
        cavityDepth: 0.27,
        cavityShape: "star",
        stiffness: 1.36,
        releaseThresholdBase: 0.512,
        sweetMin: 0.495,
        sweetMax: 0.805,
        color: "#9c84c7",
        stressColor: "#7a5fad",
        sheenColor: "#ece3ff",
        attenuationColor: "#584182"
      },
      ice: {
        shape: "mixed",
        count: 10,
        pieceName: "star & hex ice",
        size: [
          0.344,
          0.26,
          0.344
        ],
        restitution: 0.32,
        friction: 0.15,
        tableLinearDamping: 1.13,
        tableAngularDamping: 1.17,
        launchSpread: 1.051,
        angularBias: 1.37,
        tint: "#daf5ff"
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.69,
        bottomOuterR: 0.669,
        topOuterR: 0.909,
        wallThickness: 0.08,
        color: "#ece0ff",
        attenuationColor: "#9978d1",
        rimColor: "#f9f5ff",
        motion: {
          type: "swayX",
          amplitude: 0.35,
          speed: 0.9
        }
      }
    },
    {
      id: "strawberry-swirl",
      index: 33,
      name: "Strawberry Swirl",
      subtitle: "9 Strawberries \xB7 Diagonal Tray",
      difficulty: "Tricky",
      description: "Nine strawberries from a diagonal tray into a gently gliding glass.",
      parTwists: 3,
      garnish: "cherry",
      tray: {
        cols: 3,
        rows: 3,
        layout: "diagonal",
        halfW: 1.14,
        halfD: 1.21,
        spacingX: 0.54,
        spacingZ: 0.58,
        cavityHalfW: 0.2,
        cavityHalfD: 0.22,
        cavityDepth: 0.27,
        cavityShape: "strawberry",
        stiffness: 1.37,
        releaseThresholdBase: 0.515,
        sweetMin: 0.498,
        sweetMax: 0.802,
        color: "#cf6972",
        stressColor: "#b04851",
        sheenColor: "#ffd9dd",
        attenuationColor: "#822e36"
      },
      ice: {
        shape: "strawberry",
        count: 9,
        pieceName: "strawberries",
        size: [
          0.35,
          0.3,
          0.4
        ],
        restitution: 0.3,
        friction: 0.19,
        tableLinearDamping: 1.18,
        tableAngularDamping: 1.22,
        launchSpread: 1.058,
        angularBias: 1.32,
        density: 1.02,
        tint: "#eb3b5a",
        palette: [
          "#eb3b5a",
          "#fc5c65",
          "#d6304c"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.69,
        bottomOuterR: 0.662,
        topOuterR: 0.902,
        wallThickness: 0.08,
        color: "#fad6df",
        attenuationColor: "#c96780",
        rimColor: "#fff2f5",
        motion: {
          type: "swayX",
          amplitude: 0.36,
          speed: 0.94
        }
      }
    },
    {
      id: "honeycomb-glide",
      index: 34,
      name: "Honeycomb Glide",
      subtitle: "12 Honeycombs \xB7 Staggered Tray",
      difficulty: "Master",
      description: "Twelve weighty honeycomb tiles on a firm staggered tray \u2014 manage the fizz as the glass glides.",
      parTwists: 3,
      garnish: "umbrella",
      tray: {
        cols: 4,
        rows: 3,
        layout: "staggered",
        halfW: 1.49,
        halfD: 0.967,
        spacingX: 0.518,
        spacingZ: 0.518,
        cavityHalfW: 0.189,
        cavityHalfD: 0.189,
        cavityDepth: 0.27,
        cavityShape: "hexagon",
        stiffness: 1.39,
        releaseThresholdBase: 0.518,
        sweetMin: 0.501,
        sweetMax: 0.799,
        color: "#d49a42",
        stressColor: "#b57722",
        sheenColor: "#fff0cc",
        attenuationColor: "#875512"
      },
      ice: {
        shape: "honeycomb",
        count: 12,
        pieceName: "honeycombs",
        size: [
          0.342,
          0.225,
          0.342
        ],
        restitution: 0.29,
        friction: 0.19,
        tableLinearDamping: 1.22,
        tableAngularDamping: 1.25,
        launchSpread: 1.065,
        angularBias: 1.28,
        density: 1.06,
        tint: "#f7b733",
        palette: [
          "#f7b733",
          "#ffd452",
          "#e89623"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.7,
        bottomOuterR: 0.655,
        topOuterR: 0.895,
        wallThickness: 0.08,
        color: "#fff0cc",
        attenuationColor: "#d49e46",
        rimColor: "#fffaf0",
        motion: {
          type: "swayX",
          amplitude: 0.36,
          speed: 0.95
        }
      }
    },
    {
      id: "drifting-pops",
      index: 35,
      name: "Drifting Popsicles",
      subtitle: "5 Popsicles \xB7 5\xD71 Tray",
      difficulty: "Master",
      description: "Five long popsicles over a fast-drifting glass \u2014 lead your shots carefully!",
      parTwists: 3,
      garnish: "umbrella",
      tray: {
        cols: 5,
        rows: 1,
        layout: "grid",
        halfW: 1.505,
        halfD: 0.57,
        spacingX: 0.47,
        spacingZ: 0.74,
        cavityHalfW: 0.165,
        cavityHalfD: 0.31,
        cavityDepth: 0.26,
        cavityShape: "popsicle",
        stiffness: 1.4,
        releaseThresholdBase: 0.52,
        sweetMin: 0.504,
        sweetMax: 0.796,
        color: "#d4708f",
        stressColor: "#b54c6d",
        sheenColor: "#ffdce7",
        attenuationColor: "#87334e"
      },
      ice: {
        shape: "popsicle",
        count: 5,
        pieceName: "popsicles",
        size: [
          0.25,
          0.22,
          0.54
        ],
        restitution: 0.29,
        friction: 0.18,
        tableLinearDamping: 1.2,
        tableAngularDamping: 1.24,
        launchSpread: 1.072,
        angularBias: 1.3,
        density: 1,
        tint: "#ff8aa3",
        palette: [
          "#ff7096",
          "#ffb347",
          "#7dd87d",
          "#70c8ff"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.7,
        bottomOuterR: 0.648,
        topOuterR: 0.888,
        wallThickness: 0.08,
        color: "#ffdce8",
        attenuationColor: "#d17797",
        rimColor: "#fff5f8",
        motion: {
          type: "swayX",
          amplitude: 0.42,
          speed: 1.05
        }
      }
    },
    {
      id: "citrus-orchard",
      index: 36,
      name: "Citrus Orchard",
      subtitle: "12 Berries & Citrus \xB7 Staggered Tray",
      difficulty: "Master",
      description: "Twelve mixed berries and citrus wheels on a firm tray \u2014 keep the foam calm.",
      parTwists: 3,
      garnish: "citrus_wedge",
      tray: {
        cols: 4,
        rows: 3,
        layout: "staggered",
        halfW: 1.49,
        halfD: 0.967,
        spacingX: 0.518,
        spacingZ: 0.518,
        cavityHalfW: 0.189,
        cavityHalfD: 0.189,
        cavityDepth: 0.25,
        cavityShape: "citrus",
        stiffness: 1.41,
        releaseThresholdBase: 0.523,
        sweetMin: 0.507,
        sweetMax: 0.793,
        color: "#78ad7a",
        stressColor: "#558c57",
        sheenColor: "#dcf7dd",
        attenuationColor: "#3c6b3e"
      },
      ice: {
        shape: "berry_citrus",
        count: 12,
        pieceName: "berries & citrus",
        size: [
          0.333,
          0.216,
          0.333
        ],
        restitution: 0.32,
        friction: 0.18,
        tableLinearDamping: 1.14,
        tableAngularDamping: 1.18,
        launchSpread: 1.079,
        angularBias: 1.37,
        density: 0.96,
        tint: "#ff8a75",
        palette: [
          "#ff5c7c",
          "#ffd23f",
          "#ff9436",
          "#82d94c"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.7,
        bottomOuterR: 0.641,
        topOuterR: 0.881,
        wallThickness: 0.08,
        color: "#e3f7cf",
        attenuationColor: "#8dc45a",
        rimColor: "#f6ffeb",
        motion: {
          type: "swayX",
          amplitude: 0.38,
          speed: 0.98
        }
      }
    },
    {
      id: "tropical-slice-medley",
      index: 37,
      name: "Tropical Medley",
      subtitle: "7 Tropical Slices \xB7 Blossom Tray",
      difficulty: "Master",
      description: "Half limes, watermelon, and starfruit from a blossom mould into a swaying glass.",
      parTwists: 3,
      garnish: "umbrella",
      tray: {
        cols: 7,
        rows: 1,
        shape: "flower",
        layout: "radial",
        halfW: 1.36,
        halfD: 1.28,
        spacingX: 0.66,
        spacingZ: 0,
        cavityHalfW: 0.205,
        cavityHalfD: 0.205,
        cavityDepth: 0.23,
        cavityShape: "starfruit",
        stiffness: 1.43,
        releaseThresholdBase: 0.526,
        sweetMin: 0.51,
        sweetMax: 0.79,
        color: "#5ca69b",
        stressColor: "#3c877c",
        sheenColor: "#d1f5ef",
        attenuationColor: "#2a665d"
      },
      ice: {
        shape: "tropical_slice",
        count: 7,
        pieceName: "tropical slices",
        size: [
          0.37,
          0.16,
          0.37
        ],
        restitution: 0.33,
        friction: 0.17,
        tableLinearDamping: 1.14,
        tableAngularDamping: 1.18,
        launchSpread: 1.085,
        angularBias: 1.45,
        density: 0.94,
        tint: "#ff6b7d",
        palette: [
          "#ff5268",
          "#e8e04d",
          "#99e854"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.7,
        bottomOuterR: 0.635,
        topOuterR: 0.875,
        wallThickness: 0.08,
        color: "#d9f7ee",
        attenuationColor: "#6cc2a8",
        rimColor: "#f2fffb",
        motion: {
          type: "swayX",
          amplitude: 0.34,
          speed: 0.96
        }
      }
    },
    {
      id: "crystal-heartbeat",
      index: 38,
      name: "Crystal Heartbeat",
      subtitle: "6 Heart Cubes \xB7 Heart Tray",
      difficulty: "Master",
      description: "Your first orbiting glass! Catch six hearts as the tumbler traces a smooth circle.",
      parTwists: 3,
      garnish: "cherry",
      tray: {
        cols: 6,
        rows: 1,
        shape: "heart",
        layout: "heart",
        halfW: 1.34,
        halfD: 1.26,
        spacingX: 0,
        spacingZ: 0,
        cavityHalfW: 0.205,
        cavityHalfD: 0.21,
        cavityDepth: 0.27,
        cavityShape: "heart",
        stiffness: 1.44,
        releaseThresholdBase: 0.529,
        sweetMin: 0.514,
        sweetMax: 0.786,
        color: "#d4708f",
        stressColor: "#b54c6d",
        sheenColor: "#ffdce7",
        attenuationColor: "#87334e"
      },
      ice: {
        shape: "heart",
        count: 6,
        pieceName: "heart cubes",
        size: [
          0.38,
          0.25,
          0.38
        ],
        restitution: 0.3,
        friction: 0.18,
        tableLinearDamping: 1.2,
        tableAngularDamping: 1.25,
        launchSpread: 1.092,
        angularBias: 1.29,
        density: 1.04,
        tint: "#ff7096",
        palette: [
          "#ff5c8a",
          "#ff8fab",
          "#e04f7b"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.7,
        bottomOuterR: 0.628,
        topOuterR: 0.868,
        wallThickness: 0.08,
        color: "#ffdce8",
        attenuationColor: "#d17797",
        rimColor: "#fff5f8",
        motion: {
          type: "orbit",
          amplitude: 0.3,
          speed: 0.92
        }
      }
    },
    {
      id: "lime-precision-twist",
      index: 39,
      name: "Lime Precision",
      subtitle: "12 Lime Slices \xB7 4\xD73 Tray",
      difficulty: "Master",
      description: "Twelve nimble half-lime slices with a tight sweet spot \u2014 pace every splash.",
      parTwists: 3,
      garnish: "citrus_wedge",
      tray: {
        cols: 4,
        rows: 3,
        layout: "grid",
        halfW: 1.366,
        halfD: 0.94,
        spacingX: 0.518,
        spacingZ: 0.5,
        cavityHalfW: 0.189,
        cavityHalfD: 0.18,
        cavityDepth: 0.22,
        cavityShape: "half_lime",
        stiffness: 1.46,
        releaseThresholdBase: 0.532,
        sweetMin: 0.517,
        sweetMax: 0.783,
        color: "#78ad7a",
        stressColor: "#558c57",
        sheenColor: "#dcf7dd",
        attenuationColor: "#3c6b3e"
      },
      ice: {
        shape: "half_lime",
        count: 12,
        pieceName: "lime slices",
        size: [
          0.342,
          0.135,
          0.324
        ],
        restitution: 0.33,
        friction: 0.17,
        tableLinearDamping: 1.12,
        tableAngularDamping: 1.16,
        launchSpread: 1.099,
        angularBias: 1.42,
        density: 0.9,
        tint: "#99e854",
        palette: [
          "#99e854",
          "#b5f268",
          "#7cd943"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.71,
        bottomOuterR: 0.621,
        topOuterR: 0.861,
        wallThickness: 0.08,
        color: "#e3f7cf",
        attenuationColor: "#8dc45a",
        rimColor: "#f6ffeb",
        motion: {
          type: "swayX",
          amplitude: 0.38,
          speed: 1.02
        }
      }
    },
    {
      id: "master-tray",
      index: 40,
      name: "Firm Master Tray",
      subtitle: "9 Ice Cubes \xB7 Diagonal Tray",
      difficulty: "Master",
      description: "High-resistance silicone and an orbiting glass with three Golden Bonus cubes.",
      parTwists: 3,
      garnish: "citrus_wedge",
      tray: {
        cols: 3,
        rows: 3,
        layout: "diagonal",
        halfW: 1.185,
        halfD: 1.195,
        spacingX: 0.57,
        spacingZ: 0.57,
        cavityHalfW: 0.215,
        cavityHalfD: 0.215,
        cavityDepth: 0.28,
        cavityShape: "square",
        stiffness: 1.47,
        releaseThresholdBase: 0.535,
        sweetMin: 0.52,
        sweetMax: 0.78,
        color: "#6e84a3",
        stressColor: "#4e6485",
        sheenColor: "#dce8fa",
        attenuationColor: "#364863"
      },
      ice: {
        shape: "cube",
        count: 9,
        pieceName: "ice cubes",
        size: [
          0.36,
          0.32,
          0.36
        ],
        restitution: 0.27,
        friction: 0.16,
        tableLinearDamping: 1.18,
        tableAngularDamping: 1.22,
        launchSpread: 1.106,
        angularBias: 1.06,
        tint: "#dff5ff"
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.71,
        bottomOuterR: 0.614,
        topOuterR: 0.854,
        wallThickness: 0.08,
        color: "#d8f2f6",
        attenuationColor: "#88cad6",
        rimColor: "#f5fdff",
        motion: {
          type: "orbit",
          amplitude: 0.32,
          speed: 0.98
        }
      }
    },
    {
      id: "pearl-cascade",
      index: 41,
      name: "Pearl Cascade",
      subtitle: "12 Spheres & Cubes \xB7 Diagonal Tray",
      difficulty: "Master",
      description: "Twelve bouncy spheres and crisp cubes from a diagonal tray into an orbiting glass.",
      parTwists: 3,
      garnish: "cherry",
      tray: {
        cols: 4,
        rows: 3,
        layout: "diagonal",
        halfW: 1.366,
        halfD: 1.172,
        spacingX: 0.518,
        spacingZ: 0.518,
        cavityHalfW: 0.189,
        cavityHalfD: 0.189,
        cavityDepth: 0.27,
        cavityShape: "round",
        stiffness: 1.48,
        releaseThresholdBase: 0.538,
        sweetMin: 0.523,
        sweetMax: 0.777,
        color: "#5c8bc2",
        stressColor: "#3c6aa1",
        sheenColor: "#d6ebff",
        attenuationColor: "#2b4d78"
      },
      ice: {
        shape: "sphere_cube",
        count: 12,
        pieceName: "spheres & cubes",
        size: [
          0.324,
          0.297,
          0.324
        ],
        restitution: 0.33,
        friction: 0.15,
        tableLinearDamping: 1.12,
        tableAngularDamping: 1.16,
        launchSpread: 1.113,
        angularBias: 1.33,
        tint: "#dff6ff",
        palette: [
          "#d8f4ff",
          "#c7e9ff",
          "#e8f9ff"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.71,
        bottomOuterR: 0.607,
        topOuterR: 0.847,
        wallThickness: 0.08,
        color: "#d4ecff",
        attenuationColor: "#6cb0db",
        rimColor: "#f2faff",
        motion: {
          type: "orbit",
          amplitude: 0.32,
          speed: 0.98
        }
      }
    },
    {
      id: "prism-precision",
      index: 42,
      name: "Prism Precision",
      subtitle: "12 Diamond Gems \xB7 4\xD73 Tray",
      difficulty: "Master",
      description: "Twelve lively diamond gems in firm silicone \u2014 narrow rim, narrow sweet spot, big reward.",
      parTwists: 3,
      garnish: "citrus_wedge",
      tray: {
        cols: 4,
        rows: 3,
        layout: "grid",
        halfW: 1.386,
        halfD: 0.982,
        spacingX: 0.528,
        spacingZ: 0.528,
        cavityHalfW: 0.194,
        cavityHalfD: 0.194,
        cavityDepth: 0.28,
        cavityShape: "diamond",
        stiffness: 1.5,
        releaseThresholdBase: 0.541,
        sweetMin: 0.526,
        sweetMax: 0.774,
        color: "#5c8bc2",
        stressColor: "#3c6aa1",
        sheenColor: "#d6ebff",
        attenuationColor: "#2b4d78"
      },
      ice: {
        shape: "diamond",
        count: 12,
        pieceName: "diamond gems",
        size: [
          0.342,
          0.306,
          0.342
        ],
        restitution: 0.33,
        friction: 0.14,
        tableLinearDamping: 1.12,
        tableAngularDamping: 1.18,
        launchSpread: 1.12,
        angularBias: 1.43,
        tint: "#d9f4ff",
        palette: [
          "#c7f0ff",
          "#e8dcff",
          "#ccf7f0"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.71,
        bottomOuterR: 0.6,
        topOuterR: 0.84,
        wallThickness: 0.08,
        color: "#ece0ff",
        attenuationColor: "#9978d1",
        rimColor: "#f9f5ff",
        motion: {
          type: "orbit",
          amplitude: 0.34,
          speed: 1.02
        }
      }
    },
    {
      id: "perfect-drink-royale",
      index: 43,
      name: "Party Mix Royale",
      subtitle: "12 Party Treats \xB7 Staggered Tray",
      difficulty: "Master",
      description: "Twelve cubes, citrus slices, and stars on a staggered master tray over an orbiting glass.",
      parTwists: 4,
      garnish: "umbrella",
      tray: {
        cols: 4,
        rows: 3,
        layout: "staggered",
        halfW: 1.49,
        halfD: 0.967,
        spacingX: 0.518,
        spacingZ: 0.518,
        cavityHalfW: 0.189,
        cavityHalfD: 0.189,
        cavityDepth: 0.26,
        cavityShape: "star",
        stiffness: 1.51,
        releaseThresholdBase: 0.544,
        sweetMin: 0.529,
        sweetMax: 0.771,
        color: "#8d6eb5",
        stressColor: "#6d4d96",
        sheenColor: "#e8dcff",
        attenuationColor: "#4e356e"
      },
      ice: {
        shape: "party_mix",
        count: 12,
        pieceName: "party treats",
        size: [
          0.333,
          0.234,
          0.333
        ],
        restitution: 0.34,
        friction: 0.17,
        tableLinearDamping: 1.13,
        tableAngularDamping: 1.18,
        launchSpread: 1.126,
        angularBias: 1.45,
        density: 0.97,
        tint: "#ffe394",
        palette: [
          "#ff6b8b",
          "#ffd23f",
          "#78d5ff",
          "#82d94c"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.72,
        bottomOuterR: 0.594,
        topOuterR: 0.834,
        wallThickness: 0.08,
        color: "#ffebd4",
        attenuationColor: "#d49557",
        rimColor: "#fff8f0",
        motion: {
          type: "orbit",
          amplitude: 0.35,
          speed: 1.05
        }
      }
    },
    {
      id: "grand-mixologist",
      index: 44,
      name: "Grand Mixologist",
      subtitle: "12 Royal Treats \xB7 Staggered Tray",
      difficulty: "Master",
      description: "Diamonds, hearts, starfruit, and honeycombs with three Golden Bonus pieces into an orbiting glass!",
      parTwists: 4,
      garnish: "umbrella",
      tray: {
        cols: 4,
        rows: 3,
        layout: "staggered",
        halfW: 1.472,
        halfD: 0.955,
        spacingX: 0.51,
        spacingZ: 0.51,
        cavityHalfW: 0.185,
        cavityHalfD: 0.185,
        cavityDepth: 0.26,
        cavityShape: "hexagon",
        stiffness: 1.53,
        releaseThresholdBase: 0.547,
        sweetMin: 0.532,
        sweetMax: 0.768,
        color: "#8d6eb5",
        stressColor: "#6d4d96",
        sheenColor: "#e8dcff",
        attenuationColor: "#4e356e"
      },
      ice: {
        shape: "royal_mix",
        count: 12,
        pieceName: "royal treats",
        size: [
          0.324,
          0.225,
          0.324
        ],
        restitution: 0.34,
        friction: 0.17,
        tableLinearDamping: 1.14,
        tableAngularDamping: 1.18,
        launchSpread: 1.133,
        angularBias: 1.48,
        density: 1,
        tint: "#d9c7ff",
        palette: [
          "#78d5ff",
          "#ff6b94",
          "#e8e04d",
          "#f7b733"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.72,
        bottomOuterR: 0.587,
        topOuterR: 0.827,
        wallThickness: 0.08,
        color: "#ece0ff",
        attenuationColor: "#9978d1",
        rimColor: "#f9f5ff",
        motion: {
          type: "orbit",
          amplitude: 0.36,
          speed: 1.08
        }
      }
    },
    {
      id: "summer-fruit-finale",
      index: 45,
      name: "Perfect Drink Finale",
      subtitle: "12 Summer Treats \xB7 Chevron Tray",
      difficulty: "Master",
      description: "The ultimate 12-piece summer medley \u2014 limes, berries, melon, and starfruit into a brisk orbiting glass!",
      parTwists: 4,
      garnish: "umbrella",
      tray: {
        cols: 4,
        rows: 3,
        layout: "chevron",
        halfW: 1.35,
        halfD: 1.105,
        spacingX: 0.51,
        spacingZ: 0.51,
        cavityHalfW: 0.185,
        cavityHalfD: 0.185,
        cavityDepth: 0.25,
        cavityShape: "round",
        stiffness: 1.54,
        releaseThresholdBase: 0.55,
        sweetMin: 0.535,
        sweetMax: 0.765,
        color: "#db835e",
        stressColor: "#bd623d",
        sheenColor: "#ffe2d4",
        attenuationColor: "#8c4324"
      },
      ice: {
        shape: "summer_mix",
        count: 12,
        pieceName: "summer treats",
        size: [
          0.324,
          0.198,
          0.324
        ],
        restitution: 0.35,
        friction: 0.17,
        tableLinearDamping: 1.13,
        tableAngularDamping: 1.17,
        launchSpread: 1.14,
        angularBias: 1.51,
        density: 0.96,
        tint: "#ff8a65",
        palette: [
          "#99e854",
          "#eb3b5a",
          "#ff5268",
          "#e8e04d"
        ]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.72,
        bottomOuterR: 0.58,
        topOuterR: 0.82,
        wallThickness: 0.08,
        color: "#d9f7ee",
        attenuationColor: "#6cc2a8",
        rimColor: "#f2fffb",
        motion: {
          type: "orbit",
          amplitude: 0.36,
          speed: 1.12
        }
      }
    }
  ]
};

// src/moreIce.ts
import * as THREE from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";
var TAU = Math.PI * 2;
function blob(circles, ox = 0, oy = 0, n = 84) {
  const rad = [];
  for (let i = 0; i < n; i++) {
    const dx = Math.cos(i / n * TAU);
    const dy = Math.sin(i / n * TAU);
    let far = 0.02;
    for (const [cx, cy, r] of circles) {
      const b = (cx - ox) * dx + (cy - oy) * dy;
      const disc = b * b - ((cx - ox) ** 2 + (cy - oy) ** 2 - r * r);
      if (disc >= 0) far = Math.max(far, b + Math.sqrt(disc));
    }
    rad.push(far);
  }
  return rad.map((_, i) => {
    const r = (rad[(i + n - 1) % n] + rad[i] * 2 + rad[(i + 1) % n]) / 4;
    return [ox + Math.cos(i / n * TAU) * r, oy + Math.sin(i / n * TAU) * r];
  });
}
function rounded(pts, r) {
  const out = [];
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const [p, c, q] = [pts[(i + n - 1) % n], pts[i], pts[(i + 1) % n]];
    const dp = Math.hypot(p[0] - c[0], p[1] - c[1]);
    const dq = Math.hypot(q[0] - c[0], q[1] - c[1]);
    const k = Math.min(r, dp * 0.45, dq * 0.45);
    const a = [c[0] + (p[0] - c[0]) * k / dp, c[1] + (p[1] - c[1]) * k / dp];
    const b = [c[0] + (q[0] - c[0]) * k / dq, c[1] + (q[1] - c[1]) * k / dq];
    for (let t = 0; t <= 4; t++) {
      const u4 = t / 4;
      const w = 1 - u4;
      out.push([w * w * a[0] + 2 * w * u4 * c[0] + u4 * u4 * b[0], w * w * a[1] + 2 * w * u4 * c[1] + u4 * u4 * b[1]]);
    }
  }
  return out;
}
var smooth = (pts, n) => new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, "centripetal").getPoints(n).slice(0, -1).map((v2) => [v2.x, v2.y]);
var turn = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
var PINEAPPLE = blob([[0, -0.14, 0.3], [0, -0.2, 0.3]], 0, -0.17);
var LEAVES = rounded([[-0.1, 0.05], [-0.27, 0.24], [-0.13, 0.25], [-0.17, 0.42], [-0.05, 0.34], [0, 0.5], [0.05, 0.34], [0.17, 0.42], [0.13, 0.25], [0.27, 0.24], [0.1, 0.05]], 0.03);
var INK = "#2a1a3a";
var CREAM = "#fff4e2";
var EXTRA = {
  snowflake: {
    name: "Snowflake",
    piece: "snowflakes",
    look: "ice",
    colors: ["#d8f4ff", "#c7e9ff", "#e8f9ff"],
    tray: "#5b8ec4",
    flight: "starfruit",
    thick: 0.5,
    bevel: 0.05,
    outline: () => {
      const arm = [[0.17, -0.055], [0.26, -0.055], [0.32, -0.16], [0.4, -0.12], [0.37, -0.055], [0.5, -0.05], [0.5, 0.05], [0.37, 0.055], [0.4, 0.12], [0.32, 0.16], [0.26, 0.055], [0.17, 0.055]];
      return rounded(Array.from({ length: 6 }, (_, k) => arm.map(([x, y]) => turn(x, y, k * TAU / 6 + Math.PI / 6))).flat(), 0.02);
    },
    details: (p) => {
      for (let k = 0; k < 6; k++) p.line("#ffffff", turn(0.06, 0, k * TAU / 6 + Math.PI / 6), turn(0.42, 0, k * TAU / 6 + Math.PI / 6), 0.022);
      p.dome("#ffffff", 0, 0, 0.07);
    }
  },
  moon: {
    name: "Moon",
    piece: "moons",
    look: "fruit",
    colors: ["#4aa8ff", "#8f6bff", "#3fd0e8"],
    tray: "#4b4a8f",
    flight: "watermelon",
    thick: 0.56,
    outline: () => {
      const pts = [];
      for (let i = 0; i <= 26; i++) {
        const a = 0.92 + i / 26 * (TAU - 1.84);
        pts.push([Math.cos(a) * 0.5, Math.sin(a) * 0.5]);
      }
      for (let i = 1; i < 16; i++) {
        const a = -2.02 - i / 16 * (TAU - 4.04);
        pts.push([0.4 + Math.cos(a) * 0.42, Math.sin(a) * 0.42]);
      }
      return smooth(pts, 64);
    },
    details: (p) => {
      for (let i = 0; i < 5; i++) {
        const a = Math.PI + 0.75 - i * 0.16;
        const b = a - 0.16;
        p.line(INK, [-0.25 + Math.cos(a) * 0.075, 0.1 + Math.sin(a) * 0.075], [-0.25 + Math.cos(b + 0) * 0.075, 0.1 + Math.sin(b) * 0.075], 0.016);
      }
      p.dome(CREAM, -0.16, 0.33, 0.045);
      p.dome(CREAM, -0.3, -0.16, 0.055);
      p.dome(CREAM, -0.08, -0.35, 0.04);
    }
  },
  blossom: {
    name: "Blossom",
    piece: "blossoms",
    look: "fruit",
    colors: ["#ff6fae", "#c77dff", "#ff8a5c"],
    tray: "#6fae7c",
    flight: "starfruit",
    thick: 0.48,
    outline: () => blob(Array.from({ length: 5 }, (_, k) => [...turn(0.27, 0, k * TAU / 5 + TAU / 4), 0.215]).concat([[0, 0, 0.22]])),
    details: (p) => {
      for (let k = 0; k < 5; k++) {
        const a = k * TAU / 5 + TAU / 4;
        p.line(CREAM, turn(0.15, 0, a), turn(0.33, 0, a), 0.018);
      }
      p.dome("#ffd23f", 0, 0, 0.125, 0.125, 0.09);
    }
  },
  donut: {
    name: "Donut",
    piece: "donuts",
    look: "fruit",
    colors: ["#ff5fa2", "#7a5cff", "#22c7b8"],
    tray: "#e2a35c",
    flight: "half_lime",
    thick: 0.62,
    outline: () => blob([[0, 0, 0.5]], 0, 0, 40),
    geo: (s, h) => {
      const g = new THREE.TorusGeometry(s * 0.325, s * 0.175, 10, 28);
      g.scale(1, 1, h / (s * 0.35));
      return g;
    },
    details: (p) => {
      const c = ["#ffffff", "#ffe14d", "#6ff0ff", "#ffffff", "#ffb02e"];
      for (let k = 0; k < 13; k++) {
        const a = k * 2.399;
        const r = 0.27 + k * 7 % 5 * 0.028;
        const m = turn(r, 0, a);
        const d = turn(0.032, 0, k * 1.7);
        p.line(c[k % 5], [m[0] - d[0], m[1] - d[1]], [m[0] + d[0], m[1] + d[1]], 0.021);
      }
    }
  },
  bear: {
    name: "Bear",
    piece: "bears",
    look: "fruit",
    colors: ["#ff4f5e", "#2fc46b", "#ff9a2e", "#3fa9ff"],
    tray: "#c98a5a",
    flight: "standard",
    thick: 0.6,
    outline: () => blob([[0, -0.06, 0.4], [-0.31, 0.29, 0.165], [0.31, 0.29, 0.165], [0.08, -0.08, 0.4], [-0.08, -0.08, 0.4]]),
    details: (p) => {
      p.dome(CREAM, 0, -0.17, 0.17, 0.125, 0.07);
      p.dome(INK, 0, -0.115, 0.06, 0.042, 0.105);
      p.dome(INK, -0.17, 0.05, 0.043, 0.052);
      p.dome(INK, 0.17, 0.05, 0.043, 0.052);
      p.dome(CREAM, -0.31, 0.3, 0.085);
      p.dome(CREAM, 0.31, 0.3, 0.085);
    }
  },
  paw: {
    name: "Paw",
    piece: "paws",
    look: "fruit",
    colors: ["#8a63ff", "#29b8d8", "#ff7a9c"],
    tray: "#8d7bb8",
    flight: "standard",
    thick: 0.54,
    outline: () => blob([[0, -0.16, 0.32], [-0.12, -0.18, 0.3], [0.12, -0.18, 0.3], [-0.36, 0.09, 0.14], [-0.14, 0.31, 0.16], [0.14, 0.31, 0.16], [0.36, 0.09, 0.14], [0, 0.1, 0.3]]),
    details: (p) => {
      p.dome(CREAM, 0, -0.17, 0.19, 0.15, 0.06);
      p.dome(CREAM, -0.11, -0.24, 0.1, 0.09, 0.055);
      p.dome(CREAM, 0.11, -0.24, 0.1, 0.09, 0.055);
      p.dome(CREAM, -0.35, 0.09, 0.07, 0.09);
      p.dome(CREAM, 0.35, 0.09, 0.07, 0.09);
      p.dome(CREAM, -0.14, 0.31, 0.075, 0.1);
      p.dome(CREAM, 0.14, 0.31, 0.075, 0.1);
    }
  },
  fish: {
    name: "Fish",
    piece: "fish",
    look: "fruit",
    colors: ["#ff7a2f", "#2f9bff", "#ff4f8b"],
    tray: "#36b5a2",
    flight: "standard",
    thick: 0.54,
    outline: () => smooth([[-0.5, 0], [-0.4, 0.17], [-0.2, 0.28], [0.04, 0.25], [0.22, 0.1], [0.36, 0.24], [0.49, 0.27], [0.43, 0], [0.49, -0.27], [0.36, -0.24], [0.22, -0.1], [0.04, -0.25], [-0.2, -0.28], [-0.4, -0.17]], 72),
    details: (p) => {
      p.dome("#ffffff", -0.29, 0.07, 0.075, 0.075, 0.06);
      p.dome(INK, -0.305, 0.07, 0.04, 0.04, 0.085);
      for (const [x, h] of [[-0.12, 0.19], [0.03, 0.17]]) {
        p.line(CREAM, [x, h], [x + 0.035, 0], 0.026);
        p.line(CREAM, [x + 0.035, 0], [x, -h], 0.026);
      }
      for (const y of [0.13, 0, -0.13]) p.line(CREAM, [0.33, y * 0.8], [0.4, y * 1.1], 0.016);
    }
  },
  shell: {
    name: "Seashell",
    piece: "seashells",
    look: "fruit",
    colors: ["#ff8f70", "#ff6fae", "#5cc8ff"],
    tray: "#d9a85f",
    flight: "watermelon",
    thick: 0.5,
    outline: () => {
      const pts = [[-0.17, -0.44], [0.17, -0.44], [0.17, -0.31]];
      for (let i = 0; i <= 42; i++) {
        const u4 = i / 42;
        const a = 0.38 + u4 * (Math.PI - 0.76);
        const r = 0.72 + 0.045 * Math.abs(Math.sin(u4 * Math.PI * 7));
        pts.push([Math.cos(a) * r * 0.68, -0.32 + Math.sin(a) * r]);
      }
      pts.push([-0.17, -0.31]);
      return rounded(pts, 0.015);
    },
    details: (p) => {
      for (let i = 0; i < 6; i++) {
        const a = 0.38 + (i + 1) / 7 * (Math.PI - 0.76);
        p.line(CREAM, [Math.cos(a) * 0.09, -0.3 + Math.sin(a) * 0.1], [Math.cos(a) * 0.45, -0.32 + Math.sin(a) * 0.63], 0.02);
      }
    }
  },
  butterfly: {
    name: "Butterfly",
    piece: "butterflies",
    look: "fruit",
    colors: ["#3f8cff", "#ff5c93", "#9b5cff"],
    tray: "#7fb84c",
    flight: "starfruit",
    thick: 0.46,
    outline: () => blob([[-0.27, 0.17, 0.225], [0.27, 0.17, 0.225], [-0.21, -0.2, 0.185], [0.21, -0.2, 0.185], [0, 0, 0.13]], 0, 0, 96),
    details: (p) => {
      p.line(INK, [0, 0.2], [0, -0.24], 0.045);
      p.dome(INK, 0, 0.24, 0.058);
      for (const s of [-1, 1]) {
        p.dome(CREAM, 0.29 * s, 0.19, 0.1);
        p.dome("#ffd23f", 0.22 * s, -0.21, 0.075);
        p.dome(CREAM, 0.38 * s, 0.04, 0.032);
      }
    }
  },
  crown: {
    name: "Crown",
    piece: "crowns",
    look: "fruit",
    colors: ["#7b3ff2", "#e0325c", "#1f8fe0"],
    tray: "#4f8f86",
    flight: "standard",
    thick: 0.56,
    outline: () => rounded([[-0.41, -0.36], [0.41, -0.36], [0.5, 0.26], [0.235, 0.03], [0, 0.4], [-0.235, 0.03], [-0.5, 0.26]], 0.05),
    details: (p) => {
      p.line(CREAM, [-0.35, -0.25], [0.35, -0.25], 0.03);
      p.dome("#6ff0ff", 0, -0.06, 0.075, 0.095, 0.07);
      p.dome("#ffffff", -0.24, -0.09, 0.05);
      p.dome("#ffffff", 0.24, -0.09, 0.05);
      p.dome("#ffffff", 0, 0.31, 0.045);
      p.dome("#ffffff", -0.43, 0.18, 0.04);
      p.dome("#ffffff", 0.43, 0.18, 0.04);
    }
  },
  pineapple: {
    name: "Pineapple",
    piece: "pineapples",
    look: "fruit",
    colors: ["#ff9420", "#ffab1f"],
    tray: "#3f9f8c",
    flight: "strawberry",
    thick: 0.62,
    outline: () => blob([[0, -0.14, 0.3], [0, -0.2, 0.3], [0, 0.18, 0.17], [-0.17, 0.27, 0.08], [0.17, 0.27, 0.08], [0, 0.38, 0.11]]),
    body: () => PINEAPPLE,
    details: (p) => {
      p.slab("#27a820", LEAVES, 0.4);
      for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
        const x = (i + (j & 1) / 2) * 0.125;
        const y = -0.17 + j * 0.1;
        if (Math.hypot(x, (y + 0.17) * 0.9) < 0.235) p.dome("#c9551a", x, y, 0.024, 0.03);
      }
    }
  },
  emerald: {
    name: "Emerald Gem",
    piece: "emeralds",
    look: "ice",
    colors: ["#18d66b", "#ff3b7f", "#3fa2ff"],
    tray: "#4f6f8f",
    flight: "standard",
    thick: 0.78,
    facet: true,
    outline: () => [[-0.24, -0.5], [0.24, -0.5], [0.4, -0.34], [0.4, 0.34], [0.24, 0.5], [-0.24, 0.5], [-0.4, 0.34], [-0.4, -0.34]],
    geo: (s, h) => {
      const base = EXTRA.emerald.outline();
      const rings = [[0.56, 0.5], [0.8, 0.34], [1, 0.08], [0.86, -0.2], [0.5, -0.5]];
      const v2 = [];
      const at = (r, i) => {
        const [k, z] = rings[r];
        const [x, y] = base[(i + 8) % 8];
        return [x * k * s, y * k * s, z * h];
      };
      for (let i = 0; i < 8; i++) {
        v2.push(0, 0, rings[0][1] * h, ...at(0, i), ...at(0, i + 1));
        for (let r = 0; r < 4; r++) v2.push(...at(r, i), ...at(r + 1, i), ...at(r + 1, i + 1), ...at(r, i), ...at(r + 1, i + 1), ...at(r, i + 1));
        v2.push(0, 0, rings[4][1] * h, ...at(4, i + 1), ...at(4, i));
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(v2, 3));
      g.computeVertexNormals();
      return g;
    }
  }
};
var EXTRA_IDS = Object.keys(EXTRA);
var isExtra = (s) => s in EXTRA;
function extraAt(ice, index) {
  if (ice.shape === "assorted") return ice.mix?.[index % ice.mix.length] ?? "snowflake";
  return isExtra(ice.shape) ? ice.shape : null;
}
function extraPocket(id, s, gap) {
  const pts = EXTRA[id].outline();
  const n = 60;
  const far = new Array(n).fill(0.14);
  for (let i = 0; i < n; i++) {
    const dx = Math.cos(i / n * TAU);
    const dy = Math.sin(i / n * TAU);
    for (let k = 0; k < pts.length; k++) {
      const [ax, ay] = pts[k];
      const [bx, by] = pts[(k + 1) % pts.length];
      const den = dx * (by - ay) - dy * (bx - ax);
      if (Math.abs(den) < 1e-7) continue;
      const t = (ax * (by - ay) - ay * (bx - ax)) / den;
      const u4 = (ax * dy - ay * dx) / den;
      if (t > 0 && u4 >= -1e-6 && u4 <= 1 + 1e-6) far[i] = Math.max(far[i], t);
    }
  }
  const wide = far.map((_, i) => Math.max(far[(i + n - 1) % n], far[i], far[(i + 1) % n]));
  return wide.map((_, i) => {
    const r = (wide[(i + n - 1) % n] + wide[i] * 2 + wide[(i + 1) % n]) / 4 * s + gap;
    return [Math.cos(i / n * TAU) * r, -Math.sin(i / n * TAU) * r];
  });
}
function extraHull(id, s, h) {
  const out = [];
  for (const [x, y] of EXTRA[id].outline()) {
    out.push(x * s * 0.97, h * 0.32, -y * s * 0.97, x * s * 0.97, -h * 0.32, -y * s * 0.97);
    out.push(x * s * 0.84, h * 0.5, -y * s * 0.84, x * s * 0.84, -h * 0.5, -y * s * 0.84);
  }
  return new Float32Array(out);
}
var toShape = (pts, s) => new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x * s, y * s)));
function buildExtraGeometry(id, s, merge) {
  const def = EXTRA[id];
  const h = def.thick * s;
  const slabGeo = (pts, thick, bevel) => {
    const raw = new THREE.ExtrudeGeometry(toShape(pts, s), {
      depth: thick - bevel * 2,
      steps: 1,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: bevel,
      bevelOffset: -bevel,
      bevelThickness: bevel
    });
    raw.translate(0, 0, -(thick - bevel * 2) / 2);
    const out = toCreasedNormals(raw, 0.85);
    raw.dispose();
    return out;
  };
  const body = def.geo ? def.geo(s, h) : slabGeo((def.body ?? def.outline)(), h, (def.bevel ?? 0.11) * s);
  body.rotateX(-Math.PI / 2);
  const groups = /* @__PURE__ */ new Map();
  const add = (hex, g) => {
    g.rotateX(-Math.PI / 2);
    groups.set(hex, [...groups.get(hex) ?? [], g]);
  };
  def.details?.({
    dome: (hex, x, y, rx, ry = rx, up = 0.045, rot = 0) => {
      for (const side of [1, -1]) {
        const g = new THREE.SphereGeometry(1, 10, 6);
        g.scale(rx * s, ry * s, up * s * 1.6);
        g.rotateZ(rot);
        g.translate(x * s, y * s, side * (h / 2 - up * s * 0.6));
        add(hex, g);
      }
    },
    line: (hex, a, b, w) => {
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) * s;
      for (const side of [1, -1]) {
        const g = new THREE.CapsuleGeometry(w * s, len, 2, 6);
        g.rotateZ(Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.PI / 2);
        g.translate((a[0] + b[0]) / 2 * s, (a[1] + b[1]) / 2 * s, side * (h / 2 - w * s * 0.25));
        add(hex, g);
      }
    },
    slab: (hex, pts, thick) => add(hex, slabGeo(pts, thick * s, 0.03 * s))
  });
  if (!groups.size) return { body, details: null };
  const colors = [];
  const parts = [...groups].map(([hex, g]) => {
    const geo = merge(g);
    const c = new THREE.Color(hex);
    for (let i = geo.getAttribute("position").count; i > 0; i--) colors.push(c.r, c.g, c.b);
    return geo;
  });
  const details = merge(parts);
  details.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  return { body, details };
}
function buildExtraMesh(geo, bodyMat, detailMat) {
  const m = new THREE.Mesh(geo.body, bodyMat);
  m.castShadow = true;
  m.receiveShadow = true;
  if (geo.details) m.add(new THREE.Mesh(geo.details, detailMat));
  return m;
}

// src/levels.ts
var parsed = levels_default;
var shade = (hex, k) => "#" + [1, 3, 5].map((i) => {
  const v2 = parseInt(hex.slice(i, i + 2), 16);
  return Math.round(k > 0 ? v2 + (255 - v2) * k : v2 * (1 + k)).toString(16).padStart(2, "0");
}).join("");
function withShapes(level, shapes, name = level.name) {
  const first = EXTRA[shapes[0]];
  const s = Math.min(0.39, level.tray.cavityHalfW * 1.82);
  const piece = shapes.length > 1 ? "mixed shapes" : first.piece;
  return {
    ...level,
    name,
    subtitle: `${level.ice.count} ${piece}`,
    description: `${level.ice.count} ${piece} in a silicone tray.`,
    tray: {
      ...level.tray,
      color: first.tray,
      stressColor: shade(first.tray, -0.28),
      sheenColor: shade(first.tray, 0.7),
      attenuationColor: shade(first.tray, -0.45)
    },
    ice: {
      ...level.ice,
      shape: shapes.length > 1 ? "assorted" : shapes[0],
      mix: shapes.length > 1 ? [...shapes] : void 0,
      pieceName: piece,
      size: [s, s * first.thick, s],
      tint: first.colors[0],
      palette: first.colors
    }
  };
}
var DEBUTS = {
  9: ["Snowflake Nine", "snowflake"],
  19: ["Bear Hug", "bear"],
  21: ["Moon Rise", "moon"],
  22: ["Blossom Bloom", "blossom"],
  25: ["Gliding Fish", "fish"],
  29: ["Butterfly Garden", "butterfly"],
  30: ["Paw Parade", "paw"],
  31: ["Donut Dozen", "donut"],
  36: ["Pineapple Orchard", "pineapple"],
  40: ["Crown Master", "crown"],
  41: ["Seashell Cascade", "shell"],
  42: ["Emerald Precision", "emerald"],
  43: ["Party Mix Royale", "donut", "bear", "blossom", "fish"]
};
var BASE = parsed.levels.map((l) => {
  const d = DEBUTS[l.index];
  return d ? withShapes(l, d.slice(1), d[0]) : l;
});
function debutShape(n) {
  const d = DEBUTS[n];
  return d && d.length === 2 ? EXTRA[d[1]].name : null;
}
var CHAPTER_MIX = {
  60: ["fish", "shell", "pineapple"],
  75: ["blossom", "butterfly", "bear"],
  90: ["snowflake", "moon", "emerald"],
  105: ["donut", "paw", "fish", "bear"],
  120: ["crown", "emerald", "moon"]
};
var TOTAL_LEVELS = 120;
var CHAPTER_SPECS = [
  { name: "Kitchen Classics", subtitle: "Learn the twist", end: 10, trays: [] },
  { name: "Caf\xE9 Creations", subtitle: "Shaped trays & fruity pours", end: 20, trays: [] },
  { name: "Artisan Bar", subtitle: "Moving glasses", end: 30, trays: [] },
  { name: "Master Mixology", subtitle: "Big trays, orbiting glasses", end: 45, trays: [] },
  { name: "Mango Beach", subtitle: "Sun, sand and slices", end: 60, trays: ["#f4a63c", "#36b5a2", "#ef6f6c"] },
  { name: "Berry Garden", subtitle: "Sweet and slippery", end: 75, trays: ["#d9538a", "#7fb84c", "#9b6fd6"] },
  { name: "Frost Peak", subtitle: "Firm trays, narrow rims", end: 90, trays: ["#4f9ce0", "#53c3d6", "#7d8df0"] },
  { name: "Neon Diner", subtitle: "Fast glasses", end: 105, trays: ["#e0508f", "#2fb8b0", "#8a5be0"] },
  { name: "Royal Lounge", subtitle: "For true mixologists", end: 120, trays: ["#c9973a", "#7c4fc4", "#c74a5b"] }
];
var CHAPTERS = CHAPTER_SPECS.map((c, i) => ({
  id: `chapter-${i + 1}`,
  index: i + 1,
  name: c.name,
  subtitle: c.subtitle,
  startLevel: i === 0 ? 1 : CHAPTER_SPECS[i - 1].end + 1,
  endLevel: c.end,
  requiredStars: 0
}));
var MOODS = ["Sunny", "Dizzy", "Velvet", "Breezy", "Crystal", "Twilight", "Jolly", "Turbo", "Golden", "Mellow", "Zesty", "Dreamy", "Lucky"];
var TREATS = {
  cube: "Cubes",
  fruit_cube: "Berries",
  sphere: "Pearls",
  stick: "Sticks",
  popsicle: "Popsicles",
  citrus: "Citrus",
  strawberry: "Strawberries",
  watermelon: "Melons",
  heart: "Hearts",
  honeycomb: "Honeycombs",
  diamond: "Diamonds",
  starfruit: "Starfruit",
  half_lime: "Limes",
  sphere_cube: "Duet",
  mixed: "Stars",
  berry_citrus: "Medley",
  gem_heart: "Jewels",
  citrus_berry: "Spritz",
  party_mix: "Party",
  tropical_slice: "Tropics",
  royal_mix: "Royals",
  summer_mix: "Summer"
};
function buildExtraLevel(n) {
  const chapter = CHAPTER_SPECS.find((c) => n <= c.end) ?? CHAPTER_SPECS[8];
  const plain = structuredClone(BASE[10 + n * 17 % 35]);
  const long = plain.ice.shape === "stick" || plain.ice.shape === "popsicle";
  const base = n % 3 === 1 && !long ? withShapes(plain, CHAPTER_MIX[chapter.end]) : plain;
  const color = chapter.trays[n % chapter.trays.length];
  const wave = [0.05, 0.35, 0.6, 0.85, 1][n % 5];
  const depth = (n - 46) / 74;
  const hard = Math.min(1, 0.25 + depth * 0.45 + wave * 0.3);
  const s = base.ice.shape;
  const treat = isExtra(s) ? EXTRA[s].piece.replace(/^./, (c) => c.toUpperCase()) : TREATS[s] ?? "Mix";
  const sweetMin = 0.47 + hard * 0.05;
  const sweetMax = 0.84 - hard * 0.06;
  const rim = (0.95 - hard * 0.13) / base.glass.topOuterR;
  return {
    ...base,
    id: `lv-${n}`,
    index: n,
    name: `${MOODS[n * 5 % MOODS.length]} ${treat}`,
    subtitle: `${base.ice.count} ${base.ice.pieceName}`,
    difficulty: hard > 0.75 ? "Master" : "Tricky",
    description: chapter.subtitle,
    tray: {
      ...base.tray,
      sweetMin,
      sweetMax,
      stiffness: 1.1 + hard * 0.35,
      releaseThresholdBase: Math.min(base.tray.releaseThresholdBase, sweetMin + 0.016),
      color,
      stressColor: shade(color, -0.28),
      sheenColor: shade(color, 0.7),
      attenuationColor: shade(color, -0.45)
    },
    glass: {
      ...base.glass,
      topOuterR: base.glass.topOuterR * rim,
      bottomOuterR: base.glass.bottomOuterR * rim,
      motion: wave < 0.1 ? void 0 : { type: n % 2 ? "swayX" : "orbit", amplitude: 0.28 + hard * 0.14, speed: 0.85 + hard * 0.5 }
    }
  };
}
function withGolden(level) {
  if (goalKind(level.index) !== "golden") return level;
  const c = level.ice.count;
  const spots = c >= 9 ? [0.12, 0.38, 0.62, 0.88] : [0.2, 0.5, 0.8];
  return { ...level, ice: { ...level.ice, goldenIndices: spots.map((p) => Math.floor(c * p)) } };
}
function goalKind(n) {
  if (n < 6) return "catch";
  if (n % 10 === 0 || n % 10 === 4) return "golden";
  if (n % 5 === 1) return "combo";
  if (n % 5 === 3 && n > 10) return "tidy";
  return "catch";
}
var isHardLevel = (n) => n > 10 && n % 5 === 4;
var NARROWER = { 19: 0.86, 54: 0.88, 94: 0.86, 97: 0.92, 109: 0.94 };
function tighten(level) {
  const k = NARROWER[level.index];
  if (!k) return level;
  const g = level.glass;
  return { ...level, glass: { ...g, topOuterR: g.topOuterR * k, bottomOuterR: g.bottomOuterR * k } };
}
var BOMBS = ["#ff2459", "#1e8cff", "#ffc916", "#8a38ff", "#17c765", "#ff7a14"];
var BOMB_SHAPES = /* @__PURE__ */ new Set(["cube", "fruit_cube", "sphere", "stick", "popsicle", "heart", "honeycomb", "diamond", "sphere_cube", "gem_heart", "moon", "bear", "crown", "emerald", "blossom", "butterfly", "fish", "shell", "snowflake", "paw", "donut"]);
function withBombs(levels) {
  let last = -1;
  return levels.map((level) => {
    const n = level.index;
    if (n - last < 4 || goalKind(n) === "golden" || DEBUTS[n] || !(level.ice.mix ?? [level.ice.shape]).every((x) => BOMB_SHAPES.has(x))) return level;
    last = n;
    return { ...level, name: n === 3 ? "Colour Bombs" : `Colour Bomb ${isExtra(level.ice.shape) ? EXTRA[level.ice.shape].piece.replace(/^./, (c) => c.toUpperCase()) : TREATS[level.ice.shape] ?? "Mix"}`, ice: { ...level.ice, palette: BOMBS }, fx: { dye: true } };
  });
}
var NEON = ["#ff1e70", "#00c8ff", "#ffd400", "#8440ff", "#16e060", "#ff6a00"];
var GUMMY = ["#ff2b3f", "#22c23f", "#ff9a12", "#2f8cff", "#ff4fa0", "#ffd21a"];
function withGlowAndJelly(levels) {
  let last = 0;
  let glow = false;
  return levels.map((level) => {
    const n = level.index;
    const shapes = level.ice.mix ?? [level.ice.shape];
    if (level.fx || n < 5 || n - last < 4 || goalKind(n) === "golden" || DEBUTS[n] || !shapes.every((x) => BOMB_SHAPES.has(x))) return level;
    last = n;
    glow = !glow;
    const kind = glow ? "Glow" : "Jelly";
    const treat = isExtra(level.ice.shape) ? EXTRA[level.ice.shape].piece.replace(/^./, (c) => c.toUpperCase()) : TREATS[level.ice.shape] ?? "Mix";
    return { ...level, name: `${kind} ${treat}`, ice: { ...level.ice, palette: glow ? NEON : GUMMY }, fx: glow ? { glow: true } : { jelly: true } };
  });
}
var LEVELS = withGlowAndJelly(withBombs([
  ...BASE,
  ...Array.from({ length: TOTAL_LEVELS - BASE.length }, (_, i) => buildExtraLevel(BASE.length + 1 + i))
].map(withGolden).map(tighten)));
function getChapterForLevelIndex(oneBasedLevelIndex) {
  const found = CHAPTERS.find(
    (ch) => oneBasedLevelIndex >= ch.startLevel && oneBasedLevelIndex <= ch.endLevel
  );
  return found ?? CHAPTERS[CHAPTERS.length - 1];
}
function isChapterUnlocked(chapter, totalStars) {
  return totalStars >= chapter.requiredStars;
}
function checkLevelPlayability(oneBasedLevelIndex, highestUnlockedLevel, totalStars) {
  const chapter = getChapterForLevelIndex(oneBasedLevelIndex);
  if (totalStars < chapter.requiredStars) {
    return {
      playable: false,
      reason: "star_gate",
      chapter,
      starsNeeded: chapter.requiredStars - totalStars
    };
  }
  if (oneBasedLevelIndex > highestUnlockedLevel) {
    return {
      playable: false,
      reason: "sequential",
      chapter,
      starsNeeded: 0
    };
  }
  return {
    playable: true,
    reason: "unlocked",
    chapter,
    starsNeeded: 0
  };
}
function getLevelById(id) {
  return LEVELS.find((lvl) => lvl.id === id);
}
function getLevelByIndex(zeroBasedIndex) {
  const clamped = Math.max(0, Math.min(LEVELS.length - 1, Math.floor(zeroBasedIndex)));
  return LEVELS[clamped];
}
function computeStars(caught, total, twists, parTwists) {
  if (total <= 0) return 0;
  const effectiveTwists = Math.max(1, twists);
  if (caught === total && effectiveTwists <= parTwists) {
    return 3;
  }
  if (caught === total || caught >= Math.ceil(total * 0.75) && effectiveTwists <= parTwists + 1) {
    return 2;
  }
  if (caught >= Math.ceil(total * 0.45)) {
    return 1;
  }
  return 0;
}

// src/game.ts
import * as THREE15 from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import RAPIER4 from "@dimforge/rapier3d-compat";

// src/trayMesh.ts
import * as THREE3 from "three";
import RAPIER from "@dimforge/rapier3d-compat";

// src/trayGeometry.ts
import * as THREE2 from "three";

// src/delaunator.ts
var epsilon = 11102230246251565e-32;
var splitter = 134217729;
var resulterrbound = (3 + 8 * epsilon) * epsilon;
function sum(elen, e, flen, f, h) {
  let Q, Qnew, hh, bvirt;
  let enow = e[0];
  let fnow = f[0];
  let eindex = 0;
  let findex = 0;
  if (fnow > enow === fnow > -enow) {
    Q = enow;
    enow = e[++eindex];
  } else {
    Q = fnow;
    fnow = f[++findex];
  }
  let hindex = 0;
  if (eindex < elen && findex < flen) {
    if (fnow > enow === fnow > -enow) {
      Qnew = enow + Q;
      hh = Q - (Qnew - enow);
      enow = e[++eindex];
    } else {
      Qnew = fnow + Q;
      hh = Q - (Qnew - fnow);
      fnow = f[++findex];
    }
    Q = Qnew;
    if (hh !== 0) {
      h[hindex++] = hh;
    }
    while (eindex < elen && findex < flen) {
      if (fnow > enow === fnow > -enow) {
        Qnew = Q + enow;
        bvirt = Qnew - Q;
        hh = Q - (Qnew - bvirt) + (enow - bvirt);
        enow = e[++eindex];
      } else {
        Qnew = Q + fnow;
        bvirt = Qnew - Q;
        hh = Q - (Qnew - bvirt) + (fnow - bvirt);
        fnow = f[++findex];
      }
      Q = Qnew;
      if (hh !== 0) {
        h[hindex++] = hh;
      }
    }
  }
  while (eindex < elen) {
    Qnew = Q + enow;
    bvirt = Qnew - Q;
    hh = Q - (Qnew - bvirt) + (enow - bvirt);
    enow = e[++eindex];
    Q = Qnew;
    if (hh !== 0) {
      h[hindex++] = hh;
    }
  }
  while (findex < flen) {
    Qnew = Q + fnow;
    bvirt = Qnew - Q;
    hh = Q - (Qnew - bvirt) + (fnow - bvirt);
    fnow = f[++findex];
    Q = Qnew;
    if (hh !== 0) {
      h[hindex++] = hh;
    }
  }
  if (Q !== 0 || hindex === 0) {
    h[hindex++] = Q;
  }
  return hindex;
}
function estimate(elen, e) {
  let Q = e[0];
  for (let i = 1; i < elen; i++) Q += e[i];
  return Q;
}
function vec(n) {
  return new Float64Array(n);
}
var ccwerrboundA = (3 + 16 * epsilon) * epsilon;
var ccwerrboundB = (2 + 12 * epsilon) * epsilon;
var ccwerrboundC = (9 + 64 * epsilon) * epsilon * epsilon;
var B = vec(4);
var C1 = vec(8);
var C2 = vec(12);
var D = vec(16);
var u = vec(4);
function orient2dadapt(ax, ay, bx, by, cx, cy, detsum) {
  let acxtail, acytail, bcxtail, bcytail;
  let bvirt, c, ahi, alo, bhi, blo, _i, _j, _0, s1, s0, t1, t0, u32;
  const acx = ax - cx;
  const bcx = bx - cx;
  const acy = ay - cy;
  const bcy = by - cy;
  s1 = acx * bcy;
  c = splitter * acx;
  ahi = c - (c - acx);
  alo = acx - ahi;
  c = splitter * bcy;
  bhi = c - (c - bcy);
  blo = bcy - bhi;
  s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
  t1 = acy * bcx;
  c = splitter * acy;
  ahi = c - (c - acy);
  alo = acy - ahi;
  c = splitter * bcx;
  bhi = c - (c - bcx);
  blo = bcx - bhi;
  t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
  _i = s0 - t0;
  bvirt = s0 - _i;
  B[0] = s0 - (_i + bvirt) + (bvirt - t0);
  _j = s1 + _i;
  bvirt = _j - s1;
  _0 = s1 - (_j - bvirt) + (_i - bvirt);
  _i = _0 - t1;
  bvirt = _0 - _i;
  B[1] = _0 - (_i + bvirt) + (bvirt - t1);
  u32 = _j + _i;
  bvirt = u32 - _j;
  B[2] = _j - (u32 - bvirt) + (_i - bvirt);
  B[3] = u32;
  let det = estimate(4, B);
  let errbound = ccwerrboundB * detsum;
  if (det >= errbound || -det >= errbound) {
    return det;
  }
  bvirt = ax - acx;
  acxtail = ax - (acx + bvirt) + (bvirt - cx);
  bvirt = bx - bcx;
  bcxtail = bx - (bcx + bvirt) + (bvirt - cx);
  bvirt = ay - acy;
  acytail = ay - (acy + bvirt) + (bvirt - cy);
  bvirt = by - bcy;
  bcytail = by - (bcy + bvirt) + (bvirt - cy);
  if (acxtail === 0 && acytail === 0 && bcxtail === 0 && bcytail === 0) {
    return det;
  }
  errbound = ccwerrboundC * detsum + resulterrbound * Math.abs(det);
  det += acx * bcytail + bcy * acxtail - (acy * bcxtail + bcx * acytail);
  if (det >= errbound || -det >= errbound) return det;
  s1 = acxtail * bcy;
  c = splitter * acxtail;
  ahi = c - (c - acxtail);
  alo = acxtail - ahi;
  c = splitter * bcy;
  bhi = c - (c - bcy);
  blo = bcy - bhi;
  s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
  t1 = acytail * bcx;
  c = splitter * acytail;
  ahi = c - (c - acytail);
  alo = acytail - ahi;
  c = splitter * bcx;
  bhi = c - (c - bcx);
  blo = bcx - bhi;
  t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
  _i = s0 - t0;
  bvirt = s0 - _i;
  u[0] = s0 - (_i + bvirt) + (bvirt - t0);
  _j = s1 + _i;
  bvirt = _j - s1;
  _0 = s1 - (_j - bvirt) + (_i - bvirt);
  _i = _0 - t1;
  bvirt = _0 - _i;
  u[1] = _0 - (_i + bvirt) + (bvirt - t1);
  u32 = _j + _i;
  bvirt = u32 - _j;
  u[2] = _j - (u32 - bvirt) + (_i - bvirt);
  u[3] = u32;
  const C1len = sum(4, B, 4, u, C1);
  s1 = acx * bcytail;
  c = splitter * acx;
  ahi = c - (c - acx);
  alo = acx - ahi;
  c = splitter * bcytail;
  bhi = c - (c - bcytail);
  blo = bcytail - bhi;
  s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
  t1 = acy * bcxtail;
  c = splitter * acy;
  ahi = c - (c - acy);
  alo = acy - ahi;
  c = splitter * bcxtail;
  bhi = c - (c - bcxtail);
  blo = bcxtail - bhi;
  t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
  _i = s0 - t0;
  bvirt = s0 - _i;
  u[0] = s0 - (_i + bvirt) + (bvirt - t0);
  _j = s1 + _i;
  bvirt = _j - s1;
  _0 = s1 - (_j - bvirt) + (_i - bvirt);
  _i = _0 - t1;
  bvirt = _0 - _i;
  u[1] = _0 - (_i + bvirt) + (bvirt - t1);
  u32 = _j + _i;
  bvirt = u32 - _j;
  u[2] = _j - (u32 - bvirt) + (_i - bvirt);
  u[3] = u32;
  const C2len = sum(C1len, C1, 4, u, C2);
  s1 = acxtail * bcytail;
  c = splitter * acxtail;
  ahi = c - (c - acxtail);
  alo = acxtail - ahi;
  c = splitter * bcytail;
  bhi = c - (c - bcytail);
  blo = bcytail - bhi;
  s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
  t1 = acytail * bcxtail;
  c = splitter * acytail;
  ahi = c - (c - acytail);
  alo = acytail - ahi;
  c = splitter * bcxtail;
  bhi = c - (c - bcxtail);
  blo = bcxtail - bhi;
  t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
  _i = s0 - t0;
  bvirt = s0 - _i;
  u[0] = s0 - (_i + bvirt) + (bvirt - t0);
  _j = s1 + _i;
  bvirt = _j - s1;
  _0 = s1 - (_j - bvirt) + (_i - bvirt);
  _i = _0 - t1;
  bvirt = _0 - _i;
  u[1] = _0 - (_i + bvirt) + (bvirt - t1);
  u32 = _j + _i;
  bvirt = u32 - _j;
  u[2] = _j - (u32 - bvirt) + (_i - bvirt);
  u[3] = u32;
  const Dlen = sum(C2len, C2, 4, u, D);
  return D[Dlen - 1];
}
function orient2d(ax, ay, bx, by, cx, cy) {
  const detleft = (ay - cy) * (bx - cx);
  const detright = (ax - cx) * (by - cy);
  const det = detleft - detright;
  const detsum = Math.abs(detleft + detright);
  if (Math.abs(det) >= ccwerrboundA * detsum) return det;
  return -orient2dadapt(ax, ay, bx, by, cx, cy, detsum);
}
var o3derrboundA = (7 + 56 * epsilon) * epsilon;
var o3derrboundB = (3 + 28 * epsilon) * epsilon;
var o3derrboundC = (26 + 288 * epsilon) * epsilon * epsilon;
var bc = vec(4);
var ca = vec(4);
var ab = vec(4);
var at_b = vec(4);
var at_c = vec(4);
var bt_c = vec(4);
var bt_a = vec(4);
var ct_a = vec(4);
var ct_b = vec(4);
var bct = vec(8);
var cat = vec(8);
var abt = vec(8);
var u2 = vec(4);
var _8 = vec(8);
var _8b = vec(8);
var _16 = vec(16);
var _12 = vec(12);
var fin = vec(192);
var fin2 = vec(192);
var iccerrboundA = (10 + 96 * epsilon) * epsilon;
var iccerrboundB = (4 + 48 * epsilon) * epsilon;
var iccerrboundC = (44 + 576 * epsilon) * epsilon * epsilon;
var bc2 = vec(4);
var ca2 = vec(4);
var ab2 = vec(4);
var aa = vec(4);
var bb = vec(4);
var cc = vec(4);
var u3 = vec(4);
var v = vec(4);
var axtbc = vec(8);
var aytbc = vec(8);
var bxtca = vec(8);
var bytca = vec(8);
var cxtab = vec(8);
var cytab = vec(8);
var abt2 = vec(8);
var bct2 = vec(8);
var cat2 = vec(8);
var abtt = vec(4);
var bctt = vec(4);
var catt = vec(4);
var _82 = vec(8);
var _162 = vec(16);
var _16b = vec(16);
var _16c = vec(16);
var _32 = vec(32);
var _32b = vec(32);
var _48 = vec(48);
var _64 = vec(64);
var fin3 = vec(1152);
var fin22 = vec(1152);
var isperrboundA = (16 + 224 * epsilon) * epsilon;
var isperrboundB = (5 + 72 * epsilon) * epsilon;
var isperrboundC = (71 + 1408 * epsilon) * epsilon * epsilon;
var ab3 = vec(4);
var bc3 = vec(4);
var cd = vec(4);
var de = vec(4);
var ea = vec(4);
var ac = vec(4);
var bd = vec(4);
var ce = vec(4);
var da = vec(4);
var eb = vec(4);
var abc = vec(24);
var bcd = vec(24);
var cde = vec(24);
var dea = vec(24);
var eab = vec(24);
var abd = vec(24);
var bce = vec(24);
var cda = vec(24);
var deb = vec(24);
var eac = vec(24);
var adet = vec(1152);
var bdet = vec(1152);
var cdet = vec(1152);
var ddet = vec(1152);
var edet = vec(1152);
var abdet = vec(2304);
var cddet = vec(2304);
var cdedet = vec(3456);
var deter = vec(5760);
var _83 = vec(8);
var _8b2 = vec(8);
var _8c = vec(8);
var _163 = vec(16);
var _24 = vec(24);
var _482 = vec(48);
var _48b = vec(48);
var _96 = vec(96);
var _192 = vec(192);
var _384x = vec(384);
var _384y = vec(384);
var _384z = vec(384);
var _768 = vec(768);
var xdet = vec(96);
var ydet = vec(96);
var zdet = vec(96);
var fin4 = vec(1152);
var EPSILON = Math.pow(2, -52);
var EDGE_STACK = new Uint32Array(512);
var Delaunator = class _Delaunator {
  /**
   * Constructs a delaunay triangulation object given an array of points (`[x, y]` by default).
   * `getX` and `getY` are optional functions of the form `(point) => value` for custom point formats.
   *
   * @template P
   * @param {P[]} points
   * @param {(p: P) => number} [getX]
   * @param {(p: P) => number} [getY]
   */
  // @ts-expect-error TS2322
  static from(points, getX = defaultGetX, getY = defaultGetY) {
    const n = points.length;
    const coords = new Float64Array(n * 2);
    for (let i = 0; i < n; i++) {
      const p = points[i];
      coords[2 * i] = getX(p);
      coords[2 * i + 1] = getY(p);
    }
    return new _Delaunator(coords);
  }
  /**
   * Constructs a delaunay triangulation object given an array of point coordinates of the form:
   * `[x0, y0, x1, y1, ...]` (use a typed array for best performance). Duplicate points are skipped.
   *
   * @param {T} coords
   */
  constructor(coords) {
    const n = coords.length >> 1;
    if (n > 0 && typeof coords[0] !== "number") throw new Error("Expected coords to contain numbers.");
    this.coords = coords;
    const maxTriangles = Math.max(2 * n - 5, 0);
    this._triangles = new Uint32Array(maxTriangles * 3);
    this._halfedges = new Int32Array(maxTriangles * 3);
    this._hashSize = Math.ceil(Math.sqrt(n));
    this._hullPrev = new Uint32Array(n);
    this._hullNext = new Uint32Array(n);
    this._hullTri = new Uint32Array(n);
    this._hullHash = new Int32Array(this._hashSize);
    this._ids = new Uint32Array(n);
    this._dists = new Float64Array(n);
    this.trianglesLen = 0;
    this._cx = 0;
    this._cy = 0;
    this._hullStart = 0;
    this.hull = this._triangles;
    this.triangles = this._triangles;
    this.halfedges = this._halfedges;
    this.update();
  }
  /**
   * Updates the triangulation if you modified `delaunay.coords` values in place, avoiding expensive memory allocations.
   * Useful for iterative relaxation algorithms such as Lloyd's.
   */
  update() {
    const { coords, _hullPrev: hullPrev, _hullNext: hullNext, _hullTri: hullTri, _hullHash: hullHash } = this;
    const n = coords.length >> 1;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (let i = 0; i < n; i++) {
      const x = coords[2 * i];
      const y = coords[2 * i + 1];
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
      this._ids[i] = i;
    }
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    let i0 = 0, i1 = 0, i2 = 0;
    for (let i = 0, minDist = Infinity; i < n; i++) {
      const d = dist(cx, cy, coords[2 * i], coords[2 * i + 1]);
      if (d < minDist) {
        i0 = i;
        minDist = d;
      }
    }
    const i0x = coords[2 * i0];
    const i0y = coords[2 * i0 + 1];
    for (let i = 0, minDist = Infinity; i < n; i++) {
      if (i === i0) continue;
      const d = dist(i0x, i0y, coords[2 * i], coords[2 * i + 1]);
      if (d < minDist && d > 0) {
        i1 = i;
        minDist = d;
      }
    }
    let i1x = coords[2 * i1];
    let i1y = coords[2 * i1 + 1];
    let minRadius = Infinity;
    for (let i = 0; i < n; i++) {
      if (i === i0 || i === i1) continue;
      const r = circumradius(i0x, i0y, i1x, i1y, coords[2 * i], coords[2 * i + 1]);
      if (r < minRadius) {
        i2 = i;
        minRadius = r;
      }
    }
    let i2x = coords[2 * i2];
    let i2y = coords[2 * i2 + 1];
    if (minRadius === Infinity) {
      for (let i = 0; i < n; i++) {
        this._dists[i] = coords[2 * i] - coords[0] || coords[2 * i + 1] - coords[1];
      }
      quicksort(this._ids, this._dists, 0, n - 1);
      const hull = new Uint32Array(n);
      let j = 0;
      for (let i = 0, d0 = -Infinity; i < n; i++) {
        const id = this._ids[i];
        const d = this._dists[id];
        if (d > d0) {
          hull[j++] = id;
          d0 = d;
        }
      }
      this.hull = hull.subarray(0, j);
      this.triangles = new Uint32Array(0);
      this.halfedges = new Int32Array(0);
      return;
    }
    if (orient2d(i0x, i0y, i1x, i1y, i2x, i2y) < 0) {
      const i = i1;
      const x = i1x;
      const y = i1y;
      i1 = i2;
      i1x = i2x;
      i1y = i2y;
      i2 = i;
      i2x = x;
      i2y = y;
    }
    const center = circumcenter(i0x, i0y, i1x, i1y, i2x, i2y);
    this._cx = center.x;
    this._cy = center.y;
    for (let i = 0; i < n; i++) {
      this._dists[i] = dist(coords[2 * i], coords[2 * i + 1], center.x, center.y);
    }
    quicksort(this._ids, this._dists, 0, n - 1);
    this._hullStart = i0;
    let hullSize = 3;
    hullNext[i0] = hullPrev[i2] = i1;
    hullNext[i1] = hullPrev[i0] = i2;
    hullNext[i2] = hullPrev[i1] = i0;
    hullTri[i0] = 0;
    hullTri[i1] = 1;
    hullTri[i2] = 2;
    hullHash.fill(-1);
    hullHash[this._hashKey(i0x, i0y)] = i0;
    hullHash[this._hashKey(i1x, i1y)] = i1;
    hullHash[this._hashKey(i2x, i2y)] = i2;
    this.trianglesLen = 0;
    this._addTriangle(i0, i1, i2, -1, -1, -1);
    for (let k = 0, xp = 0, yp = 0; k < this._ids.length; k++) {
      const i = this._ids[k];
      const x = coords[2 * i];
      const y = coords[2 * i + 1];
      if (k > 0 && Math.abs(x - xp) <= EPSILON && Math.abs(y - yp) <= EPSILON) continue;
      xp = x;
      yp = y;
      if (i === i0 || i === i1 || i === i2) continue;
      let start = 0;
      for (let j = 0, key = this._hashKey(x, y); j < this._hashSize; j++) {
        start = hullHash[(key + j) % this._hashSize];
        if (start !== -1 && start !== hullNext[start]) break;
      }
      start = hullPrev[start];
      let e = start, q;
      while (q = hullNext[e], orient2d(x, y, coords[2 * e], coords[2 * e + 1], coords[2 * q], coords[2 * q + 1]) >= 0) {
        e = q;
        if (e === start) {
          e = -1;
          break;
        }
      }
      if (e === -1) continue;
      let t = this._addTriangle(e, i, hullNext[e], -1, -1, hullTri[e]);
      hullTri[i] = this._legalize(t + 2);
      hullTri[e] = t;
      hullSize++;
      let n2 = hullNext[e];
      while (q = hullNext[n2], orient2d(x, y, coords[2 * n2], coords[2 * n2 + 1], coords[2 * q], coords[2 * q + 1]) < 0) {
        t = this._addTriangle(n2, i, q, hullTri[i], -1, hullTri[n2]);
        hullTri[i] = this._legalize(t + 2);
        hullNext[n2] = n2;
        hullSize--;
        n2 = q;
      }
      if (e === start) {
        while (q = hullPrev[e], orient2d(x, y, coords[2 * q], coords[2 * q + 1], coords[2 * e], coords[2 * e + 1]) < 0) {
          t = this._addTriangle(q, i, e, -1, hullTri[e], hullTri[q]);
          this._legalize(t + 2);
          hullTri[q] = t;
          hullNext[e] = e;
          hullSize--;
          e = q;
        }
      }
      this._hullStart = hullPrev[i] = e;
      hullNext[e] = hullPrev[n2] = i;
      hullNext[i] = n2;
      hullHash[this._hashKey(x, y)] = i;
      hullHash[this._hashKey(coords[2 * e], coords[2 * e + 1])] = e;
    }
    this.hull = new Uint32Array(hullSize);
    for (let i = 0, e = this._hullStart; i < hullSize; i++) {
      this.hull[i] = e;
      e = hullNext[e];
    }
    this.triangles = this._triangles.subarray(0, this.trianglesLen);
    this.halfedges = this._halfedges.subarray(0, this.trianglesLen);
  }
  /**
   * Calculate an angle-based key for the edge hash used for advancing convex hull.
   *
   * @param {number} x
   * @param {number} y
   * @private
   */
  _hashKey(x, y) {
    return Math.floor(pseudoAngle(x - this._cx, y - this._cy) * this._hashSize) % this._hashSize;
  }
  /**
   * Flip an edge in a pair of triangles if it doesn't satisfy the Delaunay condition.
   *
   * @param {number} a
   * @private
   */
  _legalize(a) {
    const { _triangles: triangles, _halfedges: halfedges, coords } = this;
    let i = 0;
    let ar = 0;
    while (true) {
      const b = halfedges[a];
      const a0 = a - a % 3;
      ar = a0 + (a + 2) % 3;
      if (b === -1) {
        if (i === 0) break;
        a = EDGE_STACK[--i];
        continue;
      }
      const b0 = b - b % 3;
      const al = a0 + (a + 1) % 3;
      const bl = b0 + (b + 2) % 3;
      const p0 = triangles[ar];
      const pr = triangles[a];
      const pl = triangles[al];
      const p1 = triangles[bl];
      const illegal = inCircle(
        coords[2 * p0],
        coords[2 * p0 + 1],
        coords[2 * pr],
        coords[2 * pr + 1],
        coords[2 * pl],
        coords[2 * pl + 1],
        coords[2 * p1],
        coords[2 * p1 + 1]
      );
      if (illegal) {
        triangles[a] = p1;
        triangles[b] = p0;
        const hbl = halfedges[bl];
        if (hbl === -1) {
          let e = this._hullStart;
          do {
            if (this._hullTri[e] === bl) {
              this._hullTri[e] = a;
              break;
            }
            e = this._hullPrev[e];
          } while (e !== this._hullStart);
        }
        this._link(a, hbl);
        this._link(b, halfedges[ar]);
        this._link(ar, bl);
        const br = b0 + (b + 1) % 3;
        if (i < EDGE_STACK.length) {
          EDGE_STACK[i++] = br;
        }
      } else {
        if (i === 0) break;
        a = EDGE_STACK[--i];
      }
    }
    return ar;
  }
  /**
   * Link two half-edges to each other.
   * @param {number} a
   * @param {number} b
   * @private
   */
  _link(a, b) {
    this._halfedges[a] = b;
    if (b !== -1) this._halfedges[b] = a;
  }
  /**
   * Add a new triangle given vertex indices and adjacent half-edge ids.
   *
   * @param {number} i0
   * @param {number} i1
   * @param {number} i2
   * @param {number} a
   * @param {number} b
   * @param {number} c
   * @private
   */
  _addTriangle(i0, i1, i2, a, b, c) {
    const t = this.trianglesLen;
    this._triangles[t] = i0;
    this._triangles[t + 1] = i1;
    this._triangles[t + 2] = i2;
    this._link(t, a);
    this._link(t + 1, b);
    this._link(t + 2, c);
    this.trianglesLen += 3;
    return t;
  }
};
function pseudoAngle(dx, dy) {
  const p = dx / (Math.abs(dx) + Math.abs(dy));
  return (dy > 0 ? 3 - p : 1 + p) / 4;
}
function dist(ax, ay, bx, by) {
  const dx = ax - bx;
  const dy = ay - by;
  return dx * dx + dy * dy;
}
function inCircle(ax, ay, bx, by, cx, cy, px, py) {
  const dx = ax - px;
  const dy = ay - py;
  const ex = bx - px;
  const ey = by - py;
  const fx = cx - px;
  const fy = cy - py;
  const ap = dx * dx + dy * dy;
  const bp = ex * ex + ey * ey;
  const cp = fx * fx + fy * fy;
  return dx * (ey * cp - bp * fy) - dy * (ex * cp - bp * fx) + ap * (ex * fy - ey * fx) < 0;
}
function circumradius(ax, ay, bx, by, cx, cy) {
  const dx = bx - ax;
  const dy = by - ay;
  const ex = cx - ax;
  const ey = cy - ay;
  const bl = dx * dx + dy * dy;
  const cl = ex * ex + ey * ey;
  const d = 0.5 / (dx * ey - dy * ex);
  const x = (ey * bl - dy * cl) * d;
  const y = (dx * cl - ex * bl) * d;
  return x * x + y * y;
}
function circumcenter(ax, ay, bx, by, cx, cy) {
  const dx = bx - ax;
  const dy = by - ay;
  const ex = cx - ax;
  const ey = cy - ay;
  const bl = dx * dx + dy * dy;
  const cl = ex * ex + ey * ey;
  const d = 0.5 / (dx * ey - dy * ex);
  const x = ax + (ey * bl - dy * cl) * d;
  const y = ay + (dx * cl - ex * bl) * d;
  return { x, y };
}
function quicksort(ids, dists, left, right) {
  if (right - left <= 20) {
    for (let i = left + 1; i <= right; i++) {
      const temp = ids[i];
      const tempDist = dists[temp];
      let j = i - 1;
      while (j >= left && dists[ids[j]] > tempDist) ids[j + 1] = ids[j--];
      ids[j + 1] = temp;
    }
  } else {
    const median = left + right >> 1;
    let i = left + 1;
    let j = right;
    swap(ids, median, i);
    if (dists[ids[left]] > dists[ids[right]]) swap(ids, left, right);
    if (dists[ids[i]] > dists[ids[right]]) swap(ids, i, right);
    if (dists[ids[left]] > dists[ids[i]]) swap(ids, left, i);
    const temp = ids[i];
    const tempDist = dists[temp];
    while (true) {
      do
        i++;
      while (dists[ids[i]] < tempDist);
      do
        j--;
      while (dists[ids[j]] > tempDist);
      if (j < i) break;
      swap(ids, i, j);
    }
    ids[left + 1] = ids[j];
    ids[j] = temp;
    if (right - i + 1 >= j - left) {
      quicksort(ids, dists, i, right);
      quicksort(ids, dists, left, j - 1);
    } else {
      quicksort(ids, dists, left, j - 1);
      quicksort(ids, dists, i, right);
    }
  }
}
function swap(arr, i, j) {
  const tmp = arr[i];
  arr[i] = arr[j];
  arr[j] = tmp;
}
function defaultGetX(p) {
  return p[0];
}
function defaultGetY(p) {
  return p[1];
}

// src/trayGeometry.ts
var TOP_RINGS = [-0.024, -0.014, -5e-3, 5e-3, 0.015, 0.026];
var BOTTOM_RINGS = [-0.016, 4e-3, 0.024, 0.05];
var EDGE_INSETS = [0.1, 0.07, 0.04, 0.016, 0];
var EDGE_SCALES = [0.88, 0.92, 0.955, 0.982, 1];
function inside(x, z, poly) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i];
    const [xj, zj] = poly[j];
    if (zi > z !== zj > z && x < (xj - xi) * (z - zi) / (zj - zi) + xi) hit = !hit;
  }
  return hit;
}
function boundsOf(p) {
  let a = Infinity, b = -Infinity, c = Infinity, d = -Infinity;
  for (const [x, z] of p) {
    a = Math.min(a, x);
    b = Math.max(b, x);
    c = Math.min(c, z);
    d = Math.max(d, z);
  }
  return [a, b, c, d];
}
function buildTraySlab(input) {
  const out = { positions: [], uvs: [], colors: [], indices: [] };
  const { halfW, halfD, sample, offset } = input;
  const buildSide = (top) => {
    const rings = top ? TOP_RINGS : BOTTOM_RINGS;
    const add = (x, z) => {
      const s = sample(x, z);
      const ao = s.topAo;
      out.positions.push(x, top ? s.topY : s.botY, z);
      out.uvs.push(0.5 + x / (2 * halfW), 0.5 + z / (2 * halfD));
      if (!top) out.colors.push(0.88, 0.89, 0.91);
      else if (ao < 1) out.colors.push(ao * 0.97, ao * 0.985, Math.min(1, ao * 1.015));
      else out.colors.push(1, 1, 1);
      return out.positions.length / 3 - 1;
    };
    const tri = (a, b, c) => {
      const p = out.positions;
      const area = (p[b * 3] - p[a * 3]) * (p[c * 3 + 2] - p[a * 3 + 2]) - (p[b * 3 + 2] - p[a * 3 + 2]) * (p[c * 3] - p[a * 3]);
      if (area > 0 === top) out.indices.push(a, c, b);
      else out.indices.push(a, b, c);
    };
    const band = (a, b) => {
      for (let i = 0; i < a.length; i++) {
        const j = (i + 1) % a.length;
        tri(a[i], b[i], a[j]);
        tri(a[j], b[i], b[j]);
      }
    };
    const pts = [];
    const ids = [];
    const seed = (p, id) => {
      pts.push(p);
      ids.push(id);
    };
    let edge = [];
    let innerEdge = [];
    EDGE_INSETS.forEach((d, k) => {
      const cz = input.radialCentreZ;
      const ring = cz === void 0 ? offset(input.boundary, -d) : input.boundary.map(([x, z]) => [x * EDGE_SCALES[k], cz + (z - cz) * EDGE_SCALES[k]]);
      const cur = ring.map(([x, z]) => add(x, z));
      if (k === 0) {
        innerEdge = ring;
        ring.forEach((p, i) => seed(p, cur[i]));
      } else band(edge, cur);
      edge = cur;
    });
    const holes = input.cavities.map((c) => {
      let prev = [];
      let floor = [];
      let lip = [];
      rings.forEach((d, k) => {
        const ring = offset(c, d);
        const cur = ring.map(([x, z]) => add(x, z));
        if (k === 0) floor = ring;
        if (k === 0 || k === rings.length - 1) ring.forEach((p, i) => seed(p, cur[i]));
        if (k === rings.length - 1) lip = ring;
        if (k > 0) band(prev, cur);
        prev = cur;
      });
      return { floor, lip, box: boundsOf(lip) };
    });
    const fixed = pts.length;
    const tryAdd = (x, z, gap) => {
      if (!inside(x, z, innerEdge)) return;
      for (const h of holes) {
        if (x < h.box[0] || x > h.box[1] || z < h.box[2] || z > h.box[3]) continue;
        if (inside(x, z, h.lip) && !inside(x, z, h.floor)) return;
      }
      for (let i = 0; i < fixed; i++) {
        const dx = pts[i][0] - x;
        const dz = pts[i][1] - z;
        if (dx * dx + dz * dz < gap * gap) return;
      }
      seed([x, z], add(x, z));
    };
    if (top) for (const [x, z] of input.detail) tryAdd(x, z, 0.02);
    const step = 0.09;
    for (let x = -halfW; x <= halfW; x += step) {
      for (let z = -halfD * 1.1; z <= halfD * 1.1; z += step) tryAdd(x, z, 0.036);
    }
    const t = Delaunator.from(pts).triangles;
    for (let i = 0; i < t.length; i += 3) {
      const [a, b, c] = [t[i], t[i + 1], t[i + 2]];
      const x = (pts[a][0] + pts[b][0] + pts[c][0]) / 3;
      const z = (pts[a][1] + pts[b][1] + pts[c][1]) / 3;
      if (!inside(x, z, innerEdge)) continue;
      let wall = false;
      for (const h of holes) {
        if (x < h.box[0] || x > h.box[1] || z < h.box[2] || z > h.box[3]) continue;
        if (inside(x, z, h.lip) && !inside(x, z, h.floor)) {
          wall = true;
          break;
        }
      }
      if (!wall) tri(ids[a], ids[b], ids[c]);
    }
    return edge;
  };
  const topEdge = buildSide(true);
  const botEdge = buildSide(false);
  for (let i = 0; i < topEdge.length; i++) {
    const j = (i + 1) % topEdge.length;
    out.indices.push(topEdge[i], topEdge[j], botEdge[i], topEdge[j], botEdge[j], botEdge[i]);
  }
  return out;
}
function createTrayDeformUniforms(halfW, halfD, topY) {
  return {
    uTrayFlex: { value: new THREE2.Vector3() },
    // twist, bend, effort
    uTrayDims: { value: new THREE2.Vector3(halfW, halfD, topY) }
  };
}
var DEFORM_GLSL = (
  /* glsl */
  `
uniform vec3 uTrayFlex;
uniform vec3 uTrayDims;
vec3 trayDeform(vec3 r) {
  float u = r.x / uTrayDims.x;
  float v = r.z / uTrayDims.y;
  float bend = uTrayFlex.y;
  float flare = 1.0 + min(0.055, uTrayFlex.z * 0.042) * max(0.0, (r.y - (uTrayDims.z - 0.14)) / 0.3);
  float x = r.x * (1.0 - 0.085 * bend * bend) * flare;
  float y = r.y - bend * u * u * 0.46 + bend * 0.12;
  float z = r.z * (1.0 + abs(bend) * 0.04 * (1.0 - u * u)) * flare;
  float a = u * uTrayFlex.x;
  float c = cos(a);
  float s = sin(a);
  return vec3(x, y * c - z * s - uTrayFlex.x * u * v * 0.08, y * s + z * c);
}
vec3 trayDeformNormal(vec3 r, vec3 n) {
  vec3 p = trayDeform(r);
  vec3 jx = trayDeform(r + vec3(0.01, 0.0, 0.0)) - p;
  vec3 jy = trayDeform(r + vec3(0.0, 0.01, 0.0)) - p;
  vec3 jz = trayDeform(r + vec3(0.0, 0.0, 0.01)) - p;
  return normalize(cross(jy, jz) * n.x + cross(jz, jx) * n.y + cross(jx, jy) * n.z);
}
`
);
function injectTrayDeform(shader, uniforms) {
  Object.assign(shader.uniforms, uniforms);
  shader.vertexShader = DEFORM_GLSL + shader.vertexShader.replace(
    "#include <beginnormal_vertex>",
    "#include <beginnormal_vertex>\n objectNormal = trayDeformNormal(position, objectNormal);"
  ).replace("#include <begin_vertex>", "vec3 transformed = trayDeform(position);");
}

// src/trayMesh.ts
var TRAY_BASE_POS = new THREE3.Vector3(0, 2.74, -0.78);
var TRAY_BASE_PITCH = 0.25;
var TRAY_TOP_Y = 0.16;
function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
function ensurePositiveArea(pts) {
  let area2 = 0;
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % n];
    area2 += a[0] * b[1] - b[0] * a[1];
  }
  if (area2 < 0) pts.reverse();
  return pts;
}
function offsetContourOutward(pts, offset) {
  const n = pts.length;
  const out = new Array(n);
  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n];
    const curr = pts[i];
    const next = pts[(i + 1) % n];
    let e0x = curr[0] - prev[0];
    let e0z = curr[1] - prev[1];
    const l0 = Math.hypot(e0x, e0z) || 1;
    e0x /= l0;
    e0z /= l0;
    let e1x = next[0] - curr[0];
    let e1z = next[1] - curr[1];
    const l1 = Math.hypot(e1x, e1z) || 1;
    e1x /= l1;
    e1z /= l1;
    const n0x = e0z;
    const n0z = -e0x;
    const n1x = e1z;
    const n1z = -e1x;
    let bx = n0x + n1x;
    let bz = n0z + n1z;
    const bLen = Math.hypot(bx, bz);
    if (bLen < 1e-5) {
      bx = n0x;
      bz = n0z;
    } else {
      bx /= bLen;
      bz /= bLen;
    }
    const dot = Math.max(0.55, bx * n0x + bz * n0z);
    const miter = Math.min(1.42, 1 / dot);
    out[i] = [curr[0] + bx * miter * offset, curr[1] + bz * miter * offset];
  }
  return out;
}
function signedDistanceToContour(px, pz, pts) {
  let minDistSq = Infinity;
  let inside2 = false;
  const n = pts.length;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const ax = pts[j][0];
    const az = pts[j][1];
    const bx = pts[i][0];
    const bz = pts[i][1];
    const ex = bx - ax;
    const ez = bz - az;
    const lenSq = ex * ex + ez * ez;
    let t = lenSq > 1e-10 ? ((px - ax) * ex + (pz - az) * ez) / lenSq : 0;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    const dx = px - (ax + t * ex);
    const dz = pz - (az + t * ez);
    const dSq = dx * dx + dz * dz;
    if (dSq < minDistSq) minDistSq = dSq;
    if (az > pz !== bz > pz) {
      const xIntersect = ax + (pz - az) * (bx - ax) / (bz - az);
      if (px < xIntersect) inside2 = !inside2;
    }
  }
  const dist2 = Math.sqrt(minDistSq);
  return inside2 ? -dist2 : dist2;
}
function subdivideContour(pts, maxSegLen = 0.065) {
  const out = [];
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % n];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const steps = Math.max(1, Math.ceil(len / maxSegLen));
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return out;
}
function resolveSlotShapeAndSize(col, row, index, cfg, ice) {
  const fallbackSx = cfg.cavityHalfW * 1.84;
  const fallbackSz = cfg.cavityHalfD * 1.84;
  const baseSx = ice ? ice.size[0] : fallbackSx;
  const baseSz = ice ? ice.size[2] : fallbackSz;
  if (!ice) {
    const fallbackMap = {
      square: "square",
      round: "round",
      stick: "stick",
      star: "star",
      popsicle: "popsicle",
      citrus: "citrus",
      diamond: "diamond",
      heart: "heart",
      hexagon: "hexagon",
      half_lime: "half_lime",
      strawberry: "strawberry",
      watermelon: "watermelon",
      starfruit: "starfruit"
    };
    return { shape: fallbackMap[cfg.cavityShape] ?? "square", sx: baseSx, sz: baseSz };
  }
  const extra = extraAt(ice, index);
  if (extra) return { shape: extra, sx: baseSx, sz: baseSz };
  const s = ice.shape;
  switch (s) {
    case "cube":
    case "fruit_cube":
      return { shape: "square", sx: baseSx, sz: baseSz };
    case "sphere":
      return { shape: "round", sx: baseSx, sz: baseSz };
    case "citrus":
      return { shape: "citrus", sx: baseSx, sz: baseSz };
    case "stick":
      return { shape: "stick", sx: baseSx, sz: baseSz };
    case "popsicle":
      return { shape: "popsicle", sx: baseSx, sz: baseSz };
    case "diamond":
      return { shape: "diamond", sx: baseSx, sz: baseSz };
    case "heart":
      return { shape: "heart", sx: baseSx * 0.98, sz: baseSz * 0.98 };
    case "honeycomb":
      return { shape: "hexagon", sx: baseSx, sz: baseSz };
    case "half_lime":
      return { shape: "half_lime", sx: baseSx, sz: baseSz };
    case "strawberry":
      return { shape: "strawberry", sx: baseSx, sz: baseSz };
    case "watermelon":
      return { shape: "watermelon", sx: baseSx, sz: baseSz };
    case "starfruit":
      return { shape: "starfruit", sx: baseSx, sz: baseSz };
    case "mixed":
      return (col + row) % 2 === 1 ? { shape: "hex_prism", sx: baseSx, sz: baseSz } : { shape: "star", sx: baseSx, sz: baseSz };
    case "party_mix": {
      const kind = index % 3;
      if (kind === 0) return { shape: "square", sx: baseSx * 0.92, sz: baseSz * 0.92 };
      if (kind === 1) return { shape: "citrus", sx: baseSx * 0.96, sz: baseSz * 0.96 };
      return { shape: "star", sx: baseSx, sz: baseSz };
    }
    case "berry_citrus":
      return index % 2 === 0 ? { shape: "round", sx: baseSx * 0.9, sz: baseSz * 0.9 } : { shape: "citrus", sx: baseSx, sz: baseSz };
    case "sphere_cube":
      return (col + row) % 2 === 0 ? { shape: "round", sx: baseSx * 0.96, sz: baseSz * 0.96 } : { shape: "square", sx: baseSx * 0.94, sz: baseSz * 0.94 };
    case "gem_heart":
      return (col + row) % 2 === 0 ? { shape: "diamond", sx: baseSx * 0.96, sz: baseSz * 0.96 } : { shape: "heart", sx: baseSx * 0.95, sz: baseSz * 0.95 };
    case "royal_mix": {
      const kind = index % 4;
      if (kind === 0) return { shape: "diamond", sx: baseSx * 0.96, sz: baseSz * 0.96 };
      if (kind === 1) return { shape: "heart", sx: baseSx * 0.94, sz: baseSz * 0.94 };
      if (kind === 2) return { shape: "starfruit", sx: baseSx * 0.96, sz: baseSz * 0.96 };
      return { shape: "hexagon", sx: baseSx * 0.96, sz: baseSz * 0.96 };
    }
    case "citrus_berry":
      return index % 2 === 0 ? { shape: "half_lime", sx: baseSx * 0.96, sz: baseSz * 0.96 } : { shape: "strawberry", sx: baseSx * 0.88, sz: baseSz * 1.04 };
    case "tropical_slice": {
      const kind = index % 3;
      if (kind === 0) return { shape: "half_lime", sx: baseSx, sz: baseSz };
      if (kind === 1) return { shape: "watermelon", sx: baseSx * 0.96, sz: baseSz * 0.96 };
      return { shape: "starfruit", sx: baseSx * 0.96, sz: baseSz * 0.96 };
    }
    case "summer_mix": {
      const kind = index % 4;
      if (kind === 0) return { shape: "half_lime", sx: baseSx, sz: baseSz };
      if (kind === 1) return { shape: "strawberry", sx: baseSx * 0.88, sz: baseSz * 1.04 };
      if (kind === 2) return { shape: "watermelon", sx: baseSx * 0.96, sz: baseSz * 0.96 };
      return { shape: "starfruit", sx: baseSx * 0.96, sz: baseSz * 0.96 };
    }
    default:
      return { shape: "square", sx: baseSx, sz: baseSz };
  }
}
function buildSlotCavityContour(shape, sx, sz, clearance = 0.02) {
  if (isExtra(shape)) return ensurePositiveArea(extraPocket(shape, sx, clearance));
  const pts = [];
  if (shape === "round" || shape === "citrus") {
    const r = sx * 0.5 + clearance;
    const segs = 32;
    for (let i = 0; i < segs; i++) {
      const a = i / segs * Math.PI * 2;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return ensurePositiveArea(pts);
  }
  if (shape === "square") {
    const hw = sx * 0.5 + clearance;
    const hd = sz * 0.5 + clearance;
    const cr = Math.min(hw, hd) * 0.28 + 0.012;
    const corners = [
      [hw - cr, hd - cr, 0],
      [-(hw - cr), hd - cr, Math.PI * 0.5],
      [-(hw - cr), -(hd - cr), Math.PI],
      [hw - cr, -(hd - cr), Math.PI * 1.5]
    ];
    const arcSteps = 5;
    for (const [cx, cz, startA] of corners) {
      for (let k = 0; k <= arcSteps; k++) {
        const a = startA + k / arcSteps * (Math.PI * 0.5);
        pts.push([cx + Math.cos(a) * cr, cz + Math.sin(a) * cr]);
      }
    }
    return ensurePositiveArea(subdivideContour(pts, 0.07));
  }
  if (shape === "stick") {
    const hw = sx * 0.5 + clearance;
    const hd = sz * 0.5 + clearance;
    const capR = hw;
    const straightHalf = Math.max(0.02, hd - capR);
    const arcSteps = 12;
    for (let i = 0; i <= arcSteps; i++) {
      const a = i / arcSteps * Math.PI;
      pts.push([Math.cos(a) * capR, straightHalf + Math.sin(a) * capR]);
    }
    for (let i = 0; i <= arcSteps; i++) {
      const a = Math.PI + i / arcSteps * Math.PI;
      pts.push([Math.cos(a) * capR, -straightHalf + Math.sin(a) * capR]);
    }
    return ensurePositiveArea(subdivideContour(pts, 0.07));
  }
  if (shape === "popsicle") {
    const barHalfW = sx * 0.5 + clearance;
    const barHalfD = sz * 0.34 + clearance;
    const barCenterZ = -sz * 0.14;
    const barTopZ = barCenterZ - barHalfD;
    const barBotZ = barCenterZ + barHalfD;
    const stickHalfW = sx * 0.12 + clearance * 0.85;
    const stickEndZ = sz * 0.51 + clearance;
    const topR = Math.min(barHalfW * 0.85, 0.075);
    const botR = Math.min(barHalfW * 0.35, 0.032);
    const stickR = Math.min(stickHalfW * 0.9, 0.022);
    for (let k = 0; k <= 5; k++) {
      const a = -Math.PI * 0.5 + k / 5 * (Math.PI * 0.5);
      pts.push([barHalfW - topR + Math.cos(a) * topR, barTopZ + topR + Math.sin(a) * topR]);
    }
    for (let k = 0; k <= 3; k++) {
      const a = k / 3 * (Math.PI * 0.5);
      pts.push([barHalfW - botR + Math.cos(a) * botR, barBotZ - botR + Math.sin(a) * botR]);
    }
    pts.push([stickHalfW, barBotZ]);
    for (let k = 0; k <= 6; k++) {
      const a = k / 6 * Math.PI;
      pts.push([Math.cos(a) * stickHalfW, stickEndZ - stickR + Math.sin(a) * stickR]);
    }
    pts.push([-stickHalfW, barBotZ]);
    for (let k = 0; k <= 3; k++) {
      const a = Math.PI * 0.5 + k / 3 * (Math.PI * 0.5);
      pts.push([-(barHalfW - botR) + Math.cos(a) * botR, barBotZ - botR + Math.sin(a) * botR]);
    }
    for (let k = 0; k <= 5; k++) {
      const a = Math.PI + k / 5 * (Math.PI * 0.5);
      pts.push([-(barHalfW - topR) + Math.cos(a) * topR, barTopZ + topR + Math.sin(a) * topR]);
    }
    return ensurePositiveArea(subdivideContour(pts, 0.065));
  }
  if (shape === "diamond") {
    const r = sx * 0.52 + clearance;
    const sides = 8;
    for (let i = 0; i < sides; i++) {
      const a = i / sides * Math.PI * 2;
      pts.push([Math.sin(a) * r, Math.cos(a) * r]);
    }
    return ensurePositiveArea(subdivideContour(pts, 0.06));
  }
  if (shape === "hexagon" || shape === "hex_prism") {
    const baseR = shape === "hexagon" ? sx * 0.5 + 0.024 : sx * 0.46 + 0.028;
    const r = baseR + clearance;
    const angleOffset = shape === "hexagon" ? Math.PI / 6 : 0;
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI * 2 / 6 + angleOffset;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return ensurePositiveArea(subdivideContour(pts, 0.06));
  }
  if (shape === "star") {
    const outerR = sx * 0.52 + 0.025 + clearance;
    const innerR = sx * 0.52 * 0.48 + 0.025 + clearance;
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = i * Math.PI / 5 - Math.PI / 2;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return ensurePositiveArea(subdivideContour(pts, 0.055));
  }
  if (shape === "starfruit") {
    const r = sx * 0.52;
    const extra = 0.01 + clearance;
    const samples = 45;
    for (let i = 0; i < samples; i++) {
      const theta = i / samples * Math.PI * 2;
      const lobe = Math.cos(5 * (theta - Math.PI / 2));
      const rad = r * (0.74 + 0.27 * lobe + 0.03 * Math.cos(10 * (theta - Math.PI / 2))) + extra;
      pts.push([Math.cos(theta) * rad, -Math.sin(theta) * rad]);
    }
    return ensurePositiveArea(pts);
  }
  if (shape === "half_lime") {
    const r = sx * 0.52;
    const flatZ = r * 0.44;
    const pad = 9e-3 + clearance;
    const outerR = r + pad;
    const arcSteps = 22;
    for (let i = 0; i <= arcSteps; i++) {
      const a = i / arcSteps * Math.PI;
      pts.push([Math.cos(a) * outerR, flatZ - Math.sin(a) * outerR]);
    }
    const flatEdgeZ = flatZ + pad;
    pts.push([-outerR * 0.96, flatEdgeZ]);
    pts.push([outerR * 0.96, flatEdgeZ]);
    return ensurePositiveArea(subdivideContour(pts, 0.06));
  }
  if (shape === "watermelon") {
    const r = sx * 0.52;
    const halfAngle = 0.56;
    const wedgeR = r * 1.72;
    const apexZ = wedgeR * 0.52;
    const a0 = Math.PI / 2 - halfAngle;
    const a1 = Math.PI / 2 + halfAngle;
    const raw = [[0, apexZ]];
    const arcSteps = 16;
    for (let i = 0; i <= arcSteps; i++) {
      const a = a0 + (a1 - a0) * (i / arcSteps);
      raw.push([Math.cos(a) * wedgeR, apexZ - Math.sin(a) * wedgeR]);
    }
    const clean = ensurePositiveArea(raw);
    const expanded = offsetContourOutward(clean, 0.01 + clearance);
    return ensurePositiveArea(subdivideContour(expanded, 0.055));
  }
  if (shape === "strawberry") {
    const len = sz * 0.96;
    const maxR = sx * 0.48;
    const steps = 16;
    const rightSide = [];
    const leftSide = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const yLocal = -len * 0.5 + t * len * 0.96;
      const z = -yLocal;
      let rFrac;
      if (t < 0.04) {
        rFrac = 0.08 + t / 0.04 * 0.16;
      } else if (t > 0.94) {
        rFrac = THREE3.MathUtils.lerp(0.68, 0.12, (t - 0.94) / 0.06);
      } else {
        rFrac = Math.pow(Math.sin(Math.pow(t, 0.74) * Math.PI * 0.92), 0.72);
      }
      const x = Math.max(0.015, maxR * rFrac);
      rightSide.push([x, z]);
      if (i > 0 && i < steps) {
        leftSide.push([-x, z]);
      }
    }
    const raw = [...rightSide, ...leftSide.reverse()];
    const clean = ensurePositiveArea(raw);
    return ensurePositiveArea(offsetContourOutward(clean, clearance));
  }
  if (shape === "heart") {
    const s = sx * 0.52;
    const shape2d = new THREE3.Shape();
    shape2d.moveTo(0, -s * 0.92);
    shape2d.bezierCurveTo(s * 0.15, -s * 0.82, s * 1.02, -s * 0.2, s * 0.96, s * 0.36);
    shape2d.bezierCurveTo(s * 0.92, s * 0.84, s * 0.36, s * 0.98, 0, s * 0.52);
    shape2d.bezierCurveTo(-s * 0.36, s * 0.98, -s * 0.92, s * 0.84, -s * 0.96, s * 0.36);
    shape2d.bezierCurveTo(-s * 1.02, -s * 0.2, -s * 0.15, -s * 0.82, 0, -s * 0.92);
    shape2d.closePath();
    const sampled = shape2d.getSpacedPoints(36);
    if (sampled.length > 1) sampled.pop();
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const p of sampled) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }
    const midX = (minX + maxX) * 0.5;
    const midY = (minY + maxY) * 0.5;
    const centered = sampled.map((p) => [p.x - midX, midY - p.y]);
    const clean = ensurePositiveArea(centered);
    return ensurePositiveArea(offsetContourOutward(clean, 0.024 + clearance));
  }
  return ensurePositiveArea(pts);
}
function getTrayPolarOriginZ(cfg) {
  return cfg.shape === "heart" ? cfg.halfD * 0.12 : 0;
}
function getTrayBoundaryPoint(theta, cfg) {
  const shape = cfg.shape ?? "rectangle";
  if (shape === "round") {
    return {
      x: Math.cos(theta) * cfg.halfW,
      z: Math.sin(theta) * cfg.halfD
    };
  }
  if (shape === "hexagon") {
    const sector = Math.PI / 3;
    const localA = (theta % sector + sector) % sector - sector * 0.5;
    const rawR = Math.cos(Math.PI / 6) / Math.max(0.5, Math.cos(localA));
    const roundedR = rawR * 0.88 + 0.12;
    return {
      x: Math.cos(theta) * cfg.halfW * roundedR * 0.94,
      z: Math.sin(theta) * cfg.halfD * roundedR * 0.94
    };
  }
  if (shape === "flower") {
    const petal = 0.86 + 0.14 * Math.cos(6 * theta);
    return {
      x: Math.cos(theta) * cfg.halfW * petal,
      z: Math.sin(theta) * cfg.halfD * petal
    };
  }
  if (shape === "heart") {
    const t2 = theta + Math.PI * 0.5;
    const sinT = Math.sin(t2);
    const hx = 16 * sinT * sinT * sinT;
    const hz2 = -(13 * Math.cos(t2) - 5 * Math.cos(2 * t2) - 2 * Math.cos(3 * t2) - Math.cos(4 * t2));
    const nx = hx / 16;
    let nz = (hz2 - 2) / 14.8;
    if (nz > 0) nz = HEART_TIP * (1 - Math.pow(1 - Math.min(1, nz / 1.014), 1.5));
    return {
      x: nx * cfg.halfW,
      z: nz * cfg.halfD
    };
  }
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  const tx = Math.abs(c) > 1e-5 ? cfg.halfW / Math.abs(c) : 1e6;
  const tz = Math.abs(s) > 1e-5 ? cfg.halfD / Math.abs(s) : 1e6;
  const t = Math.min(tx, tz);
  return { x: c * t, z: s * t };
}
var HEART_TIP = 0.66;
function isInsideTrayShape(x, z, cfg, marginScale = 1) {
  const shape = cfg.shape ?? "rectangle";
  if (shape === "rectangle") {
    return Math.abs(x) <= cfg.halfW * marginScale && Math.abs(z) <= cfg.halfD * marginScale;
  }
  const originZ = getTrayPolarOriginZ(cfg);
  const dx = x;
  const dz = z - originZ;
  const r = Math.hypot(dx, dz);
  if (r < 1e-5) return true;
  if (shape === "heart") {
    const targetAng = Math.atan2(dz, dx);
    let bestR = 0;
    let bestDiff = 1e9;
    const steps = 64;
    for (let i = 0; i < steps; i++) {
      const th = i / steps * Math.PI * 2 - Math.PI;
      const bp2 = getTrayBoundaryPoint(th, cfg);
      const bx = bp2.x;
      const bz = bp2.z - originZ;
      const bAng = Math.atan2(bz, bx);
      let diff = Math.abs(bAng - targetAng);
      if (diff > Math.PI) diff = Math.PI * 2 - diff;
      if (diff < bestDiff) {
        bestDiff = diff;
        bestR = Math.hypot(bx, bz);
      }
    }
    return r <= bestR * marginScale;
  }
  const theta = Math.atan2(dz, dx);
  const bp = getTrayBoundaryPoint(theta, cfg);
  const boundR = Math.hypot(bp.x, bp.z - originZ);
  return r <= boundR * marginScale;
}
function getCavityLocalOffset(col, row, cfg) {
  const idx = row * cfg.cols + col;
  const total = cfg.cols * cfg.rows;
  if (cfg.layout === "radial" || cfg.layout === "honeycomb") {
    const ringR = cfg.spacingX;
    if (total <= 1) return { cx: 0, cz: 0 };
    if (total <= 6) {
      const a2 = idx / total * Math.PI * 2;
      return { cx: Math.cos(a2) * ringR, cz: Math.sin(a2) * ringR };
    }
    if (idx === 0) return { cx: 0, cz: 0 };
    const outerCount = total - 1;
    const angleOffset = cfg.layout === "honeycomb" ? 0 : 0;
    const a = (idx - 1) / outerCount * Math.PI * 2 + angleOffset;
    return {
      cx: Math.cos(a) * ringR,
      cz: Math.sin(a) * ringR * (cfg.halfD / Math.max(0.01, cfg.halfW))
    };
  }
  if (cfg.layout === "heart") {
    const w = cfg.halfW;
    const d = cfg.halfD;
    const heartSlots6 = [
      [-0.43 * w, -0.56 * d],
      // Upper-left lobe
      [0.43 * w, -0.56 * d],
      // Upper-right lobe
      [-0.54 * w, -0.13 * d],
      // Mid-left
      [0, -0.13 * d],
      // Centre
      [0.54 * w, -0.13 * d],
      // Mid-right
      [0, 0.33 * d]
      // Lower tip
    ];
    const heartSlots7 = [
      [-0.43 * w, -0.56 * d],
      [0.43 * w, -0.56 * d],
      [-0.56 * w, -0.14 * d],
      [0, -0.16 * d],
      [0.56 * w, -0.14 * d],
      [-0.21 * w, 0.27 * d],
      [0.21 * w, 0.27 * d]
    ];
    const slots = total >= 7 ? heartSlots7 : heartSlots6;
    const pt = slots[idx % slots.length];
    return { cx: pt[0], cz: pt[1] };
  }
  const colOffset = (cfg.cols - 1) * 0.5;
  const rowOffset = (cfg.rows - 1) * 0.5;
  let cx = (col - colOffset) * cfg.spacingX;
  let cz = (row - rowOffset) * cfg.spacingZ;
  if (cfg.layout === "staggered" && cfg.rows > 1) {
    const staggerDir = row % 2 === 0 ? -1 : 1;
    cx += staggerDir * cfg.spacingX * 0.22;
  } else if (cfg.layout === "diagonal") {
    cz += (col - colOffset) * 0.11;
  } else if (cfg.layout === "chevron" && colOffset > 0) {
    const uAbs = Math.abs(col - colOffset) / colOffset;
    cz += (uAbs - 0.5) * 0.26;
  }
  return { cx, cz };
}
function buildCavitySlots(cfg, ice) {
  const slots = [];
  const maxCount = ice ? ice.count : cfg.cols * cfg.rows;
  let idx = 0;
  for (let row = 0; row < cfg.rows && idx < maxCount; row++) {
    for (let col = 0; col < cfg.cols && idx < maxCount; col++) {
      const { cx, cz } = getCavityLocalOffset(col, row, cfg);
      const { shape, sx, sz } = resolveSlotShapeAndSize(col, row, idx, cfg, ice);
      const contour = buildSlotCavityContour(shape, sx, sz, 0.019);
      let boundR = 0;
      for (const [px, pz] of contour) {
        const r = Math.hypot(px, pz);
        if (r > boundR) boundR = r;
      }
      slots.push({ col, row, index: idx, cx, cz, shape, contour, boundR });
      idx++;
    }
  }
  return slots;
}
var heartOutline = null;
function heartReach(dx, dz, originZ, cfg) {
  if (!heartOutline || heartOutline.w !== cfg.halfW || heartOutline.d !== cfg.halfD) {
    const pts2 = Array.from({ length: 160 }, (_, i) => {
      const p = getTrayBoundaryPoint(i / 160 * Math.PI * 2, cfg);
      return [p.x, p.z - originZ];
    });
    heartOutline = { w: cfg.halfW, d: cfg.halfD, pts: pts2 };
  }
  const len = Math.hypot(dx, dz);
  const ux = dx / len;
  const uz = dz / len;
  const { pts } = heartOutline;
  let reach = 0;
  for (let i = 0, k = pts.length - 1; i < pts.length; k = i++) {
    const ex = pts[i][0] - pts[k][0];
    const ez = pts[i][1] - pts[k][1];
    const den = ux * ez - uz * ex;
    if (Math.abs(den) < 1e-9) continue;
    const t = (pts[k][0] * ez - pts[k][1] * ex) / den;
    const along = (pts[k][0] * uz - pts[k][1] * ux) / den;
    if (t > reach && along >= -1e-6 && along <= 1 + 1e-6) reach = t;
  }
  return Math.max(reach, 0.05);
}
function evalOuterBevel(x, z, cfg) {
  const shape = cfg.shape ?? "rectangle";
  if (shape === "rectangle") {
    const edgeX = smoothstep(cfg.halfW - 0.1, cfg.halfW, Math.abs(x));
    const edgeZ = smoothstep(cfg.halfD - 0.1, cfg.halfD, Math.abs(z));
    return Math.max(edgeX, edgeZ);
  }
  const originZ = getTrayPolarOriginZ(cfg);
  const dx = x;
  const dz = z - originZ;
  const r = Math.hypot(dx, dz);
  if (r < 1e-5) return 0;
  if (shape === "heart") return smoothstep(0.88, 1, r / heartReach(dx, dz, originZ, cfg));
  const theta = Math.atan2(dz, dx);
  const bp = getTrayBoundaryPoint(theta, cfg);
  const boundR = Math.hypot(bp.x, bp.z - originZ);
  const frac = boundR > 1e-5 ? r / boundR : 0;
  return smoothstep(0.88, 1, frac);
}
function sampleTrayProfile(x, z, cfg, slots, outerBevelOverride) {
  const isRect = (cfg.shape ?? "rectangle") === "rectangle";
  const outerBevel = outerBevelOverride !== void 0 ? outerBevelOverride : evalOuterBevel(x, z, cfg);
  const gripStart = cfg.halfW - 0.3;
  let gripBump = 0;
  if (isRect && Math.abs(x) > gripStart && Math.abs(x) < cfg.halfW - 0.08 && Math.abs(z) < cfg.halfD * 0.56) {
    const ridgeWave = Math.sin((Math.abs(x) - gripStart) * 58) * 0.5 + 0.5;
    gripBump = ridgeWave * 0.016 * (1 - smoothstep(cfg.halfD * 0.42, cfg.halfD * 0.56, Math.abs(z)));
  }
  let topY = TRAY_TOP_Y + gripBump - outerBevel * 0.06;
  let botY = TRAY_TOP_Y - 0.1 - outerBevel * 0.01;
  let maxRecess = 0;
  for (let i = 0; i < slots.length; i++) {
    const slot = slots[i];
    const lx = x - slot.cx;
    const lz = z - slot.cz;
    const limit = slot.boundR + 0.07;
    if (Math.abs(lx) > limit || Math.abs(lz) > limit) continue;
    const dist2 = signedDistanceToContour(lx, lz, slot.contour);
    if (dist2 < 0.055) {
      const recess = 1 - smoothstep(-0.022, 0.024, dist2);
      if (recess > maxRecess) maxRecess = recess;
      topY = Math.min(topY, TRAY_TOP_Y - recess * cfg.cavityDepth);
      const cup = 1 - smoothstep(-0.015, 0.048, dist2);
      botY = Math.min(botY, TRAY_TOP_Y - 0.1 - cup * (cfg.cavityDepth - 0.03));
    }
  }
  botY = Math.min(botY, topY - 0.038);
  const topAo = 1 - maxRecess * 0.24;
  return { topY, botY, topAo };
}
function appendCavityRimCollars(cfg, slots, positions, uvs, colors, indices) {
  const halfW = cfg.halfW;
  const halfD = cfg.halfD;
  const rings = [
    { offset: -5e-3, dy: -cfg.cavityDepth * 0.68, ao: 0.76 },
    { offset: 0, dy: -6e-3, ao: 0.9 },
    { offset: 0.011, dy: 0.015, ao: 1.04 },
    { offset: 0.023, dy: 4e-3, ao: 1 },
    { offset: 0.031, dy: -0.014, ao: 0.98 }
  ];
  const ringCount = rings.length;
  for (const slot of slots) {
    const contour = slot.contour;
    const n = contour.length;
    if (n < 3) continue;
    const normalsX = new Float32Array(n);
    const normalsZ = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const prev = contour[(i - 1 + n) % n];
      const curr = contour[i];
      const next = contour[(i + 1) % n];
      let e0x = curr[0] - prev[0];
      let e0z = curr[1] - prev[1];
      const l0 = Math.hypot(e0x, e0z) || 1;
      e0x /= l0;
      e0z /= l0;
      let e1x = next[0] - curr[0];
      let e1z = next[1] - curr[1];
      const l1 = Math.hypot(e1x, e1z) || 1;
      e1x /= l1;
      e1z /= l1;
      const n0x = e0z;
      const n0z = -e0x;
      const n1x = e1z;
      const n1z = -e1x;
      let bx = n0x + n1x;
      let bz = n0z + n1z;
      const bLen = Math.hypot(bx, bz);
      if (bLen < 1e-5) {
        bx = n0x;
        bz = n0z;
      } else {
        bx /= bLen;
        bz /= bLen;
      }
      const dot = Math.max(0.55, bx * n0x + bz * n0z);
      const miter = Math.min(1.38, 1 / dot);
      normalsX[i] = bx * miter;
      normalsZ[i] = bz * miter;
    }
    const baseVertex = positions.length / 3;
    for (let r = 0; r < ringCount; r++) {
      const spec = rings[r];
      const cr = spec.ao < 1 ? spec.ao * 0.97 : spec.ao;
      const cg = spec.ao < 1 ? spec.ao * 0.985 : spec.ao;
      const cb = spec.ao < 1 ? Math.min(1, spec.ao * 1.015) : spec.ao;
      for (let i = 0; i < n; i++) {
        const wx = slot.cx + contour[i][0] + normalsX[i] * spec.offset;
        const wz = slot.cz + contour[i][1] + normalsZ[i] * spec.offset;
        const bevel = evalOuterBevel(wx, wz, cfg);
        const wy = TRAY_TOP_Y - bevel * 0.06 + spec.dy;
        positions.push(wx, wy, wz);
        uvs.push(0.5 + wx / (2 * halfW), 0.5 + wz / (2 * halfD));
        colors.push(cr, cg, cb);
      }
    }
    for (let r = 0; r < ringCount - 1; r++) {
      const rowA = baseVertex + r * n;
      const rowB = baseVertex + (r + 1) * n;
      for (let i = 0; i < n; i++) {
        const next = (i + 1) % n;
        const a0 = rowA + i;
        const a1 = rowA + next;
        const b0 = rowB + i;
        const b1 = rowB + next;
        indices.push(a0, a1, b0);
        indices.push(a1, b1, b0);
      }
    }
  }
}
var SiliconeTray = class {
  group;
  mesh;
  colliderHandles = /* @__PURE__ */ new Set();
  config;
  iceConfig;
  cavitySlots;
  world;
  geometry;
  siliconeMat;
  depthMat;
  deformUniforms;
  leftGripGlow;
  rightGripGlow;
  leftGripMat;
  rightGripMat;
  colliderPanels = [];
  restColor;
  stressColor;
  daySheenColor;
  nightRestColor = new THREE3.Color("#303744");
  nightStressColor = new THREE3.Color("#424d61");
  nightSheenColor = new THREE3.Color("#7c8da8");
  rimUniforms = {
    uNightMix: { value: 0 }
  };
  _dayColor = new THREE3.Color();
  _nightColor = new THREE3.Color();
  nightModeAmount = 0;
  lastStressBlend = 0;
  lastEffort = 0;
  gripRestColor = new THREE3.Color("#f7d6cb");
  gripSweetColor = new THREE3.Color("#9de0d1");
  gripStressColor = new THREE3.Color("#ff8972");
  gripRestEmissive = new THREE3.Color("#f4a68e");
  gripSweetEmissive = new THREE3.Color("#5ea89b");
  gripStressEmissive = new THREE3.Color("#e85b42");
  // Scratch vectors/matrices to avoid per-frame allocations
  _p = new THREE3.Vector3();
  _px = new THREE3.Vector3();
  _pz = new THREE3.Vector3();
  _tx = new THREE3.Vector3();
  _tz = new THREE3.Vector3();
  _n = new THREE3.Vector3();
  _mat4 = new THREE3.Matrix4();
  _localQuat = new THREE3.Quaternion();
  _groupQuat = new THREE3.Quaternion();
  _panelPos = new THREE3.Vector3();
  _panelQuat = new THREE3.Quaternion();
  _cavityPos = new THREE3.Vector3();
  _cavityNormal = new THREE3.Vector3();
  _cavityQuat = new THREE3.Quaternion();
  constructor(world, config, iceConfig) {
    this.world = world;
    this.config = config;
    this.iceConfig = iceConfig;
    this.cavitySlots = buildCavitySlots(config, iceConfig);
    this.restColor = new THREE3.Color(config.color);
    this.stressColor = new THREE3.Color(config.stressColor);
    this.daySheenColor = new THREE3.Color(config.sheenColor);
    this.group = new THREE3.Group();
    this.group.position.copy(TRAY_BASE_POS);
    this.group.rotation.x = TRAY_BASE_PITCH;
    this.geometry = this.buildTrayGeometry();
    this.deformUniforms = createTrayDeformUniforms(config.halfW, config.halfD, TRAY_TOP_Y);
    this.siliconeMat = new THREE3.MeshPhysicalMaterial({
      color: this.restColor.clone(),
      vertexColors: true,
      roughness: 0.5,
      metalness: 0,
      envMapIntensity: 0.92,
      clearcoat: 0.14,
      clearcoatRoughness: 0.46,
      sheen: 0.42,
      sheenRoughness: 0.58,
      sheenColor: this.daySheenColor.clone()
      // No `transmission`: any value above 0 makes three.js draw the whole scene a second time.
    });
    this.siliconeMat.customProgramCacheKey = () => "silicone-tray-rim-v2-gpu";
    this.siliconeMat.onBeforeCompile = (shader) => {
      injectTrayDeform(shader, this.deformUniforms);
      shader.uniforms.uNightMix = this.rimUniforms.uNightMix;
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <common>",
        `#include <common>
          uniform float uNightMix;`
      ).replace(
        "#include <opaque_fragment>",
        `{
            vec3 trayViewDir = normalize(vViewPosition);
            float ndv = clamp(dot(normal, trayViewDir), 0.0, 1.0);
            float fresnel = pow(1.0 - ndv, 2.6);
            float topCatch = smoothstep(0.15, 0.92, normal.y);
            float nightMix = uNightMix;
            vec3 rimTint = mix(vec3(0.75, 0.80, 0.88), vec3(0.42, 0.50, 0.64), nightMix);
            float rimStrength = mix(0.025, 0.14, nightMix);
            float topLift = mix(0.0, 0.042, nightMix) * topCatch;
            outgoingLight += rimTint * (fresnel * rimStrength + topLift);
          }
          #include <opaque_fragment>`
      );
    };
    this.mesh = new THREE3.Mesh(this.geometry, this.siliconeMat);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.mesh.name = "SiliconeTrayMesh";
    this.mesh.frustumCulled = false;
    this.depthMat = new THREE3.MeshDepthMaterial({ depthPacking: THREE3.RGBADepthPacking });
    this.depthMat.customProgramCacheKey = () => "silicone-tray-depth";
    this.depthMat.onBeforeCompile = (shader) => injectTrayDeform(shader, this.deformUniforms);
    this.mesh.customDepthMaterial = this.depthMat;
    this.group.add(this.mesh);
    const isRectTray = (config.shape ?? "rectangle") === "rectangle";
    const gripLen = isRectTray ? Math.min(0.76, config.halfD * 1.15) : Math.min(0.42, config.halfD * 0.44);
    const gripGeo = new THREE3.CapsuleGeometry(0.032, gripLen, 6, 12);
    gripGeo.rotateX(Math.PI / 2);
    this.leftGripMat = new THREE3.MeshStandardMaterial({
      color: this.gripRestColor.clone(),
      emissive: this.gripRestEmissive.clone(),
      emissiveIntensity: 0.18,
      roughness: 0.45
    });
    this.rightGripMat = this.leftGripMat.clone();
    this.leftGripGlow = new THREE3.Mesh(gripGeo, this.leftGripMat);
    this.rightGripGlow = new THREE3.Mesh(gripGeo, this.rightGripMat);
    this.group.add(this.leftGripGlow, this.rightGripGlow);
    const panelCols = 5;
    const panelRows = isRectTray ? 3 : 5;
    const panelHalfX = config.halfW / panelCols + (isRectTray ? 0.028 : 0.015);
    const panelHalfY = 0.1;
    const panelHalfZ = config.halfD / panelRows + (isRectTray ? 0.028 : 0.015);
    for (let iz = 0; iz < panelRows; iz++) {
      const lz = ((iz + 0.5) / panelRows * 2 - 1) * (config.halfD - 0.04);
      for (let ix = 0; ix < panelCols; ix++) {
        const lx = ((ix + 0.5) / panelCols * 2 - 1) * (config.halfW - 0.04);
        if (!isRectTray && !isInsideTrayShape(lx, lz, config, 0.94)) {
          continue;
        }
        if (!isRectTray && lz > 0 && !isInsideTrayShape(lx, lz + panelHalfZ * 0.7, config)) {
          continue;
        }
        const ly = -panelHalfY;
        const body = world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased());
        const colDesc = RAPIER.ColliderDesc.cuboid(panelHalfX, panelHalfY, panelHalfZ).setFriction(0.45).setRestitution(0.28).setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);
        const collider = world.createCollider(colDesc, body);
        this.colliderHandles.add(collider.handle);
        this.colliderPanels.push({ lx, ly, lz, body });
      }
    }
    const zeroDeform = {
      twist: 0,
      bend: 0,
      tiltX: 0,
      tiltZ: 0,
      effort: 0,
      snapSpeed: 0
    };
    this.group.updateMatrixWorld(true);
    this.syncColliderPanels(zeroDeform, true);
    this.updateGripIndicators(zeroDeform, 0, false, 0);
  }
  /** Slab with exact cavity outlines, plus the sculpted rim collars */
  buildTrayGeometry() {
    const cfg = this.config;
    const { halfW, halfD } = cfg;
    const isRect = (cfg.shape ?? "rectangle") === "rectangle";
    const raw = [];
    if (isRect) {
      const r = 0.16;
      const corners = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
      corners.forEach(([sx, sz], q) => {
        for (let k = 0; k <= 8; k++) {
          const a = (q + k / 8) * Math.PI * 0.5;
          raw.push([sx * (halfW - r) + Math.cos(a) * r, sz * (halfD - r) + Math.sin(a) * r]);
        }
      });
    } else {
      for (let i = 0; i < 160; i++) {
        const p = getTrayBoundaryPoint(i / 160 * Math.PI * 2, cfg);
        raw.push([p.x, p.z]);
      }
    }
    const spaced = raw.filter((p, i) => {
      const q = raw[(i + raw.length - 1) % raw.length];
      return Math.hypot(p[0] - q[0], p[1] - q[1]) > 4e-3;
    });
    const boundary = ensurePositiveArea(subdivideContour(spaced, 0.06));
    const cavities = this.cavitySlots.map(
      (slot) => subdivideContour(slot.contour, 0.035).map(
        ([x, z]) => [x + slot.cx, z + slot.cz]
      )
    );
    const detail = [];
    if (isRect) {
      for (const side of [-1, 1]) {
        for (let x = halfW - 0.3; x <= halfW - 0.1; x += 0.0136) {
          for (let z = -halfD * 0.56; z <= halfD * 0.56; z += halfD * 0.07) detail.push([side * x, z]);
        }
      }
    }
    const { positions, uvs, colors, indices } = buildTraySlab({
      boundary,
      radialCentreZ: isRect ? void 0 : getTrayPolarOriginZ(cfg),
      cavities,
      detail,
      halfW,
      halfD,
      sample: (x, z) => sampleTrayProfile(x, z, cfg, this.cavitySlots),
      offset: offsetContourOutward
    });
    appendCavityRimCollars(cfg, this.cavitySlots, positions, uvs, colors, indices);
    const geometry = new THREE3.BufferGeometry();
    geometry.setAttribute("position", new THREE3.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("uv", new THREE3.Float32BufferAttribute(uvs, 2));
    geometry.setAttribute("color", new THREE3.Float32BufferAttribute(colors, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return geometry;
  }
  deformLocalPoint(rx, ry, rz, deform, out) {
    const u4 = rx / this.config.halfW;
    const v2 = rz / this.config.halfD;
    const flare = Math.min(0.055, deform.effort * 0.042);
    const flareScale = 1 + flare * Math.max(0, (ry - (TRAY_TOP_Y - 0.14)) / 0.3);
    const bendAngle = deform.bend;
    const xScaled = rx * (1 - 0.085 * bendAngle * bendAngle) * flareScale;
    const yArch = ry - bendAngle * (u4 * u4) * 0.46 + bendAngle * 0.12;
    const zScaled = rz * (1 + Math.abs(bendAngle) * 0.04 * (1 - u4 * u4)) * flareScale;
    const twistAngle = u4 * deform.twist;
    const cosT = Math.cos(twistAngle);
    const sinT = Math.sin(twistAngle);
    const yTwisted = yArch * cosT - zScaled * sinT;
    const zTwisted = yArch * sinT + zScaled * cosT;
    const saddleY = -deform.twist * u4 * v2 * 0.08;
    return out.set(xScaled, yTwisted + saddleY, zTwisted);
  }
  applyDeformation(deform, timeSec, isGrabbing, grabSide, snapImmediate = false) {
    const overStress = Math.max(0, deform.effort - this.config.sweetMax);
    const tremor = overStress > 0 ? Math.min(0.012, overStress * 0.022) : 0;
    const tremorX = tremor > 0 ? Math.sin(timeSec * 68) * tremor : 0;
    const tremorY = tremor > 0 ? Math.cos(timeSec * 82) * tremor * 0.7 : 0;
    this.group.rotation.x = TRAY_BASE_PITCH + deform.tiltX;
    this.group.rotation.z = deform.tiltZ;
    this.group.position.set(
      TRAY_BASE_POS.x + tremorX,
      TRAY_BASE_POS.y + Math.sin(timeSec * 1.6) * 0.015 - Math.abs(deform.bend) * 0.04 + tremorY,
      TRAY_BASE_POS.z
    );
    this.deformUniforms.uTrayFlex.value.set(deform.twist, deform.bend, deform.effort);
    const stressBlend = Math.min(1, overStress * 1.6);
    this.lastStressBlend = stressBlend;
    this.lastEffort = deform.effort;
    this.updateSiliconeAppearance(stressBlend, deform.effort);
    this.group.updateMatrixWorld(true);
    this.syncColliderPanels(deform, snapImmediate);
    this.updateGripIndicators(deform, timeSec, isGrabbing, grabSide);
  }
  updateSiliconeAppearance(stressBlend, effort) {
    const n = this.nightModeAmount;
    this.rimUniforms.uNightMix.value = n;
    this._dayColor.lerpColors(this.restColor, this.stressColor, stressBlend * 0.55);
    const daySheen = 0.42 + Math.min(0.38, effort * 0.28);
    if (n <= 1e-3) {
      this.siliconeMat.color.copy(this._dayColor);
      this.siliconeMat.roughness = 0.5;
      this.siliconeMat.envMapIntensity = 0.92;
      this.siliconeMat.clearcoat = 0.14;
      this.siliconeMat.sheen = daySheen;
      this.siliconeMat.sheenColor.copy(this.daySheenColor);
      return;
    }
    this._nightColor.lerpColors(this.nightRestColor, this.nightStressColor, stressBlend * 0.55);
    this.siliconeMat.color.lerpColors(this._dayColor, this._nightColor, n);
    this.siliconeMat.roughness = THREE3.MathUtils.lerp(0.5, 0.48, n);
    this.siliconeMat.envMapIntensity = THREE3.MathUtils.lerp(0.92, 1, n);
    this.siliconeMat.clearcoat = THREE3.MathUtils.lerp(0.14, 0.12, n);
    const nightSheen = 0.34 + Math.min(0.22, effort * 0.18);
    this.siliconeMat.sheen = THREE3.MathUtils.lerp(daySheen, nightSheen, n);
    this.siliconeMat.sheenColor.lerpColors(this.daySheenColor, this.nightSheenColor, n);
  }
  setNightModeAmount(amount) {
    const t = THREE3.MathUtils.clamp(amount, 0, 1);
    if (Math.abs(this.nightModeAmount - t) < 1e-3 && t !== 0 && t !== 1) return;
    this.nightModeAmount = t;
    this.updateSiliconeAppearance(this.lastStressBlend, this.lastEffort);
  }
  computeDeformedSurfaceTransform(lx, ly, lz, deform, outPos, outQuat, outNormal) {
    const eps = 0.06;
    this.deformLocalPoint(lx, ly, lz, deform, this._p);
    this.deformLocalPoint(lx + eps, ly, lz, deform, this._px);
    this.deformLocalPoint(lx, ly, lz + eps, deform, this._pz);
    this._tx.subVectors(this._px, this._p).normalize();
    this._tz.subVectors(this._pz, this._p).normalize();
    this._n.crossVectors(this._tz, this._tx).normalize();
    this._tz.crossVectors(this._tx, this._n).normalize();
    this._mat4.makeBasis(this._tx, this._n, this._tz);
    this._localQuat.setFromRotationMatrix(this._mat4);
    outPos.copy(this._p).applyMatrix4(this.group.matrixWorld);
    this.group.getWorldQuaternion(this._groupQuat);
    outQuat.copy(this._groupQuat).multiply(this._localQuat);
    if (outNormal) {
      outNormal.copy(this._n).applyQuaternion(this._groupQuat).normalize();
    }
  }
  syncColliderPanels(deform, snapImmediate) {
    for (const panel of this.colliderPanels) {
      this.computeDeformedSurfaceTransform(
        panel.lx,
        panel.ly,
        panel.lz,
        deform,
        this._panelPos,
        this._panelQuat
      );
      if (snapImmediate) {
        panel.body.setTranslation(
          { x: this._panelPos.x, y: this._panelPos.y, z: this._panelPos.z },
          false
        );
        panel.body.setRotation(
          {
            x: this._panelQuat.x,
            y: this._panelQuat.y,
            z: this._panelQuat.z,
            w: this._panelQuat.w
          },
          false
        );
      } else {
        panel.body.setNextKinematicTranslation({
          x: this._panelPos.x,
          y: this._panelPos.y,
          z: this._panelPos.z
        });
        panel.body.setNextKinematicRotation({
          x: this._panelQuat.x,
          y: this._panelQuat.y,
          z: this._panelQuat.z,
          w: this._panelQuat.w
        });
      }
    }
  }
  updateGripIndicators(deform, timeSec, isGrabbing, grabSide) {
    const pulse = isGrabbing ? 0.55 : 0.16 + (Math.sin(timeSec * 3) * 0.5 + 0.5) * 0.24;
    const inSweet = deform.effort >= this.config.sweetMin && deform.effort <= this.config.sweetMax;
    const overStress = deform.effort > this.config.sweetMax;
    const targetColor = overStress ? this.gripStressColor : inSweet ? this.gripSweetColor : this.gripRestColor;
    const targetEmissive = overStress ? this.gripStressEmissive : inSweet ? this.gripSweetEmissive : this.gripRestEmissive;
    this.leftGripMat.color.copy(targetColor);
    this.leftGripMat.emissive.copy(targetEmissive);
    this.rightGripMat.color.copy(targetColor);
    this.rightGripMat.emissive.copy(targetEmissive);
    const stressBoost = overStress ? 0.88 + Math.sin(timeSec * 36) * 0.18 : inSweet ? 0.68 : 0.72;
    const isRect = (this.config.shape ?? "rectangle") === "rectangle";
    const leftBound = isRect ? { x: -this.config.halfW, z: 0 } : getTrayBoundaryPoint(Math.PI, this.config);
    const rightBound = isRect ? { x: this.config.halfW, z: 0 } : getTrayBoundaryPoint(0, this.config);
    const inset = isRect ? 0.05 : 0.08;
    this.deformLocalPoint(leftBound.x + inset, TRAY_TOP_Y - 0.01, leftBound.z, deform, this._p);
    this.leftGripGlow.position.copy(this._p);
    this.leftGripGlow.rotation.x = -deform.twist;
    this.leftGripMat.emissiveIntensity = isGrabbing && grabSide <= 0 ? stressBoost : pulse;
    this.deformLocalPoint(rightBound.x - inset, TRAY_TOP_Y - 0.01, rightBound.z, deform, this._p);
    this.rightGripGlow.position.copy(this._p);
    this.rightGripGlow.rotation.x = deform.twist;
    this.rightGripMat.emissiveIntensity = isGrabbing && grabSide >= 0 ? stressBoost : pulse;
  }
  getCavityTransform(col, row, deform) {
    const { cx, cz } = getCavityLocalOffset(col, row, this.config);
    const cy = TRAY_TOP_Y - this.config.cavityDepth * 0.36;
    this.computeDeformedSurfaceTransform(
      cx,
      cy,
      cz,
      deform,
      this._cavityPos,
      this._cavityQuat,
      this._cavityNormal
    );
    const uNorm = THREE3.MathUtils.clamp(cx / Math.max(0.01, this.config.halfW), -1, 1);
    const vNorm = THREE3.MathUtils.clamp(cz / Math.max(0.01, this.config.halfD), -1, 1);
    const absTwist = Math.abs(deform.twist);
    const absBend = Math.abs(deform.bend);
    const diagBoost = Math.max(0, Math.sign(deform.twist) * uNorm * vNorm) * 0.12;
    const edgeFactor = Math.abs(uNorm) > 0.35 ? 1.06 : 0.94;
    const centerBendFactor = Math.abs(uNorm) <= 0.35 ? 1.12 : 0.96;
    const localStrain = Math.hypot(absTwist / 0.72 * edgeFactor, absBend / 0.56 * centerBendFactor) + diagBoost;
    return {
      worldPos: this._cavityPos,
      worldNormal: this._cavityNormal,
      worldQuat: this._cavityQuat,
      localStrain
    };
  }
  dispose() {
    for (const panel of this.colliderPanels) {
      this.world.removeRigidBody(panel.body);
    }
    this.colliderPanels.length = 0;
    this.colliderHandles.clear();
    this.geometry.dispose();
    this.siliconeMat.dispose();
    this.depthMat.dispose();
    this.leftGripGlow.geometry.dispose();
    this.leftGripMat.dispose();
    this.rightGripMat.dispose();
  }
};

// src/glassAndTable.ts
import * as THREE8 from "three";

// src/dye.ts
import * as THREE4 from "three";
var MAX = 12;
var Dye = class {
  /** Shared by the drink's surface and its side, so a plume seen through both is one shape */
  uniforms = {
    uDyeN: { value: 0 },
    uDyeP: { value: Array.from({ length: MAX }, () => new THREE4.Vector4(0, 0, 0, 0)) },
    // x, z, head height, radius
    uDyeC: { value: Array.from({ length: MAX }, () => new THREE4.Vector4(0, 0, 0, 0)) },
    // colour, strength
    uDyeT: { value: 0 },
    uDyeTop: { value: 1 },
    uDyeO: { value: new THREE4.Vector3() },
    uDyeDark: { value: 0 },
    uDyeFlash: { value: 0 }
  };
  list = [];
  col = new THREE4.Color();
  add(x, z, hex) {
    const i = this.list.length < MAX ? this.list.length : MAX - 1;
    this.list[i] = { x: x * 0.85, z: z * 0.85, age: 0, sink: 0.55 + Math.random() * 0.45, grow: 0.27 + Math.random() * 0.06 };
    this.col.set(hex);
    this.uniforms.uDyeC.value[i].set(this.col.r, this.col.g, this.col.b, 0);
    this.uniforms.uDyeN.value = this.list.length;
  }
  clear() {
    this.list.length = 0;
    this.uniforms.uDyeN.value = 0;
  }
  step(dt, time, origin, surfaceY, floorY) {
    const u4 = this.uniforms;
    u4.uDyeT.value = time;
    u4.uDyeTop.value = surfaceY;
    u4.uDyeO.value.copy(origin);
    this.list.forEach((p, i) => {
      p.age += dt;
      const turn2 = dt * 0.32 * Math.exp(-p.age * 0.1);
      const x = p.x * Math.cos(turn2) - p.z * Math.sin(turn2);
      p.z = p.x * Math.sin(turn2) + p.z * Math.cos(turn2);
      p.x = x;
      const fall = 1 - Math.exp(-p.age * 1.9);
      const r = 0.06 + 0.24 * (1 - Math.exp(-p.age * 8)) + p.grow * (1 - Math.exp(-p.age * 0.95));
      u4.uDyeP.value[i].set(p.x, p.z, surfaceY - (surfaceY - floorY) * p.sink * fall, r);
      u4.uDyeC.value[i].w = Math.min(1, p.age * 9);
    });
  }
};
var DYE_GLSL = (
  /* glsl */
  `
  uniform float uDyeDark; uniform float uDyeFlash; float dyeCover = 0.0;
  uniform int uDyeN; uniform vec4 uDyeP[${MAX}]; uniform vec4 uDyeC[${MAX}]; uniform float uDyeT; uniform float uDyeTop;
  // Ink in water: space itself is folded, so every plume gets curls and ribbons
  vec3 inkFold(vec3 p) {
    float t = uDyeT;
    p += 0.105 * vec3(sin(p.y * 5.1 + t * 0.55 + p.z * 3.0), sin(p.x * 4.3 - t * 0.42 + p.z * 2.2), sin(p.x * 4.7 + t * 0.48 - p.y * 3.4));
    p += 0.052 * vec3(sin(p.z * 11.0 - t * 0.8), sin(p.x * 9.0 + p.z * 7.0 + t * 0.6), sin(p.y * 12.0 + p.x * 8.0 + t * 0.7));
    p += 0.020 * vec3(sin(p.y * 25.0 + t), sin(p.z * 23.0 - t * 1.1), sin(p.x * 27.0 + t * 0.9));
    return p;
  }
  vec3 dyeMix(vec3 p, vec3 base) {
    if (uDyeN == 0) return base;
    // Through the side you look into the drink, so plumes away from the glass still show; at the top it meets the surface
    p.xz *= mix(0.66, 1.0, smoothstep(uDyeTop - 0.34, uDyeTop, p.y));
    vec3 q = inkFold(p); vec3 sum = vec3(0.0); float total = 0.0, cover = 0.0;
    for (int i = 0; i < ${MAX}; i++) {
      if (i >= uDyeN) break;
      vec4 b = uDyeP[i]; vec4 c = uDyeC[i];
      vec3 d = vec3(q.x - b.x, 0.8 * max(0.0, b.z - q.y), q.z - b.y);
      float k = exp(-dot(d, d) / (b.w * b.w)) * c.a;
      cover += k;
      // Strongest colour wins: ribbons stay clean and bright, never mixing into brown
      float w = k * k * k * k + 1e-6; sum += c.rgb * w; total += w;
    }
    dyeCover = smoothstep(0.04, 0.34, cover);
    return mix(base, sum / total, dyeCover);
  }
  // Glow ice: the drink glows as usual, and flares where a piece has let go of its light
  float dyeShine() {
    return uDyeDark > 0.5 ? mix(1.0, 1.02 + 0.05 * sin(uDyeT * 2.2) + 0.85 * uDyeFlash, dyeCover) : 1.0;
  }`
);

// src/glowPool.ts
import * as THREE5 from "three";
var GlowPool = class {
  mesh;
  /** 1 = this is a glow level */
  dark = { value: 0 };
  /** Jumps at every plop, then fades */
  flash = { value: 0 };
  power = { value: 0 };
  foot = { value: 0.8 };
  rain = { value: 0 };
  day = { value: 0 };
  /** How far the light has run out from the glass */
  front = { value: 9 };
  lit = 0;
  wantRain = false;
  constructor(dye, glsl) {
    const geo = new THREE5.CircleGeometry(3.4, 48);
    geo.rotateX(-Math.PI / 2);
    this.mesh = new THREE5.Mesh(geo, new THREE5.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      // Adds light, and on a bright table also tints what is under it, so the colours stay clean in daylight
      blending: THREE5.CustomBlending,
      blendSrc: THREE5.OneFactor,
      blendDst: THREE5.OneMinusSrcAlphaFactor,
      uniforms: { ...dye, uPower: this.power, uFoot: this.foot, uRain: this.rain, uDay: this.day, uFront: this.front },
      vertexShader: "varying vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: `
        varying vec2 vP; uniform float uPower; uniform float uFoot; uniform float uRain; uniform float uDay; uniform float uFront; ${glsl}
        // The rainbow drink's own colours, running round the glass
        vec3 rainbow(float t) {
          float p = fract(t); vec3 a = vec3(0.012, 0.70, 1.00), b = vec3(0.045, 0.13, 1.00), c = vec3(0.40, 0.04, 0.98), d = vec3(1.00, 0.03, 0.40), e = vec3(1.00, 0.50, 0.02);
          if (p < 0.22) return mix(a, b, smoothstep(0.0, 0.22, p));
          if (p < 0.46) return mix(b, c, smoothstep(0.22, 0.46, p));
          if (p < 0.72) return mix(c, d, smoothstep(0.46, 0.72, p));
          if (p < 0.90) return mix(d, e, smoothstep(0.72, 0.90, p));
          return mix(e, a, smoothstep(0.90, 1.0, p));
        }
        float web(vec2 p) {
          p += 0.24 * vec2(sin(p.y * 2.6 + uDyeT * 0.9), cos(p.x * 2.9 - uDyeT * 0.7)); p += 0.13 * vec2(sin(p.y * 6.1 - uDyeT * 1.2), cos(p.x * 5.3 + uDyeT));
          float a = abs(sin(p.x * 4.2 + sin(p.y * 3.1 + uDyeT * 0.5))), b = abs(sin(p.y * 4.6 + sin(p.x * 3.4 - uDyeT * 0.6)));
          return pow(1.0 - min(a, b), 2.6);
        }
        void main() {
          float r = length(vP); vec2 d = vP / max(r, 0.001); vec3 sum = vec3(0.0); float w = 0.0;
          for (int i = 0; i < 12; i++) {
            if (i >= uDyeN) break;
            vec2 q = uDyeP[i].xy; float near = exp(dot(d, normalize(q + 0.001)) * 1.9 * min(1.0, length(q) * 4.0)) * uDyeC[i].w;
            sum += uDyeC[i].rgb * near; w += near;
          }
          vec3 c = sum / max(w, 0.001); c = pow(c / max(0.05, max(c.r, max(c.g, c.b))), vec3(1.35));
          c = mix(c, rainbow(atan(vP.y, vP.x) / 6.2831853 + 0.10 * sin(r * 3.0 - uDyeT * 0.8) + uDyeT * 0.045), uRain);
          float fall = smoothstep(uFoot * 0.7, uFoot * 1.02, r) * exp(-(r - uFoot) * 1.75) * (1.0 - smoothstep(2.6, 3.4, r));
          float run = 1.0 - smoothstep(uFront - 0.55, uFront, r), crest = run * smoothstep(uFront - 0.95, uFront - 0.35, r) * step(uFront, 5.0); fall *= run * (1.0 + crest);
          float l = fall * uPower * (0.34 + 0.40 * web(vP * 0.95));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          vec3 nightLight = gl_FragColor.rgb * clamp(l * 1.35, 0.0, 1.0);
          // By day light alone would wash out, so the colour is laid on the wood like stained glass: soft pools, bright lines
          float lines = web(vP * 0.95), reach = smoothstep(uFoot * 0.7, uFoot * 1.02, r) * exp(-(r - uFoot) * 0.95) * (1.0 - smoothstep(2.3, 3.4, r));
          reach *= run * (1.0 + 0.6 * crest);
          float k = clamp(reach * uPower * 1.7 * (0.26 + 0.78 * lines), 0.0, 0.86); vec3 vivid = mix(pow(c, vec3(0.62)), vec3(1.0), 0.05 + 0.22 * lines * lines);
          gl_FragColor = mix(vec4(nightLight, 0.0), vec4(vivid * k * 1.04, k), uDay);
        }`
    }));
    this.mesh.name = "GlowPool";
    this.mesh.position.y = 0.032;
    this.mesh.renderOrder = 0.5;
    this.mesh.visible = false;
  }
  begin(on, foot) {
    this.dark.value = on ? 1 : 0;
    this.wantRain = false;
    this.rain.value = 0;
    this.foot.value = foot;
    this.flash.value = this.power.value = this.lit = 0;
    this.front.value = 9;
    this.mesh.visible = false;
  }
  /** Rainbow ice melted in: the whole drink throws rainbow light until it fades */
  rainbowIn(on) {
    if (this.dark.value || !on && !this.wantRain) return;
    const already = this.wantRain;
    this.wantRain = on;
    if (on) {
      if (!already) this.front.value = this.foot.value * 0.7;
      this.flash.value = 1;
      this.rain.value = 1;
      this.mesh.visible = true;
    }
    this.lit = on ? 1 : 0;
  }
  plop() {
    if (!this.dark.value) return;
    this.flash.value = 1;
    this.lit = Math.min(1, this.lit + 0.2);
    this.mesh.visible = true;
  }
  step(dt, night) {
    if (!this.mesh.visible) return;
    this.day.value = 1 - night;
    if (this.front.value < 6) this.front.value += dt * 3.4;
    this.flash.value *= Math.exp(-dt * 3.2);
    this.power.value += (this.lit * 0.55 - this.power.value) * Math.min(1, dt * 5);
    this.power.value = Math.max(this.power.value, this.lit * (0.5 + 0.55 * this.flash.value) * Math.min(1, this.lit * 4));
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
};

// src/fizz.ts
import * as THREE6 from "three";
var STREAMS = 26;
var PER_STREAM = 13;
var LOOSE = 130;
var SPRAY = 56;
var COUNT = STREAMS * PER_STREAM + LOOSE + SPRAY;
var Fizz = class {
  points;
  geo = new THREE6.BufferGeometry();
  mat;
  pos = new Float32Array(COUNT * 3);
  look = new Float32Array(COUNT * 2);
  // radius, strength
  list = [];
  clock = 0;
  share = 1;
  constructor(colors) {
    const rnd = Math.random;
    for (let s = 0; s < STREAMS; s++) {
      const a = s * 0.618034 % 1 * Math.PI * 2;
      const wall = s % 4 !== 0;
      const rad = wall ? 0.9 + rnd() * 0.07 : 0.2 + rnd() * 0.6;
      const from = wall ? rnd() * 0.5 : 0;
      const speed = 0.55 + rnd() * 0.35;
      const size2 = 65e-4 + rnd() * 55e-4;
      const start = rnd();
      for (let k = 0; k < PER_STREAM; k++) {
        this.list.push({ cos: Math.cos(a), sin: Math.sin(a), rad, from, phase: start + (k + rnd() * 0.35) / PER_STREAM, speed, size: size2 * (0.85 + rnd() * 0.3), rank: (s + 0.5) / STREAMS, wob: rnd() * 6.28 });
      }
    }
    for (let i = 0; i < LOOSE + SPRAY; i++) {
      const a = rnd() * Math.PI * 2;
      this.list.push({ cos: Math.cos(a), sin: Math.sin(a), rad: Math.sqrt(rnd()) * 0.93, from: rnd() * 0.6, phase: rnd(), speed: 0.45 + rnd() * 0.6, size: 45e-4 + rnd() ** 2 * 0.011, rank: rnd(), wob: rnd() * 6.28 });
    }
    this.geo.setAttribute("position", new THREE6.BufferAttribute(this.pos, 3).setUsage(THREE6.DynamicDrawUsage));
    this.geo.setAttribute("aLook", new THREE6.BufferAttribute(this.look, 2).setUsage(THREE6.DynamicDrawUsage));
    this.mat = new THREE6.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { ...colors, uPx: { value: 800 } },
      vertexShader: `
        attribute vec2 aLook; uniform float uPx; varying float vA; varying float vPx;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float px = aLook.x * uPx * projectionMatrix[1][1] / max(0.3, -mv.z);
          // Bubbles thinner than a pixel fade instead of turning into hard dots
          vPx = max(px, 2.2); vA = aLook.y * clamp(px / 2.2, 0.35, 1.0);
          gl_PointSize = vPx;
          gl_Position = vA > 0.01 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
        }`,
      fragmentShader: `
        uniform vec3 uColor; uniform float uRainbowMix; uniform float uNightMix; varying float vA; varying float vPx;
        void main() {
          vec2 p = gl_PointCoord * 2.0 - 1.0; float d = length(p);
          float soft = 2.4 / vPx;
          float disc = 1.0 - smoothstep(1.0 - soft, 1.0, d);
          // Thin bright shell, clear middle, one small glint: a bubble, not a white dot
          float shell = smoothstep(0.35, 0.88, d);
          float glint = 1.0 - smoothstep(0.10, 0.34, length(p - vec2(-0.32, -0.36)));
          vec3 tint = mix(mix(uColor, vec3(1.0), 0.50), vec3(0.90, 0.93, 1.0), uRainbowMix * 0.7);
          vec3 col = mix(tint, vec3(1.0, 0.98, 0.96), glint * 0.85);
          float a = disc * vA * (0.16 + 0.56 * shell + 0.65 * glint);
          gl_FragColor = vec4(col * mix(1.0, 0.85, uNightMix), min(a, 0.95));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    });
    this.points = new THREE6.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 2;
    this.points.name = "LiveFizz";
    const size = new THREE6.Vector2();
    this.points.onBeforeRender = (r) => {
      this.mat.uniforms.uPx.value = r.getDrawingBufferSize(size).y;
      this.mat.uniformsNeedUpdate = true;
    };
  }
  /** Fewer bubbles on slower phones and in battery saver */
  setShare(share) {
    this.share = share;
  }
  step(dt, amount, g) {
    this.points.visible = amount > 0.02;
    if (!this.points.visible) return;
    this.clock += dt * (0.55 + amount * 0.75);
    const { pos, look, list, clock } = this;
    const depth = Math.max(0.1, g.surfaceY - g.floorY);
    const loose = STREAMS * PER_STREAM;
    const spray = loose + LOOSE;
    for (let i = 0; i < COUNT; i++) {
      const b = list[i];
      const on = THREE6.MathUtils.smoothstep(amount * 1.12 * this.share - b.rank, 0, 0.12);
      look[i * 2 + 1] = on;
      if (on === 0) continue;
      if (i < spray) {
        const t = (b.phase + clock * b.speed) % 1;
        const climb = b.from + (1 - b.from) * t ** 1.25;
        let y = g.floorY + depth * climb;
        const sway = Math.sin(clock * 5 + b.wob + climb * 9) * 8e-3 * climb;
        const r = Math.max(0.01, g.innerRadius(y) - 0.02) * b.rad;
        const x = b.cos * r - b.sin * sway;
        const z = b.sin * r + b.cos * sway;
        const top = g.surfaceY + g.wave(x, z) - 0.012;
        y = Math.min(y, top);
        pos[i * 3] = x;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = z;
        look[i * 2] = b.size * (0.55 + 0.75 * climb) * Math.min(1, t * 14) * THREE6.MathUtils.smoothstep(top - y, 0, 0.03);
      } else {
        const t = (b.phase + clock * (1.5 + b.speed)) % 1;
        const r = Math.max(0.01, g.innerRadius(g.surfaceY) - 0.05) * b.rad;
        const x = b.cos * r * (0.97 + 0.03 * t);
        const z = b.sin * r * (0.97 + 0.03 * t);
        pos[i * 3] = x;
        pos[i * 3 + 1] = g.surfaceY + g.wave(x, z) + 4 * t * (1 - t) * (0.04 + b.from * 0.16) * (0.5 + 0.5 * amount);
        pos[i * 3 + 2] = z;
        look[i * 2] = 35e-4 + b.size * 0.28;
        look[i * 2 + 1] = on * 0.9 * Math.min(1, t * 8) * (1 - t * 0.5) * THREE6.MathUtils.smoothstep(amount, 0.2, 0.5);
      }
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aLook.needsUpdate = true;
  }
  dispose() {
    this.geo.dispose();
    this.mat.dispose();
  }
};

// src/water.ts
import * as THREE7 from "three";
var N = 46;
var RINGS = 26;
var EDGE = 64;
var WAVE = 1.9;
var DROPS = 34;
var HIDDEN = new THREE7.Matrix4().makeScale(0, 0, 0);
var DrinkSurface = class {
  /** Unit disc; the glass code scales it to the wall. Heights are world units. */
  geometry = new THREE7.BufferGeometry();
  drops;
  /** Height of the surface along the wall, so the side of the drink rises and falls with it */
  edge = { value: new Float32Array(EDGE) };
  h = new Float32Array(N * N);
  v = new Float32Array(N * N);
  lap = new Float32Array(N * N);
  cells = [];
  inside = new Uint8Array(N * N);
  pos;
  nor;
  list = [];
  dropGeo = new THREE7.IcosahedronGeometry(1, 2);
  m = new THREE7.Matrix4();
  q = new THREE7.Quaternion();
  s = new THREE7.Vector3();
  dir = new THREE7.Vector3();
  up = new THREE7.Vector3(0, 1, 0);
  center = new THREE7.Vector3();
  radius = 0.7;
  room = 0.4;
  surfaceY = 1;
  lastVx = 0;
  lastVz = 0;
  still = false;
  cursor = 0;
  constructor(look, dropColor = look.uColor) {
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const x = (i + 0.5) / N * 2 - 1;
      const z = (j + 0.5) / N * 2 - 1;
      if (x * x + z * z <= 1) {
        this.inside[j * N + i] = 1;
        this.cells.push(j * N + i);
      }
    }
    const count = 1 + RINGS * EDGE;
    const p = new Float32Array(count * 3);
    for (let r = 1; r <= RINGS; r++) for (let k = 0; k < EDGE; k++) {
      const at = (1 + (r - 1) * EDGE + k) * 3;
      const rad = r / RINGS;
      p[at] = Math.cos(k / EDGE * Math.PI * 2) * rad;
      p[at + 2] = Math.sin(k / EDGE * Math.PI * 2) * rad;
    }
    const n = new Float32Array(count * 3);
    for (let i = 1; i < n.length; i += 3) n[i] = 1;
    const idx = [];
    for (let k = 0; k < EDGE; k++) idx.push(0, 1 + (k + 1) % EDGE, 1 + k);
    for (let r = 1; r < RINGS; r++) for (let k = 0; k < EDGE; k++) {
      const a0 = 1 + (r - 1) * EDGE + k;
      const a1 = 1 + (r - 1) * EDGE + (k + 1) % EDGE;
      idx.push(a0, a1, a0 + EDGE, a1, a1 + EDGE, a0 + EDGE);
    }
    this.pos = new THREE7.BufferAttribute(p, 3).setUsage(THREE7.DynamicDrawUsage);
    this.nor = new THREE7.BufferAttribute(n, 3).setUsage(THREE7.DynamicDrawUsage);
    this.geometry.setAttribute("position", this.pos);
    this.geometry.setAttribute("normal", this.nor);
    this.geometry.setIndex(idx);
    this.geometry.boundingSphere = new THREE7.Sphere(new THREE7.Vector3(), 2);
    this.drops = new THREE7.InstancedMesh(
      this.dropGeo,
      new THREE7.ShaderMaterial({
        uniforms: { uColor: dropColor, uFoamColor: look.uFoamColor, uTime: look.uTime, uRainbowMix: look.uRainbowMix, uNightMix: look.uNightMix },
        vertexShader: `varying vec3 vW; varying vec3 vN;
          void main() { vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.0); vW = p.xyz; vN = mat3(modelMatrix) * mat3(instanceMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }`,
        fragmentShader: `uniform vec3 uColor; uniform vec3 uFoamColor; uniform float uTime; uniform float uRainbowMix; uniform float uNightMix; varying vec3 vW; varying vec3 vN;
          ${JEWEL}
          void main() {
            vec3 V = normalize(cameraPosition - vW), N = normalize(vN); float nv = max(dot(N, V), 0.0);
            vec3 base = mix(uColor, jewel(0.86 + vW.x * 0.4 + uTime * 0.045) * 1.08, uRainbowMix);
            vec3 neon = pow(max(base / max(0.02, max(base.r, max(base.g, base.b))), vec3(0.001)), vec3(2.1)) * 0.85;
            vec3 col = mix(pow(max(base, vec3(0.001)), vec3(1.45)) * 1.12, neon, uNightMix);
            base = mix(base, neon, uNightMix);
            col *= 0.86 + 0.28 * (dot(N, normalize(vec3(0.42, 0.84, 0.34))) * 0.5 + 0.5);
            col = mix(col, mix(base, vec3(1.0), 0.25), pow(1.0 - nv, 2.0) * 0.6);
            col += pow(max(dot(N, normalize(normalize(vec3(0.42, 0.84, 0.34)) + V)), 0.0), 60.0) * 0.9;
            gl_FragColor = vec4(col, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`
      }),
      DROPS
    );
    this.drops.frustumCulled = false;
    this.drops.name = "DrinkDrops";
    for (let i = 0; i < DROPS; i++) {
      this.list.push({ p: new THREE7.Vector3(), v: new THREE7.Vector3(), r: 0, wait: 0, on: false });
      this.drops.setMatrixAt(i, HIDDEN);
    }
  }
  /** Soft limits: water never climbs out of the glass or drops through the ice */
  shape(h) {
    return h > 0 ? this.room * Math.tanh(h / this.room) : 0.2 * Math.tanh(h / 0.2);
  }
  /** Raw height at a point of the unit disc */
  sample(x, z) {
    const k = Math.hypot(x, z);
    const f = k > 0.965 ? 0.965 / k : 1;
    const fx = THREE7.MathUtils.clamp((x * f * 0.5 + 0.5) * N - 0.5, 0, N - 1.001);
    const fz = THREE7.MathUtils.clamp((z * f * 0.5 + 0.5) * N - 0.5, 0, N - 1.001);
    const i = Math.floor(fx);
    const j = Math.floor(fz);
    let sum2 = 0;
    let w = 0;
    for (let b = 0; b < 2; b++) for (let a = 0; a < 2; a++) {
      const c = (j + b) * N + i + a;
      if (!this.inside[c]) continue;
      const g = (a ? fx - i : 1 - fx + i) * (b ? fz - j : 1 - fz + j) + 1e-4;
      sum2 += this.h[c] * g;
      w += g;
    }
    return w ? sum2 / w : 0;
  }
  /** Height above the resting level at a world position */
  heightAt(wx, wz) {
    return this.shape(this.sample((wx - this.center.x) / this.radius, (wz - this.center.z) / this.radius));
  }
  /** Something enters the water: it opens a hollow and the displaced water rises around it */
  hit(wx, wz, power) {
    const cx = THREE7.MathUtils.clamp((wx - this.center.x) / this.radius, -0.72, 0.72);
    const cz = THREE7.MathUtils.clamp((wz - this.center.z) / this.radius, -0.72, 0.72);
    const s = 0.165 / this.radius;
    const a = Math.random() * 6.28;
    let net = 0;
    for (const c of this.cells) {
      const x = (c % N + 0.5) / N * 2 - 1 - cx;
      const z = (Math.floor(c / N) + 0.5) / N * 2 - 1 - cz;
      const q = (x * x + z * z) / (2 * s * s);
      if (q > 7) continue;
      const t = Math.atan2(z, x);
      const lobes = 1 + (q > 1 ? 0.3 * Math.sin(t * 5 + a) + 0.16 * Math.sin(t * 3 - a * 2) : 0);
      const dv = -(1 - q) * Math.exp(-q) * lobes * 5.8 * power;
      this.v[c] += dv;
      net += dv;
    }
    net /= this.cells.length;
    for (const c of this.cells) this.v[c] -= net;
    this.still = false;
    const count = Math.round(2 + power * 4);
    for (let i = 0; i < count; i++) {
      const t = a + (i + Math.random() * 0.5) / count * 6.28;
      const d = this.take();
      d.wait = 0.1 + Math.random() * 0.07;
      d.r = 0.011 + Math.random() ** 2 * 0.02;
      d.p.set(this.center.x + (cx + Math.cos(t) * s * 1.7) * this.radius, 0, this.center.z + (cz + Math.sin(t) * s * 1.7) * this.radius);
      d.v.set(Math.cos(t) * 0.25, 1.1 + Math.random() * 1 * power, Math.sin(t) * 0.25);
    }
  }
  /** A floating piece moving up or down keeps nudging the water around it */
  push(wx, wz, vy, dt) {
    if (Math.abs(vy) < 0.05) return;
    const cx = (wx - this.center.x) / this.radius;
    const cz = (wz - this.center.z) / this.radius;
    const s = 0.16 / this.radius;
    const k = THREE7.MathUtils.clamp(vy, -2, 2) * dt * 5;
    const reach = Math.ceil(s * 2.2 * N * 0.5);
    const ci = Math.round((cx * 0.5 + 0.5) * N - 0.5);
    const cj = Math.round((cz * 0.5 + 0.5) * N - 0.5);
    for (let j = Math.max(0, cj - reach); j <= Math.min(N - 1, cj + reach); j++) for (let i = Math.max(0, ci - reach); i <= Math.min(N - 1, ci + reach); i++) {
      const x = (i + 0.5) / N * 2 - 1 - cx;
      const z = (j + 0.5) / N * 2 - 1 - cz;
      const q = (x * x + z * z) / (2 * s * s);
      if (this.inside[j * N + i]) this.v[j * N + i] += k * (1 - q) * Math.exp(-q);
    }
    this.still = false;
  }
  take() {
    const d = this.list[this.cursor];
    this.cursor = (this.cursor + 1) % DROPS;
    d.on = true;
    return d;
  }
  clear() {
    this.h.fill(0);
    this.v.fill(0);
    this.still = false;
    this.list.forEach((d, i) => {
      d.on = false;
      this.drops.setMatrixAt(i, HIDDEN);
    });
    this.drops.instanceMatrix.needsUpdate = true;
  }
  step(dt, g, radius) {
    this.center.copy(g.center);
    this.radius = radius;
    this.surfaceY = g.liquidSurfaceY;
    this.room = THREE7.MathUtils.clamp(g.center.y + g.height - g.liquidSurfaceY - 0.05, 0.08, 0.44);
    const ax = THREE7.MathUtils.clamp((g.velX - this.lastVx) / Math.max(dt, 1e-3), -6, 6);
    const az = THREE7.MathUtils.clamp((g.velZ - this.lastVz) / Math.max(dt, 1e-3), -6, 6);
    this.lastVx = g.velX;
    this.lastVz = g.velZ;
    if (Math.abs(ax) + Math.abs(az) > 0.02) this.still = false;
    if (!this.still) {
      this.waves(dt, ax, az);
      this.mesh();
    }
    this.stepDrops(dt, g);
  }
  waves(dt, ax, az) {
    const { h, v: v2, lap, cells, inside: inside2 } = this;
    const dx = 2 * this.radius / N;
    const sub = 2;
    const t = dt / sub;
    const k = Math.min(0.46, (WAVE * t / dx) ** 2) / t;
    const damp = Math.exp(-2.1 * t);
    let peak = 0;
    for (let n = 0; n < sub; n++) {
      let mean = 0;
      for (const c of cells) {
        const o = h[c];
        lap[c] = (inside2[c - 1] ? h[c - 1] : o) + (inside2[c + 1] ? h[c + 1] : o) + (inside2[c - N] ? h[c - N] : o) + (inside2[c + N] ? h[c + N] : o) - 4 * o;
        mean += o;
      }
      mean /= cells.length;
      for (const c of cells) v2[c] = (v2[c] + lap[c] * k) * damp;
      for (const c of cells) {
        const o = v2[c];
        lap[c] = (inside2[c - 1] ? v2[c - 1] : o) + (inside2[c + 1] ? v2[c + 1] : o) + (inside2[c - N] ? v2[c - N] : o) + (inside2[c + N] ? v2[c + N] : o) - 4 * o;
      }
      for (const c of cells) {
        const x = (c % N + 0.5) / N - 0.5;
        const z = (Math.floor(c / N) + 0.5) / N - 0.5;
        v2[c] += lap[c] * 0.1 - (ax * x + az * z) * t * 0.9;
        h[c] = THREE7.MathUtils.clamp(h[c] + v2[c] * t - mean * 0.2, -0.5, 0.9);
        peak = Math.max(peak, Math.abs(h[c]), Math.abs(v2[c]) * 0.1);
      }
    }
    if (peak < 6e-4) {
      h.fill(0);
      v2.fill(0);
      this.still = true;
    }
  }
  mesh() {
    const p = this.pos.array;
    const n = this.nor.array;
    const e = 1.4 / N;
    for (let i = 0; i < p.length; i += 3) {
      const x = p[i];
      const z = p[i + 2];
      p[i + 1] = this.shape(this.sample(x, z));
      const gx = (this.shape(this.sample(x + e, z)) - this.shape(this.sample(x - e, z))) / (2 * e * this.radius);
      const gz = (this.shape(this.sample(x, z + e)) - this.shape(this.sample(x, z - e))) / (2 * e * this.radius);
      const l = 1 / Math.sqrt(gx * gx + 1 + gz * gz);
      n[i] = -gx * l;
      n[i + 1] = l;
      n[i + 2] = -gz * l;
    }
    const rim = 1 + (RINGS - 1) * EDGE;
    for (let k = 0; k < EDGE; k++) this.edge.value[k] = p[(rim + k) * 3 + 1];
    this.pos.needsUpdate = true;
    this.nor.needsUpdate = true;
  }
  stepDrops(dt, g) {
    let dirty = false;
    this.list.forEach((d, i) => {
      if (!d.on) return;
      dirty = true;
      if (d.wait > 0) {
        d.wait -= dt;
        if (d.wait <= 0) d.p.y = this.surfaceY + Math.max(0.02, this.heightAt(d.p.x, d.p.z));
        return;
      }
      d.v.y -= 9.81 * dt;
      d.p.addScaledVector(d.v, dt);
      const wall = g.getInnerRadiusAtY(Math.min(g.height, d.p.y - g.center.y)) - d.r - 0.02;
      const x = d.p.x - g.center.x;
      const z = d.p.z - g.center.z;
      const r = Math.hypot(x, z);
      if (r > wall) {
        const nx = x / r;
        const nz = z / r;
        d.p.x = g.center.x + nx * wall;
        d.p.z = g.center.z + nz * wall;
        const out = d.v.x * nx + d.v.z * nz;
        if (out > 0) {
          d.v.x -= nx * out * 1.35;
          d.v.z -= nz * out * 1.35;
        }
      }
      if (d.v.y < 0 && d.p.y < this.surfaceY + this.heightAt(d.p.x, d.p.z)) {
        d.on = false;
        this.push(d.p.x, d.p.z, -2, 0.012 + d.r * 0.5);
      }
      if (!d.on) {
        this.drops.setMatrixAt(i, HIDDEN);
        return;
      }
      const speed = d.v.length();
      const long = 1 + Math.min(0.7, speed * 0.2);
      this.q.setFromUnitVectors(this.up, this.dir.copy(d.v).divideScalar(Math.max(1e-3, speed)));
      this.drops.setMatrixAt(i, this.m.compose(d.p, this.q, this.s.set(d.r / Math.sqrt(long), d.r * long, d.r / Math.sqrt(long))));
    });
    if (dirty) this.drops.instanceMatrix.needsUpdate = true;
  }
  dispose() {
    this.geometry.dispose();
    this.dropGeo.dispose();
    this.drops.material.dispose();
    this.drops.dispose();
  }
};
var JEWEL = (
  /* glsl */
  `
  vec3 jewel(float t) {
    float p = fract(t);
    vec3 a = vec3(0.012, 0.70, 1.0), b = vec3(0.045, 0.13, 1.0), c = vec3(0.40, 0.04, 0.98), d = vec3(1.0, 0.03, 0.40), e = vec3(1.0, 0.50, 0.02);
    if (p < 0.22) return mix(a, b, smoothstep(0.0, 0.22, p));
    if (p < 0.46) return mix(b, c, smoothstep(0.22, 0.46, p));
    if (p < 0.72) return mix(c, d, smoothstep(0.46, 0.72, p));
    if (p < 0.90) return mix(d, e, smoothstep(0.72, 0.90, p));
    return mix(e, a, smoothstep(0.90, 1.0, p));
  }`
);
function followWaves(shader, edge, amount) {
  shader.uniforms.uEdge = edge;
  shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
      uniform float uEdge[${EDGE}];
      float waveAt(vec3 p) {
        float a = fract(atan(p.z, p.x) / 6.2831853 + 1.0) * ${EDGE}.0; int i = int(a) % ${EDGE}; int j = (i + 1) % ${EDGE};
        return mix(uEdge[i], uEdge[j], fract(a));
      }`).replace("#include <begin_vertex>", `#include <begin_vertex>
      transformed.y += (waveAt(position) + 0.020) * (${amount});`);
}

// src/glassAndTable.ts
import RAPIER2 from "@dimforge/rapier3d-compat";
var GLASS_BASE_THICKNESS = 0.14;
function createBubbleSpriteTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const c = size * 0.5;
    ctx.clearRect(0, 0, size, size);
    const bodyGrad = ctx.createRadialGradient(c, c, c * 0.08, c, c, c * 0.88);
    bodyGrad.addColorStop(0, "rgba(255, 255, 255, 0.24)");
    bodyGrad.addColorStop(0.56, "rgba(255, 255, 255, 0.36)");
    bodyGrad.addColorStop(0.78, "rgba(255, 255, 255, 1.0)");
    bodyGrad.addColorStop(0.92, "rgba(255, 255, 255, 0.85)");
    bodyGrad.addColorStop(1, "rgba(255, 255, 255, 0.0)");
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.arc(c, c, c * 0.88, 0, Math.PI * 2);
    ctx.fill();
    const specGrad = ctx.createRadialGradient(c * 0.7, c * 0.64, 0, c * 0.7, c * 0.64, c * 0.3);
    specGrad.addColorStop(0, "rgba(255, 255, 255, 1.0)");
    specGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.78)");
    specGrad.addColorStop(1, "rgba(255, 255, 255, 0.0)");
    ctx.fillStyle = specGrad;
    ctx.beginPath();
    ctx.arc(c * 0.7, c * 0.64, c * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE8.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
function createLedGlowTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const c = size * 0.5;
    ctx.clearRect(0, 0, size, size);
    const grad = ctx.createRadialGradient(c, c, 0, c, c, c);
    grad.addColorStop(0, "rgba(255, 252, 224, 1.0)");
    grad.addColorStop(0.18, "rgba(255, 226, 128, 0.90)");
    grad.addColorStop(0.45, "rgba(255, 186, 66, 0.36)");
    grad.addColorStop(0.75, "rgba(255, 148, 36, 0.10)");
    grad.addColorStop(1, "rgba(255, 130, 20, 0.0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE8.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
function createGlassSteamTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const lobes = [
      { x: 32, y: 32, r: 28, a: 0.8 },
      { x: 24, y: 26, r: 21, a: 0.52 },
      { x: 40, y: 35, r: 20, a: 0.48 },
      { x: 31, y: 40, r: 18, a: 0.4 }
    ];
    for (const l of lobes) {
      const grad = ctx.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r);
      grad.addColorStop(0, `rgba(255, 255, 255, ${l.a})`);
      grad.addColorStop(0.45, `rgba(255, 255, 255, ${l.a * 0.52})`);
      grad.addColorStop(0.78, `rgba(255, 255, 255, ${l.a * 0.14})`);
      grad.addColorStop(1, "rgba(255, 255, 255, 0.0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }
  }
  const tex = new THREE8.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
function createCondensationMaps() {
  const size = 256;
  let seed = 1369949145;
  const rand2 = () => {
    seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
    return seed / 4294967296;
  };
  const rCanvas = document.createElement("canvas");
  rCanvas.width = size;
  rCanvas.height = size;
  const rCtx = rCanvas.getContext("2d");
  if (rCtx) {
    rCtx.fillStyle = "rgb(8, 8, 8)";
    rCtx.fillRect(0, 0, size, size);
    const bandGrad = rCtx.createLinearGradient(0, 0, 0, size);
    bandGrad.addColorStop(0, "rgba(20, 20, 20, 0.25)");
    bandGrad.addColorStop(0.18, "rgba(98, 98, 98, 0.85)");
    bandGrad.addColorStop(0.55, "rgba(122, 122, 122, 0.96)");
    bandGrad.addColorStop(0.88, "rgba(112, 112, 112, 0.92)");
    bandGrad.addColorStop(1, "rgba(42, 42, 42, 0.60)");
    rCtx.fillStyle = bandGrad;
    rCtx.fillRect(0, 0, size, size);
    for (let i = 0; i < 64; i++) {
      const x = rand2() * size;
      const y = (0.12 + rand2() * 0.8) * size;
      const rad = 14 + rand2() * 30;
      const val = Math.round(92 + rand2() * 36);
      const g = rCtx.createRadialGradient(x, y, 0, x, y, rad);
      g.addColorStop(0, `rgba(${val}, ${val}, ${val}, 0.55)`);
      g.addColorStop(0.6, `rgba(${val}, ${val}, ${val}, 0.22)`);
      g.addColorStop(1, `rgba(${val}, ${val}, ${val}, 0.0)`);
      rCtx.fillStyle = g;
      rCtx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    rCtx.lineCap = "round";
    for (let i = 0; i < 16; i++) {
      const startX = rand2() * size;
      const startY = (0.14 + rand2() * 0.36) * size;
      const len = (0.28 + rand2() * 0.45) * size;
      const width = 2.2 + rand2() * 3.4;
      rCtx.strokeStyle = "rgba(8, 8, 8, 0.88)";
      rCtx.lineWidth = width;
      rCtx.beginPath();
      rCtx.moveTo(startX, startY);
      const midX = startX + (rand2() - 0.5) * 9;
      const endX = midX + (rand2() - 0.5) * 7;
      rCtx.quadraticCurveTo(midX, startY + len * 0.52, endX, Math.min(size - 4, startY + len));
      rCtx.stroke();
    }
  }
  const nCanvas = document.createElement("canvas");
  nCanvas.width = size;
  nCanvas.height = size;
  const nCtx = nCanvas.getContext("2d");
  if (nCtx) {
    const img = nCtx.createImageData(size, size);
    const data = img.data;
    for (let i = 0; i < data.length; i += 4) {
      data[i] = 128;
      data[i + 1] = 128;
      data[i + 2] = 255;
      data[i + 3] = 255;
    }
    const dropCount = 190;
    for (let i = 0; i < dropCount; i++) {
      const cx = rand2() * size;
      const cy = (0.12 + rand2() * 0.78) * size;
      const rx = 1.8 + Math.pow(rand2(), 1.8) * 5.2;
      const ry = rx * (1.08 + rand2() * 0.36);
      if (rCtx) {
        rCtx.fillStyle = "rgba(8, 8, 8, 0.92)";
        rCtx.beginPath();
        rCtx.ellipse(cx, cy, rx * 0.95, ry * 0.95, 0, 0, Math.PI * 2);
        rCtx.fill();
      }
      const x0 = Math.max(0, Math.floor(cx - rx - 1));
      const x1 = Math.min(size - 1, Math.ceil(cx + rx + 1));
      const y0 = Math.max(0, Math.floor(cy - ry - 1));
      const y1 = Math.min(size - 1, Math.ceil(cy + ry + 1));
      for (let py = y0; py <= y1; py++) {
        const dy = (py - cy) / ry;
        for (let px = x0; px <= x1; px++) {
          const dx = (px - cx) / rx;
          const d2 = dx * dx + dy * dy;
          if (d2 >= 1) continue;
          const edgeFade = 1 - Math.pow(d2, 2.2);
          const nx = dx * 0.88 * edgeFade;
          const ny = -dy * 0.88 * edgeFade;
          const nz = Math.sqrt(Math.max(0.05, 1 - nx * nx - ny * ny));
          const idx = (py * size + px) * 4;
          data[idx] = Math.round(128 + nx * 127);
          data[idx + 1] = Math.round(128 + ny * 127);
          data[idx + 2] = Math.round(128 + nz * 127);
        }
      }
    }
    nCtx.putImageData(img, 0, 0);
  }
  const roughnessMap = new THREE8.CanvasTexture(rCanvas);
  roughnessMap.wrapS = THREE8.RepeatWrapping;
  roughnessMap.wrapT = THREE8.ClampToEdgeWrapping;
  roughnessMap.repeat.set(2, 1);
  roughnessMap.needsUpdate = true;
  const normalMap = new THREE8.CanvasTexture(nCanvas);
  normalMap.wrapS = THREE8.RepeatWrapping;
  normalMap.wrapT = THREE8.ClampToEdgeWrapping;
  normalMap.repeat.set(2, 1);
  normalMap.needsUpdate = true;
  return { roughnessMap, normalMap };
}
function paintGlassCausticShadowCanvas(canvas, drinkColorHex) {
  const size = canvas.width;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const half = size * 0.5;
  ctx.clearRect(0, 0, size, size);
  const tint = new THREE8.Color(drinkColorHex);
  const r = Math.round(THREE8.MathUtils.clamp(tint.r * 0.82 + 0.18, 0, 1) * 255);
  const g = Math.round(THREE8.MathUtils.clamp(tint.g * 0.82 + 0.18, 0, 1) * 255);
  const b = Math.round(THREE8.MathUtils.clamp(tint.b * 0.82 + 0.18, 0, 1) * 255);
  const shadowGrad = ctx.createRadialGradient(half, half, half * 0.16, half, half, half * 0.92);
  shadowGrad.addColorStop(0, "rgba(30, 18, 10, 0.04)");
  shadowGrad.addColorStop(0.42, "rgba(28, 16, 9, 0.09)");
  shadowGrad.addColorStop(0.58, "rgba(24, 14, 8, 0.17)");
  shadowGrad.addColorStop(0.72, "rgba(26, 15, 9, 0.08)");
  shadowGrad.addColorStop(0.88, "rgba(26, 15, 9, 0.0)");
  shadowGrad.addColorStop(1, "rgba(26, 15, 9, 0.0)");
  ctx.fillStyle = shadowGrad;
  ctx.fillRect(0, 0, size, size);
  const causticGrad = ctx.createRadialGradient(
    half * 0.94,
    half * 0.96,
    0,
    half,
    half,
    half * 0.64
  );
  causticGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.34)`);
  causticGrad.addColorStop(0.48, `rgba(${r}, ${g}, ${b}, 0.24)`);
  causticGrad.addColorStop(0.68, `rgba(${r}, ${g}, ${b}, 0.36)`);
  causticGrad.addColorStop(0.84, `rgba(${r}, ${g}, ${b}, 0.10)`);
  causticGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0.0)`);
  ctx.globalCompositeOperation = "screen";
  ctx.fillStyle = causticGrad;
  ctx.fillRect(0, 0, size, size);
  ctx.globalCompositeOperation = "source-over";
}
function sampleInnerRadius(innerProfile, localY) {
  const n = innerProfile.length;
  if (n === 0) return 0.5;
  if (localY <= innerProfile[0].y) return innerProfile[0].r;
  if (localY >= innerProfile[n - 1].y) return innerProfile[n - 1].r;
  for (let i = 0; i < n - 1; i++) {
    const a = innerProfile[i];
    const b = innerProfile[i + 1];
    if (localY <= b.y) {
      const span = b.y - a.y;
      if (span <= 1e-6) return b.r;
      const t = (localY - a.y) / span;
      return a.r + (b.r - a.r) * t;
    }
  }
  return innerProfile[n - 1].r;
}
function buildGlassLatheProfile(shape, bottomOuterR, topOuterR, wallT, height) {
  const stemH = shape.stemRatio * height;
  const bottomInnerR = Math.max(0.28, bottomOuterR - wallT - 0.01);
  const topInnerR = Math.max(0.34, topOuterR - wallT);
  if (shape.id === "goblet") {
    const footR = Math.max(0.44, bottomOuterR * 0.84);
    const stemR = 0.105;
    const bowlMidR = Math.max(topOuterR * 1.01, bottomOuterR * 1.06);
    const bowlBottomY = stemH + 0.04;
    const bowlBaseY = Math.max(GLASS_BASE_THICKNESS, stemH + 0.12);
    const midY = bowlBottomY + (height - bowlBottomY) * 0.44;
    const lowerSpan = midY - bowlBottomY;
    const p1Y = bowlBottomY + lowerSpan * 0.28;
    const p1OuterR = THREE8.MathUtils.lerp(stemR * 1.9, bowlMidR, 0.46);
    const p2Y = bowlBottomY + lowerSpan * 0.64;
    const p2OuterR = THREE8.MathUtils.lerp(stemR * 1.9, bowlMidR, 0.82);
    const baseFrac = THREE8.MathUtils.clamp((bowlBaseY - bowlBottomY) / Math.max(0.01, p1Y - bowlBottomY), 0, 1);
    const outerAtBase = THREE8.MathUtils.lerp(stemR * 1.9, p1OuterR, baseFrac);
    const innerFloorR = Math.max(0.16, outerAtBase - wallT * 1.25);
    const p1InnerR = Math.max(innerFloorR + 0.06, p1OuterR - wallT * 1.25);
    const p2InnerR = Math.max(p1InnerR + 0.08, p2OuterR - wallT * 1.15);
    const midInnerR = Math.max(p2InnerR + 0.04, bowlMidR - wallT);
    const innerProfile2 = [
      { y: bowlBaseY, r: innerFloorR },
      { y: p1Y, r: p1InnerR },
      { y: p2Y, r: p2InnerR },
      { y: midY, r: midInnerR },
      { y: height - 0.045, r: topInnerR },
      { y: height, r: topInnerR }
    ];
    const colliderProfile2 = [
      { y: bowlBaseY, r: innerFloorR },
      { y: p1Y, r: p1InnerR },
      { y: p2Y, r: p2InnerR },
      { y: midY, r: midInnerR },
      { y: height, r: topInnerR }
    ];
    const profile2 = [
      new THREE8.Vector2(0, 0),
      new THREE8.Vector2(footR, 0),
      new THREE8.Vector2(footR * 0.96, 0.045),
      new THREE8.Vector2(stemR * 1.5, 0.1),
      new THREE8.Vector2(stemR, 0.16),
      new THREE8.Vector2(stemR, stemH),
      new THREE8.Vector2(stemR * 1.9, bowlBottomY),
      new THREE8.Vector2(p1OuterR, p1Y),
      new THREE8.Vector2(p2OuterR, p2Y),
      new THREE8.Vector2(bowlMidR, midY),
      new THREE8.Vector2(topOuterR, height - 0.045),
      new THREE8.Vector2(topOuterR - 0.015, height - 0.01),
      new THREE8.Vector2((topOuterR + topInnerR) * 0.5, height),
      new THREE8.Vector2(topInnerR + 0.012, height - 0.01),
      new THREE8.Vector2(topInnerR, height - 0.045),
      new THREE8.Vector2(midInnerR, midY),
      new THREE8.Vector2(p2InnerR, p2Y),
      new THREE8.Vector2(p1InnerR, p1Y),
      new THREE8.Vector2(innerFloorR, bowlBaseY),
      new THREE8.Vector2(0, bowlBaseY)
    ];
    return {
      profile: profile2,
      innerProfile: innerProfile2,
      colliderProfile: colliderProfile2,
      bowlBaseY,
      bottomInnerR: innerFloorR,
      topInnerR,
      stemCollider: { footR, stemR, stemH }
    };
  }
  if (shape.id === "mason") {
    const bellyR = Math.max(bottomOuterR, topOuterR) * 1.04;
    const bellyInnerR = Math.max(0.32, bellyR - wallT);
    const shoulderStartY = height * 0.7;
    const neckY = height * 0.8;
    const neckOuterR = topOuterR * 0.96;
    const neckInnerR = Math.max(0.3, Math.min(topInnerR, neckOuterR - wallT * 0.75));
    const floorInnerR2 = Math.max(0.26, Math.min(bottomInnerR - 0.06, bellyInnerR - 0.06));
    const innerProfile2 = [
      { y: GLASS_BASE_THICKNESS, r: floorInnerR2 },
      { y: GLASS_BASE_THICKNESS + 0.06, r: bellyInnerR },
      { y: shoulderStartY, r: bellyInnerR },
      { y: neckY, r: neckInnerR },
      { y: height - 0.04, r: topInnerR },
      { y: height, r: topInnerR }
    ];
    const colliderProfile2 = [
      { y: GLASS_BASE_THICKNESS, r: bellyInnerR },
      { y: shoulderStartY, r: bellyInnerR },
      { y: neckY, r: neckInnerR },
      { y: height, r: topInnerR }
    ];
    const profile2 = [
      new THREE8.Vector2(0, 0),
      new THREE8.Vector2(bottomOuterR - 0.08, 0),
      new THREE8.Vector2(bellyR, 0.12),
      new THREE8.Vector2(bellyR, shoulderStartY),
      new THREE8.Vector2(neckOuterR, neckY),
      // Subtle threaded collar ridges near the mouth
      new THREE8.Vector2(neckOuterR + 0.032, neckY + 0.05),
      new THREE8.Vector2(neckOuterR, neckY + 0.09),
      new THREE8.Vector2(neckOuterR + 0.032, neckY + 0.14),
      new THREE8.Vector2(topOuterR, height - 0.04),
      new THREE8.Vector2((topOuterR + topInnerR) * 0.5, height),
      new THREE8.Vector2(topInnerR, height - 0.04),
      new THREE8.Vector2(neckInnerR, neckY),
      new THREE8.Vector2(bellyInnerR, shoulderStartY),
      new THREE8.Vector2(bellyInnerR, GLASS_BASE_THICKNESS + 0.06),
      new THREE8.Vector2(floorInnerR2, GLASS_BASE_THICKNESS),
      new THREE8.Vector2(0, GLASS_BASE_THICKNESS)
    ];
    return {
      profile: profile2,
      innerProfile: innerProfile2,
      colliderProfile: colliderProfile2,
      bowlBaseY: GLASS_BASE_THICKNESS,
      bottomInnerR: bellyInnerR,
      topInnerR
    };
  }
  if (shape.id === "retro_soda") {
    const waistY = height * 0.42;
    const waistOuterR = bottomOuterR * 0.86;
    const waistInnerR = Math.max(0.28, waistOuterR - wallT);
    const flareY = height * 0.76;
    const flareOuterR = topOuterR * 0.94;
    const flareInnerR = Math.max(0.32, flareOuterR - wallT);
    const floorInnerR2 = Math.max(0.26, bottomInnerR - 0.04);
    const innerProfile2 = [
      { y: GLASS_BASE_THICKNESS, r: floorInnerR2 },
      { y: GLASS_BASE_THICKNESS + 0.05, r: bottomInnerR },
      { y: waistY, r: waistInnerR },
      { y: flareY, r: flareInnerR },
      { y: height - 0.04, r: topInnerR },
      { y: height, r: topInnerR }
    ];
    const colliderProfile2 = [
      { y: GLASS_BASE_THICKNESS, r: bottomInnerR },
      { y: waistY, r: waistInnerR },
      { y: flareY, r: flareInnerR },
      { y: height, r: topInnerR }
    ];
    const profile2 = [
      new THREE8.Vector2(0, 0),
      new THREE8.Vector2(bottomOuterR - 0.05, 0),
      new THREE8.Vector2(bottomOuterR, 0.07),
      new THREE8.Vector2(waistOuterR, waistY),
      new THREE8.Vector2(flareOuterR, flareY),
      new THREE8.Vector2(topOuterR, height - 0.04),
      new THREE8.Vector2((topOuterR + topInnerR) * 0.5, height),
      new THREE8.Vector2(topInnerR, height - 0.04),
      new THREE8.Vector2(flareInnerR, flareY),
      new THREE8.Vector2(waistInnerR, waistY),
      new THREE8.Vector2(bottomInnerR, GLASS_BASE_THICKNESS + 0.05),
      new THREE8.Vector2(floorInnerR2, GLASS_BASE_THICKNESS),
      new THREE8.Vector2(0, GLASS_BASE_THICKNESS)
    ];
    return {
      profile: profile2,
      innerProfile: innerProfile2,
      colliderProfile: colliderProfile2,
      bowlBaseY: GLASS_BASE_THICKNESS,
      bottomInnerR,
      topInnerR
    };
  }
  const floorInnerR = Math.max(0.26, bottomInnerR - 0.06);
  const innerProfile = [
    { y: GLASS_BASE_THICKNESS, r: floorInnerR },
    { y: GLASS_BASE_THICKNESS + 0.04, r: bottomInnerR },
    { y: height - 0.045, r: topInnerR },
    { y: height, r: topInnerR }
  ];
  const colliderProfile = [
    { y: GLASS_BASE_THICKNESS, r: bottomInnerR },
    { y: height, r: topInnerR }
  ];
  const profile = [
    new THREE8.Vector2(0, 0),
    new THREE8.Vector2(bottomOuterR - 0.06, 0),
    new THREE8.Vector2(bottomOuterR, 0.05),
    new THREE8.Vector2(topOuterR, height - 0.045),
    new THREE8.Vector2(topOuterR - 0.015, height - 0.01),
    new THREE8.Vector2((topOuterR + topInnerR) * 0.5, height),
    new THREE8.Vector2(topInnerR + 0.012, height - 0.01),
    new THREE8.Vector2(topInnerR, height - 0.045),
    new THREE8.Vector2(bottomInnerR, GLASS_BASE_THICKNESS + 0.04),
    new THREE8.Vector2(floorInnerR, GLASS_BASE_THICKNESS),
    new THREE8.Vector2(0, GLASS_BASE_THICKNESS)
  ];
  return {
    profile,
    innerProfile,
    colliderProfile,
    bowlBaseY: GLASS_BASE_THICKNESS,
    bottomInnerR,
    topInnerR
  };
}
function createGlassAndTable(world, textureLoader, initialGlass, initialShape, initialDrink, initialLiteMode = false, initialEcoMode = false) {
  let liteMode = initialLiteMode;
  let ecoMode = initialEcoMode;
  const group = new THREE8.Group();
  const textures = [];
  const glassColliderHandles = /* @__PURE__ */ new Set();
  const skyGeo = new THREE8.SphereGeometry(32, 32, 20);
  const skyMat = new THREE8.ShaderMaterial({
    side: THREE8.BackSide,
    depthWrite: false,
    uniforms: {
      uZenith: { value: new THREE8.Color("#c8e6ff") },
      uHorizon: { value: new THREE8.Color("#fff9f0") },
      uGround: { value: new THREE8.Color("#fff9f0") },
      uSunDir: { value: new THREE8.Vector3(6.8, 2.35, 2.6).normalize() },
      uSunGlow: { value: 0 },
      uNightMix: { value: 0 },
      uTime: { value: 0 }
    },
    vertexShader: `
      varying vec3 vDir;
      varying vec4 vClipPos;
      void main() {
        vDir = normalize(position);
        vClipPos = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = vClipPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uGround;
      uniform vec3 uSunDir;
      uniform float uSunGlow;
      uniform float uNightMix;
      uniform float uTime;
      varying vec3 vDir;
      varying vec4 vClipPos;

      float skyStarHash(vec3 p) {
        p = fract(p * vec3(443.8975, 397.2973, 491.1871));
        p += dot(p, p.yxz + 19.19);
        return fract((p.x + p.y) * p.z);
      }

      void main() {
        vec3 dir = normalize(vDir);
        float h = clamp(dir.y, -1.0, 1.0);
        vec3 nightCol = h >= 0.0
          ? mix(uHorizon, uZenith, pow(max(h, 0.0001), 0.6))
          : mix(uHorizon, uGround, pow(max(-h, 0.0001), 0.5));
        // Clean vertical wall gradient above the table horizon for Day (sky blue -> sunlit cream) & Golden Hour (coral/peach -> golden amber)
        float screenY = clamp((vClipPos.y / max(0.0001, vClipPos.w)) * 0.5 + 0.5, 0.0, 1.0);
        float gradT = smoothstep(0.64, 0.98, screenY);
        vec3 dayGoldenCol = mix(uHorizon, uZenith, gradT);
        vec3 col = mix(dayGoldenCol, nightCol, clamp(uNightMix, 0.0, 1.0));
        if (uSunGlow > 0.001) {
          float sunDot = max(dot(dir, uSunDir), 0.0);
          float halo = pow(sunDot, 5.0) * 0.16 + pow(sunDot, 28.0) * 0.22;
          col += vec3(1.0, 0.78, 0.46) * halo * uSunGlow;
        }
        if (uNightMix > 0.001) {
          // Subtle warm golden-amber bokeh haze near the lower horizon behind the LED lights
          float warmHaze = exp(-pow((h - 0.08) * 6.0, 2.0)) * 0.095;
          col += vec3(1.0, 0.74, 0.34) * warmHaze * uNightMix;

          // Subtle twinkling stars in the upper night sky
          if (h > 0.02) {
            vec3 cell = floor(dir * 68.0);
            float seed = skyStarHash(cell);
            if (seed > 0.968) {
              vec3 cellCenter = normalize(cell + 0.5);
              float d = length(dir - cellCenter) * 68.0;
              float star = smoothstep(0.36, 0.04, d);
              float twinkle = 0.55 + 0.45 * sin(uTime * (1.8 + seed * 4.5) + seed * 40.0);
              float elevFade = smoothstep(0.02, 0.16, h);
              vec3 starTint = mix(vec3(0.78, 0.88, 1.0), vec3(1.0, 0.94, 0.78), fract(seed * 17.3));
              col += starTint * (star * twinkle * elevFade * 0.85 * uNightMix);
            }
          }
        }
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
  group.add(new THREE8.Mesh(skyGeo, skyMat));
  const sunbeamGeo = new THREE8.PlaneGeometry(1, 1);
  const sunbeamMat = new THREE8.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE8.AdditiveBlending,
    side: THREE8.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0 },
      uColorTop: { value: new THREE8.Color("#ffd685") },
      uColorBottom: { value: new THREE8.Color("#ff9d5c") }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uIntensity;
      uniform vec3 uColorTop;
      uniform vec3 uColorBottom;
      varying vec2 vUv;
      void main() {
        if (uIntensity <= 0.002) discard;
        // Soft Gaussian transverse profile across beam width (vUv.x)
        float dx = (vUv.x - 0.5) * 2.0;
        float core = exp(-dx * dx * 3.8);
        // Gentle longitudinal fade along beam length (vUv.y: 1 = near sun, 0 = far end across table)
        float endFade = smoothstep(0.0, 0.28, vUv.y) * (1.0 - smoothstep(0.76, 1.0, vUv.y));
        // Subtle animated atmospheric shimmer / warm dust-mote rays
        float rayRibs = 0.80 + 0.20 * sin(vUv.x * 16.0 + uTime * 0.35 + vUv.y * 2.0);
        float mote = 0.90 + 0.10 * sin(vUv.y * 12.0 - uTime * 0.55 + vUv.x * 9.0);
        float alpha = core * endFade * rayRibs * mote * 0.145 * uIntensity;
        if (alpha <= 0.001) discard;
        vec3 col = mix(uColorBottom, uColorTop, vUv.y);
        gl_FragColor = vec4(col, alpha);
      }
    `
  });
  const sunbeamGroup = new THREE8.Group();
  sunbeamGroup.name = "GoldenHourSunbeams";
  sunbeamGroup.visible = false;
  const sunbeamSpecs = [
    // Main broad shaft angling from upper-right across the glass & tray
    { pos: [1.55, 2.25, 0.35], scale: [2.25, 9.2, 1], rot: [-0.14, 0.24, -1.16] },
    // Secondary warm shaft skimming the silicone tray & ice cubes
    { pos: [2.05, 3.05, -0.55], scale: [1.75, 8.8, 1], rot: [-0.08, 0.3, -1.19] },
    // Soft foreground accent catching the glass condensation & wooden tabletop
    { pos: [1.15, 1.45, 1.1], scale: [1.55, 7.8, 1], rot: [-0.2, 0.18, -1.13] },
    // Subtle high atmospheric ray across the back of the table
    { pos: [0.35, 2.7, -1.25], scale: [2.6, 9.6, 1], rot: [-0.05, 0.36, -1.22] }
  ];
  for (const spec of sunbeamSpecs) {
    const beam = new THREE8.Mesh(sunbeamGeo, sunbeamMat);
    beam.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
    beam.scale.set(spec.scale[0], spec.scale[1], spec.scale[2]);
    beam.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
    beam.renderOrder = 6;
    beam.frustumCulled = false;
    sunbeamGroup.add(beam);
  }
  group.add(sunbeamGroup);
  const causticGeo = new THREE8.PlaneGeometry(2.35, 1.35);
  causticGeo.rotateX(-Math.PI / 2);
  const causticMat = new THREE8.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE8.AdditiveBlending,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0 },
      uGoldenMix: { value: 0 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uIntensity;
      uniform float uGoldenMix;
      varying vec2 vUv;
      void main() {
        if (uIntensity <= 0.002) discard;
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        float softPool = exp(-r * r * 2.6);
        float causticArc = exp(-pow(r - 0.42, 2.0) * 18.0) * (0.65 + 0.35 * sin(atan(p.y, p.x) * 4.0 + uTime * 1.1));
        float a = (softPool * 0.20 + causticArc * 0.14) * uIntensity;
        if (a <= 0.002) discard;
        float arcMix = clamp(causticArc * 1.4, 0.0, 1.0);
        vec3 dayCol = mix(vec3(1.0, 0.78, 0.87), vec3(1.0, 0.96, 0.98), arcMix);
        vec3 goldenCol = mix(vec3(1.0, 0.64, 0.28), vec3(1.0, 0.88, 0.58), arcMix);
        vec3 col = mix(dayCol, goldenCol, clamp(uGoldenMix, 0.0, 1.0));
        gl_FragColor = vec4(col, a);
      }
    `
  });
  const causticMesh = new THREE8.Mesh(causticGeo, causticMat);
  causticMesh.position.set(-0.95, 9e-3, -0.32);
  causticMesh.rotation.y = 0.34;
  causticMesh.visible = false;
  causticMesh.renderOrder = 2;
  causticMesh.name = "GoldenHourGlassCaustic";
  group.add(causticMesh);
  const nightLightsGroup = new THREE8.Group();
  nightLightsGroup.name = "NightModeStringLights";
  nightLightsGroup.visible = false;
  const ledCordMat = new THREE8.MeshBasicMaterial({
    color: new THREE8.Color("#181a24")
  });
  const ledCordGeos = [];
  const ledBulbPositions = [];
  const ledBulbPhases = [];
  const strandSpecs = [
    // Foreground festoon right behind the wooden table edge (3 cozy swags spanning edge-to-edge)
    {
      z: -5.6,
      xMin: -10.4,
      xMax: 10.4,
      peakY: 2.55,
      sag: 1.24,
      swags: 3,
      bulbs: 24,
      zCurve: 0.36
    },
    // Higher background festoon for layered bokeh depth & portrait viewports (2 wide swags)
    {
      z: -6.8,
      xMin: -11.4,
      xMax: 11.4,
      peakY: 3.65,
      sag: 1.32,
      swags: 2,
      bulbs: 18,
      zCurve: 0.48
    }
  ];
  const evalStrandPoint = (spec, u4, out) => {
    const x = THREE8.MathUtils.lerp(spec.xMin, spec.xMax, u4);
    const sagFactor = Math.sin(u4 * Math.PI * spec.swags);
    const y = spec.peakY - spec.sag * Math.abs(sagFactor);
    const z = spec.z + Math.cos((u4 - 0.5) * Math.PI) * spec.zCurve;
    return out.set(x, y, z);
  };
  for (const spec of strandSpecs) {
    const curvePts = [];
    const cordSamples = 48;
    for (let i = 0; i <= cordSamples; i++) {
      curvePts.push(evalStrandPoint(spec, i / cordSamples, new THREE8.Vector3()));
    }
    const curve = new THREE8.CatmullRomCurve3(curvePts);
    const cordGeo = new THREE8.TubeGeometry(curve, 56, 0.016, 5, false);
    ledCordGeos.push(cordGeo);
    const cordMesh = new THREE8.Mesh(cordGeo, ledCordMat);
    cordMesh.frustumCulled = false;
    nightLightsGroup.add(cordMesh);
    for (let b = 0; b < spec.bulbs; b++) {
      const u4 = (b + 0.5) / spec.bulbs;
      const pt = evalStrandPoint(spec, u4, new THREE8.Vector3());
      pt.y -= 0.075;
      ledBulbPositions.push(pt);
      ledBulbPhases.push(b * 1.67 + spec.z * 0.9);
    }
  }
  const LED_COUNT = ledBulbPositions.length;
  const ledBulbGeo = new THREE8.SphereGeometry(0.068, 8, 6);
  ledBulbGeo.scale(0.86, 1.24, 0.86);
  const ledBulbMat = new THREE8.MeshStandardMaterial({
    color: new THREE8.Color("#2b1d06"),
    emissive: new THREE8.Color(16758578),
    emissiveIntensity: 0,
    roughness: 0.25,
    metalness: 0,
    transparent: true,
    opacity: 0,
    toneMapped: false
  });
  const ledBulbMesh = new THREE8.InstancedMesh(ledBulbGeo, ledBulbMat, LED_COUNT);
  ledBulbMesh.frustumCulled = false;
  const _ledMat = new THREE8.Matrix4();
  const _ledQuat = new THREE8.Quaternion();
  const _ledScale = new THREE8.Vector3(1, 1, 1);
  const _ledColor = new THREE8.Color();
  const ledPalette = ["#ffe484", "#ffda6b", "#fff0a8", "#ffcf5c"];
  for (let i = 0; i < LED_COUNT; i++) {
    _ledMat.compose(ledBulbPositions[i], _ledQuat, _ledScale);
    ledBulbMesh.setMatrixAt(i, _ledMat);
    _ledColor.set(ledPalette[i % ledPalette.length]);
    ledBulbMesh.setColorAt(i, _ledColor);
  }
  ledBulbMesh.instanceMatrix.needsUpdate = true;
  if (ledBulbMesh.instanceColor) ledBulbMesh.instanceColor.needsUpdate = true;
  nightLightsGroup.add(ledBulbMesh);
  const ledGlowTex = createLedGlowTexture();
  textures.push(ledGlowTex);
  const ledHaloPositions = new Float32Array(LED_COUNT * 3);
  const ledHaloPhases = new Float32Array(LED_COUNT);
  const ledHaloSizes = new Float32Array(LED_COUNT);
  for (let i = 0; i < LED_COUNT; i++) {
    const p = ledBulbPositions[i];
    ledHaloPositions[i * 3] = p.x;
    ledHaloPositions[i * 3 + 1] = p.y;
    ledHaloPositions[i * 3 + 2] = p.z + 0.04;
    ledHaloPhases[i] = ledBulbPhases[i];
    ledHaloSizes[i] = 1.15 + i % 3 * 0.22;
  }
  const ledHaloGeo = new THREE8.BufferGeometry();
  ledHaloGeo.setAttribute("position", new THREE8.BufferAttribute(ledHaloPositions, 3));
  ledHaloGeo.setAttribute("aPhase", new THREE8.BufferAttribute(ledHaloPhases, 1));
  ledHaloGeo.setAttribute("aSize", new THREE8.BufferAttribute(ledHaloSizes, 1));
  const ledHaloDpr = Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 2);
  const ledHaloMat = new THREE8.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE8.AdditiveBlending,
    uniforms: {
      uMap: { value: ledGlowTex },
      uTime: { value: 0 },
      uIntensity: { value: 0 },
      uPixelRatio: { value: ledHaloDpr }
    },
    vertexShader: `
      attribute float aPhase;
      attribute float aSize;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vTwinkle;
      void main() {
        float tw = 0.84 + 0.16 * sin(uTime * 2.1 + aPhase) * cos(uTime * 1.3 + aPhase * 0.7);
        vTwinkle = tw;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        float dist = max(1.0, -mvPosition.z);
        gl_PointSize = clamp(aSize * tw * (620.0 * uPixelRatio / dist), 6.0, 140.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform float uIntensity;
      varying float vTwinkle;
      void main() {
        if (uIntensity <= 0.002) discard;
        vec4 tex = texture2D(uMap, gl_PointCoord);
        float alpha = tex.a * uIntensity * vTwinkle * 0.92;
        if (alpha <= 0.003) discard;
        gl_FragColor = vec4(tex.rgb * (1.1 + 0.15 * vTwinkle), alpha);
      }
    `
  });
  const ledHaloPoints = new THREE8.Points(ledHaloGeo, ledHaloMat);
  ledHaloPoints.frustumCulled = false;
  ledHaloPoints.renderOrder = 5;
  nightLightsGroup.add(ledHaloPoints);
  group.add(nightLightsGroup);
  const woodColor = textureLoader.load("assets/textures/wood_table.jpg");
  woodColor.colorSpace = THREE8.SRGBColorSpace;
  woodColor.wrapS = THREE8.RepeatWrapping;
  woodColor.wrapT = THREE8.RepeatWrapping;
  woodColor.repeat.set(2.4, 2);
  const coarsePointer = window.matchMedia?.("(pointer: coarse)").matches ?? false;
  woodColor.anisotropy = liteMode ? 2 : coarsePointer ? 4 : 8;
  const woodNormal = textureLoader.load("assets/textures/wood_table_normal.png");
  woodNormal.wrapS = THREE8.RepeatWrapping;
  woodNormal.wrapT = THREE8.RepeatWrapping;
  woodNormal.repeat.set(2.4, 2);
  const woodRoughness = textureLoader.load("assets/textures/wood_table_roughness.png");
  woodRoughness.wrapS = THREE8.RepeatWrapping;
  woodRoughness.wrapT = THREE8.RepeatWrapping;
  woodRoughness.repeat.set(2.4, 2);
  textures.push(woodColor, woodNormal, woodRoughness);
  const tableMat = new THREE8.MeshStandardMaterial({
    color: new THREE8.Color("#ce8e2c"),
    map: woodColor,
    normalMap: woodNormal,
    normalScale: new THREE8.Vector2(0.48, 0.48),
    roughnessMap: woodRoughness,
    roughness: 0.78,
    metalness: 0,
    envMapIntensity: 0.08
  });
  const tableGeo = new THREE8.BoxGeometry(16, 0.5, 13);
  const tableMesh = new THREE8.Mesh(tableGeo, tableMat);
  tableMesh.position.set(0, -0.25, 0.5);
  tableMesh.receiveShadow = true;
  tableMesh.name = "WoodenTable";
  group.add(tableMesh);
  const tableBody = world.createRigidBody(
    RAPIER2.RigidBodyDesc.fixed().setTranslation(0, -0.25, 0.5)
  );
  const tableColliderDesc = RAPIER2.ColliderDesc.cuboid(8, 0.25, 6.5).setFriction(0.42).setRestitution(0.22).setActiveEvents(RAPIER2.ActiveEvents.COLLISION_EVENTS);
  const tableColliderHandle = world.createCollider(tableColliderDesc, tableBody).handle;
  const coasterMat = new THREE8.MeshStandardMaterial({
    color: new THREE8.Color("#9e7b57"),
    roughness: 0.9,
    metalness: 0
  });
  const aoMat = new THREE8.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    uniforms: { uOpacity: { value: 0.36 } },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        float a = (1.0 - smoothstep(0.46, 1.0, d)) * uOpacity;
        gl_FragColor = vec4(0.18, 0.11, 0.06, a);
      }
    `
  });
  const condensationMaps = createCondensationMaps();
  textures.push(condensationMaps.roughnessMap, condensationMaps.normalMap);
  const glassCondensationUniforms = {
    uCondensation: { value: 0.08 },
    uGoldenMix: { value: 0 },
    uNightMix: { value: 0 }
  };
  const glassMat = new THREE8.MeshPhysicalMaterial({
    color: 16777215,
    roughness: 1,
    // Multiplied by roughnessMap (dry = 0.025, condensed = 0.35..0.50)
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    envMapIntensity: 0.68,
    transparent: true,
    opacity: 0.03,
    depthWrite: false,
    side: THREE8.FrontSide,
    roughnessMap: condensationMaps.roughnessMap,
    normalMap: condensationMaps.normalMap,
    normalScale: new THREE8.Vector2(0.06, 0.06)
  });
  glassMat.customProgramCacheKey = () => "fresnel-glass-condensation-v8";
  glassMat.onBeforeCompile = (shader) => {
    shader.uniforms.uCondensation = glassCondensationUniforms.uCondensation;
    shader.uniforms.uGoldenMix = glassCondensationUniforms.uGoldenMix;
    shader.uniforms.uNightMix = glassCondensationUniforms.uNightMix;
    shader.vertexShader = shader.vertexShader.replace(
      "#include <common>",
      `#include <common>
        varying vec3 vGlassWorldNormal;`
    ).replace(
      "#include <beginnormal_vertex>",
      `#include <beginnormal_vertex>
        vGlassWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <common>",
      `#include <common>
        uniform float uCondensation;
        uniform float uGoldenMix;
        uniform float uNightMix;
        varying vec3 vGlassWorldNormal;`
    ).replace(
      "#include <roughnessmap_fragment>",
      `#include <roughnessmap_fragment>
        // Dry glass = 0.025, fogged/condensed areas smoothly approach roughnessMap (0.35..0.50)
        roughnessFactor = mix(0.025, max(0.025, roughnessFactor), clamp(uCondensation, 0.0, 1.0));`
    ).replace(
      "#include <opaque_fragment>",
      `
        // Keep clear glass free of opaque matte white diffuse; drive reflections from specular + clearcoat
        vec3 specOnly = totalSpecular;
        #ifdef USE_CLEARCOAT
          specOnly += (clearcoatSpecularDirect + clearcoatSpecularIndirect) * material.clearcoat;
        #endif
        // Softly compress extreme pinpoint specular spikes so glass reflections never trigger HDR bloom
        specOnly = specOnly / (vec3(1.0) + specOnly * 0.85);
        // Warm up glass reflections slightly in Night Mode so they blend with cozy amber string lights
        specOnly *= mix(vec3(1.0), vec3(1.0, 0.92, 0.80), clamp(uNightMix, 0.0, 1.0));

        // Crisp, thin vertical specular highlights along the curved glass walls (softer & warmer in Night Mode)
        vec3 gWorldN = normalize(vGlassWorldNormal);
        float wallMask = smoothstep(0.35, 0.85, 1.0 - abs(gWorldN.y));
        float frontWall = smoothstep(-0.05, 0.25, gWorldN.z);
        vec2 horizN = normalize(gWorldN.xz + vec2(1e-5, 1e-5));
        float crispness = mix(1.0, 0.55, clamp(uCondensation, 0.0, 1.0));
        // Primary sharp vertical streak on left curved wall + secondary thinner streak on right curved wall
        float streakL = pow(max(dot(horizN, normalize(vec2(-0.78, 0.62))), 0.0), 96.0);
        float streakR = pow(max(dot(horizN, normalize(vec2(0.84, 0.54))), 0.0), 140.0);
        vec3 streakTintL = mix(vec3(1.0, 0.96, 0.88), vec3(1.0, 0.85, 0.66), clamp(uNightMix, 0.0, 1.0));
        vec3 streakTintR = mix(vec3(1.0, 0.94, 0.82), vec3(1.0, 0.82, 0.60), clamp(uNightMix, 0.0, 1.0));
        float dayGoldenStreakGain = mix(0.66, 0.80, clamp(uGoldenMix, 0.0, 1.0));
        float streakGain = mix(dayGoldenStreakGain, 0.42, clamp(uNightMix, 0.0, 1.0));
        vec3 verticalSpec = (streakTintL * streakL * 0.92 + streakTintR * streakR * 0.68) * wallMask * frontWall * crispness * streakGain;
        specOnly = min(specOnly + verticalSpec, vec3(mix(1.08, 0.85, clamp(uNightMix, 0.0, 1.0))));

        float dayFrostDiffuse = mix(0.004, 0.08, clamp(uCondensation, 0.0, 1.0));
        float nightFrostDiffuse = mix(0.03, 0.14, clamp(uCondensation, 0.0, 1.0));
        float frostDiffuse = mix(dayFrostDiffuse, nightFrostDiffuse, clamp(uNightMix, 0.0, 1.0));
        outgoingLight = totalDiffuse * frostDiffuse + specOnly + totalEmissiveRadiance;

        // Boost opacity at grazing angles (Fresnel) + preserve crisp specular highlights without milky center veil
        float fresnel = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 3.0);
        float dayGoldenFresnel = mix(0.42, 0.48, clamp(uGoldenMix, 0.0, 1.0));
        float fresnelMult = mix(dayGoldenFresnel, 0.35, clamp(uNightMix, 0.0, 1.0));
        float dayGoldenMaxAlpha = mix(0.62, 0.70, clamp(uGoldenMix, 0.0, 1.0));
        float maxGlassAlpha = mix(dayGoldenMaxAlpha, 0.80, clamp(uNightMix, 0.0, 1.0));
        float specLum = max(specOnly.r, max(specOnly.g, specOnly.b));
        float dayGoldenSpecBoost = smoothstep(0.28, 1.0, specLum) * specLum * mix(0.28, 0.34, clamp(uGoldenMix, 0.0, 1.0));
        float nightSpecBoost = specLum * 0.15;
        float specBoost = mix(dayGoldenSpecBoost, nightSpecBoost, clamp(uNightMix, 0.0, 1.0));
        float finalAlpha = clamp(diffuseColor.a + fresnel * fresnelMult + specBoost, 0.0, maxGlassAlpha);
        gl_FragColor = vec4(outgoingLight, finalAlpha);
        `
    );
  };
  const causticShadowCanvas = document.createElement("canvas");
  causticShadowCanvas.width = 256;
  causticShadowCanvas.height = 256;
  paintGlassCausticShadowCanvas(causticShadowCanvas, initialDrink.liquidColor);
  const causticShadowTex = new THREE8.CanvasTexture(causticShadowCanvas);
  causticShadowTex.colorSpace = THREE8.SRGBColorSpace;
  causticShadowTex.needsUpdate = true;
  textures.push(causticShadowTex);
  const causticShadowMat = new THREE8.MeshBasicMaterial({
    map: causticShadowTex,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1
  });
  const rimMat = new THREE8.MeshStandardMaterial({
    color: new THREE8.Color(initialDrink.rimColor),
    roughness: 0.16,
    metalness: 0.05,
    transparent: true,
    opacity: 0.68,
    depthWrite: false
  });
  const liquidRainbowUniforms = {
    uRainbowMix: { value: 0 },
    uRainbowTime: { value: 0 },
    uLiquidMinY: { value: GLASS_BASE_THICKNESS },
    uLiquidHeight: { value: 1 },
    uNightMix: { value: 0 }
  };
  const dye = new Dye();
  const glow = new GlowPool(dye.uniforms, DYE_GLSL);
  dye.uniforms.uDyeDark = glow.dark;
  dye.uniforms.uDyeFlash = glow.flash;
  const liquidEdge = { value: new Float32Array(EDGE) };
  const liquidBodyMat = new THREE8.MeshPhysicalMaterial({
    color: new THREE8.Color(initialDrink.liquidColor),
    emissive: new THREE8.Color("#000000"),
    emissiveIntensity: 1,
    roughness: 0.22,
    metalness: 0,
    specularIntensity: 0.35,
    clearcoat: 0.06,
    clearcoatRoughness: 0.26,
    envMapIntensity: 0.85,
    transparent: true,
    opacity: Math.min(0.95, Math.max(0.9, initialDrink.liquidOpacity)),
    depthWrite: false
  });
  liquidBodyMat.customProgramCacheKey = () => "liquid-body-rainbow-neon-dye-v3";
  liquidBodyMat.onBeforeCompile = (shader) => {
    shader.uniforms.uRainbowMix = liquidRainbowUniforms.uRainbowMix;
    shader.uniforms.uRainbowTime = liquidRainbowUniforms.uRainbowTime;
    shader.uniforms.uLiquidMinY = liquidRainbowUniforms.uLiquidMinY;
    shader.uniforms.uLiquidHeight = liquidRainbowUniforms.uLiquidHeight;
    shader.uniforms.uNightMix = liquidRainbowUniforms.uNightMix;
    Object.assign(shader.uniforms, dye.uniforms);
    shader.vertexShader = shader.vertexShader.replace(
      "#include <common>",
      `#include <common>
        varying vec3 vLiqLocalPos;`
    ).replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
        vLiqLocalPos = position;`
    );
    followWaves(shader, liquidEdge, "smoothstep(0.3, 1.0, (position.y - uLiquidMinY) / uLiquidHeight)");
    shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
      uniform float uLiquidMinY; uniform float uLiquidHeight;`);
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <common>",
      `#include <common>
        uniform float uRainbowMix;
        uniform float uRainbowTime;
        uniform float uLiquidMinY;
        uniform float uLiquidHeight;
        uniform float uNightMix;
        varying vec3 vLiqLocalPos;
        ${DYE_GLSL}

        vec3 evalRainbowLiquidGradient(float t) {
          float p = fract(t);
          // Same vibrant 5-stop jewel palette as Rainbow Ice (linear RGB)
          vec3 cCyan    = vec3(0.012, 0.70, 1.00);
          vec3 cBlue    = vec3(0.045, 0.13, 1.00);
          vec3 cPurple  = vec3(0.40,  0.04, 0.98);
          vec3 cMagenta = vec3(1.00,  0.03, 0.40);
          vec3 cGold    = vec3(1.00,  0.50, 0.02);

          if (p < 0.22) return mix(cCyan, cBlue, smoothstep(0.0, 0.22, p));
          if (p < 0.46) return mix(cBlue, cPurple, smoothstep(0.22, 0.46, p));
          if (p < 0.72) return mix(cPurple, cMagenta, smoothstep(0.46, 0.72, p));
          if (p < 0.90) return mix(cMagenta, cGold, smoothstep(0.72, 0.90, p));
          return mix(cGold, cCyan, smoothstep(0.90, 1.0, p));
        }`
    ).replace(
      "#include <color_fragment>",
      `#include <color_fragment>
        float liqRainbowT = 0.0;
        vec3 liqRainbowCol = vec3(0.0);
        float liqHNorm = clamp((vLiqLocalPos.y - uLiquidMinY) / max(0.08, uLiquidHeight), 0.0, 1.0);
        if (uRainbowMix > 0.001) {
          float swirl = 0.09 * sin(vLiqLocalPos.x * 3.4 - vLiqLocalPos.z * 3.1 + uRainbowTime * 0.95)
                      + 0.055 * cos(liqHNorm * 5.2 + vLiqLocalPos.x * 2.6 - uRainbowTime * 0.75);
          liqRainbowT = liqHNorm * 0.86 + (vLiqLocalPos.x * 0.14 + vLiqLocalPos.z * 0.10) + swirl + uRainbowTime * 0.045;
          liqRainbowCol = evalRainbowLiquidGradient(liqRainbowT);
          diffuseColor.rgb = mix(diffuseColor.rgb, liqRainbowCol, uRainbowMix);
          diffuseColor.a = mix(diffuseColor.a, max(diffuseColor.a, 0.90), uRainbowMix);
        }
        diffuseColor.rgb = dyeMix(vLiqLocalPos, diffuseColor.rgb);
        vec3 liqOrigCol = diffuseColor.rgb;
        float dayGoldenMask = 1.0 - clamp(uNightMix, 0.0, 1.0);
        if (dayGoldenMask > 0.001) {
          // Deepen chroma in Day/Golden Hour so AgX tone mapping keeps drinks rich & juicy (never pale salmon or beige)
          vec3 richTint = pow(max(diffuseColor.rgb, vec3(0.001)), vec3(1.45)) * 0.86;
          diffuseColor.rgb = mix(diffuseColor.rgb, richTint, dayGoldenMask);
          diffuseColor.a = mix(diffuseColor.a, max(diffuseColor.a, 0.96), dayGoldenMask);
        }
        if (uNightMix > 0.001) {
          // Deep dark base so HDR neon emissive core stays rich & saturated instead of pastel
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.16, uNightMix);
          diffuseColor.a = mix(diffuseColor.a, max(diffuseColor.a, 0.92), uNightMix);
        }`
    ).replace(
      "#include <emissivemap_fragment>",
      `#include <emissivemap_fragment>
        vec3 rViewDir = normalize(vViewPosition);
        float rFresnel = pow(clamp(1.0 - abs(dot(normal, rViewDir)), 0.0, 1.0), 2.2);
        if (dayGoldenMask > 0.001) {
          // Saturated matching emissive glow in Day/Golden Hour so the liquid looks rich & juicy from within
          vec3 juicyGlow = pow(max(liqOrigCol, vec3(0.001)), vec3(1.45)) * 0.32;
          totalEmissiveRadiance += juicyGlow * dayGoldenMask;
        }
        if (uRainbowMix > 0.001) {
          vec3 rimCol = evalRainbowLiquidGradient(liqRainbowT + 0.16);
          float rPulse = 0.90 + 0.12 * sin(uRainbowTime * 2.6);
          totalEmissiveRadiance += (liqRainbowCol * (0.20 * rPulse) + rimCol * (rFresnel * 0.34)) * uRainbowMix;
        }
        if (uNightMix > 0.001) {
          // Vibrant saturated juice core tuned cleanly below bloom threshold so glass edges & bubbles stay crisp
          float maxCh = max(0.02, max(liqOrigCol.r, max(liqOrigCol.g, liqOrigCol.b)));
          vec3 normHue = liqOrigCol / maxCh;
          vec3 neonCore = pow(max(normHue, vec3(0.001)), vec3(2.1));
          float neonPulse = 0.95 + 0.05 * sin(uRainbowTime * 2.3 + vLiqLocalPos.y * 3.6);
          float topEdgeHot = smoothstep(0.88, 1.0, liqHNorm);
          float baseHot = 1.0 - smoothstep(0.0, 0.14, liqHNorm);
          vec3 hotTint = mix(neonCore, vec3(1.0), 0.30);
          vec3 bodyGlow = neonCore * (0.84 * neonPulse);
          vec3 rimAndEnds = hotTint * (rFresnel * 0.24 + topEdgeHot * 0.28 + baseHot * 0.26);
          totalEmissiveRadiance += (bodyGlow + rimAndEnds) * uNightMix;
        }
        totalEmissiveRadiance *= dyeShine();`
    );
  };
  const liquidSurfaceMat = new THREE8.ShaderMaterial({
    transparent: true,
    depthWrite: true,
    side: THREE8.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE8.Color(initialDrink.liquidColor) },
      uFoamColor: { value: new THREE8.Color(initialDrink.foamColor) },
      uOpacity: { value: Math.min(0.96, Math.max(0.92, initialDrink.liquidOpacity + 0.04)) },
      ...dye.uniforms,
      uFizz: { value: 0 },
      uRainbowMix: { value: 0 },
      uNightMix: { value: 0 }
    },
    vertexShader: `
      uniform float uTime;
      uniform float uFizz;
      varying vec2 vLocalPos;
      varying vec3 vN;
      varying vec3 vW;
      varying float vH;
      void main() {
        vec3 p = position;
        float r = length(p.xz);
        vLocalPos = p.xz;
        vH = p.y;
        // Calm water is never quite still
        float calm = 1.0 - smoothstep(0.80, 1.0, r);
        float a = p.x * 5.0 + uTime * 2.4, b = p.z * 5.0 - uTime * 1.9;
        p.y += sin(a) * cos(b) * 0.007 * calm;
        // The drink clings to the glass and curls up at the wall
        float cling = exp((r - 1.0) * 26.0);
        p.y += 0.020 * cling;
        vec2 simmer = uFizz * 0.11 * vec2(sin(p.z * 31.0 + uTime * 9.0) + sin(p.x * 23.0 - uTime * 7.0), cos(p.x * 29.0 - uTime * 8.0) + sin(p.z * 21.0 + uTime * 6.5));
        vN = normalize(normal + vec3(simmer.x, 0.0, simmer.y) + vec3(-cos(a) * cos(b), 0.0, sin(a) * sin(b)) * 0.05 * calm - vec3(p.x, 0.0, p.z) * 0.55 * cling);
        vec4 w = modelMatrix * vec4(p, 1.0);
        vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uFoamColor;
      uniform float uOpacity;
      uniform float uRainbowMix;
      uniform float uNightMix;
      varying vec2 vLocalPos;
      varying vec3 vN;
      varying vec3 vW;
      varying float vH;
      uniform float uFizz;
      uniform vec3 uDyeO;
      ${DYE_GLSL}

      vec2 hash2(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
      // Clear bubbles sitting on the drink. Each one swells, holds and pops on its own clock.
      // x = film, y = bright shell, z = glint
      vec3 floatingBubbles(vec2 p, float crowd) {
        vec2 c = floor(p), f = fract(p); vec3 sum = vec3(0.0);
        for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
          vec2 g = vec2(float(i), float(j)), h = hash2(c + g), k = hash2(c + g + 41.7);
          float life = fract(k.x + uTime * (0.22 + 0.30 * h.y));
          float size = (0.26 + 0.34 * k.y * k.y) * smoothstep(0.0, 0.25, life) * (1.0 - smoothstep(0.955, 0.985, life)) * smoothstep(h.x - 0.05, h.x + 0.08, crowd);
          if (size < 0.03) continue;
          vec2 q = (f - g - 0.22 - h.yx * 0.56) / size; float d = length(q);
          if (d > 1.0) continue;
          sum = max(sum, vec3(1.0 - smoothstep(0.90, 1.0, d), smoothstep(0.50, 0.86, d) * (1.0 - smoothstep(0.90, 1.0, d)), 1.0 - smoothstep(0.10, 0.30, length(q - vec2(-0.28, -0.42)))));
        }
        return sum;
      }

      vec3 evalRainbowSurfGradient(float t) {
        float p = fract(t);
        vec3 cCyan    = vec3(0.012, 0.70, 1.00);
        vec3 cBlue    = vec3(0.045, 0.13, 1.00);
        vec3 cPurple  = vec3(0.40,  0.04, 0.98);
        vec3 cMagenta = vec3(1.00,  0.03, 0.40);
        vec3 cGold    = vec3(1.00,  0.50, 0.02);

        if (p < 0.22) return mix(cCyan, cBlue, smoothstep(0.0, 0.22, p));
        if (p < 0.46) return mix(cBlue, cPurple, smoothstep(0.22, 0.46, p));
        if (p < 0.72) return mix(cPurple, cMagenta, smoothstep(0.46, 0.72, p));
        if (p < 0.90) return mix(cMagenta, cGold, smoothstep(0.72, 0.90, p));
        return mix(cGold, cCyan, smoothstep(0.90, 1.0, p));
      }

      void main() {
        float r = length(vLocalPos);
        float dayGoldenMask = 1.0 - clamp(uNightMix, 0.0, 1.0);
        float nightEdgeFoam = smoothstep(0.68, 0.98, r) * 0.55;
        float dayEdgeFoam = smoothstep(0.88, 1.0, r) * 0.20;
        float edgeFoam = mix(nightEdgeFoam, dayEdgeFoam, dayGoldenMask);
        float waveHighlight = clamp(vH * 0.7, 0.0, 0.14);
        vec3 baseCol = uColor;
        vec3 foamCol = uFoamColor;
        if (uRainbowMix > 0.001) {
          float swirl = 0.08 * sin(vLocalPos.x * 4.2 - vLocalPos.y * 3.8 + uTime * 1.1)
                      + 0.06 * cos(r * 5.0 - uTime * 0.9);
          float gradT = 0.86 + vLocalPos.x * 0.28 + vLocalPos.y * 0.22 + r * 0.18 + swirl + uTime * 0.045;
          vec3 rainbowCol = evalRainbowSurfGradient(gradT);
          vec3 rainbowRim = evalRainbowSurfGradient(gradT + 0.18);
          baseCol = mix(baseCol, rainbowCol * 1.08, uRainbowMix);
          foamCol = mix(foamCol, mix(rainbowRim, vec3(1.0, 0.96, 1.0), 0.56), uRainbowMix);
        }
        if (uDyeN > 0) {
          vec3 at = vW - uDyeO; at.y = uDyeTop;
          vec3 inked = dyeMix(at, baseCol);
          foamCol = mix(foamCol, mix(inked, vec3(1.0), 0.45), 0.8);
          baseCol = inked;
        }
        if (dayGoldenMask > 0.001) {
          vec3 juicySurf = pow(max(baseCol, vec3(0.001)), vec3(1.45)) * 1.12;
          baseCol = mix(baseCol, juicySurf, dayGoldenMask);
        }
        vec3 col = mix(baseCol, foamCol, clamp(edgeFoam + waveHighlight, 0.0, 0.72));
        if (uNightMix > 0.001) {
          float maxCh = max(0.02, max(baseCol.r, max(baseCol.g, baseCol.b)));
          vec3 pureNeon = pow(max(baseCol / maxCh, vec3(0.001)), vec3(2.1));
          vec3 neonSurf = pureNeon * 0.80;
          vec3 neonEdge = mix(pureNeon, vec3(1.0, 0.98, 1.0), 0.32) * 1.10;
          vec3 nightCol = mix(neonSurf, neonEdge, clamp(edgeFoam * 1.35 + waveHighlight, 0.0, 0.92));
          col = mix(col, nightCol, uNightMix * 0.95);
        }
        col *= dyeShine();
        // Light and shade that follow the real shape of the water
        vec3 V = normalize(cameraPosition - vW);
        vec3 N = normalize(vN);
        if (dot(N, V) < 0.0) N = normalize(N - V * dot(N, V) * 1.02);
        vec3 L = normalize(vec3(0.42, 0.84, 0.34));
        float lit = dot(N, L) - L.y;
        col *= 1.0 + clamp(lit, -0.75, 0.4) * mix(0.62, 0.38, uNightMix);
        float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
        col = mix(col, mix(baseCol, vec3(1.0), 0.24), fres * 0.34);
        float spec = max(dot(N, normalize(L + V)), 0.0);
        col += vec3(1.0, 0.97, 0.94) * (pow(spec, 130.0) * 0.75 + pow(spec, 22.0) * 0.09) * mix(1.0, 0.55, uNightMix);
        // Fizz: clear bubbles crowd against the glass and drift inward as the bar fills
        float foam = 0.0;
        if (uFizz > 0.004) {
          float ang = atan(vLocalPos.y, vLocalPos.x);
          float drift = sin(vLocalPos.x * 6.3 + uTime * 0.5) * sin(vLocalPos.y * 5.7 - uTime * 0.4);
          float edge = 1.0 - r + 0.022 * sin(ang * 5.0 + uTime * 0.3) + 0.014 * sin(ang * 11.0 - uTime * 0.4);
          float crowd = (1.0 - smoothstep(0.03, 0.09 + 0.24 * uFizz, edge)) * (0.45 + 0.55 * uFizz) + uFizz * (0.16 + 0.16 * drift);
          vec3 big = floatingBubbles(vLocalPos * 12.5 + 3.7, crowd * 0.85), fine = floatingBubbles(vLocalPos * 27.0, crowd * 1.05);
          vec3 b = max(fine * vec3(0.8, 0.75, 0.8), big);
          // Lit film in the drink's own colour, so it never turns into a white lid
          vec3 shell = mix(baseCol, vec3(1.0, 0.97, 0.94), mix(0.50, 0.38, uNightMix));
          col = mix(col, mix(baseCol * 1.06, shell, 0.22), b.x * 0.6);
          col = mix(col, shell, b.y * 0.72);
          col += vec3(1.0, 0.98, 0.95) * b.z * 0.55;
          foam = b.x * 0.5;
        }
        float outAlpha = mix(uOpacity, max(uOpacity, 0.96), max(dayGoldenMask, max(uRainbowMix, uNightMix * 0.92)));
        // Looking straight down you see a little way into the drink, so ice fades out below the waterline
        outAlpha *= mix(0.93, 1.0, max(max(fres * 2.0, foam), smoothstep(0.75, 1.0, r)));
        gl_FragColor = vec4(col, min(outAlpha, 1.0));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
  const meniscusRingGeo = new THREE8.TorusGeometry(1, 0.018, 10, 48);
  meniscusRingGeo.rotateX(Math.PI / 2);
  const meniscusRingMat = new THREE8.MeshStandardMaterial({
    color: new THREE8.Color("#140814"),
    emissive: new THREE8.Color(initialDrink.liquidColor),
    emissiveIntensity: 0,
    roughness: 0.12,
    metalness: 0,
    toneMapped: false,
    transparent: true,
    opacity: 0,
    depthWrite: false
  });
  meniscusRingMat.onBeforeCompile = (shader) => followWaves(shader, liquidEdge, "1.0");
  const meniscusRingMesh = new THREE8.Mesh(meniscusRingGeo, meniscusRingMat);
  meniscusRingMesh.renderOrder = 2;
  meniscusRingMesh.visible = false;
  meniscusRingMesh.name = "NeonMeniscusRing";
  const bubbleTex = createBubbleSpriteTexture();
  textures.push(bubbleTex);
  const MAX_FIZZ = 76;
  const fizzPositions = new Float32Array(MAX_FIZZ * 3);
  const fizzBubbles = [];
  for (let i = 0; i < MAX_FIZZ; i++) {
    fizzBubbles.push({
      angle: Math.random() * Math.PI * 2,
      radFrac: Math.sqrt(Math.random()) * 0.88,
      yFrac: Math.random(),
      speed: 0.28 + Math.random() * 0.4,
      wobblePhase: Math.random() * Math.PI * 2
    });
  }
  const fizzGeo = new THREE8.BufferGeometry();
  fizzGeo.setAttribute("position", new THREE8.BufferAttribute(fizzPositions, 3));
  const fizzMat = new THREE8.PointsMaterial({
    color: new THREE8.Color("#ffffff"),
    map: bubbleTex,
    size: 0.04,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
    sizeAttenuation: true,
    alphaTest: 0.02
  });
  const fizzSizes = new Float32Array(MAX_FIZZ).fill(1);
  fizzGeo.setAttribute("aGrow", new THREE8.BufferAttribute(fizzSizes, 1));
  fizzMat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\nattribute float aGrow;").replace("gl_PointSize = size;", "gl_PointSize = size * aGrow;");
  };
  const fizzPoints = new THREE8.Points(fizzGeo, fizzMat);
  fizzPoints.frustumCulled = false;
  fizzPoints.renderOrder = 2;
  const MAX_DROP_BUBBLES = 96;
  const dropBubbleDpr = Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 2);
  const dropBubblePositions = new Float32Array(MAX_DROP_BUBBLES * 3);
  const dropBubbleSizes = new Float32Array(MAX_DROP_BUBBLES);
  const dropBubbleAlphas = new Float32Array(MAX_DROP_BUBBLES);
  const dropBubbles = [];
  for (let i = 0; i < MAX_DROP_BUBBLES; i++) {
    dropBubblePositions[i * 3 + 1] = -100;
    dropBubbleSizes[i] = 0;
    dropBubbleAlphas[i] = 0;
    dropBubbles.push({
      active: false,
      x: 0,
      y: -100,
      z: 0,
      riseSpeed: 0.7,
      age: 0,
      maxLife: 1,
      size: 0.055,
      wobblePhase: 0,
      wobbleAmp: 0.02,
      wobbleFreq: 7,
      popping: false,
      popAge: 0
    });
  }
  let dropBubbleCursor = 0;
  let fizzBubbleSpawnAccum = 0;
  const dropBubbleGeo = new THREE8.BufferGeometry();
  dropBubbleGeo.setAttribute("position", new THREE8.BufferAttribute(dropBubblePositions, 3));
  dropBubbleGeo.setAttribute("aSize", new THREE8.BufferAttribute(dropBubbleSizes, 1));
  dropBubbleGeo.setAttribute("aAlpha", new THREE8.BufferAttribute(dropBubbleAlphas, 1));
  const dropBubbleMat = new THREE8.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uMap: { value: bubbleTex },
      uPixelRatio: { value: dropBubbleDpr },
      uColor: { value: new THREE8.Color(initialDrink.bubbleColor) },
      uNightMix: { value: 0 }
    },
    vertexShader: `
      attribute float aSize;
      attribute float aAlpha;
      uniform float uPixelRatio;
      varying float vAlpha;
      void main() {
        vAlpha = aAlpha;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        float dist = max(0.5, -mvPosition.z);
        gl_PointSize = clamp(aSize * (360.0 * uPixelRatio / dist), 1.0, 42.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform vec3 uColor;
      uniform float uNightMix;
      varying float vAlpha;
      void main() {
        if (vAlpha <= 0.004) discard;
        vec4 tex = texture2D(uMap, gl_PointCoord);
        float alpha = tex.a * vAlpha;
        if (alpha <= 0.01) discard;
        vec3 col = mix(uColor, uColor * 1.45 + vec3(0.18), uNightMix);
        gl_FragColor = vec4(col * tex.rgb, alpha);
      }
    `
  });
  const dropBubblePoints = new THREE8.Points(dropBubbleGeo, dropBubbleMat);
  dropBubblePoints.frustumCulled = false;
  dropBubblePoints.renderOrder = 2;
  const MAX_STEAM = 26;
  const steamDpr = Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 2);
  const steamTexture = createGlassSteamTexture();
  textures.push(steamTexture);
  const steamPositions = new Float32Array(MAX_STEAM * 3);
  const steamSizes = new Float32Array(MAX_STEAM);
  const steamAlphas = new Float32Array(MAX_STEAM);
  const steamRots = new Float32Array(MAX_STEAM);
  const steamWisps = [];
  const resetSteamWisp = (w, staggerAge) => {
    w.maxLife = 2.8 + Math.random() * 1.8;
    w.age = staggerAge ? Math.random() * w.maxLife : 0;
    w.angle = Math.random() * Math.PI * 2;
    w.radFrac = Math.sqrt(Math.random()) * 0.72;
    w.riseSpeed = 0.22 + Math.random() * 0.13;
    w.swayPhase = Math.random() * Math.PI * 2;
    w.swayFreq = 0.85 + Math.random() * 0.65;
    w.swayAmp = 0.042 + Math.random() * 0.045;
    w.startSize = 0.32 + Math.random() * 0.14;
    w.endSize = 0.76 + Math.random() * 0.3;
    w.maxAlpha = 0.17 + Math.random() * 0.09;
    w.rot = Math.random() * Math.PI * 2;
    w.rotSpeed = (Math.random() - 0.5) * 0.34;
  };
  for (let i = 0; i < MAX_STEAM; i++) {
    const w = {
      age: 0,
      maxLife: 3,
      angle: 0,
      radFrac: 0.4,
      riseSpeed: 0.2,
      swayPhase: 0,
      swayFreq: 1,
      swayAmp: 0.04,
      startSize: 0.28,
      endSize: 0.62,
      maxAlpha: 0.11,
      rot: 0,
      rotSpeed: 0.1
    };
    resetSteamWisp(w, true);
    steamWisps.push(w);
  }
  const steamGeo = new THREE8.BufferGeometry();
  steamGeo.setAttribute("position", new THREE8.BufferAttribute(steamPositions, 3));
  steamGeo.setAttribute("aSize", new THREE8.BufferAttribute(steamSizes, 1));
  steamGeo.setAttribute("aAlpha", new THREE8.BufferAttribute(steamAlphas, 1));
  steamGeo.setAttribute("aRot", new THREE8.BufferAttribute(steamRots, 1));
  const steamMat = new THREE8.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uMap: { value: steamTexture },
      uPixelRatio: { value: steamDpr },
      uColor: { value: new THREE8.Color("#eef7fc") }
    },
    vertexShader: `
      attribute float aSize;
      attribute float aAlpha;
      attribute float aRot;
      uniform float uPixelRatio;
      varying float vAlpha;
      varying float vRot;
      void main() {
        vAlpha = aAlpha;
        vRot = aRot;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        float dist = max(0.5, -mvPosition.z);
        gl_PointSize = clamp(aSize * (340.0 * uPixelRatio / dist), 1.0, 120.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform vec3 uColor;
      varying float vAlpha;
      varying float vRot;
      void main() {
        if (vAlpha <= 0.002) discard;
        vec2 centered = gl_PointCoord - 0.5;
        float c = cos(vRot);
        float s = sin(vRot);
        vec2 uv = vec2(centered.x * c - centered.y * s, centered.x * s + centered.y * c) + 0.5;
        vec4 tex = texture2D(uMap, uv);
        float a = tex.a * vAlpha;
        if (a <= 0.002) discard;
        gl_FragColor = vec4(uColor, a);
      }
    `
  });
  const steamPoints = new THREE8.Points(steamGeo, steamMat);
  steamPoints.frustumCulled = false;
  steamPoints.renderOrder = 5;
  steamPoints.name = "GlassSteamMist";
  const dropColor = { value: new THREE8.Color(initialDrink.liquidColor) };
  const water = new DrinkSurface(liquidSurfaceMat.uniforms, dropColor);
  liquidEdge.value = water.edge.value;
  group.add(water.drops);
  let surfaceRadius = 0.7;
  const liveFizz = new Fizz(liquidSurfaceMat.uniforms);
  liveFizz.setShare(initialEcoMode ? 0.45 : initialLiteMode ? 0.7 : 1);
  let shownFizz = 0;
  const glassRoot = new THREE8.Group();
  glassRoot.name = "GlassRoot";
  group.add(glassRoot);
  const glassTiltGroup = new THREE8.Group();
  glassTiltGroup.name = "GlassTiltGroup";
  glassRoot.add(glassTiltGroup);
  const neonLiquidLight = new THREE8.PointLight(new THREE8.Color(initialDrink.liquidColor), 0, 4.5, 2);
  neonLiquidLight.castShadow = false;
  neonLiquidLight.position.set(-1.15, 0.52, 0.35);
  neonLiquidLight.name = "NeonLiquidLight";
  glassRoot.add(neonLiquidLight);
  const glassSpecularLight = new THREE8.PointLight(16768168, 0, 8, 2);
  glassSpecularLight.castShadow = false;
  glassSpecularLight.position.set(2.35, 2.45, -1.65);
  glassSpecularLight.name = "NightGlassSpecularLight";
  glassRoot.add(glassSpecularLight);
  const liquidGroup = new THREE8.Group();
  liquidGroup.name = "LiquidGroup";
  glassTiltGroup.add(liquidGroup);
  glassTiltGroup.add(meniscusRingMesh);
  glassTiltGroup.add(fizzPoints);
  glassTiltGroup.add(dropBubblePoints);
  glassTiltGroup.add(liveFizz.points, glow.mesh);
  glassTiltGroup.add(steamPoints);
  const garnishGeos = [];
  const garnishMats = [];
  const garnishRoot = new THREE8.Group();
  garnishRoot.name = "CelebratoryGarnish";
  garnishRoot.visible = false;
  glassTiltGroup.add(garnishRoot);
  const garnishWoodMat = new THREE8.MeshStandardMaterial({
    color: new THREE8.Color("#e6c28f"),
    roughness: 0.72,
    metalness: 0
  });
  const garnishCherryMat = new THREE8.MeshPhysicalMaterial({
    color: new THREE8.Color("#d4193b"),
    emissive: new THREE8.Color("#400611"),
    emissiveIntensity: 0.2,
    roughness: 0.09,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.05
  });
  const garnishStemMat = new THREE8.MeshStandardMaterial({
    color: new THREE8.Color("#4f7a38"),
    roughness: 0.65
  });
  const garnishCitrusRindMat = new THREE8.MeshStandardMaterial({
    color: new THREE8.Color("#6ec93a"),
    roughness: 0.38
  });
  const garnishCitrusPithMat = new THREE8.MeshStandardMaterial({
    color: new THREE8.Color("#fff9eb"),
    roughness: 0.55
  });
  const garnishCitrusFleshMat = new THREE8.MeshPhysicalMaterial({
    color: new THREE8.Color("#d8f24e"),
    roughness: 0.18,
    transmission: 0,
    // >0 would add a second full scene pass
    thickness: 0.25,
    clearcoat: 0.85,
    transparent: liteMode,
    opacity: liteMode ? 0.92 : 1
  });
  const garnishUmbrellaCoralMat = new THREE8.MeshStandardMaterial({
    color: new THREE8.Color("#f2786d"),
    roughness: 0.55,
    side: THREE8.DoubleSide
  });
  const garnishUmbrellaCreamMat = new THREE8.MeshStandardMaterial({
    color: new THREE8.Color("#fff5e4"),
    roughness: 0.55,
    side: THREE8.DoubleSide
  });
  garnishMats.push(
    garnishWoodMat,
    garnishCherryMat,
    garnishStemMat,
    garnishCitrusRindMat,
    garnishCitrusPithMat,
    garnishCitrusFleshMat,
    garnishUmbrellaCoralMat,
    garnishUmbrellaCreamMat
  );
  const cherryGroup = new THREE8.Group();
  const cherryBallGeo = new THREE8.SphereGeometry(0.135, 20, 16);
  const cherryBall = new THREE8.Mesh(cherryBallGeo, garnishCherryMat);
  cherryBall.position.set(0, 0.055, 0.02);
  cherryBall.castShadow = true;
  const stemCurve = new THREE8.QuadraticBezierCurve3(
    new THREE8.Vector3(0, 0.175, 0.02),
    new THREE8.Vector3(0.04, 0.3, 0.01),
    new THREE8.Vector3(0.13, 0.36, -0.02)
  );
  const cherryStemGeo = new THREE8.TubeGeometry(stemCurve, 10, 0.013, 6, false);
  const cherryStem = new THREE8.Mesh(cherryStemGeo, garnishStemMat);
  const pickGeo = new THREE8.CylinderGeometry(0.011, 0.011, 1, 10);
  pickGeo.rotateX(Math.PI / 2);
  const cherryPick = new THREE8.Mesh(pickGeo, garnishWoodMat);
  cherryPick.position.set(0, 0.033, 0);
  cherryPick.castShadow = true;
  const pickKnotGeo = new THREE8.SphereGeometry(0.025, 12, 10);
  const cherryPickKnot = new THREE8.Mesh(pickKnotGeo, garnishWoodMat);
  cherryPickKnot.position.set(0, 0.033, 0.5);
  const pickTipGeo = new THREE8.ConeGeometry(0.011, 0.055, 8);
  pickTipGeo.rotateX(-Math.PI / 2);
  const cherryPickTip = new THREE8.Mesh(pickTipGeo, garnishWoodMat);
  cherryPickTip.position.set(0, 0.033, -0.527);
  cherryGroup.add(cherryBall, cherryStem, cherryPick, cherryPickKnot, cherryPickTip);
  garnishRoot.add(cherryGroup);
  garnishGeos.push(cherryBallGeo, cherryStemGeo, pickGeo, pickKnotGeo, pickTipGeo);
  const citrusWedgeGroup = new THREE8.Group();
  const wedgeRindGeo = new THREE8.CylinderGeometry(0.25, 0.25, 0.082, 20, 1, false, 0, Math.PI);
  const wedgePithGeo = new THREE8.CylinderGeometry(0.22, 0.22, 0.086, 20, 1, false, 0, Math.PI);
  const wedgeFleshGeo = new THREE8.CylinderGeometry(0.19, 0.19, 0.09, 18, 1, false, 0, Math.PI);
  wedgeRindGeo.rotateX(Math.PI / 2);
  wedgePithGeo.rotateX(Math.PI / 2);
  wedgeFleshGeo.rotateX(Math.PI / 2);
  const wedgeRind = new THREE8.Mesh(wedgeRindGeo, garnishCitrusRindMat);
  const wedgePith = new THREE8.Mesh(wedgePithGeo, garnishCitrusPithMat);
  const wedgeFlesh = new THREE8.Mesh(wedgeFleshGeo, garnishCitrusFleshMat);
  wedgeRind.castShadow = true;
  citrusWedgeGroup.add(wedgeRind, wedgePith, wedgeFlesh);
  citrusWedgeGroup.rotation.set(0.14, -0.35, -0.38);
  citrusWedgeGroup.position.set(0.02, 0.04, 0);
  garnishRoot.add(citrusWedgeGroup);
  garnishGeos.push(wedgeRindGeo, wedgePithGeo, wedgeFleshGeo);
  const umbrellaGroup = new THREE8.Group();
  const shaftGeo = new THREE8.CylinderGeometry(0.012, 0.012, 0.62, 8);
  const shaftMesh = new THREE8.Mesh(shaftGeo, garnishWoodMat);
  shaftMesh.position.set(0, 0.14, 0);
  const canopyGeo = new THREE8.ConeGeometry(0.32, 0.14, 8, 1, true);
  const canopyMesh = new THREE8.Mesh(canopyGeo, garnishUmbrellaCoralMat);
  canopyMesh.position.set(0, 0.42, 0);
  canopyMesh.castShadow = true;
  const stripeCanopyGeo = new THREE8.ConeGeometry(0.324, 0.142, 4, 1, true);
  const stripeCanopyMesh = new THREE8.Mesh(stripeCanopyGeo, garnishUmbrellaCreamMat);
  stripeCanopyMesh.position.set(0, 0.422, 0);
  stripeCanopyMesh.rotation.y = Math.PI / 8;
  const finialGeo = new THREE8.SphereGeometry(0.026, 10, 8);
  const finialMesh = new THREE8.Mesh(finialGeo, garnishWoodMat);
  finialMesh.position.set(0, 0.5, 0);
  umbrellaGroup.add(shaftMesh, canopyMesh, stripeCanopyMesh, finialMesh);
  umbrellaGroup.rotation.set(0.18, 0.25, -0.44);
  garnishRoot.add(umbrellaGroup);
  garnishGeos.push(shaftGeo, canopyGeo, stripeCanopyGeo, finialGeo);
  let garnishVisible = false;
  let garnishAnimT = 0;
  let garnishBasePos = new THREE8.Vector3();
  const LIQUID_WALL_CLEARANCE = 35e-4;
  const LIQUID_RINGS = 20;
  const LIQUID_SEGS = EDGE;
  const targetRingGeo = new THREE8.TorusGeometry(1, 0.024, 12, 56);
  targetRingGeo.rotateX(Math.PI / 2);
  const targetRingMat = new THREE8.MeshStandardMaterial({
    color: new THREE8.Color("#ffd34d"),
    emissive: new THREE8.Color("#ffb81c"),
    emissiveIntensity: 0.85,
    roughness: 0.25,
    metalness: 0.1,
    transparent: true,
    opacity: 0.92
  });
  const targetRingMesh = new THREE8.Mesh(targetRingGeo, targetRingMat);
  targetRingMesh.visible = false;
  targetRingMesh.renderOrder = 5;
  glassTiltGroup.add(targetRingMesh);
  const MAX_CONDENSATION = 112;
  const condensationGeo = new THREE8.SphereGeometry(1, 7, 6);
  const condensationMat = new THREE8.MeshPhysicalMaterial({
    color: new THREE8.Color("#ffffff"),
    roughness: 0.03,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    envMapIntensity: 1.8,
    transparent: true,
    opacity: 0.26,
    depthWrite: false
  });
  const condensationMesh = new THREE8.InstancedMesh(
    condensationGeo,
    condensationMat,
    MAX_CONDENSATION
  );
  condensationMesh.frustumCulled = false;
  condensationMesh.renderOrder = 4;
  condensationMesh.name = "GlassCondensation";
  glassTiltGroup.add(condensationMesh);
  const condensationBeads = [];
  for (let i = 0; i < MAX_CONDENSATION; i++) {
    const angle = i * 2.399963229728653 % (Math.PI * 2);
    const hHash = Math.abs(Math.sin(i * 12.9898 + 4.1414) * 43758.5453) % 1;
    const rHash = Math.abs(Math.sin(i * 78.233 + 1.234) * 24634.6345) % 1;
    const baseRadius = 75e-4 + Math.pow(rHash, 1.7) * 0.0155;
    condensationBeads.push({
      angle,
      yFrac: 0.08 + hHash * 0.78,
      baseRadius,
      appearAt: i / MAX_CONDENSATION * 0.86,
      slideSpeed: baseRadius > 0.0155 ? 0.012 + (rHash - 0.5) * 0.016 : 0,
      slideOffset: 0,
      stretchY: baseRadius > 0.015 ? 1.28 : 1.08
    });
  }
  const dampRingMat = new THREE8.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    uniforms: {
      uOpacity: { value: 0 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        if (uOpacity <= 0.004) discard;
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        float ang = atan(p.y, p.x);
        float wobble = sin(ang * 4.0 + 0.7) * 0.025 + cos(ang * 7.0 - 1.2) * 0.014;
        float rr = r + wobble;
        // Soft damp ring just around and slightly outside the coaster perimeter
        float ring = smoothstep(0.54, 0.72, rr) * (1.0 - smoothstep(0.76, 0.98, rr));
        float innerMist = (1.0 - smoothstep(0.45, 0.78, rr)) * 0.25;
        float a = clamp(ring + innerMist, 0.0, 1.0) * uOpacity;
        if (a <= 0.004) discard;
        gl_FragColor = vec4(0.24, 0.14, 0.07, a);
      }
    `
  });
  const MAX_WET_PATCHES = 28;
  const wetPatchGeo = new THREE8.PlaneGeometry(1, 1);
  wetPatchGeo.rotateX(-Math.PI / 2);
  const wetAlphas = new Float32Array(MAX_WET_PATCHES);
  const wetSeeds = new Float32Array(MAX_WET_PATCHES);
  const wetAlphaAttr = new THREE8.InstancedBufferAttribute(wetAlphas, 1);
  const wetSeedAttr = new THREE8.InstancedBufferAttribute(wetSeeds, 1);
  wetPatchGeo.setAttribute("aAlpha", wetAlphaAttr);
  wetPatchGeo.setAttribute("aSeed", wetSeedAttr);
  const wetPatchMat = new THREE8.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    uniforms: {
      uWarmth: { value: 0 }
    },
    vertexShader: `
      attribute float aAlpha;
      attribute float aSeed;
      varying vec2 vUv;
      varying float vAlpha;
      varying float vSeed;
      void main() {
        vUv = uv;
        vAlpha = aAlpha;
        vSeed = aSeed;
        vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform float uWarmth;
      varying vec2 vUv;
      varying float vAlpha;
      varying float vSeed;
      void main() {
        if (vAlpha <= 0.004) discard;
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        float ang = atan(p.y, p.x);
        float organic = sin(ang * 3.0 + vSeed) * 0.095 + cos(ang * 5.0 - vSeed * 1.7) * 0.055;
        float dist = r + organic;
        float mask = 1.0 - smoothstep(0.42, 0.96, dist);
        if (mask <= 0.004) discard;
        // Darkened damp oak wood with a faint glossy water sheen highlight
        float sheen = smoothstep(0.18, 0.55, 1.0 - length(p - vec2(-0.18, -0.22))) * 0.24;
        vec3 sheenTint = mix(vec3(0.76, 0.87, 0.94), vec3(1.0, 0.82, 0.54), uWarmth);
        vec3 col = mix(vec3(0.24, 0.14, 0.08), sheenTint, sheen);
        gl_FragColor = vec4(col, mask * vAlpha);
      }
    `
  });
  const wetPatchMesh = new THREE8.InstancedMesh(wetPatchGeo, wetPatchMat, MAX_WET_PATCHES);
  wetPatchMesh.frustumCulled = false;
  wetPatchMesh.renderOrder = 1;
  wetPatchMesh.name = "TableWetPatches";
  group.add(wetPatchMesh);
  const wetPatches = [];
  const _zeroMat = new THREE8.Matrix4().makeScale(0, 0, 0);
  const _dropMat = new THREE8.Matrix4();
  const _dropPos = new THREE8.Vector3();
  const _dropQuat = new THREE8.Quaternion();
  const _dropScale = new THREE8.Vector3();
  const _dropEuler = new THREE8.Euler();
  const _wetMat = new THREE8.Matrix4();
  const _wetPos = new THREE8.Vector3();
  const _wetQuat = new THREE8.Quaternion();
  const _wetScale = new THREE8.Vector3();
  for (let i = 0; i < MAX_WET_PATCHES; i++) {
    wetPatches.push({
      x: 0,
      z: 0,
      radius: 0.2,
      targetRadius: 0.2,
      intensity: 0,
      age: 0,
      duration: 14,
      active: false
    });
    wetAlphas[i] = 0;
    wetSeeds[i] = i * 1.73205 % 6.28318;
    wetPatchMesh.setMatrixAt(i, _zeroMat);
  }
  wetPatchMesh.instanceMatrix.needsUpdate = true;
  wetSeedAttr.needsUpdate = true;
  let wetCursor = 0;
  let activeFizzCount = ecoMode ? 28 : liteMode ? 44 : MAX_FIZZ;
  let activeSteamCount = ecoMode ? 10 : liteMode ? 16 : MAX_STEAM;
  let activeCondensationCount = ecoMode ? 36 : liteMode ? 56 : MAX_CONDENSATION;
  fizzGeo.setDrawRange(0, activeFizzCount);
  steamGeo.setDrawRange(0, activeSteamCount);
  condensationMesh.count = activeCondensationCount;
  let glassMeshRef = null;
  let rimMeshRef = null;
  let glassBody = null;
  let activeGeos = [];
  let activeInnerProfile = [];
  let activeOuterProfile = [];
  let condensationLevel = 0.08;
  let targetCondensation = 0.08;
  let lastRenderedCondensation = -1;
  let coasterDampBoost = 0;
  let liquidBodyGeo = null;
  let liquidBodyMesh = null;
  let liquidSurfaceMesh = null;
  let lastRenderedFillY = -1;
  let activeConfig = initialGlass;
  let activeDrink = initialDrink;
  let baseFillFrac = 0.58;
  let targetFillFrac = 0.58;
  let currentFillFrac = 0.58;
  let lastLiquidRatio = 0;
  let splashFizzBoost = 0;
  let goldenGlow = 0;
  let rainbowMix = 0;
  let rainbowTarget = 0;
  let currentFizzLevel = 0;
  let targetLineRatio = null;
  let targetLineState = "below";
  const _baseRimColor = new THREE8.Color(initialDrink.rimColor);
  const _baseBubbleColor = new THREE8.Color(initialDrink.bubbleColor);
  const _baseFoamColor = new THREE8.Color(initialDrink.foamColor);
  const _goldColor = new THREE8.Color("#ffd64a");
  const _goldFoamColor = new THREE8.Color("#fff1b3");
  const _whiteColor = new THREE8.Color("#ffffff");
  const _rainbowRimTint = new THREE8.Color();
  const _rainbowBubbleTint = new THREE8.Color();
  const _rainbowFoamTint = new THREE8.Color();
  const _rainbowStops = [
    new THREE8.Color().setRGB(0.012, 0.7, 1, THREE8.LinearSRGBColorSpace),
    new THREE8.Color().setRGB(0.045, 0.13, 1, THREE8.LinearSRGBColorSpace),
    new THREE8.Color().setRGB(0.4, 0.04, 0.98, THREE8.LinearSRGBColorSpace),
    new THREE8.Color().setRGB(1, 0.03, 0.4, THREE8.LinearSRGBColorSpace),
    new THREE8.Color().setRGB(1, 0.5, 0.02, THREE8.LinearSRGBColorSpace)
  ];
  const sampleRainbowTint = (t, out) => {
    const p = (t % 1 + 1) % 1;
    if (p < 0.22) return out.lerpColors(_rainbowStops[0], _rainbowStops[1], p / 0.22);
    if (p < 0.46) return out.lerpColors(_rainbowStops[1], _rainbowStops[2], (p - 0.22) / 0.24);
    if (p < 0.72) return out.lerpColors(_rainbowStops[2], _rainbowStops[3], (p - 0.46) / 0.26);
    if (p < 0.9) return out.lerpColors(_rainbowStops[3], _rainbowStops[4], (p - 0.72) / 0.18);
    return out.lerpColors(_rainbowStops[4], _rainbowStops[0], (p - 0.9) / 0.1);
  };
  const _targetBelowColor = new THREE8.Color("#ffbe3b");
  const _targetPerfectColor = new THREE8.Color("#34d399");
  const _targetOverColor = new THREE8.Color("#ff5e6c");
  const _steamDayColor = new THREE8.Color("#eef7fc");
  const _steamSunsetColor = new THREE8.Color("#ffe7cc");
  const _steamRainbowTint = new THREE8.Color();
  const _steamWorkColor = new THREE8.Color();
  let bounds = {
    center: new THREE8.Vector3(initialGlass.offsetX, 0.024, initialGlass.offsetZ),
    height: initialGlass.height,
    bowlBaseY: GLASS_BASE_THICKNESS,
    liquidSurfaceY: 0.024 + initialGlass.height * 0.58,
    bottomOuterR: initialGlass.bottomOuterR,
    bottomInnerR: initialGlass.bottomOuterR - initialGlass.wallThickness,
    topOuterR: initialGlass.topOuterR,
    topInnerR: initialGlass.topOuterR - initialGlass.wallThickness,
    tiltZ: 0,
    velX: 0,
    velZ: 0,
    getInnerRadiusAtY: (localY) => sampleInnerRadius(activeInnerProfile, localY),
    waveAt: (x, z) => water.heightAt(x, z),
    stir: (x, z, velY, dt) => water.push(x, z, velY, dt)
  };
  function clearGlass() {
    water.clear();
    shownFizz = 0;
    dye.clear();
    glow.begin(false, 0.8);
    for (let i = glassRoot.children.length - 1; i >= 0; i--) {
      const child = glassRoot.children[i];
      if (child !== glassTiltGroup && child !== neonLiquidLight && child !== glassSpecularLight) {
        glassRoot.remove(child);
      }
    }
    for (let i = glassTiltGroup.children.length - 1; i >= 0; i--) {
      const child = glassTiltGroup.children[i];
      if (child !== liquidGroup && child !== meniscusRingMesh && child !== fizzPoints && child !== dropBubblePoints && child !== liveFizz.points && child !== steamPoints && child !== garnishRoot && child !== targetRingMesh && child !== condensationMesh && child !== glow.mesh) {
        glassTiltGroup.remove(child);
      }
    }
    while (liquidGroup.children.length > 0) {
      liquidGroup.remove(liquidGroup.children[0]);
    }
    glassMeshRef = null;
    rimMeshRef = null;
    liquidBodyGeo = null;
    liquidBodyMesh = null;
    liquidSurfaceMesh = null;
    lastRenderedFillY = -1;
    for (const geo of activeGeos) {
      geo.dispose();
    }
    activeGeos = [];
    if (glassBody) {
      world.removeRigidBody(glassBody);
      glassBody = null;
    }
    glassColliderHandles.clear();
  }
  function updateCondensationInstances(dt, force = false) {
    const bowlSpan = Math.max(0.2, bounds.liquidSurfaceY - bounds.center.y - bounds.bowlBaseY - 0.09);
    const shouldSlide = condensationLevel > 0.42;
    if (!force && !shouldSlide && Math.abs(condensationLevel - lastRenderedCondensation) < 2e-3) {
      return;
    }
    lastRenderedCondensation = condensationLevel;
    const minY = bounds.bowlBaseY + 0.03;
    const maxY = Math.max(minY + 0.1, bounds.liquidSurfaceY - bounds.center.y - 0.06);
    for (let i = 0; i < activeCondensationCount; i++) {
      const b = condensationBeads[i];
      const growth = THREE8.MathUtils.clamp((condensationLevel - b.appearAt) / 0.22, 0, 1);
      if (growth <= 5e-3 || activeOuterProfile.length === 0) {
        condensationMesh.setMatrixAt(i, _zeroMat);
        continue;
      }
      if (shouldSlide && b.slideSpeed > 0 && dt > 0) {
        b.slideOffset += b.slideSpeed * condensationLevel * dt;
        if (b.slideOffset > 0.24) {
          b.slideOffset = 0;
        }
      }
      const effFrac = Math.max(0.04, b.yFrac - b.slideOffset);
      const localY = THREE8.MathUtils.clamp(minY + bowlSpan * effFrac, minY, maxY);
      const outerR = sampleInnerRadius(activeOuterProfile, localY);
      const smooth2 = growth * growth * (3 - 2 * growth);
      const r = b.baseRadius * 0.5 * (0.45 + 0.55 * smooth2);
      const cosA = Math.cos(b.angle);
      const sinA = Math.sin(b.angle);
      _dropPos.set(cosA * (outerR + r * 0.18), localY, sinA * (outerR + r * 0.18));
      _dropEuler.set(0, -b.angle, 0);
      _dropQuat.setFromEuler(_dropEuler);
      _dropScale.set(r * 0.52, r * b.stretchY, r);
      _dropMat.compose(_dropPos, _dropQuat, _dropScale);
      condensationMesh.setMatrixAt(i, _dropMat);
    }
    condensationMesh.instanceMatrix.needsUpdate = true;
  }
  function updateLiquidScale(force = false) {
    const bowlSpan = Math.max(0.4, bounds.height - bounds.bowlBaseY - 0.14);
    const localLiquidY = bounds.bowlBaseY + bowlSpan * currentFillFrac;
    bounds.liquidSurfaceY = bounds.center.y + localLiquidY;
    const minY = bounds.bowlBaseY + 3e-3;
    liquidRainbowUniforms.uLiquidMinY.value = minY;
    liquidRainbowUniforms.uLiquidHeight.value = Math.max(0.12, localLiquidY - minY);
    if (liquidBodyGeo && (force || Math.abs(localLiquidY - lastRenderedFillY) > 5e-4)) {
      lastRenderedFillY = localLiquidY;
      updateDynamicLiquidGeometry(
        liquidBodyGeo,
        activeInnerProfile,
        activeOuterProfile,
        minY,
        localLiquidY,
        LIQUID_RINGS,
        LIQUID_SEGS,
        LIQUID_WALL_CLEARANCE
      );
    }
    const surfR = sampleRefractedLiquidRadius(
      activeInnerProfile,
      activeOuterProfile,
      localLiquidY,
      minY,
      LIQUID_WALL_CLEARANCE
    );
    surfaceRadius = surfR;
    if (liquidSurfaceMesh) {
      liquidSurfaceMesh.position.y = localLiquidY;
      liquidSurfaceMesh.scale.set(surfR, 1, surfR);
    }
    meniscusRingMesh.position.set(0, localLiquidY + 4e-3, 0);
    meniscusRingMesh.scale.set(surfR, 1, surfR);
  }
  function rebuildGlass(cfg, shape, drink) {
    clearGlass();
    activeConfig = cfg;
    activeDrink = drink;
    const bottomOuterR = cfg.bottomOuterR * shape.bottomScale;
    const topOuterR = cfg.topOuterR * shape.rimScale;
    const height = cfg.height * shape.heightScale;
    const wallT = cfg.wallThickness;
    const tiltZ = 0;
    const built = buildGlassLatheProfile(
      shape,
      bottomOuterR,
      topOuterR,
      wallT,
      height
    );
    const { profile, innerProfile, colliderProfile, bowlBaseY, bottomInnerR, topInnerR } = built;
    activeInnerProfile = innerProfile;
    activeOuterProfile = [];
    let prevY = -1;
    for (let i = 1; i < profile.length; i++) {
      const pt = profile[i];
      if (pt.y < prevY - 1e-3) break;
      if (pt.y >= 0.01 && pt.x > 0.05) {
        activeOuterProfile.push({ y: pt.y, r: pt.x });
      }
      prevY = pt.y;
    }
    if (activeOuterProfile.length < 2) {
      activeOuterProfile = [
        { y: bowlBaseY, r: bottomOuterR },
        { y: height, r: topOuterR }
      ];
    }
    const center = new THREE8.Vector3(cfg.offsetX, 0.024, cfg.offsetZ);
    baseFillFrac = 0.56;
    targetFillFrac = baseFillFrac;
    currentFillFrac = baseFillFrac;
    bounds = {
      center,
      height,
      bowlBaseY,
      liquidSurfaceY: center.y + bowlBaseY + (height - bowlBaseY - 0.14) * currentFillFrac,
      bottomOuterR,
      bottomInnerR,
      topOuterR,
      topInnerR,
      tiltZ,
      velX: 0,
      velZ: 0,
      getInnerRadiusAtY: (localY) => sampleInnerRadius(activeInnerProfile, localY),
      waveAt: (x, z) => water.heightAt(x, z),
      stir: (x, z, velY, dt) => water.push(x, z, velY, dt)
    };
    glassRoot.position.set(center.x, 0, center.z);
    glassRoot.rotation.set(0, 0, 0);
    glassTiltGroup.position.set(0, center.y, 0);
    glassTiltGroup.rotation.set(0, 0, 0);
    glassTiltGroup.scale.set(1, 1, 1);
    glassMat.color.lerpColors(dayGlassColor, nightGlassColor, nightAmount);
    paintGlassCausticShadowCanvas(causticShadowCanvas, drink.liquidColor);
    causticShadowTex.needsUpdate = true;
    _baseRimColor.set(drink.rimColor);
    _baseBubbleColor.set(drink.bubbleColor);
    _baseFoamColor.set(drink.foamColor);
    rainbowMix = 0;
    rainbowTarget = 0;
    liquidRainbowUniforms.uRainbowMix.value = 0;
    liquidSurfaceMat.uniforms.uRainbowMix.value = 0;
    rimMat.color.copy(_baseRimColor);
    liquidBodyMat.color.set(drink.liquidColor);
    liquidBodyMat.opacity = Math.min(0.95, Math.max(0.9, drink.liquidOpacity));
    liquidSurfaceMat.uniforms.uColor.value.set(drink.liquidColor);
    dropColor.value.set(drink.liquidColor);
    liquidSurfaceMat.uniforms.uFoamColor.value.set(drink.foamColor);
    liquidSurfaceMat.uniforms.uOpacity.value = Math.min(0.96, Math.max(0.92, drink.liquidOpacity + 0.04));
    fizzMat.color.copy(_baseBubbleColor).lerp(_whiteColor, 0.78);
    fizzMat.opacity = 0.68 + drink.fizziness * 0.24;
    updateTargetRingTransform();
    const coasterR = Math.max(bottomOuterR + 0.26, topOuterR + 0.06);
    const coasterGeo = new THREE8.CylinderGeometry(coasterR - 0.02, coasterR, 0.024, liteMode ? 32 : 48);
    const coasterMesh = new THREE8.Mesh(coasterGeo, coasterMat);
    coasterMesh.position.set(0, 0.012, 0);
    coasterMesh.receiveShadow = true;
    coasterMesh.castShadow = true;
    glassRoot.add(coasterMesh);
    const causticBaseR = built.stemCollider ? built.stemCollider.footR : bottomOuterR;
    const causticShadowSize = Math.min(coasterR * 1.94, Math.max(causticBaseR * 2.55, topOuterR * 2.05));
    const causticShadowGeo = new THREE8.PlaneGeometry(causticShadowSize, causticShadowSize);
    causticShadowGeo.rotateX(-Math.PI / 2);
    const causticShadowMesh = new THREE8.Mesh(causticShadowGeo, causticShadowMat);
    causticShadowMesh.position.set(0, 0.0255, 0);
    causticShadowMesh.renderOrder = 0;
    causticShadowMesh.name = "GlassCausticShadow";
    glassRoot.add(causticShadowMesh);
    const aoSize = coasterR * 2.85;
    const aoGeo = new THREE8.PlaneGeometry(aoSize, aoSize);
    aoGeo.rotateX(-Math.PI / 2);
    const aoMesh = new THREE8.Mesh(aoGeo, aoMat);
    aoMesh.position.set(0, 4e-3, 0);
    glassRoot.add(aoMesh);
    const dampRingSize = coasterR * 2.65;
    const dampRingGeo = new THREE8.PlaneGeometry(dampRingSize, dampRingSize);
    dampRingGeo.rotateX(-Math.PI / 2);
    const dampRingMesh = new THREE8.Mesh(dampRingGeo, dampRingMat);
    dampRingMesh.position.set(0, 45e-4, 0);
    dampRingMesh.renderOrder = 1;
    glassRoot.add(dampRingMesh);
    const glassSegs = liteMode ? 36 : 56;
    const glassGeo = new THREE8.LatheGeometry(profile, glassSegs);
    const glassMesh = new THREE8.Mesh(glassGeo, glassMat);
    glassMesh.castShadow = false;
    glassMesh.receiveShadow = false;
    glassMesh.renderOrder = 3;
    glassMesh.name = `Glass_${shape.id}`;
    glassMeshRef = glassMesh;
    glassTiltGroup.add(glassMesh);
    const rimGeo = new THREE8.TorusGeometry((topOuterR + topInnerR) * 0.5, 0.022, liteMode ? 10 : 12, glassSegs);
    rimGeo.rotateX(Math.PI / 2);
    const rimMesh = new THREE8.Mesh(rimGeo, rimMat);
    rimMesh.position.set(0, height, 0);
    rimMesh.castShadow = false;
    rimMesh.receiveShadow = false;
    rimMesh.renderOrder = 3;
    rimMeshRef = rimMesh;
    glassTiltGroup.add(rimMesh);
    liquidBodyGeo = createDynamicLiquidGeometry(LIQUID_RINGS, LIQUID_SEGS);
    liquidBodyMesh = new THREE8.Mesh(liquidBodyGeo, liquidBodyMat);
    liquidBodyMesh.castShadow = false;
    liquidBodyMesh.receiveShadow = false;
    liquidBodyMesh.renderOrder = 1.1;
    liquidGroup.add(liquidBodyMesh);
    liquidSurfaceMesh = new THREE8.Mesh(water.geometry, liquidSurfaceMat);
    liquidSurfaceMesh.frustumCulled = false;
    liquidSurfaceMesh.castShadow = false;
    liquidSurfaceMesh.receiveShadow = false;
    liquidSurfaceMesh.renderOrder = 1;
    liquidGroup.add(liquidSurfaceMesh);
    activeGeos.push(
      coasterGeo,
      causticShadowGeo,
      aoGeo,
      dampRingGeo,
      glassGeo,
      rimGeo,
      liquidBodyGeo
    );
    updateLiquidScale(true);
    updateCondensationInstances(0, true);
    const tiltQ = new THREE8.Quaternion().setFromAxisAngle(new THREE8.Vector3(0, 0, 1), tiltZ);
    glassBody = world.createRigidBody(
      RAPIER2.RigidBodyDesc.kinematicPositionBased().setTranslation(center.x, center.y, center.z).setRotation({ x: tiltQ.x, y: tiltQ.y, z: tiltQ.z, w: tiltQ.w })
    );
    const isStemmed = Boolean(built.stemCollider);
    const floorHalfH = isStemmed ? 0.045 : Math.max(0.06, bowlBaseY * 0.5);
    const floorR = isStemmed ? Math.max(0.16, colliderProfile[0].r + 0.025) : Math.max(0.24, bottomOuterR - 0.04);
    const floorDesc = RAPIER2.ColliderDesc.cylinder(floorHalfH, floorR).setTranslation(0, bowlBaseY - floorHalfH, 0).setFriction(0.18).setRestitution(0.3).setActiveEvents(RAPIER2.ActiveEvents.COLLISION_EVENTS);
    glassColliderHandles.add(world.createCollider(floorDesc, glassBody).handle);
    if (built.stemCollider) {
      const { footR, stemR, stemH } = built.stemCollider;
      const footHalfH = 0.025;
      const footDesc = RAPIER2.ColliderDesc.cylinder(footHalfH, footR).setTranslation(0, footHalfH, 0).setFriction(0.2).setRestitution(0.3).setActiveEvents(RAPIER2.ActiveEvents.COLLISION_EVENTS);
      glassColliderHandles.add(world.createCollider(footDesc, glassBody).handle);
      const stemHalfH = Math.max(0.05, stemH * 0.5);
      const stemDesc = RAPIER2.ColliderDesc.cylinder(stemHalfH, stemR + 0.01).setTranslation(0, stemHalfH, 0).setFriction(0.16).setRestitution(0.32).setActiveEvents(RAPIER2.ActiveEvents.COLLISION_EVENTS);
      glassColliderHandles.add(world.createCollider(stemDesc, glassBody).handle);
    }
    const segments = 20;
    const wallThick = 0.06;
    const halfThick = wallThick * 0.5;
    const innerBias = 8e-3;
    const qYaw = new THREE8.Quaternion();
    const qTilt = new THREE8.Quaternion();
    const qFinal = new THREE8.Quaternion();
    const yAxis = new THREE8.Vector3(0, 1, 0);
    const xAxis = new THREE8.Vector3(1, 0, 0);
    for (let tIdx = 0; tIdx < colliderProfile.length - 1; tIdx++) {
      const p0 = colliderProfile[tIdx];
      const p1 = colliderProfile[tIdx + 1];
      const dy = p1.y - p0.y;
      const dr = p1.r - p0.r;
      const slantLen = Math.hypot(dr, dy);
      if (slantLen < 0.01) continue;
      const isTopTier = tIdx === colliderProfile.length - 2;
      const taperAngle = Math.atan2(dr, dy);
      const midInnerR = (p0.r + p1.r) * 0.5 - innerBias;
      const midY = (p0.y + p1.y) * 0.5;
      const centerR = midInnerR + Math.cos(taperAngle) * halfThick;
      const centerY = midY - Math.sin(taperAngle) * halfThick;
      const bottomPad = 0.022;
      const topPad = isTopTier ? 0 : 0.022;
      const panelHalfH = (slantLen + bottomPad + topPad) * 0.5;
      const tangentShift = (topPad - bottomPad) * 0.5;
      const finalR = centerR + Math.sin(taperAngle) * tangentShift;
      const finalY = centerY + Math.cos(taperAngle) * tangentShift;
      const segHalfWidth = Math.PI * Math.max(p0.r, p1.r) / segments + 0.018;
      for (let i = 0; i < segments; i++) {
        const theta = i / segments * Math.PI * 2;
        const wx = Math.sin(theta) * finalR;
        const wz = Math.cos(theta) * finalR;
        qYaw.setFromAxisAngle(yAxis, theta);
        qTilt.setFromAxisAngle(xAxis, taperAngle);
        qFinal.copy(qYaw).multiply(qTilt);
        const wallDesc = RAPIER2.ColliderDesc.cuboid(segHalfWidth, panelHalfH, halfThick).setTranslation(wx, finalY, wz).setRotation({ x: qFinal.x, y: qFinal.y, z: qFinal.z, w: qFinal.w }).setFriction(0.14).setRestitution(0.36).setActiveEvents(RAPIER2.ActiveEvents.COLLISION_EVENTS);
        glassColliderHandles.add(world.createCollider(wallDesc, glassBody).handle);
      }
    }
  }
  function updateTargetRingTransform() {
    if (targetLineRatio === null) {
      targetRingMesh.visible = false;
      return;
    }
    const bowlSpan = Math.max(0.4, bounds.height - bounds.bowlBaseY - 0.14);
    const targetFrac = baseFillFrac + THREE8.MathUtils.clamp(targetLineRatio, 0, 1.05) * 0.24;
    const localY = bounds.bowlBaseY + bowlSpan * targetFrac;
    const outerR = sampleInnerRadius(activeInnerProfile, localY) + activeConfig.wallThickness + 0.015;
    targetRingMesh.position.set(0, localY, 0);
    targetRingMesh.scale.set(outerR, 1, outerR);
    targetRingMesh.visible = true;
  }
  function setLiquidFillRatio(ratio) {
    lastLiquidRatio = THREE8.MathUtils.clamp(ratio, 0, 1.15);
    targetFillFrac = baseFillFrac + Math.min(1.05, lastLiquidRatio) * 0.24;
  }
  function getLiquidFillRatio() {
    return lastLiquidRatio;
  }
  function setGoldenGlow(intensity) {
    goldenGlow = THREE8.MathUtils.clamp(intensity, 0, 1);
  }
  function setRainbowInfusion(active, immediate = false) {
    rainbowTarget = active ? 1 : 0;
    glow.rainbowIn(active);
    if (immediate) {
      rainbowMix = rainbowTarget;
      liquidRainbowUniforms.uRainbowMix.value = rainbowMix;
      liquidSurfaceMat.uniforms.uRainbowMix.value = rainbowMix;
      if (rainbowMix <= 1e-3) {
        rimMat.color.copy(_baseRimColor);
        fizzMat.color.copy(_baseBubbleColor).lerp(_whiteColor, 0.78);
      }
    }
  }
  function getRainbowInfusion() {
    return rainbowMix;
  }
  function setFizzLevel(level) {
    currentFizzLevel = THREE8.MathUtils.clamp(level, 0, 1.2);
  }
  function triggerFizzOverflow() {
    splashFizzBoost = 2.2;
    shownFizz = 1;
    water.hit(bounds.center.x, bounds.center.z, 0.6);
  }
  function setTargetFillLine(targetRatio, state = "below") {
    targetLineRatio = targetRatio;
    targetLineState = state;
    const col = state === "perfect" ? _targetPerfectColor : state === "over" ? _targetOverColor : _targetBelowColor;
    targetRingMat.color.copy(col);
    targetRingMat.emissive.copy(col);
    updateTargetRingTransform();
  }
  function setReplayPose(glassX, glassZ, liquidFill) {
    bounds.center.set(glassX, 0.024, glassZ);
    glassRoot.position.set(glassX, 0, glassZ);
    currentFillFrac = baseFillFrac + THREE8.MathUtils.clamp(liquidFill, 0, 1.05) * 0.24;
    targetFillFrac = currentFillFrac;
    updateLiquidScale(true);
  }
  function triggerLiquidSplash(worldPos, strength = 0.85) {
    splashFizzBoost = Math.min(1.5, splashFizzBoost + 0.75);
    water.hit(worldPos.x, worldPos.z, strength);
    const localLiqY = bounds.liquidSurfaceY - bounds.center.y;
    const minY = bounds.bowlBaseY + 0.05;
    const liqDepth = Math.max(0.18, localLiqY - minY);
    const localImpactX = worldPos.x - bounds.center.x;
    const localImpactZ = worldPos.z - bounds.center.z;
    const bubbleCount = ecoMode ? Math.round(8 + strength * 5) : Math.round(14 + strength * 8);
    for (let i = 0; i < bubbleCount; i++) {
      const b = dropBubbles[dropBubbleCursor];
      dropBubbleCursor = (dropBubbleCursor + 1) % MAX_DROP_BUBBLES;
      const depthFrac = 0.14 + Math.random() * 0.72;
      const startY = Math.max(minY, localLiqY - liqDepth * depthFrac);
      const maxR = Math.max(0.04, sampleInnerRadius(activeInnerProfile, startY) - 0.07);
      const angle = Math.random() * Math.PI * 2;
      const spread = (0.04 + Math.random() * 0.28) * Math.min(1, maxR / 0.38);
      let bx = localImpactX * 0.65 + Math.cos(angle) * spread;
      let bz = localImpactZ * 0.65 + Math.sin(angle) * spread;
      const radial = Math.hypot(bx, bz);
      if (radial > maxR) {
        const s = maxR / radial;
        bx *= s;
        bz *= s;
      }
      b.active = true;
      b.x = bx;
      b.y = startY;
      b.z = bz;
      b.riseSpeed = (0.62 + Math.random() * 0.58) * (0.85 + strength * 0.28);
      b.age = 0;
      b.maxLife = Math.min(2.2, (localLiqY - startY) / Math.max(0.25, b.riseSpeed) + 0.16);
      b.size = 0.032 + Math.random() * 0.034;
      b.wobblePhase = Math.random() * Math.PI * 2;
      b.wobbleAmp = 0.01 + Math.random() * 0.018;
      b.wobbleFreq = 5.5 + Math.random() * 4.5;
      b.popping = false;
      b.popAge = 0;
    }
  }
  let activeGarnishType = "cherry";
  function showGarnish(type) {
    activeGarnishType = type;
    cherryGroup.visible = type === "cherry";
    citrusWedgeGroup.visible = type === "citrus_wedge";
    umbrellaGroup.visible = type === "umbrella";
    const rimR = (bounds.topOuterR + bounds.topInnerR) * 0.5;
    const angle = 0.42;
    if (type === "cherry") {
      const chordDist = rimR * 0.66;
      const halfChord = Math.sqrt(Math.max(0.04, rimR * rimR - chordDist * chordDist));
      const pickTotalLen = halfChord * 2 + 0.34;
      cherryPick.scale.set(1, 1, pickTotalLen);
      cherryPickKnot.position.set(0, 0.033, pickTotalLen * 0.5);
      cherryPickTip.position.set(0, 0.033, -pickTotalLen * 0.5 - 0.025);
      garnishBasePos.set(Math.cos(angle) * chordDist, bounds.height, Math.sin(angle) * chordDist);
      garnishRoot.rotation.set(0, -angle, 0);
    } else {
      garnishBasePos.set(Math.cos(angle) * rimR, bounds.height, Math.sin(angle) * rimR);
      garnishRoot.rotation.set(0, 0, 0);
    }
    garnishRoot.position.copy(garnishBasePos).add(new THREE8.Vector3(0, 0.78, 0));
    garnishRoot.scale.setScalar(0.35);
    garnishRoot.visible = true;
    garnishVisible = true;
    garnishAnimT = 0;
  }
  function hideGarnish() {
    garnishVisible = false;
    garnishAnimT = 0;
    garnishRoot.visible = false;
  }
  function setGarnishHiddenForReplay(hidden) {
    garnishRoot.visible = !hidden && garnishVisible;
  }
  function isGarnishVisible() {
    return garnishVisible;
  }
  function addCondensation(amount) {
    targetCondensation = THREE8.MathUtils.clamp(targetCondensation + amount, 0.08, 1);
  }
  function resetCondensation() {
    targetCondensation = 0.08;
    condensationLevel = 0.08;
    coasterDampBoost = 0;
    glassCondensationUniforms.uCondensation.value = condensationLevel;
    glassMat.normalScale.set(0.06, 0.06);
    for (let i = 0; i < MAX_CONDENSATION; i++) {
      condensationBeads[i].slideOffset = 0;
    }
    dampRingMat.uniforms.uOpacity.value = 0;
    updateCondensationInstances(0, true);
  }
  function getCondensationLevel() {
    return condensationLevel;
  }
  function addTableWetPatch(worldX, worldZ, radius = 0.28, intensity = 0.5, duration = 16) {
    if (glow.dark.value || glow.mesh.visible && nightAmount > 0.5) return;
    if (Math.abs(worldX) > 7.2 || Math.abs(worldZ - 0.5) > 5.8) return;
    for (let i = 0; i < MAX_WET_PATCHES; i++) {
      const p = wetPatches[i];
      if (!p.active) continue;
      const d = Math.hypot(p.x - worldX, p.z - worldZ);
      if (d < 0.24) {
        p.targetRadius = Math.min(0.68, Math.max(p.targetRadius, radius) + 0.055);
        p.intensity = Math.min(0.62, Math.max(p.intensity, intensity) + 0.04);
        p.age = Math.min(p.age, 0.45);
        p.duration = Math.max(p.duration, duration);
        return;
      }
    }
    const idx = wetCursor;
    wetCursor = (wetCursor + 1) % MAX_WET_PATCHES;
    const patch = wetPatches[idx];
    patch.x = worldX;
    patch.z = worldZ;
    patch.radius = Math.max(0.08, radius * 0.45);
    patch.targetRadius = Math.min(0.68, radius);
    patch.intensity = THREE8.MathUtils.clamp(intensity, 0.14, 0.62);
    patch.age = 0;
    patch.duration = Math.max(4, duration);
    patch.active = true;
    wetSeeds[idx] = Math.random() * 6.28318;
    wetSeedAttr.needsUpdate = true;
  }
  function clearTableWetPatches() {
    for (let i = 0; i < MAX_WET_PATCHES; i++) {
      wetPatches[i].active = false;
      wetAlphas[i] = 0;
      wetPatchMesh.setMatrixAt(i, _zeroMat);
    }
    wetAlphaAttr.needsUpdate = true;
    wetPatchMesh.instanceMatrix.needsUpdate = true;
  }
  function step(dt, timeSec) {
    let gx = activeConfig.offsetX;
    let gz = activeConfig.offsetZ;
    if (activeConfig.motion) {
      const { type, amplitude, speed } = activeConfig.motion;
      if (type === "swayX") {
        gx += Math.sin(timeSec * speed) * amplitude;
      } else if (type === "orbit") {
        gx += Math.sin(timeSec * speed) * amplitude;
        gz += Math.cos(timeSec * speed) * (amplitude * 0.35);
      }
    }
    bounds.velX = dt > 0 ? (gx - bounds.center.x) / dt : 0;
    bounds.velZ = dt > 0 ? (gz - bounds.center.z) / dt : 0;
    bounds.center.set(gx, 0.024, gz);
    glassRoot.position.set(gx, 0, gz);
    if (glassBody) {
      glassBody.setNextKinematicTranslation({ x: gx, y: 0.024, z: gz });
    }
    currentFillFrac = THREE8.MathUtils.lerp(currentFillFrac, targetFillFrac, Math.min(1, dt * 6));
    updateLiquidScale();
    if (lastLiquidRatio > 0.02) {
      targetCondensation = Math.min(1, targetCondensation + dt * 0.014 * Math.min(1, lastLiquidRatio));
    }
    condensationLevel = THREE8.MathUtils.lerp(condensationLevel, targetCondensation, Math.min(1, dt * 1.4));
    glassCondensationUniforms.uCondensation.value = condensationLevel;
    const dropNormalScale = THREE8.MathUtils.lerp(0.04, 0.36, condensationLevel);
    glassMat.normalScale.set(dropNormalScale, dropNormalScale);
    coasterDampBoost = Math.max(0, coasterDampBoost - dt * 0.045);
    dampRingMat.uniforms.uOpacity.value = Math.min(
      0.52,
      Math.max(0, (condensationLevel - 0.12) * 0.36) + coasterDampBoost * 0.32
    );
    updateCondensationInstances(dt, false);
    let wetDirty = false;
    let wetMatrixDirty = false;
    for (let i = 0; i < MAX_WET_PATCHES; i++) {
      const p = wetPatches[i];
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.duration) {
        p.active = false;
        wetAlphas[i] = 0;
        wetPatchMesh.setMatrixAt(i, _zeroMat);
        wetDirty = true;
        wetMatrixDirty = true;
        continue;
      }
      const prevR = p.radius;
      p.radius = THREE8.MathUtils.lerp(p.radius, p.targetRadius, Math.min(1, dt * 2.8));
      const fadeIn = Math.min(1, p.age / 0.45);
      const dryStart = p.duration * 0.42;
      const dryFrac = p.age > dryStart ? (p.age - dryStart) / (p.duration - dryStart) : 0;
      const fadeOut = Math.pow(Math.max(0, 1 - dryFrac), 1.35);
      wetAlphas[i] = p.intensity * fadeIn * fadeOut;
      wetDirty = true;
      const effR = p.radius * (1 - dryFrac * 0.14);
      if (Math.abs(p.radius - prevR) > 5e-4 || dryFrac > 0 || p.age < 0.1) {
        _wetPos.set(p.x, 48e-4 + i * 5e-5, p.z);
        _wetQuat.identity();
        _wetScale.set(effR * 2, 1, effR * 2);
        _wetMat.compose(_wetPos, _wetQuat, _wetScale);
        wetPatchMesh.setMatrixAt(i, _wetMat);
        wetMatrixDirty = true;
      }
    }
    if (wetDirty) wetAlphaAttr.needsUpdate = true;
    if (wetMatrixDirty) wetPatchMesh.instanceMatrix.needsUpdate = true;
    const rainbowRate = rainbowTarget > rainbowMix ? 2.4 : 3.8;
    rainbowMix = THREE8.MathUtils.lerp(rainbowMix, rainbowTarget, Math.min(1, dt * rainbowRate));
    if (Math.abs(rainbowTarget - rainbowMix) < 2e-3) {
      rainbowMix = rainbowTarget;
    }
    liquidRainbowUniforms.uRainbowMix.value = rainbowMix;
    liquidRainbowUniforms.uRainbowTime.value = timeSec;
    liquidSurfaceMat.uniforms.uRainbowMix.value = rainbowMix;
    const goldPulse = goldenGlow > 0.01 ? goldenGlow * (0.68 + 0.32 * Math.sin(timeSec * 7.5)) : 0;
    rimMat.color.copy(_baseRimColor);
    fizzMat.color.copy(_baseBubbleColor).lerp(_whiteColor, 0.78);
    if (rainbowMix > 5e-3) {
      sampleRainbowTint(timeSec * 0.16, _rainbowRimTint).lerp(_whiteColor, 0.28);
      sampleRainbowTint(timeSec * 0.16 + 0.28, _rainbowBubbleTint).lerp(_whiteColor, 0.42);
      sampleRainbowTint(timeSec * 0.16 + 0.56, _rainbowFoamTint).lerp(_whiteColor, 0.52);
      rimMat.color.lerp(_rainbowRimTint, rainbowMix * 0.72);
      fizzMat.color.lerp(_rainbowBubbleTint, rainbowMix * 0.62);
    }
    if (goldPulse > 1e-3) {
      rimMat.color.lerp(_goldColor, goldPulse * 0.85);
      fizzMat.color.lerp(_goldFoamColor, goldPulse * 0.55);
    }
    const bowlSpan = Math.max(0.4, bounds.height - bounds.bowlBaseY - 0.14);
    const localLiqY = bounds.bowlBaseY + bowlSpan * currentFillFrac;
    const wantedFizz = THREE8.MathUtils.clamp((currentFizzLevel - 0.03) / 0.85, 0, 1);
    shownFizz = wantedFizz > shownFizz ? Math.min(wantedFizz, shownFizz + dt * 2.2) : Math.max(wantedFizz, shownFizz - dt * 0.22);
    liquidSurfaceMat.uniforms.uFizz.value = shownFizz;
    if (targetRingMesh.visible) {
      targetRingMat.emissiveIntensity = targetLineState === "perfect" ? 1.05 + 0.35 * Math.sin(timeSec * 7) : targetLineState === "over" ? 0.95 + 0.35 * Math.sin(timeSec * 11) : 0.68 + 0.2 * Math.sin(timeSec * 3.5);
    }
    splashFizzBoost = Math.max(0, splashFizzBoost - dt * 0.85);
    liquidSurfaceMat.uniforms.uTime.value = timeSec;
    const localLiqH = bowlSpan * currentFillFrac;
    const fizzSpeedMul = (0.48 + activeDrink.fizziness * 0.85) * (1 + splashFizzBoost * 0.95 + currentFizzLevel * 2.1);
    fizzMat.size = 0.048 + currentFizzLevel * 0.022;
    fizzMat.opacity = 0.82 + Math.min(0.18, currentFizzLevel * 0.2);
    const fizzPosAttr = fizzGeo.getAttribute("position");
    for (let i = 0; i < activeFizzCount; i++) {
      const b = fizzBubbles[i];
      b.yFrac += b.speed * fizzSpeedMul * dt;
      if (b.yFrac > 1) {
        b.yFrac -= 1;
        b.angle = Math.random() * Math.PI * 2;
        b.radFrac = Math.sqrt(Math.random()) * 0.88;
      }
      let localY = bounds.bowlBaseY + 0.04 + b.yFrac * Math.max(0.15, localLiqH - 0.04);
      const maxR = Math.max(0.02, sampleInnerRadius(activeInnerProfile, localY) - 0.045);
      const r = b.radFrac * maxR;
      const wobble = Math.sin(timeSec * 4.5 + b.wobblePhase) * Math.min(0.022, maxR * 0.14);
      fizzPositions[i * 3] = Math.cos(b.angle) * r + wobble;
      fizzPositions[i * 3 + 2] = Math.sin(b.angle) * r;
      const top = localLiqY - 0.012 + water.heightAt(bounds.center.x + fizzPositions[i * 3], bounds.center.z + fizzPositions[i * 3 + 2]);
      localY = Math.min(localY, top);
      fizzPositions[i * 3 + 1] = localY;
      fizzSizes[i] = Math.min(1, 0.35 + b.yFrac * 4) * THREE8.MathUtils.smoothstep(top - localY, 0, 0.11);
    }
    fizzPosAttr.needsUpdate = true;
    fizzGeo.getAttribute("aGrow").needsUpdate = true;
    if (currentFizzLevel > 0.1) {
      const spawnRate = (ecoMode ? 14 : liteMode ? 24 : 38) * currentFizzLevel;
      fizzBubbleSpawnAccum += spawnRate * dt;
      const maxSpawnsThisStep = ecoMode ? 2 : 4;
      let spawned = 0;
      const liqDepth = Math.max(0.18, localLiqY - (bounds.bowlBaseY + 0.05));
      while (fizzBubbleSpawnAccum >= 1 && spawned < maxSpawnsThisStep) {
        fizzBubbleSpawnAccum -= 1;
        spawned++;
        const b = dropBubbles[dropBubbleCursor];
        dropBubbleCursor = (dropBubbleCursor + 1) % MAX_DROP_BUBBLES;
        const depthFrac = 0.08 + Math.random() * 0.84;
        const startY = Math.max(bounds.bowlBaseY + 0.05, localLiqY - liqDepth * depthFrac);
        const maxR = Math.max(0.04, sampleInnerRadius(activeInnerProfile, startY) - 0.05);
        const angle = Math.random() * Math.PI * 2;
        const rad = Math.sqrt(Math.random()) * maxR;
        b.active = true;
        b.x = Math.cos(angle) * rad;
        b.y = startY;
        b.z = Math.sin(angle) * rad;
        b.riseSpeed = (0.68 + Math.random() * 0.65) * (0.9 + currentFizzLevel * 0.6);
        b.age = 0;
        b.maxLife = Math.min(2, (localLiqY - startY) / Math.max(0.3, b.riseSpeed) + 0.18);
        b.size = 0.038 + Math.random() * 0.034;
        b.wobblePhase = Math.random() * Math.PI * 2;
        b.wobbleAmp = 8e-3 + Math.random() * 0.016;
        b.wobbleFreq = 6 + Math.random() * 4.5;
        b.popping = false;
        b.popAge = 0;
      }
      if (fizzBubbleSpawnAccum > 3) fizzBubbleSpawnAccum = 3;
    } else {
      fizzBubbleSpawnAccum = 0;
    }
    dropBubbleMat.uniforms.uColor.value.copy(fizzMat.color);
    const dropPosAttr = dropBubbleGeo.getAttribute("position");
    const dropSizeAttr = dropBubbleGeo.getAttribute("aSize");
    const dropAlphaAttr = dropBubbleGeo.getAttribute("aAlpha");
    let dropBubblesDirty = false;
    const POP_DURATION = 0.13;
    for (let i = 0; i < MAX_DROP_BUBBLES; i++) {
      const b = dropBubbles[i];
      if (!b.active) continue;
      dropBubblesDirty = true;
      const surfTopY = localLiqY - 8e-3 + water.heightAt(bounds.center.x + b.x, bounds.center.z + b.z);
      if (b.popping) {
        b.popAge += dt;
        if (b.popAge >= POP_DURATION) {
          b.active = false;
          b.popping = false;
          dropBubblePositions[i * 3 + 1] = -100;
          dropBubbleSizes[i] = 0;
          dropBubbleAlphas[i] = 0;
          continue;
        }
        const pt = b.popAge / POP_DURATION;
        dropBubblePositions[i * 3] = b.x;
        dropBubblePositions[i * 3 + 1] = surfTopY;
        dropBubblePositions[i * 3 + 2] = b.z;
        dropBubbleSizes[i] = b.size * 0.62 * (1 - pt);
        dropBubbleAlphas[i] = 0.96 * (1 - pt * pt);
        continue;
      }
      b.age += dt;
      b.y += b.riseSpeed * (1 + b.age * 0.35) * dt;
      if (b.y >= surfTopY || b.age >= b.maxLife) {
        b.popping = true;
        b.popAge = 0;
        b.y = surfTopY;
        const maxSurfR = Math.max(0.03, sampleInnerRadius(activeInnerProfile, localLiqY) - 0.045);
        const surfRad = Math.hypot(b.x, b.z);
        if (surfRad > maxSurfR) {
          const s = maxSurfR / surfRad;
          b.x *= s;
          b.z *= s;
        }
        dropBubblePositions[i * 3] = b.x;
        dropBubblePositions[i * 3 + 1] = surfTopY;
        dropBubblePositions[i * 3 + 2] = b.z;
        dropBubbleSizes[i] = b.size * 0.62;
        dropBubbleAlphas[i] = 0.96;
        continue;
      }
      const maxR = Math.max(0.03, sampleInnerRadius(activeInnerProfile, b.y) - 0.05);
      const wobbleX = Math.sin(timeSec * b.wobbleFreq + b.wobblePhase) * b.wobbleAmp;
      const wobbleZ = Math.cos(timeSec * b.wobbleFreq * 0.85 + b.wobblePhase) * b.wobbleAmp;
      let px = b.x + wobbleX;
      let pz = b.z + wobbleZ;
      const rad = Math.hypot(px, pz);
      if (rad > maxR) {
        const s = maxR / rad;
        px *= s;
        pz *= s;
      }
      const fadeIn = THREE8.MathUtils.smoothstep(b.age, 0, 0.06);
      dropBubblePositions[i * 3] = px;
      dropBubblePositions[i * 3 + 1] = b.y;
      dropBubblePositions[i * 3 + 2] = pz;
      dropBubbleSizes[i] = b.size * (0.62 + 0.38 * THREE8.MathUtils.smoothstep(surfTopY - b.y, 0, 0.14));
      dropBubbleAlphas[i] = 0.94 * fadeIn;
    }
    if (dropBubblesDirty) {
      dropPosAttr.needsUpdate = true;
      dropSizeAttr.needsUpdate = true;
      dropAlphaAttr.needsUpdate = true;
    }
    _steamWorkColor.copy(_steamDayColor).lerp(_baseFoamColor, 0.16);
    if (goldenHourAmount > 2e-3) {
      _steamWorkColor.lerp(_steamSunsetColor, goldenHourAmount * 0.78);
    }
    if (nightAmount > 2e-3) {
      _steamWorkColor.lerp(_neonLightColor, nightAmount * 0.42);
    }
    if (rainbowMix > 5e-3) {
      sampleRainbowTint(timeSec * 0.14 + 0.42, _steamRainbowTint).lerp(_whiteColor, 0.56);
      _steamWorkColor.lerp(_steamRainbowTint, rainbowMix * 0.36);
    }
    steamMat.uniforms.uColor.value.copy(_steamWorkColor);
    const steamBaseY = Math.min(bounds.height - 0.04, localLiqY + 0.06);
    const chillBoost = 1 + condensationLevel * 0.38;
    const steamPosAttr = steamGeo.getAttribute("position");
    const steamSizeAttr = steamGeo.getAttribute("aSize");
    const steamAlphaAttr = steamGeo.getAttribute("aAlpha");
    const steamRotAttr = steamGeo.getAttribute("aRot");
    for (let i = 0; i < activeSteamCount; i++) {
      const w = steamWisps[i];
      w.age += dt;
      if (w.age >= w.maxLife) {
        resetSteamWisp(w, false);
      }
      const t = THREE8.MathUtils.clamp(w.age / w.maxLife, 0, 1);
      const localY = steamBaseY + w.age * w.riseSpeed;
      const sampleY = Math.min(bounds.height, localY);
      const baseInnerR = Math.max(0.14, sampleInnerRadius(activeInnerProfile, sampleY) - 0.04);
      const aboveRim = Math.max(0, localY - bounds.height);
      const spreadR = baseInnerR * 0.74 * w.radFrac + aboveRim * 0.2 * w.radFrac;
      const swayX = Math.sin(timeSec * w.swayFreq + w.swayPhase) * w.swayAmp * (0.45 + t * 1.15);
      const swayZ = Math.cos(timeSec * w.swayFreq * 0.82 + w.swayPhase * 1.3) * w.swayAmp * (0.45 + t * 1.15);
      steamPositions[i * 3] = Math.cos(w.angle) * spreadR + swayX;
      steamPositions[i * 3 + 1] = localY;
      steamPositions[i * 3 + 2] = Math.sin(w.angle) * spreadR + swayZ;
      steamSizes[i] = THREE8.MathUtils.lerp(w.startSize, w.endSize, Math.pow(t, 0.78));
      const fadeIn = THREE8.MathUtils.smoothstep(t, 0, 0.22);
      const fadeOut = Math.pow(Math.max(0, 1 - t), 1.55);
      steamAlphas[i] = Math.min(0.32, w.maxAlpha * chillBoost * fadeIn * fadeOut);
      steamRots[i] = w.rot + w.age * w.rotSpeed;
    }
    steamPosAttr.needsUpdate = true;
    steamSizeAttr.needsUpdate = true;
    steamAlphaAttr.needsUpdate = true;
    steamRotAttr.needsUpdate = true;
    water.step(dt, bounds, surfaceRadius);
    glow.step(dt, nightAmount);
    dye.step(dt, timeSec, bounds.center, localLiqY, bounds.bowlBaseY);
    liveFizz.step(dt, shownFizz, {
      floorY: bounds.bowlBaseY + 0.025,
      surfaceY: localLiqY,
      innerRadius: bounds.getInnerRadiusAtY,
      wave: (x, z) => water.heightAt(bounds.center.x + x, bounds.center.z + z)
    });
    if (garnishVisible) {
      garnishAnimT = Math.min(1, garnishAnimT + dt * 2.3);
      const t = garnishAnimT;
      const easeOut = 1 - Math.pow(1 - t, 3);
      const bounce = t < 1 ? Math.sin(t * Math.PI * 2.5) * (1 - t) * 0.12 : 0;
      const dropY = (1 - easeOut) * 0.78 + Math.max(0, bounce);
      const scale = THREE8.MathUtils.lerp(0.35, 1, easeOut) + (t < 1 ? Math.sin(t * Math.PI) * 0.14 : 0);
      garnishRoot.position.set(garnishBasePos.x, garnishBasePos.y + dropY, garnishBasePos.z);
      garnishRoot.scale.setScalar(scale);
      if (activeGarnishType === "cherry") {
        garnishRoot.rotation.z = 0;
      } else {
        garnishRoot.rotation.z = Math.sin(timeSec * 2.6) * 0.038;
      }
    }
    if (goldenHourAmount > 2e-3) {
      sunbeamMat.uniforms.uTime.value = timeSec;
    }
    if (causticMesh.visible) {
      causticMat.uniforms.uTime.value = timeSec;
      causticMesh.position.set(
        bounds.center.x - THREE8.MathUtils.lerp(0.86, 0.92, goldenHourAmount),
        9e-3,
        bounds.center.z - THREE8.MathUtils.lerp(0.14, 0.34, goldenHourAmount)
      );
    }
    if (nightAmount > 2e-3) {
      skyMat.uniforms.uTime.value = timeSec;
      ledHaloMat.uniforms.uTime.value = timeSec;
      updateNeonLiquidColor(timeSec);
      const neonPulse = 0.95 + 0.05 * Math.sin(timeSec * 2.5);
      neonLiquidLight.color.copy(_neonLightColor);
      neonLiquidLight.intensity = (ecoMode ? 0.55 : 0.78) * nightAmount * neonPulse;
      neonLiquidLight.position.set(-1.15, Math.max(0.32, localLiqY * 0.52), 0.35);
      glassSpecularLight.intensity = (ecoMode ? 0.85 : 1.15) * nightAmount;
      meniscusRingMesh.visible = true;
      meniscusRingMat.emissive.copy(_neonLightColor).lerp(_whiteColor, 0.3);
      meniscusRingMat.emissiveIntensity = 1.05 * nightAmount * neonPulse;
      meniscusRingMat.opacity = THREE8.MathUtils.clamp(nightAmount * 0.72, 0, 0.65);
      if (rainbowMix > 0.02) {
        rimMat.emissive.copy(_neonLightColor);
      }
    } else {
      if (neonLiquidLight.intensity !== 0) {
        neonLiquidLight.intensity = 0;
      }
      if (glassSpecularLight.intensity !== 0) {
        glassSpecularLight.intensity = 0;
      }
      if (meniscusRingMesh.visible) {
        meniscusRingMesh.visible = false;
        meniscusRingMat.emissiveIntensity = 0;
        meniscusRingMat.opacity = 0;
      }
    }
  }
  const dayZenith = new THREE8.Color("#a6d8ff");
  const dayHorizon = new THREE8.Color("#fff9f0");
  const dayGround = new THREE8.Color("#fff9f0");
  const sunsetZenith = new THREE8.Color("#ff9e7d");
  const sunsetHorizon = new THREE8.Color("#ffd59e");
  const sunsetGround = new THREE8.Color("#ffd59e");
  const nightZenith = new THREE8.Color("#040712");
  const nightHorizon = new THREE8.Color("#0c1328");
  const nightGround = new THREE8.Color("#060812");
  const dayGlassColor = new THREE8.Color(16777215);
  const nightGlassColor = new THREE8.Color(16774632);
  const dayCondColor = new THREE8.Color("#eefaff");
  const sunsetCondColor = new THREE8.Color("#fff0d2");
  const nightCondColor = new THREE8.Color("#bceeff");
  const dayTableColor = new THREE8.Color("#ce8e2c");
  const nightTableColor = new THREE8.Color("#4c3e4c");
  const blackColor = new THREE8.Color("#000000");
  const sunsetCondEmissive = new THREE8.Color("#9e5a1e");
  const sunsetRimEmissive = new THREE8.Color("#965018");
  const _neonLightColor = new THREE8.Color("#48ebff");
  const _moodWorkA = new THREE8.Color();
  let goldenHourAmount = 0;
  let nightAmount = 0;
  function updateNeonLiquidColor(timeSec) {
    if (rainbowMix > 0.02) {
      sampleRainbowTint(timeSec * 0.16, _neonLightColor);
    } else {
      _neonLightColor.copy(liquidBodyMat.color);
      const maxCh = Math.max(0.02, _neonLightColor.r, _neonLightColor.g, _neonLightColor.b);
      _neonLightColor.setRGB(
        Math.pow(Math.max(1e-3, _neonLightColor.r / maxCh), 2),
        Math.pow(Math.max(1e-3, _neonLightColor.g / maxCh), 2),
        Math.pow(Math.max(1e-3, _neonLightColor.b / maxCh), 2)
      );
    }
  }
  const baseTableColor = dayTableColor.clone();
  function setTheme(wall, glow2, table) {
    dayZenith.set(wall);
    dayHorizon.set(glow2);
    dayGround.set(glow2);
    dayTableColor.copy(baseTableColor).multiply(new THREE8.Color(table));
    applyEnvironmentMood();
  }
  function applyEnvironmentMood() {
    const g = goldenHourAmount;
    const n = nightAmount;
    const zenith = skyMat.uniforms.uZenith.value;
    const horizon = skyMat.uniforms.uHorizon.value;
    const ground = skyMat.uniforms.uGround.value;
    zenith.lerpColors(dayZenith, sunsetZenith, g).lerp(nightZenith, n);
    horizon.lerpColors(dayHorizon, sunsetHorizon, g).lerp(nightHorizon, n);
    ground.lerpColors(dayGround, sunsetGround, g).lerp(nightGround, n);
    skyMat.uniforms.uSunGlow.value = g * (1 - n);
    skyMat.uniforms.uNightMix.value = n;
    glassCondensationUniforms.uGoldenMix.value = g;
    glassCondensationUniforms.uNightMix.value = n;
    const dayGoldenEnv = THREE8.MathUtils.lerp(0.68, 0.74, g);
    glassMat.envMapIntensity = THREE8.MathUtils.lerp(dayGoldenEnv, 0.55, n);
    const dayGoldenOpacity = THREE8.MathUtils.lerp(0.03, 0.04, g);
    glassMat.opacity = THREE8.MathUtils.lerp(dayGoldenOpacity, 0.12, n);
    glassMat.clearcoat = THREE8.MathUtils.lerp(1, 0.7, n);
    glassMat.color.lerpColors(dayGlassColor, nightGlassColor, n);
    tableMat.color.lerpColors(dayTableColor, nightTableColor, n);
    tableMat.envMapIntensity = THREE8.MathUtils.lerp(0.08, 0.45, n);
    const sunVis = g * (1 - n);
    const dayVis = (1 - g) * (1 - n);
    sunbeamMat.uniforms.uIntensity.value = sunVis;
    sunbeamGroup.visible = sunVis > 2e-3;
    const causticVis = sunVis + dayVis * 0.62;
    causticMat.uniforms.uIntensity.value = causticVis;
    causticMat.uniforms.uGoldenMix.value = g;
    causticMesh.visible = causticVis > 2e-3;
    if (causticMesh.visible) {
      causticMesh.position.set(
        bounds.center.x - THREE8.MathUtils.lerp(0.86, 0.92, g),
        9e-3,
        bounds.center.z - THREE8.MathUtils.lerp(0.14, 0.34, g)
      );
    }
    nightLightsGroup.visible = n > 2e-3;
    ledCordMat.transparent = n < 1;
    ledCordMat.opacity = THREE8.MathUtils.smoothstep(n, 0.12, 0.7);
    ledBulbMat.opacity = THREE8.MathUtils.clamp(n * 1.15, 0, 1);
    ledBulbMat.emissiveIntensity = 2 * n;
    ledHaloMat.uniforms.uIntensity.value = n * (ecoMode ? 0.95 : 0.45);
    liquidRainbowUniforms.uNightMix.value = n;
    liquidSurfaceMat.uniforms.uNightMix.value = n;
    dropBubbleMat.uniforms.uNightMix.value = n;
    liquidBodyMat.envMapIntensity = THREE8.MathUtils.lerp(0.12, 0.85, n);
    liquidBodyMat.specularIntensity = THREE8.MathUtils.lerp(0.08, 0.35, n);
    wetPatchMat.uniforms.uWarmth.value = g * (1 - n);
    updateNeonLiquidColor(0);
    condensationMat.color.lerpColors(dayCondColor, sunsetCondColor, g).lerp(nightCondColor, n);
    _moodWorkA.lerpColors(blackColor, sunsetCondEmissive, g).lerp(_neonLightColor, n * 0.65);
    condensationMat.emissive.copy(_moodWorkA);
    condensationMat.emissiveIntensity = Math.max(0.24 * g, 0.34 * n);
    condensationMat.opacity = THREE8.MathUtils.lerp(0.26, 0.34, Math.max(g, n));
    _moodWorkA.lerpColors(blackColor, sunsetRimEmissive, g).lerp(_neonLightColor, n * 0.8);
    rimMat.emissive.copy(_moodWorkA);
    rimMat.emissiveIntensity = Math.max(0.24 * g, 0.26 * n);
    if (n <= 2e-3) {
      neonLiquidLight.intensity = 0;
      glassSpecularLight.intensity = 0;
      meniscusRingMesh.visible = false;
      meniscusRingMat.emissiveIntensity = 0;
      meniscusRingMat.opacity = 0;
    } else {
      neonLiquidLight.color.copy(_neonLightColor);
      neonLiquidLight.intensity = (ecoMode ? 0.55 : 0.78) * n;
      glassSpecularLight.intensity = (ecoMode ? 0.85 : 1.15) * n;
      meniscusRingMesh.visible = true;
      meniscusRingMat.emissive.copy(_neonLightColor).lerp(_whiteColor, 0.3);
      meniscusRingMat.emissiveIntensity = 1.05 * n;
      meniscusRingMat.opacity = THREE8.MathUtils.clamp(n * 0.72, 0, 0.65);
    }
  }
  function setGoldenHourAmount(amount) {
    goldenHourAmount = THREE8.MathUtils.clamp(amount, 0, 1);
    applyEnvironmentMood();
  }
  function setNightModeAmount(amount) {
    nightAmount = THREE8.MathUtils.clamp(amount, 0, 1);
    applyEnvironmentMood();
  }
  function setLiteMode(nextLite, nextEco) {
    const liteChanged = liteMode !== nextLite;
    liteMode = nextLite;
    ecoMode = nextEco;
    liveFizz.setShare(ecoMode ? 0.45 : liteMode ? 0.7 : 1);
    activeFizzCount = ecoMode ? 28 : liteMode ? 44 : MAX_FIZZ;
    activeSteamCount = ecoMode ? 10 : liteMode ? 16 : MAX_STEAM;
    activeCondensationCount = ecoMode ? 36 : liteMode ? 56 : MAX_CONDENSATION;
    fizzGeo.setDrawRange(0, activeFizzCount);
    steamGeo.setDrawRange(0, activeSteamCount);
    condensationMesh.count = activeCondensationCount;
    updateCondensationInstances(0, true);
    applyEnvironmentMood();
    if (liteChanged) {
      garnishCitrusFleshMat.transmission = 0;
      garnishCitrusFleshMat.transparent = liteMode;
      garnishCitrusFleshMat.opacity = liteMode ? 0.92 : 1;
      garnishCitrusFleshMat.needsUpdate = true;
      if (glassMeshRef) {
        glassMeshRef.castShadow = false;
        glassMeshRef.receiveShadow = false;
      }
      if (rimMeshRef) {
        rimMeshRef.castShadow = false;
        rimMeshRef.receiveShadow = false;
      }
      if (liquidBodyMesh) {
        liquidBodyMesh.castShadow = false;
        liquidBodyMesh.receiveShadow = false;
      }
      if (liquidSurfaceMesh) {
        liquidSurfaceMesh.castShadow = false;
        liquidSurfaceMesh.receiveShadow = false;
      }
    }
  }
  rebuildGlass(initialGlass, initialShape, initialDrink);
  return {
    group,
    textures,
    tableColliderHandle,
    glassColliderHandles,
    getGlassBounds() {
      return bounds;
    },
    addDye(worldPos, hex) {
      dye.add(worldPos.x - bounds.center.x, worldPos.z - bounds.center.z, hex);
      dropColor.value.set(hex);
      glow.plop();
    },
    beginGlow(on) {
      glow.begin(on, bounds.bottomOuterR);
      glow.rainbowIn(rainbowTarget > 0);
    },
    rebuildGlass,
    setLiquidFillRatio,
    getLiquidFillRatio,
    setGoldenGlow,
    setRainbowInfusion,
    getRainbowInfusion,
    setFizzLevel,
    triggerFizzOverflow() {
      triggerFizzOverflow();
      coasterDampBoost = Math.min(1, coasterDampBoost + 0.85);
      const ringR = Math.max(bounds.bottomOuterR, bounds.topOuterR) + 0.36;
      for (let i = 0; i < 3; i++) {
        const a = Math.random() * Math.PI * 2;
        addTableWetPatch(
          bounds.center.x + Math.cos(a) * (ringR + Math.random() * 0.28),
          bounds.center.z + Math.sin(a) * (ringR + Math.random() * 0.28),
          0.22 + Math.random() * 0.14,
          0.44,
          14
        );
      }
    },
    setTargetFillLine,
    setReplayPose,
    triggerLiquidSplash,
    showGarnish,
    hideGarnish,
    setGarnishHiddenForReplay,
    isGarnishVisible,
    addCondensation,
    resetCondensation,
    getCondensationLevel,
    addTableWetPatch,
    clearTableWetPatches,
    setTheme,
    setGoldenHourAmount,
    setNightModeAmount,
    setLiteMode,
    setShowcaseHidden(hidden) {
      for (const child of glassRoot.children) {
        if (child === neonLiquidLight || child === glassSpecularLight) continue;
        child.visible = !hidden;
      }
      water.drops.visible = !hidden;
      wetPatchMesh.visible = !hidden;
    },
    step,
    dispose() {
      clearGlass();
      skyGeo.dispose();
      skyMat.dispose();
      sunbeamGeo.dispose();
      sunbeamMat.dispose();
      causticGeo.dispose();
      causticMat.dispose();
      causticShadowMat.dispose();
      for (const geo of ledCordGeos) geo.dispose();
      ledCordMat.dispose();
      ledBulbGeo.dispose();
      ledBulbMat.dispose();
      ledHaloGeo.dispose();
      ledHaloMat.dispose();
      tableGeo.dispose();
      tableMat.dispose();
      coasterMat.dispose();
      aoMat.dispose();
      dampRingMat.dispose();
      condensationGeo.dispose();
      condensationMat.dispose();
      wetPatchGeo.dispose();
      wetPatchMat.dispose();
      glassMat.dispose();
      rimMat.dispose();
      liquidBodyMat.dispose();
      liquidSurfaceMat.dispose();
      meniscusRingGeo.dispose();
      meniscusRingMat.dispose();
      targetRingGeo.dispose();
      targetRingMat.dispose();
      fizzGeo.dispose();
      fizzMat.dispose();
      dropBubbleGeo.dispose();
      dropBubbleMat.dispose();
      steamGeo.dispose();
      steamMat.dispose();
      water.dispose();
      liveFizz.dispose();
      for (const geo of garnishGeos) geo.dispose();
      for (const mat of garnishMats) mat.dispose();
      for (const tex of textures) tex.dispose();
    }
  };
}
function createDynamicLiquidGeometry(rings, segs) {
  const ringStride = segs + 1;
  const vertCount = 1 + rings * ringStride;
  const positions = new Float32Array(vertCount * 3);
  const normals = new Float32Array(vertCount * 3);
  const indices = [];
  for (let s = 0; s < segs; s++) {
    indices.push(0, 1 + s, 1 + s + 1);
  }
  for (let r = 0; r < rings - 1; r++) {
    const rowA = 1 + r * ringStride;
    const rowB = 1 + (r + 1) * ringStride;
    for (let s = 0; s < segs; s++) {
      const a0 = rowA + s;
      const a1 = rowA + s + 1;
      const b0 = rowB + s;
      const b1 = rowB + s + 1;
      indices.push(a0, b0, a1);
      indices.push(a1, b0, b1);
    }
  }
  const geo = new THREE8.BufferGeometry();
  geo.setAttribute("position", new THREE8.BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE8.BufferAttribute(normals, 3));
  geo.setIndex(indices);
  return geo;
}
function sampleRefractedLiquidRadius(innerProfile, outerProfile, localY, yMin, wallClearance) {
  const innerR = Math.max(0.01, sampleInnerRadius(innerProfile, localY) - wallClearance);
  if (outerProfile.length === 0) return innerR;
  const outerR = sampleInnerRadius(outerProfile, localY);
  const maxSafeR = Math.max(innerR, outerR - 0.015);
  const heightAboveBase = Math.max(0, localY - yMin);
  const baseBlend = THREE8.MathUtils.clamp(heightAboveBase / 0.055, 0, 1);
  const targetR = THREE8.MathUtils.lerp(innerR, maxSafeR, 0.78 * baseBlend);
  return Math.max(0.01, Math.min(maxSafeR, targetR));
}
function updateDynamicLiquidGeometry(geo, innerProfile, outerProfile, yMin, yMax, rings, segs, wallClearance) {
  const safeMax = Math.max(yMin + 0.04, yMax);
  const ys = [];
  const knots = [yMin];
  for (const pt of innerProfile) {
    if (pt.y > yMin + 5e-3 && pt.y < safeMax - 5e-3) {
      knots.push(pt.y);
    }
  }
  knots.push(safeMax);
  const extra = Math.max(0, rings - knots.length);
  const totalSpan = Math.max(1e-4, safeMax - yMin);
  let assigned = 0;
  for (let i = 0; i < knots.length - 1; i++) {
    const a = knots[i];
    const b = knots[i + 1];
    const isLast = i === knots.length - 2;
    const sub = isLast ? extra - assigned : Math.round((b - a) / totalSpan * extra);
    assigned += sub;
    const steps = sub + 1;
    for (let s = 0; s < steps; s++) {
      ys.push(a + (b - a) * s / steps);
    }
  }
  ys.push(safeMax);
  while (ys.length < rings) ys.push(safeMax);
  if (ys.length > rings) ys.length = rings;
  const rs = new Array(rings);
  for (let r = 0; r < rings; r++) {
    rs[r] = sampleRefractedLiquidRadius(innerProfile, outerProfile, ys[r], yMin, wallClearance);
  }
  const posAttr = geo.getAttribute("position");
  const normAttr = geo.getAttribute("normal");
  const posArr = posAttr.array;
  const normArr = normAttr.array;
  posArr[0] = 0;
  posArr[1] = yMin;
  posArr[2] = 0;
  normArr[0] = 0;
  normArr[1] = -1;
  normArr[2] = 0;
  const ringStride = segs + 1;
  for (let r = 0; r < rings; r++) {
    const y = ys[r];
    const rad = rs[r];
    const prevIdx = Math.max(0, r - 1);
    const nextIdx = Math.min(rings - 1, r + 1);
    const dy = ys[nextIdx] - ys[prevIdx];
    const dr = rs[nextIdx] - rs[prevIdx];
    const len = Math.hypot(dr, dy) || 1;
    const nr = dy / len;
    const ny = -dr / len;
    const baseVert = 1 + r * ringStride;
    for (let s = 0; s <= segs; s++) {
      const a = s / segs * Math.PI * 2;
      const ca3 = Math.cos(a);
      const sa = Math.sin(a);
      const v3 = (baseVert + s) * 3;
      posArr[v3] = ca3 * rad;
      posArr[v3 + 1] = y;
      posArr[v3 + 2] = sa * rad;
      normArr[v3] = ca3 * nr;
      normArr[v3 + 1] = ny;
      normArr[v3 + 2] = sa * nr;
    }
  }
  posAttr.needsUpdate = true;
  normAttr.needsUpdate = true;
  geo.computeBoundingSphere();
}

// src/iceCubes.ts
import * as THREE10 from "three";

// src/jelly.ts
import * as THREE9 from "three";
var W = 2 * Math.PI * 3.9;
var Wobble = class {
  constructor(mesh, half) {
    this.half = half;
    const m = mesh.matrix;
    mesh.updateMatrix = () => {
      m.compose(mesh.position, mesh.quaternion, mesh.scale);
      const h = 1 + this.e;
      const w = 1 / Math.sqrt(h);
      const el = m.elements;
      for (let c = 0; c < 12; c += 4) {
        const y = el[c + 1];
        el[c] = el[c] * w + y * this.x;
        el[c + 1] = y * h;
        el[c + 2] = el[c + 2] * w + y * this.z;
      }
      el[13] += this.held * Math.max(0, this.e) * this.half;
      mesh.matrixWorldNeedsUpdate = true;
    };
  }
  half;
  e = 0;
  ve = 0;
  x = 0;
  vx = 0;
  z = 0;
  vz = 0;
  lx = 0;
  ly = 0;
  lz = 0;
  held = 1;
  /** In the tray: pulled longer and longer, trembling, until it lets go */
  hold(dt, pull, time, id) {
    this.held = 1;
    const goal = 0.8 * pull * pull * (3 - 2 * pull) + pull * 0.035 * Math.sin(time * 34 + id * 2.1);
    this.e += (goal - this.e) * Math.min(1, dt * 16);
    this.ve = this.lx = this.ly = this.lz = 0;
    this.x = pull * 0.07 * Math.sin(time * 11 + id);
    this.z = pull * 0.05 * Math.cos(time * 9 + id * 1.7);
  }
  /** Free: every push the body feels sets it swinging */
  free(dt, vx, vy, vz, wet) {
    this.held = Math.max(0, this.held - dt * 9);
    this.ve -= THREE9.MathUtils.clamp(vy - this.ly, -3, 3) * 2.5;
    this.vx -= THREE9.MathUtils.clamp(vx - this.lx, -2, 2) * 2.2;
    this.vz -= THREE9.MathUtils.clamp(vz - this.lz, -2, 2) * 2.2;
    this.lx = vx;
    this.ly = vy;
    this.lz = vz;
    const calm = 2 * W * (0.1 + 0.05 * wet);
    const n = Math.max(1, Math.ceil(dt / 6e-3));
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      this.ve += (-W * W * this.e - calm * this.ve) * h;
      this.vx += (-W * W * 0.72 * this.x - calm * this.vx) * h;
      this.vz += (-W * W * 0.72 * this.z - calm * this.vz) * h;
      this.e = THREE9.MathUtils.clamp(this.e + this.ve * h, -0.44, 0.85);
      this.x = THREE9.MathUtils.clamp(this.x + this.vx * h, -0.42, 0.42);
      this.z = THREE9.MathUtils.clamp(this.z + this.vz * h, -0.42, 0.42);
    }
  }
  /** Bumped by another piece */
  bump(speed) {
    const k = Math.min(3, speed) * 2.6;
    this.ve -= k;
    this.vx += (Math.random() - 0.5) * k;
    this.vz += (Math.random() - 0.5) * k;
  }
};
function makeJellyMat(hex, night) {
  const mat = new THREE9.MeshPhysicalMaterial({ color: new THREE9.Color(hex), roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.1, specularIntensity: 0.25, envMapIntensity: 0.14, transparent: true });
  mat.customProgramCacheKey = () => "jelly-v2";
  mat.onBeforeCompile = (s) => {
    s.uniforms.uNightMix = night;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vJN; varying vec3 vJW; varying vec3 vJL;").replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvJL = position; vJN = normalize(mat3(modelMatrix) * objectNormal); vJW = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uNightMix; varying vec3 vJN; varying vec3 vJW; varying vec3 vJL;").replace("#include <color_fragment>", `#include <color_fragment>
        vec3 jCol = diffuseColor.rgb; float jTop = max(jCol.r, max(jCol.g, jCol.b)); vec3 jHue = jCol / max(0.05, jTop);
        vec3 jDeep = pow(jHue, vec3(2.3)); diffuseColor.rgb = jDeep * 0.55;`).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        vec3 jV = normalize(cameraPosition - vJW), jN = normalize(vJN); float jF = 1.0 - clamp(abs(dot(jN, jV)), 0.0, 1.0);
        // Light goes in at the top and glows out at the far lower side
        float jThrough = pow(clamp(dot(jN, normalize(vec3(-0.45, -0.55, 0.55))) * 0.5 + 0.5, 0.0, 1.0), 2.2);
        vec3 jLight = pow(jHue, vec3(1.25));
        // Thick in the middle, thin at the rim: you see further into a gummy than into candy
        diffuseColor.a = 0.80 + 0.16 * smoothstep(0.35, 0.0, jF);
        totalEmissiveRadiance += jDeep * 0.15 + jLight * (jThrough * 0.40 + smoothstep(0.35, 1.0, jF) * 0.55) * mix(1.0, 0.75, uNightMix);
        // A few tiny air bubbles set in the jelly
        vec3 jq = vJL * 15.0, jc = floor(jq); vec3 jh = fract(sin(vec3(dot(jc, vec3(12.9, 78.2, 37.7)), dot(jc, vec3(39.3, 11.1, 83.1)), dot(jc, vec3(73.1, 52.2, 9.7)))) * 43758.5);
        float jb = length(fract(jq) - 0.3 - 0.4 * jh) / (0.10 + 0.12 * jh.y); if (jh.x > 0.72) totalEmissiveRadiance += jLight * (smoothstep(1.0, 0.8, jb) * smoothstep(0.35, 0.8, jb) * 0.55 + smoothstep(0.35, 0.1, jb) * 0.18);
        vec3 jH = normalize(normalize(vec3(0.40, 0.84, 0.36)) + jV);
        totalEmissiveRadiance += vec3(1.0, 0.97, 0.95) * pow(max(dot(jN, jH), 0.0), 110.0) * 0.38;`);
  };
  return mat;
}

// src/iceCubes.ts
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import RAPIER3 from "@dimforge/rapier3d-compat";

// src/rng.ts
var SPECIAL_CUBE_RATES = {
  golden: 0.05,
  rainbow: 0.04
};
function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}
function mixSeed(seed, salt) {
  let h = (seed >>> 0 ^ Math.imul(salt >>> 0, 2654435761)) >>> 0;
  h ^= h >>> 16;
  h = Math.imul(h, 2246822507) >>> 0;
  h ^= h >>> 13;
  h = Math.imul(h, 3266489909) >>> 0;
  h ^= h >>> 16;
  return h >>> 0 || 1;
}
function createRandomSeed() {
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    if (buf[0] !== 0) return buf[0] >>> 0;
  }
  const mixed = mixSeed(Date.now() >>> 0, Math.floor(Math.random() * 4294967295) >>> 0);
  return mixed || 1;
}
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 >>> 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function rollSpecialCubes(seed, cubeCount, explicitGoldenIndices) {
  const rng = mulberry32(mixSeed(seed, 1367130551));
  const goldenIndices = [];
  let rainbowIndex = -1;
  if (explicitGoldenIndices && explicitGoldenIndices.length > 0) {
    for (const idx of explicitGoldenIndices) {
      if (idx >= 0 && idx < cubeCount && !goldenIndices.includes(idx)) {
        goldenIndices.push(idx);
      }
    }
  } else if (cubeCount >= 4) {
    const specialRoll = rng();
    if (specialRoll < SPECIAL_CUBE_RATES.golden) {
      goldenIndices.push(Math.floor(rng() * cubeCount));
    } else if (specialRoll < SPECIAL_CUBE_RATES.golden + SPECIAL_CUBE_RATES.rainbow) {
      rainbowIndex = Math.floor(rng() * cubeCount);
    }
  }
  let surpriseIndex = -1;
  let surpriseKind = "star";
  if (cubeCount >= 5 && rng() < 0.35) {
    const candidates = [];
    for (let i = 0; i < cubeCount; i++) {
      if (!goldenIndices.includes(i) && i !== rainbowIndex) {
        candidates.push(i);
      }
    }
    if (candidates.length > 0) {
      surpriseIndex = candidates[Math.floor(rng() * candidates.length)];
      const kinds = ["tiny_fruit", "star", "bonus_coin"];
      surpriseKind = kinds[Math.floor(rng() * kinds.length)];
    }
  }
  return {
    goldenIndices,
    rainbowIndex,
    surpriseIndex,
    surpriseKind
  };
}

// src/iceCubes.ts
function createColdMistTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const half = size * 0.5;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, "rgba(228, 248, 255, 1.0)");
    grad.addColorStop(0.38, "rgba(208, 242, 255, 0.74)");
    grad.addColorStop(0.72, "rgba(192, 234, 255, 0.28)");
    grad.addColorStop(1, "rgba(192, 234, 255, 0.0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE10.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
function createFrostCrystalTexture() {
  const size = 32;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const c = size * 0.5;
    const grad = ctx.createRadialGradient(c, c, 0, c, c, c * 0.85);
    grad.addColorStop(0, "rgba(255, 255, 255, 1.0)");
    grad.addColorStop(0.35, "rgba(218, 246, 255, 0.72)");
    grad.addColorStop(1, "rgba(200, 238, 255, 0.0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
    ctx.beginPath();
    ctx.moveTo(c, 2);
    ctx.lineTo(c + 2.4, c - 2.4);
    ctx.lineTo(size - 2, c);
    ctx.lineTo(c + 2.4, c + 2.4);
    ctx.lineTo(c, size - 2);
    ctx.lineTo(c - 2.4, c + 2.4);
    ctx.lineTo(2, c);
    ctx.lineTo(c - 2.4, c - 2.4);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE10.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
var cachedWaterIceMaps = null;
function getWaterIceMaps() {
  if (cachedWaterIceMaps) return cachedWaterIceMaps;
  const size = 256;
  const half = size * 0.5;
  let seed = 2067698117;
  const rand2 = () => {
    seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
    return seed / 4294967296;
  };
  const lobes = [
    { x: size * 0.41, y: size * 0.44, rx: size * 0.29, ry: size * 0.19, rot: -0.44, strength: 0.84 },
    { x: size * 0.62, y: size * 0.58, rx: size * 0.22, ry: size * 0.14, rot: 0.62, strength: 0.68 },
    { x: size * 0.36, y: size * 0.65, rx: size * 0.17, ry: size * 0.12, rot: -0.92, strength: 0.52 }
  ];
  const clouds = [];
  for (let i = 0; i < 24; i++) {
    const anchor = lobes[i % lobes.length];
    const angle = rand2() * Math.PI * 2;
    const dist2 = Math.pow(rand2(), 0.72) * size * 0.24;
    clouds.push({
      x: THREE10.MathUtils.clamp(anchor.x + Math.cos(angle) * dist2, 24, size - 24),
      y: THREE10.MathUtils.clamp(anchor.y + Math.sin(angle) * dist2, 24, size - 24),
      r: 12 + rand2() * 24,
      strength: 0.38 + rand2() * 0.56
    });
  }
  const streaks = [];
  for (let i = 0; i < 16; i++) {
    const anchor = lobes[i % 2];
    const angle = rand2() * Math.PI * 2;
    const r0 = 4 + rand2() * 22;
    const len = 24 + rand2() * 48;
    const x0 = THREE10.MathUtils.clamp(anchor.x + Math.cos(angle) * r0, 18, size - 18);
    const y0 = THREE10.MathUtils.clamp(anchor.y + Math.sin(angle) * r0, 18, size - 18);
    const x1 = THREE10.MathUtils.clamp(x0 + Math.cos(angle + (rand2() - 0.5) * 0.24) * len, 18, size - 18);
    const y1 = THREE10.MathUtils.clamp(y0 + Math.sin(angle + (rand2() - 0.5) * 0.24) * len, 18, size - 18);
    streaks.push({
      x0,
      y0,
      x1,
      y1,
      width: 1.2 + rand2() * 2.4,
      alpha: 0.22 + rand2() * 0.34
    });
  }
  const bubbles = [];
  for (let i = 0; i < 72; i++) {
    let bx;
    let by;
    if (i < 46) {
      const anchor = lobes[i % lobes.length];
      const angle = rand2() * Math.PI * 2;
      const dist2 = Math.pow(rand2(), 0.78) * size * 0.26;
      bx = THREE10.MathUtils.clamp(anchor.x + Math.cos(angle) * dist2, 18, size - 18);
      by = THREE10.MathUtils.clamp(anchor.y + Math.sin(angle) * dist2, 18, size - 18);
    } else {
      bx = 22 + rand2() * (size - 44);
      by = 22 + rand2() * (size - 44);
    }
    bubbles.push({
      x: bx,
      y: by,
      r: 0.9 + Math.pow(rand2(), 1.4) * 2.8,
      alpha: 0.44 + rand2() * 0.48
    });
  }
  const cracks = [];
  for (let i = 0; i < 11; i++) {
    const pts = [];
    const anchor = lobes[i % lobes.length];
    const startAngle = rand2() * Math.PI * 2;
    const startDist = rand2() * size * 0.16;
    let cx = THREE10.MathUtils.clamp(anchor.x + Math.cos(startAngle) * startDist, 24, size - 24);
    let cy = THREE10.MathUtils.clamp(anchor.y + Math.sin(startAngle) * startDist, 24, size - 24);
    let dir = rand2() * Math.PI * 2;
    pts.push({ x: cx, y: cy });
    const segs = 3 + Math.floor(rand2() * 4);
    for (let s = 0; s < segs; s++) {
      dir += (rand2() - 0.5) * 1.05;
      const step = 9 + rand2() * 17;
      cx = THREE10.MathUtils.clamp(cx + Math.cos(dir) * step, 18, size - 18);
      cy = THREE10.MathUtils.clamp(cy + Math.sin(dir) * step, 18, size - 18);
      pts.push({ x: cx, y: cy });
    }
    cracks.push({ pts, width: 0.85 + rand2() * 0.45, alpha: 0.46 + rand2() * 0.3 });
    if (i % 3 === 0 && pts.length >= 3) {
      const forkBase = pts[1];
      const forkDir = dir + (rand2() > 0.5 ? 0.85 : -0.85);
      const forkLen = 10 + rand2() * 14;
      cracks.push({
        pts: [
          { x: forkBase.x, y: forkBase.y },
          {
            x: THREE10.MathUtils.clamp(forkBase.x + Math.cos(forkDir) * forkLen, 18, size - 18),
            y: THREE10.MathUtils.clamp(forkBase.y + Math.sin(forkDir) * forkLen, 18, size - 18)
          }
        ],
        width: 0.8,
        alpha: 0.42
      });
    }
  }
  const fillEllipseLobe = (ctx, x, y, rx, ry, rot, innerStyle, midStyle, outerStyle) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(1, ry / Math.max(1, rx));
    const g = ctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
    g.addColorStop(0, innerStyle);
    g.addColorStop(0.54, midStyle);
    g.addColorStop(1, outerStyle);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  const aCanvas = document.createElement("canvas");
  aCanvas.width = size;
  aCanvas.height = size;
  const aCtx = aCanvas.getContext("2d");
  if (aCtx) {
    aCtx.fillStyle = "rgb(198, 198, 198)";
    aCtx.fillRect(0, 0, size, size);
    for (const l of lobes) {
      fillEllipseLobe(
        aCtx,
        l.x,
        l.y,
        l.rx,
        l.ry,
        l.rot,
        `rgba(255, 255, 255, ${(0.78 * l.strength).toFixed(3)})`,
        `rgba(244, 244, 244, ${(0.38 * l.strength).toFixed(3)})`,
        "rgba(198, 198, 198, 0.0)"
      );
    }
    for (const c of clouds) {
      const g = aCtx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r);
      g.addColorStop(0, `rgba(255, 255, 255, ${(0.28 * c.strength).toFixed(3)})`);
      g.addColorStop(0.58, `rgba(246, 246, 246, ${(0.12 * c.strength).toFixed(3)})`);
      g.addColorStop(1, "rgba(230, 230, 230, 0.0)");
      aCtx.fillStyle = g;
      aCtx.beginPath();
      aCtx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      aCtx.fill();
    }
    aCtx.lineCap = "round";
    for (const s of streaks) {
      const grad = aCtx.createLinearGradient(s.x0, s.y0, s.x1, s.y1);
      grad.addColorStop(0, `rgba(255, 255, 255, ${s.alpha.toFixed(3)})`);
      grad.addColorStop(0.65, `rgba(250, 250, 250, ${(s.alpha * 0.45).toFixed(3)})`);
      grad.addColorStop(1, "rgba(255, 255, 255, 0.0)");
      aCtx.strokeStyle = grad;
      aCtx.lineWidth = s.width;
      aCtx.beginPath();
      aCtx.moveTo(s.x0, s.y0);
      aCtx.lineTo(s.x1, s.y1);
      aCtx.stroke();
    }
    for (const b of bubbles) {
      const g = aCtx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      g.addColorStop(0, `rgba(255, 255, 255, ${b.alpha.toFixed(3)})`);
      g.addColorStop(0.7, `rgba(255, 255, 255, ${(b.alpha * 0.5).toFixed(3)})`);
      g.addColorStop(1, "rgba(255, 255, 255, 0.0)");
      aCtx.fillStyle = g;
      aCtx.beginPath();
      aCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      aCtx.fill();
    }
    aCtx.lineCap = "round";
    aCtx.lineJoin = "round";
    for (const crack of cracks) {
      aCtx.strokeStyle = `rgba(255, 255, 255, ${crack.alpha.toFixed(3)})`;
      aCtx.lineWidth = crack.width;
      aCtx.beginPath();
      aCtx.moveTo(crack.pts[0].x, crack.pts[0].y);
      for (let k = 1; k < crack.pts.length; k++) aCtx.lineTo(crack.pts[k].x, crack.pts[k].y);
      aCtx.stroke();
    }
  }
  const rCanvas = document.createElement("canvas");
  rCanvas.width = size;
  rCanvas.height = size;
  const rCtx = rCanvas.getContext("2d");
  if (rCtx) {
    rCtx.fillStyle = "rgb(10, 10, 10)";
    rCtx.fillRect(0, 0, size, size);
    for (const l of lobes) {
      fillEllipseLobe(
        rCtx,
        l.x,
        l.y,
        l.rx,
        l.ry,
        l.rot,
        `rgba(66, 66, 66, ${(0.76 * l.strength).toFixed(3)})`,
        `rgba(48, 48, 48, ${(0.42 * l.strength).toFixed(3)})`,
        "rgba(10, 10, 10, 0.0)"
      );
    }
    for (const c of clouds) {
      const v2 = Math.round(56 + c.strength * 22);
      const g = rCtx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r);
      g.addColorStop(0, `rgba(${v2}, ${v2}, ${v2}, ${(0.48 * c.strength).toFixed(3)})`);
      g.addColorStop(0.65, `rgba(${v2}, ${v2}, ${v2}, ${(0.2 * c.strength).toFixed(3)})`);
      g.addColorStop(1, `rgba(${v2}, ${v2}, ${v2}, 0.0)`);
      rCtx.fillStyle = g;
      rCtx.beginPath();
      rCtx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      rCtx.fill();
    }
    rCtx.lineCap = "round";
    for (const s of streaks) {
      const grad = rCtx.createLinearGradient(s.x0, s.y0, s.x1, s.y1);
      grad.addColorStop(0, `rgba(74, 74, 74, ${(s.alpha * 0.85).toFixed(3)})`);
      grad.addColorStop(0.65, `rgba(64, 64, 64, ${(s.alpha * 0.4).toFixed(3)})`);
      grad.addColorStop(1, "rgba(64, 64, 64, 0.0)");
      rCtx.strokeStyle = grad;
      rCtx.lineWidth = s.width * 1.1;
      rCtx.beginPath();
      rCtx.moveTo(s.x0, s.y0);
      rCtx.lineTo(s.x1, s.y1);
      rCtx.stroke();
    }
    for (let i = 0; i < 18; i++) {
      const wx = 20 + rand2() * (size - 40);
      const wy = 20 + rand2() * (size - 40);
      const wr = 11 + rand2() * 20;
      const g = rCtx.createRadialGradient(wx, wy, 0, wx, wy, wr);
      g.addColorStop(0, "rgba(8, 8, 8, 0.78)");
      g.addColorStop(0.62, "rgba(9, 9, 9, 0.36)");
      g.addColorStop(1, "rgba(10, 10, 10, 0.0)");
      rCtx.fillStyle = g;
      rCtx.beginPath();
      rCtx.arc(wx, wy, wr, 0, Math.PI * 2);
      rCtx.fill();
    }
    const edgeGloss = rCtx.createRadialGradient(half, half, size * 0.3, half, half, size * 0.52);
    edgeGloss.addColorStop(0, "rgba(10, 10, 10, 0.0)");
    edgeGloss.addColorStop(0.72, "rgba(9, 9, 9, 0.38)");
    edgeGloss.addColorStop(1, "rgba(8, 8, 8, 0.75)");
    rCtx.fillStyle = edgeGloss;
    rCtx.fillRect(0, 0, size, size);
    for (const b of bubbles) {
      const g = rCtx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 1.15);
      g.addColorStop(0, `rgba(84, 84, 84, ${(b.alpha * 0.85).toFixed(3)})`);
      g.addColorStop(1, "rgba(84, 84, 84, 0.0)");
      rCtx.fillStyle = g;
      rCtx.beginPath();
      rCtx.arc(b.x, b.y, b.r * 1.15, 0, Math.PI * 2);
      rCtx.fill();
    }
    rCtx.lineCap = "round";
    rCtx.lineJoin = "round";
    for (const crack of cracks) {
      rCtx.strokeStyle = `rgba(92, 92, 92, ${(crack.alpha * 0.9).toFixed(3)})`;
      rCtx.lineWidth = crack.width * 1.1;
      rCtx.beginPath();
      rCtx.moveTo(crack.pts[0].x, crack.pts[0].y);
      for (let k = 1; k < crack.pts.length; k++) rCtx.lineTo(crack.pts[k].x, crack.pts[k].y);
      rCtx.stroke();
    }
  }
  const alphaMap = new THREE10.CanvasTexture(aCanvas);
  alphaMap.wrapS = THREE10.RepeatWrapping;
  alphaMap.wrapT = THREE10.RepeatWrapping;
  alphaMap.needsUpdate = true;
  const roughnessMap = new THREE10.CanvasTexture(rCanvas);
  roughnessMap.wrapS = THREE10.RepeatWrapping;
  roughnessMap.wrapT = THREE10.RepeatWrapping;
  roughnessMap.needsUpdate = true;
  cachedWaterIceMaps = { alphaMap, roughnessMap };
  return cachedWaterIceMaps;
}
function createStarGeometry(radius, height) {
  const shape = new THREE10.Shape();
  const points = 5;
  const outerR = radius;
  const innerR = radius * 0.48;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = i * Math.PI / points - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const extrudeDepth = Math.max(0.08, height - 0.06);
  const geo = new THREE10.ExtrudeGeometry(shape, {
    depth: extrudeDepth,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.03
  });
  geo.center();
  geo.rotateX(Math.PI / 2);
  return geo;
}
function createHexPrismGeometry(radius, height) {
  const shape = new THREE10.Shape();
  const sides = 6;
  for (let i = 0; i < sides; i++) {
    const angle = i * Math.PI * 2 / sides;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const extrudeDepth = Math.max(0.08, height - 0.06);
  const geo = new THREE10.ExtrudeGeometry(shape, {
    depth: extrudeDepth,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.028,
    bevelThickness: 0.03
  });
  geo.center();
  geo.rotateX(Math.PI / 2);
  return geo;
}
function createDiamondGeometry(radius, height) {
  const r = radius;
  const hTop = height * 0.44;
  const hMid = height * 0.12;
  const hBot = -height * 0.52;
  const rCrown = r * 0.56;
  const profile = [
    new THREE10.Vector2(1e-3, hBot),
    new THREE10.Vector2(r, hMid),
    new THREE10.Vector2(rCrown, hTop),
    new THREE10.Vector2(1e-3, hTop)
  ];
  const geo = new THREE10.LatheGeometry(profile, 8);
  const nonIndexed = geo.toNonIndexed();
  geo.dispose();
  nonIndexed.computeVertexNormals();
  return nonIndexed;
}
function createHeartGeometry(size, height) {
  const s = size * 0.52;
  const shape = new THREE10.Shape();
  shape.moveTo(0, -s * 0.92);
  shape.bezierCurveTo(s * 0.15, -s * 0.82, s * 1.02, -s * 0.2, s * 0.96, s * 0.36);
  shape.bezierCurveTo(s * 0.92, s * 0.84, s * 0.36, s * 0.98, 0, s * 0.52);
  shape.bezierCurveTo(-s * 0.36, s * 0.98, -s * 0.92, s * 0.84, -s * 0.96, s * 0.36);
  shape.bezierCurveTo(-s * 1.02, -s * 0.2, -s * 0.15, -s * 0.82, 0, -s * 0.92);
  shape.closePath();
  const extrudeDepth = Math.max(0.07, height - 0.06);
  const geo = new THREE10.ExtrudeGeometry(shape, {
    depth: extrudeDepth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.026,
    bevelThickness: 0.03
  });
  geo.center();
  geo.rotateX(-Math.PI / 2);
  return geo;
}
function createHoneycombGeometry(radius, height) {
  const shape = new THREE10.Shape();
  for (let i = 0; i < 6; i++) {
    const angle = i * Math.PI * 2 / 6 + Math.PI / 6;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const extrudeDepth = Math.max(0.07, height - 0.05);
  const geo = new THREE10.ExtrudeGeometry(shape, {
    depth: extrudeDepth,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.024,
    bevelThickness: 0.025
  });
  geo.center();
  geo.rotateX(Math.PI / 2);
  return geo;
}
function mergeSimpleGeometries(geos) {
  const nonIndexed = geos.map((g) => g.index ? g.toNonIndexed() : g);
  let totalVerts = 0;
  for (const g of nonIndexed) {
    totalVerts += g.getAttribute("position").count;
  }
  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  let offset = 0;
  for (const g of nonIndexed) {
    if (!g.getAttribute("normal")) g.computeVertexNormals();
    const pos = g.getAttribute("position");
    const norm = g.getAttribute("normal");
    for (let i = 0; i < pos.count; i++) {
      const i3 = (offset + i) * 3;
      positions[i3] = pos.getX(i);
      positions[i3 + 1] = pos.getY(i);
      positions[i3 + 2] = pos.getZ(i);
      normals[i3] = norm.getX(i);
      normals[i3 + 1] = norm.getY(i);
      normals[i3 + 2] = norm.getZ(i);
    }
    offset += pos.count;
    if (g !== geos[nonIndexed.indexOf(g)]) g.dispose();
  }
  for (const g of geos) g.dispose();
  const merged = new THREE10.BufferGeometry();
  merged.setAttribute("position", new THREE10.BufferAttribute(positions, 3));
  merged.setAttribute("normal", new THREE10.BufferAttribute(normals, 3));
  return merged;
}
function createHalfLimeGeometries(radius, height) {
  const yCenterShift = -radius * 0.44;
  const makeHalfDisc = (r, depth, bevel) => {
    const shape = new THREE10.Shape();
    shape.absarc(0, 0, r, 0, Math.PI, false);
    shape.lineTo(r, 0);
    shape.closePath();
    const extrudeDepth = Math.max(0.035, depth - bevel * 2);
    const geo = new THREE10.ExtrudeGeometry(shape, {
      depth: extrudeDepth,
      bevelEnabled: bevel > 0,
      bevelSegments: 2,
      steps: 1,
      bevelSize: bevel,
      bevelThickness: bevel,
      curveSegments: 24
    });
    geo.translate(0, yCenterShift, -extrudeDepth * 0.5);
    geo.rotateX(-Math.PI / 2);
    return geo;
  };
  const rindGeo = makeHalfDisc(radius, height, 9e-3);
  const pithGeo = makeHalfDisc(radius * 0.9, height * 1.03, 5e-3);
  const segCount = 5;
  const margin = 0.075;
  const totalSpan = Math.PI - margin * 2;
  const gap = 0.068;
  const segSpan = (totalSpan - gap * (segCount - 1)) / segCount;
  const innerR = radius * 0.14;
  const outerR = radius * 0.81;
  const segShapes = [];
  for (let i = 0; i < segCount; i++) {
    const a0 = margin + i * (segSpan + gap);
    const a1 = a0 + segSpan;
    const s = new THREE10.Shape();
    s.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    s.lineTo(Math.cos(a0) * outerR, Math.sin(a0) * outerR);
    const arcSteps = 6;
    for (let k = 1; k <= arcSteps; k++) {
      const a = a0 + (a1 - a0) * (k / arcSteps);
      s.lineTo(Math.cos(a) * outerR, Math.sin(a) * outerR);
    }
    s.lineTo(Math.cos(a1) * innerR, Math.sin(a1) * innerR);
    s.closePath();
    segShapes.push(s);
  }
  const fleshDepth = Math.max(0.04, height * 1.08);
  const fleshGeo = new THREE10.ExtrudeGeometry(segShapes, {
    depth: fleshDepth,
    bevelEnabled: true,
    bevelSegments: 1,
    steps: 1,
    bevelSize: 4e-3,
    bevelThickness: 4e-3
  });
  fleshGeo.translate(0, yCenterShift, -fleshDepth * 0.5);
  fleshGeo.rotateX(-Math.PI / 2);
  return { rindGeo, pithGeo, fleshGeo };
}
function createStrawberryGeometries(sx, sy, sz) {
  const len = sz * 0.96;
  const maxR = sx * 0.48;
  const ySquash = Math.min(0.86, Math.max(0.68, sy / Math.max(0.2, sx)));
  const profilePoints = [];
  const steps = 18;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = -len * 0.5 + t * len * 0.96;
    let rFrac;
    if (t < 0.04) {
      rFrac = 2e-3 + t / 0.04 * 0.16;
    } else if (t > 0.94) {
      rFrac = THREE10.MathUtils.lerp(0.68, 2e-3, (t - 0.94) / 0.06);
    } else {
      rFrac = Math.pow(Math.sin(Math.pow(t, 0.74) * Math.PI * 0.92), 0.72);
    }
    profilePoints.push(new THREE10.Vector2(Math.max(1e-3, maxR * rFrac), y));
  }
  const bodyGeo = new THREE10.LatheGeometry(profilePoints, 20);
  bodyGeo.scale(1, 1, ySquash);
  bodyGeo.rotateX(-Math.PI / 2);
  bodyGeo.computeVertexNormals();
  const seedParts = [];
  const rings = [
    { t: 0.28, count: 6, phase: 0.2 },
    { t: 0.52, count: 8, phase: 0.5 },
    { t: 0.74, count: 8, phase: 0.15 }
  ];
  for (const ring of rings) {
    const yLocal = -len * 0.5 + ring.t * len * 0.96;
    const rFrac = Math.pow(Math.sin(Math.pow(ring.t, 0.74) * Math.PI * 0.92), 0.72);
    const rSurf = maxR * rFrac * 0.985;
    for (let k = 0; k < ring.count; k++) {
      const a = k / ring.count * Math.PI * 2 + ring.phase;
      const dot = new THREE10.SphereGeometry(0.015, 6, 5);
      dot.scale(0.85, 1.25, 0.75);
      const px = Math.cos(a) * rSurf;
      const py = Math.sin(a) * rSurf * ySquash;
      const pz = -yLocal;
      dot.translate(px, py, pz);
      seedParts.push(dot);
    }
  }
  const seedsGeo = mergeSimpleGeometries(seedParts);
  const calyxShape = new THREE10.Shape();
  const leaves = 5;
  const leafOuter = maxR * 0.72;
  const leafInner = maxR * 0.26;
  for (let i = 0; i < leaves * 2; i++) {
    const r = i % 2 === 0 ? leafOuter : leafInner;
    const a = i * Math.PI / leaves - Math.PI / 2;
    const lx = Math.cos(a) * r;
    const ly = Math.sin(a) * r * ySquash;
    if (i === 0) calyxShape.moveTo(lx, ly);
    else calyxShape.lineTo(lx, ly);
  }
  calyxShape.closePath();
  const calyxCap = new THREE10.ExtrudeGeometry(calyxShape, {
    depth: 0.022,
    bevelEnabled: true,
    bevelSegments: 1,
    steps: 1,
    bevelSize: 8e-3,
    bevelThickness: 8e-3
  });
  calyxCap.translate(0, 0, -len * 0.46);
  const stemGeo = new THREE10.CylinderGeometry(0.018, 0.024, 0.075, 7);
  stemGeo.rotateX(Math.PI / 2);
  stemGeo.translate(0, 6e-3, -len * 0.49);
  const calyxGeo = mergeSimpleGeometries([calyxCap, stemGeo]);
  return { bodyGeo, seedsGeo, calyxGeo };
}
function createWatermelonGeometries(radius, height) {
  const halfAngle = 0.56;
  const wedgeR = radius * 1.72;
  const yCenterShift = -wedgeR * 0.52;
  const makeWedge = (r, depth, bevel) => {
    const s = new THREE10.Shape();
    s.moveTo(0, 0);
    const a0 = Math.PI / 2 - halfAngle;
    const a1 = Math.PI / 2 + halfAngle;
    const arcSteps = 16;
    for (let i = 0; i <= arcSteps; i++) {
      const a = a0 + (a1 - a0) * (i / arcSteps);
      s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    s.closePath();
    const extrudeDepth = Math.max(0.035, depth - bevel * 2);
    const geo = new THREE10.ExtrudeGeometry(s, {
      depth: extrudeDepth,
      bevelEnabled: bevel > 0,
      bevelSegments: 2,
      steps: 1,
      bevelSize: bevel,
      bevelThickness: bevel
    });
    geo.translate(0, yCenterShift, -extrudeDepth * 0.5);
    geo.rotateX(-Math.PI / 2);
    return geo;
  };
  const rindGeo = makeWedge(wedgeR, height, 0.01);
  const pithGeo = makeWedge(wedgeR * 0.9, height * 1.03, 5e-3);
  const fleshGeo = makeWedge(wedgeR * 0.83, height * 1.07, 5e-3);
  const seedShapes = [];
  const seedSpecs = [
    { rFrac: 0.62, angFrac: -0.52 },
    { rFrac: 0.64, angFrac: 0 },
    { rFrac: 0.62, angFrac: 0.52 },
    { rFrac: 0.42, angFrac: -0.32 },
    { rFrac: 0.42, angFrac: 0.32 }
  ];
  for (const spec of seedSpecs) {
    const a = Math.PI / 2 + spec.angFrac * halfAngle;
    const dist2 = wedgeR * spec.rFrac;
    const cx = Math.cos(a) * dist2;
    const cy = Math.sin(a) * dist2;
    const sr = radius * 0.068;
    const seed = new THREE10.Shape();
    seed.absellipse(cx, cy, sr * 0.72, sr * 1.25, 0, Math.PI * 2, false, a - Math.PI / 2);
    seedShapes.push(seed);
  }
  const seedDepth = Math.max(0.04, height * 1.12);
  const seedsGeo = new THREE10.ExtrudeGeometry(seedShapes, {
    depth: seedDepth,
    bevelEnabled: false,
    steps: 1,
    curveSegments: 8
  });
  seedsGeo.translate(0, yCenterShift, -seedDepth * 0.5);
  seedsGeo.rotateX(-Math.PI / 2);
  return { rindGeo, pithGeo, fleshGeo, seedsGeo };
}
function createStarfruitGeometries(radius, height) {
  const makeStarfruitShape = (r) => {
    const shape = new THREE10.Shape();
    const samples = 50;
    for (let i = 0; i < samples; i++) {
      const theta = i / samples * Math.PI * 2;
      const lobe = Math.cos(5 * (theta - Math.PI / 2));
      const rad = r * (0.74 + 0.27 * lobe + 0.03 * Math.cos(10 * (theta - Math.PI / 2)));
      const x = Math.cos(theta) * rad;
      const y = Math.sin(theta) * rad;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    return shape;
  };
  const makeLayer = (r, depth, bevel) => {
    const extrudeDepth = Math.max(0.035, depth - bevel * 2);
    const geo = new THREE10.ExtrudeGeometry(makeStarfruitShape(r), {
      depth: extrudeDepth,
      bevelEnabled: bevel > 0,
      bevelSegments: 2,
      steps: 1,
      bevelSize: bevel,
      bevelThickness: bevel
    });
    geo.translate(0, 0, -extrudeDepth * 0.5);
    geo.rotateX(-Math.PI / 2);
    return geo;
  };
  const rindGeo = makeLayer(radius, height, 0.01);
  const fleshGeo = makeLayer(radius * 0.87, height * 1.06, 5e-3);
  const seedShapes = [];
  for (let i = 0; i < 5; i++) {
    const theta = Math.PI / 2 + i * Math.PI * 2 / 5;
    const dist2 = radius * 0.27;
    const cx = Math.cos(theta) * dist2;
    const cy = Math.sin(theta) * dist2;
    const sr = radius * 0.062;
    const s = new THREE10.Shape();
    s.absellipse(cx, cy, sr * 0.65, sr * 1.2, 0, Math.PI * 2, false, theta - Math.PI / 2);
    seedShapes.push(s);
  }
  const seedDepth = Math.max(0.04, height * 1.11);
  const seedsGeo = new THREE10.ExtrudeGeometry(seedShapes, {
    depth: seedDepth,
    bevelEnabled: false,
    steps: 1,
    curveSegments: 8
  });
  seedsGeo.translate(0, 0, -seedDepth * 0.5);
  seedsGeo.rotateX(-Math.PI / 2);
  return { rindGeo, fleshGeo, seedsGeo };
}
var PALE_ICE = new THREE10.Color("#e4f6ff");
function roundSparkle(mat) {
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_particle_fragment>",
      "float sparkR = length(gl_PointCoord - 0.5); diffuseColor.a *= smoothstep(0.5, 0.18, sparkR);"
    );
  };
}
var IceCubeSystem = class {
  group;
  cubes = [];
  colliderToCube = /* @__PURE__ */ new Map();
  level;
  seed;
  thresholdRng;
  geometries = [];
  materials = [];
  goldenMat;
  rainbowMat;
  rainbowUniforms;
  surpriseShellMat;
  surpriseFruitMat;
  surpriseStarMat;
  surpriseCoinMat;
  world;
  liteMode;
  nightModeAmount = 0;
  _nightIceGlow = new THREE10.Color("#28eeff");
  nightIceUniforms = {
    uNightMix: { value: 0 },
    uNightGlowColor: { value: new THREE10.Color("#28eeff") }
  };
  waterIceUniforms = {
    uLiquidSurfaceY: { value: -10 },
    uGlassCenterXZ: { value: new THREE10.Vector2(0, 0) },
    uGlassRadiusSq: { value: 1 },
    uDrinkColor: { value: new THREE10.Color("#e02868") }
  };
  waterIceMats = [];
  iceMats = [];
  fruitMats = [];
  accentMats = [];
  physicsDetached = false;
  activeReveals = [];
  stackedFloaters = [];
  // Pooled frost / ice-crystal particles (zero runtime allocation)
  particles = [];
  maxParticles = 84;
  particleGeo;
  particlePositions;
  particleSizes;
  particleAlphas;
  frostTexture;
  particlePoints;
  particleCursor = 0;
  // Pooled subtle cold mist puff particles (zero runtime allocation)
  mistParticles = [];
  maxMistParticles = 48;
  mistGeo;
  mistPositions;
  mistSizes;
  mistAlphas;
  mistTexture;
  mistPoints;
  mistCursor = 0;
  // Pooled golden sparkle particles for Golden Mode & Frozen Surprise celebrations
  goldenParticles = [];
  maxGoldenParticles = 72;
  goldenParticleGeo;
  goldenParticlePositions;
  goldenParticlePoints;
  goldenParticleCursor = 0;
  // Pooled rainbow prism sparkle particles for Rainbow Ice pops & splashes
  rainbowParticles = [];
  maxRainbowParticles = 64;
  rainbowParticleGeo;
  rainbowParticlePositions;
  rainbowParticleColors;
  rainbowParticlePoints;
  rainbowParticleCursor = 0;
  // Pooled instanced ice shards for hard-impact cracking & shattering (1 draw call)
  shards = [];
  maxShards = 30;
  shardGeo;
  shardMat;
  shardMesh;
  shardCursor = 0;
  _shardZeroMat = new THREE10.Matrix4().makeScale(0, 0, 0);
  _shardMat4 = new THREE10.Matrix4();
  _shardPos = new THREE10.Vector3();
  _shardQuat = new THREE10.Quaternion();
  _shardScale = new THREE10.Vector3();
  _shardColor = new THREE10.Color();
  // Scratch vectors
  _wiggle = new THREE10.Vector3();
  _launchVel = new THREE10.Vector3();
  _toGlass = new THREE10.Vector3();
  _splashPos = new THREE10.Vector3();
  _trailPos = new THREE10.Vector3();
  _trailVel = new THREE10.Vector3();
  _spawnPos = new THREE10.Vector3();
  _revealPos = new THREE10.Vector3();
  constructor(world, level, traySeed, liteMode = false) {
    this.world = world;
    this.liteMode = liteMode;
    this.level = level;
    this.seed = traySeed !== void 0 ? traySeed >>> 0 || 1 : createRandomSeed();
    this.thresholdRng = mulberry32(mixSeed(this.seed, 739982445));
    this.group = new THREE10.Group();
    const [sx, sy, sz] = level.ice.size;
    const palette = level.ice.palette && level.ice.palette.length > 0 ? level.ice.palette : [level.ice.tint];
    const specialRoll = rollSpecialCubes(this.seed, level.ice.count, level.ice.goldenIndices);
    const goldenSet = new Set(level.fx ? [] : specialRoll.goldenIndices);
    const surpriseIndex = level.fx ? -1 : specialRoll.surpriseIndex;
    const surpriseKindPick = specialRoll.surpriseKind;
    const rainbowIndex = level.rainbowAt ?? (level.fx ? -1 : specialRoll.rainbowIndex);
    const isWaterIceTint = (hex) => {
      const col = new THREE10.Color(hex);
      const hsl = { h: 0, s: 0, l: 0 };
      col.getHSL(hsl);
      return hsl.s < 0.16 || hsl.l > 0.82;
    };
    const boostIceColor = (hex, isCrystalIce) => {
      const col = new THREE10.Color(hex);
      const hsl = { h: 0, s: 0, l: 0 };
      col.getHSL(hsl);
      if (isCrystalIce && (hsl.s < 0.16 || hsl.l > 0.82)) {
        return col.clone().lerp(new THREE10.Color("#e8f8ff"), 0.45);
      }
      let anchorHex = "#00c8ff";
      let targetL = 0.44;
      if (hsl.h >= 0.88 || hsl.h < 0.04) {
        anchorHex = "#ff1e70";
        targetL = 0.46;
      } else if (hsl.h < 0.115) {
        anchorHex = "#ff6a00";
        targetL = 0.45;
      } else if (hsl.h < 0.21) {
        anchorHex = "#ffd400";
        targetL = 0.46;
      } else if (hsl.h < 0.45) {
        anchorHex = "#16e060";
        targetL = 0.43;
      } else if (hsl.h < 0.63) {
        anchorHex = "#00c8ff";
        targetL = 0.44;
      } else {
        anchorHex = "#8440ff";
        targetL = 0.48;
      }
      const lifted = new THREE10.Color().setHSL(hsl.h, 1, targetL);
      const anchor = new THREE10.Color(anchorHex);
      return lifted.lerp(anchor, 0.78);
    };
    const applyWaterIceFresnelShader = (mat) => {
      mat.customProgramCacheKey = () => "water-ice-fresnel-v3";
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uNightMix = this.nightIceUniforms.uNightMix;
        shader.uniforms.uLiquidSurfaceY = this.waterIceUniforms.uLiquidSurfaceY;
        shader.uniforms.uGlassCenterXZ = this.waterIceUniforms.uGlassCenterXZ;
        shader.uniforms.uGlassRadiusSq = this.waterIceUniforms.uGlassRadiusSq;
        shader.uniforms.uDrinkColor = this.waterIceUniforms.uDrinkColor;
        shader.vertexShader = shader.vertexShader.replace(
          "#include <common>",
          `#include <common>
            varying vec3 vWaterWorldPos;
            varying vec3 vWaterWorldNormal;`
        ).replace(
          "#include <worldpos_vertex>",
          `#include <worldpos_vertex>
            vWaterWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
            vWaterWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
        );
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <common>",
          `#include <common>
            uniform float uNightMix;
            uniform float uLiquidSurfaceY;
            uniform vec2 uGlassCenterXZ;
            uniform float uGlassRadiusSq;
            uniform vec3 uDrinkColor;
            varying vec3 vWaterWorldPos;
            varying vec3 vWaterWorldNormal;`
        ).replace(
          "#include <color_fragment>",
          `#include <color_fragment>
            float wFrostSample = 0.22;
            #ifdef USE_ROUGHNESSMAP
              wFrostSample = texture2D(roughnessMap, vRoughnessMapUv).g;
            #endif
            float wFrostMask = smoothstep(0.08, 0.30, wFrostSample);
            // Lift asymmetrical frost veins, streaks, micro-bubbles & hairline cracks toward crisp frosty white
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.96, 0.99, 1.0), wFrostMask * 0.36);

            // Smooth waterline blend: submerged faces absorb the drink tint without stark cyan or dark seams,
            // while exposed upper faces stay crisp wet icy white.
            vec2 wGlassDelta = vWaterWorldPos.xz - uGlassCenterXZ;
            float wInGlass = 1.0 - smoothstep(uGlassRadiusSq * 0.80, uGlassRadiusSq * 1.06, dot(wGlassDelta, wGlassDelta));
            float wBelowSurf = uLiquidSurfaceY - vWaterWorldPos.y;
            float wSubmerged = wInGlass * smoothstep(-0.06, 0.28, wBelowSurf);
            float wExposedTop = wInGlass * smoothstep(-0.02, 0.12, -wBelowSurf) * (1.0 - smoothstep(0.22, 0.54, -wBelowSurf));
            vec3 wSubmergedTint = mix(vec3(0.92, 0.95, 0.98), uDrinkColor, 0.58);
            diffuseColor.rgb = mix(diffuseColor.rgb, wSubmergedTint, wSubmerged * 0.50);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.96, 0.99, 1.0), wExposedTop * 0.24);`
        ).replace(
          "#include <emissivemap_fragment>",
          `#include <emissivemap_fragment>
            vec3 wViewDir = normalize(vViewPosition);
            float wNdotV = clamp(abs(dot(normal, wViewDir)), 0.0, 1.0);
            // Tighter wet bevel/rim Fresnel so rounded edges glisten crisply instead of milky washout
            float wFresnel = pow(1.0 - wNdotV, 3.35);
            float wSharpRim = pow(1.0 - wNdotV, 5.5);
            float wDayMask = 1.0 - clamp(uNightMix, 0.0, 1.0);
            float wRimScale = 1.0 + wExposedTop * 0.28 - wSubmerged * 0.34;
            float wWetPatch = 1.0 - wFrostMask * 0.52;

            // Crisp wet key-light & overhead studio specular glint on top faces and rounded bevels
            // (ensures cubes seated flat in the mint tray also catch a sharp wet top highlight)
            vec3 wWorldN = normalize(vWaterWorldNormal);
            vec3 wWorldV = normalize(cameraPosition - vWaterWorldPos);
            vec3 wKeyHalf = normalize(normalize(vec3(0.40, 0.84, 0.36)) + wWorldV);
            vec3 wTopHalf = normalize(normalize(vec3(-0.18, 0.94, 0.28)) + wWorldV);
            float wKeyGlint = pow(max(dot(wWorldN, wKeyHalf), 0.0), 48.0) * 0.58;
            float wTopSheen = pow(max(dot(wWorldN, wTopHalf), 0.0), 22.0) * smoothstep(0.45, 0.95, wWorldN.y) * 0.28;
            float wWetGlint = (wKeyGlint + wTopSheen) * wWetPatch * (1.0 - wSubmerged * 0.65);

            // Blend edge glow smoothly with drink color below waterline so submerged faces never turn starkly teal
            vec3 wDayRimCol = mix(vec3(0.96, 0.99, 1.0), mix(vec3(0.94, 0.96, 1.0), uDrinkColor, 0.42), wSubmerged * 0.72);
            vec3 wNightRimCol = mix(vec3(0.72, 0.95, 1.0), mix(vec3(0.90, 0.95, 1.0), uDrinkColor, 0.48), wSubmerged * 0.78);
            vec3 dayEdgeGlow = (wDayRimCol * ((wFresnel * 0.30 + wSharpRim * 0.28) * wRimScale) + vec3(0.98, 0.995, 1.0) * wWetGlint) * wDayMask;
            vec3 nightEdgeGlow = (wNightRimCol * ((wFresnel * 0.82 + wSharpRim * 0.36) * wRimScale) + vec3(0.88, 0.97, 1.0) * (wWetGlint * 0.55)) * uNightMix;
            totalEmissiveRadiance += dayEdgeGlow + nightEdgeGlow;`
        ).replace(
          "#include <opaque_fragment>",
          `
            vec3 wSpec = totalSpecular;
            #ifdef USE_CLEARCOAT
              wSpec += (clearcoatSpecularDirect + clearcoatSpecularIndirect) * material.clearcoat;
            #endif
            float wSpecLum = max(wSpec.r, max(wSpec.g, wSpec.b));
            float wFresnelA = pow(clamp(1.0 - abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 3.1);
            float wAlphaBoost = wFresnelA * mix(0.16, 0.20, uNightMix) + smoothstep(0.14, 0.85, wSpecLum) * 0.20;
            float wFinalAlpha = clamp(diffuseColor.a + wAlphaBoost, 0.50, mix(0.92, 0.96, uNightMix));
            gl_FragColor = vec4(outgoingLight, wFinalAlpha);`
        );
      };
    };
    const applyNeonFresnelShader = (mat, cacheKey, cyanMix, coreGlowStrength, edgeGlowStrength) => {
      mat.customProgramCacheKey = () => cacheKey;
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uNightMix = this.nightIceUniforms.uNightMix;
        shader.uniforms.uNightGlowColor = this.nightIceUniforms.uNightGlowColor;
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <common>",
          `#include <common>
            uniform float uNightMix;
            uniform vec3 uNightGlowColor;`
        ).replace(
          "#include <color_fragment>",
          `#include <color_fragment>
            vec3 nOrigColor = diffuseColor.rgb;
            float dayMask = 1.0 - clamp(uNightMix, 0.0, 1.0);
            if (dayMask > 0.001) {
              // Deepen chroma in Day/Golden Hour so cubes sit in peak saturation band without highlight washout
              vec3 richCube = pow(max(diffuseColor.rgb, vec3(0.001)), vec3(1.55)) * 0.78;
              diffuseColor.rgb = mix(diffuseColor.rgb, richCube, dayMask);
            }
            if (uNightMix > 0.001) {
              // Keep rich readable base color in Night Mode so directional/rim highlights model 3D facets
              vec3 nightBase = pow(max(diffuseColor.rgb, vec3(0.001)), vec3(1.25)) * 0.72;
              diffuseColor.rgb = mix(diffuseColor.rgb, nightBase, uNightMix);
            }`
        ).replace(
          "#include <emissivemap_fragment>",
          `#include <emissivemap_fragment>
            if (dayMask > 0.001) {
              // Saturated inner glow in Day/Golden Hour so candy/jewel ice stays rich & vibrant from within
              vec3 richGlow = pow(max(nOrigColor, vec3(0.001)), vec3(1.65)) * 0.16;
              totalEmissiveRadiance += richGlow * dayMask;
            }
            if (uNightMix > 0.001) {
              vec3 nViewDir = normalize(vViewPosition);
              float nFresnel = pow(clamp(1.0 - abs(dot(normal, nViewDir)), 0.0, 1.0), 2.4);
              float cMax = max(0.02, max(nOrigColor.r, max(nOrigColor.g, nOrigColor.b)));
              vec3 satOrig = pow(max(nOrigColor / cMax, vec3(0.001)), vec3(1.35));
              vec3 richNeon = mix(satOrig, uNightGlowColor, ${cyanMix.toFixed(2)});
              vec3 coreNeon = richNeon * ${coreGlowStrength.toFixed(2)};
              vec3 hotEdge = mix(richNeon, vec3(1.0), 0.28) * (nFresnel * ${edgeGlowStrength.toFixed(2)});
              totalEmissiveRadiance += (coreNeon + hotEdge) * uNightMix;
            }`
        );
      };
    };
    const waterIceMaps = getWaterIceMaps();
    const makeWaterIceMat = (hex, _roughness = 0.06) => {
      const frostyCol = new THREE10.Color(hex).lerp(new THREE10.Color("#e2f6ff"), 0.65);
      const baseOpacity = 0.76;
      const mat = new THREE10.MeshPhysicalMaterial({
        color: frostyCol,
        emissive: new THREE10.Color("#b8f0ff"),
        emissiveIntensity: 0,
        roughness: 1,
        roughnessMap: waterIceMaps.roughnessMap,
        alphaMap: waterIceMaps.alphaMap,
        metalness: 0,
        transmission: 0,
        ior: 1.31,
        clearcoat: 1,
        clearcoatRoughness: 0.035,
        reflectivity: 0.96,
        specularIntensity: 1,
        specularColor: new THREE10.Color("#ffffff"),
        transparent: true,
        opacity: baseOpacity,
        depthWrite: true,
        envMapIntensity: 1.12
      });
      applyWaterIceFresnelShader(mat);
      this.materials.push(mat);
      this.waterIceMats.push({ mat, baseOpacity });
      return mat;
    };
    const jelly = !!level.fx?.jelly;
    const makeJelly = (hex) => {
      const mat = makeJellyMat(hex, this.nightIceUniforms.uNightMix);
      this.materials.push(mat);
      return mat;
    };
    const glowing = !!level.fx?.glow;
    const makeIceMat = (hex, _transmission = 0, roughness = 0.16) => {
      if (jelly) return makeJelly(hex);
      if (isWaterIceTint(hex)) {
        return makeWaterIceMat(hex, roughness <= 0.08 ? roughness : 0.06);
      }
      const vividCol = boostIceColor(hex, true);
      const specCol = vividCol.clone().lerp(new THREE10.Color("#ffffff"), 0.22);
      const clampedRough = THREE10.MathUtils.clamp(roughness, 0.14, 0.2);
      const mat = new THREE10.MeshPhysicalMaterial({
        color: vividCol,
        emissive: vividCol.clone(),
        emissiveIntensity: 0,
        roughness: clampedRough,
        metalness: 0,
        transmission: 0,
        ior: 1.31,
        clearcoat: 0.12,
        clearcoatRoughness: 0.14,
        reflectivity: 0.35,
        specularIntensity: 0.24,
        specularColor: specCol,
        transparent: false,
        opacity: 1,
        envMapIntensity: 0.1
      });
      if (glowing) applyNeonFresnelShader(mat, "neon-fresnel-glow-v1", 0, 0.62, 1);
      else applyNeonFresnelShader(mat, "neon-fresnel-ice-v8", 0.12, 0.1, 0.85);
      this.materials.push(mat);
      this.iceMats.push({ mat, baseTransmission: 0 });
      return mat;
    };
    const makeFruitMat = (hex) => {
      if (jelly) return makeJelly(hex);
      const vividCol = boostIceColor(hex, false);
      const specCol = vividCol.clone().lerp(new THREE10.Color("#ffffff"), 0.18);
      const mat = new THREE10.MeshPhysicalMaterial({
        color: vividCol,
        emissive: vividCol.clone(),
        emissiveIntensity: 0,
        roughness: 0.18,
        metalness: 0,
        transmission: 0,
        ior: 1.34,
        clearcoat: 0.1,
        clearcoatRoughness: 0.16,
        reflectivity: 0.3,
        specularIntensity: 0.2,
        specularColor: specCol,
        transparent: false,
        opacity: 1,
        envMapIntensity: 0.08
      });
      if (glowing) applyNeonFresnelShader(mat, "neon-fresnel-glow-v1", 0, 0.62, 1);
      else applyNeonFresnelShader(mat, "neon-fresnel-fruit-v8", 0, 0.1, 0.82);
      this.materials.push(mat);
      this.fruitMats.push({ mat, baseTransmission: 0 });
      return mat;
    };
    this.goldenMat = new THREE10.MeshPhysicalMaterial({
      color: new THREE10.Color("#ffbe1a"),
      emissive: new THREE10.Color("#ff8c00"),
      emissiveIntensity: 0.42,
      roughness: 0.14,
      metalness: 0.72,
      clearcoat: 0.2,
      clearcoatRoughness: 0.12,
      reflectivity: 0.7,
      envMapIntensity: 0.55
    });
    const rainbowSpan = Math.max(0.28, Math.max(sx, sy, sz));
    this.rainbowUniforms = {
      uRainbowTime: { value: 0 },
      uRainbowInvSize: { value: 1.08 / rainbowSpan }
    };
    this.rainbowMat = new THREE10.MeshPhysicalMaterial({
      color: new THREE10.Color("#ffffff"),
      emissive: new THREE10.Color("#ffffff"),
      emissiveIntensity: 1,
      roughness: 0.14,
      metalness: 0.04,
      transmission: 0,
      ior: 1.38,
      thickness: 0.52,
      attenuationColor: new THREE10.Color("#8a2be2"),
      attenuationDistance: 0.45,
      iridescence: this.liteMode ? 0 : 0.35,
      iridescenceIOR: 1.38,
      iridescenceThicknessRange: [180, 540],
      clearcoat: 0.15,
      clearcoatRoughness: 0.12,
      reflectivity: 0.4,
      specularIntensity: 0.28,
      envMapIntensity: 0.18
    });
    this.rainbowMat.customProgramCacheKey = () => "rainbow-gradient-ice-v3";
    this.rainbowMat.onBeforeCompile = (shader) => {
      shader.uniforms.uRainbowTime = this.rainbowUniforms.uRainbowTime;
      shader.uniforms.uRainbowInvSize = this.rainbowUniforms.uRainbowInvSize;
      shader.uniforms.uNightMix = this.nightIceUniforms.uNightMix;
      shader.vertexShader = shader.vertexShader.replace(
        "#include <common>",
        `#include <common>
          varying vec3 vRainbowLocalPos;`
      ).replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
          vRainbowLocalPos = position;`
      );
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <common>",
        `#include <common>
          uniform float uRainbowTime;
          uniform float uRainbowInvSize;
          uniform float uNightMix;
          varying vec3 vRainbowLocalPos;

          vec3 evalRainbowGradient(float t) {
            float p = fract(t);
            // High-saturation 6-stop jewel rainbow (linear RGB, zero grey transitions)
            vec3 cCyan    = vec3(0.004, 0.78, 1.00);   // Electric cyan-aqua
            vec3 cBlue    = vec3(0.025, 0.14, 1.00);   // Deep royal cobalt blue
            vec3 cPurple  = vec3(0.48,  0.02, 1.00);   // Vivid amethyst purple
            vec3 cMagenta = vec3(1.00,  0.015, 0.44);  // Rich hot pink / magenta
            vec3 cGold    = vec3(1.00,  0.54, 0.005);  // Vivid prism gold / orange
            vec3 cMint    = vec3(0.04,  0.96, 0.36);   // Bright emerald / mint green

            vec3 rawCol;
            if (p < 0.18) rawCol = mix(cCyan, cBlue, smoothstep(0.0, 0.18, p));
            else if (p < 0.36) rawCol = mix(cBlue, cPurple, smoothstep(0.18, 0.36, p));
            else if (p < 0.56) rawCol = mix(cPurple, cMagenta, smoothstep(0.36, 0.56, p));
            else if (p < 0.74) rawCol = mix(cMagenta, cGold, smoothstep(0.56, 0.74, p));
            else if (p < 0.88) rawCol = mix(cGold, cMint, smoothstep(0.74, 0.88, p));
            else rawCol = mix(cMint, cCyan, smoothstep(0.88, 1.0, p));

            // Preserve peak chroma across mid-stop blends so cubes never turn grey in bright light
            float maxC = max(0.05, max(rawCol.r, max(rawCol.g, rawCol.b)));
            vec3 pureHue = pow(max(rawCol / maxC, vec3(0.001)), vec3(1.22));
            return pureHue * maxC;
          }

          float rainbowHash31(vec3 p) {
            p = fract(p * vec3(443.8975, 397.2973, 491.1871));
            p += dot(p, p.yxz + 19.19);
            return fract((p.x + p.y) * p.z);
          }`
      ).replace(
        "#include <color_fragment>",
        `#include <color_fragment>
          vec3 rPos = vRainbowLocalPos * uRainbowInvSize;
          float rWave = 0.065 * sin(rPos.x * 5.2 - rPos.z * 4.4 + uRainbowTime * 1.15)
                      + 0.045 * cos(rPos.y * 6.0 + rPos.x * 3.8 - uRainbowTime * 0.85);
          float rGradT = rPos.x * 0.56 + rPos.z * 0.44 + rPos.y * 0.34 + 0.48 + rWave + uRainbowTime * 0.055;
          vec3 rainbowCol = evalRainbowGradient(rGradT);
          float facetMod = 0.94 + 0.14 * sin(rPos.x * 11.0 + rPos.y * 9.0) * cos(rPos.z * 11.0 - rPos.y * 7.0);
          diffuseColor.rgb = rainbowCol * facetMod;`
      ).replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
          vec3 rViewDir = normalize(vViewPosition);
          float rFresnel = pow(clamp(1.0 - abs(dot(normal, rViewDir)), 0.0, 1.0), 2.2);
          vec3 rimCol = evalRainbowGradient(rGradT + 0.18);
          vec3 glitterCell = floor(rPos * 16.0);
          float gSeed = rainbowHash31(glitterCell);
          float gTwinkle = sin(uRainbowTime * (3.5 + gSeed * 5.0) + gSeed * 31.4159 + dot(rViewDir, vec3(7.3, 5.1, 6.7)) * 2.5);
          float gSpark = step(0.86, gSeed) * pow(max(0.0, gTwinkle), 10.0);
          vec3 sparkCol = mix(rimCol, vec3(1.0, 0.96, 0.82), 0.55);
          float rPulse = 0.90 + 0.14 * sin(uRainbowTime * 3.2);
          float dayGoldenBoost = 1.0 - clamp(uNightMix, 0.0, 1.0);
          float baseEmissive = mix(0.28, 0.38, dayGoldenBoost);
          totalEmissiveRadiance = rainbowCol * (baseEmissive * rPulse) + rimCol * (rFresnel * (0.56 + 2.27 * uNightMix)) + sparkCol * (gSpark * 1.45);`
      );
    };
    this.surpriseShellMat = new THREE10.MeshPhysicalMaterial({
      color: new THREE10.Color("#e6f6ff"),
      emissive: new THREE10.Color("#c8f0ff"),
      emissiveIntensity: 0,
      roughness: 1,
      roughnessMap: waterIceMaps.roughnessMap,
      alphaMap: waterIceMaps.alphaMap,
      metalness: 0,
      transmission: 0,
      ior: 1.31,
      clearcoat: 1,
      clearcoatRoughness: 0.035,
      reflectivity: 0.96,
      specularIntensity: 1,
      specularColor: new THREE10.Color("#ffffff"),
      transparent: true,
      opacity: 0.6,
      depthWrite: true,
      envMapIntensity: 1.12
    });
    applyWaterIceFresnelShader(this.surpriseShellMat);
    this.surpriseFruitMat = new THREE10.MeshPhysicalMaterial({
      color: new THREE10.Color("#ff2e6b"),
      emissive: new THREE10.Color("#ff1c59"),
      emissiveIntensity: 0.48,
      roughness: 0.09,
      clearcoat: 0.92,
      clearcoatRoughness: 0.05
    });
    this.surpriseStarMat = new THREE10.MeshPhysicalMaterial({
      color: new THREE10.Color("#ffd633"),
      emissive: new THREE10.Color("#ffb703"),
      emissiveIntensity: 0.65,
      roughness: 0.1,
      metalness: 0.45,
      clearcoat: 1,
      clearcoatRoughness: 0.04
    });
    this.surpriseCoinMat = new THREE10.MeshPhysicalMaterial({
      color: new THREE10.Color("#ffca28"),
      emissive: new THREE10.Color("#ff9f1c"),
      emissiveIntensity: 0.55,
      roughness: 0.1,
      metalness: 0.85,
      clearcoat: 1,
      clearcoatRoughness: 0.04
    });
    this.materials.push(
      this.goldenMat,
      this.rainbowMat,
      this.surpriseShellMat,
      this.surpriseFruitMat,
      this.surpriseStarMat,
      this.surpriseCoinMat
    );
    const woodStickMat = new THREE10.MeshStandardMaterial({
      color: new THREE10.Color("#e3be8d"),
      roughness: 0.78,
      metalness: 0
    });
    const citrusPithMat = new THREE10.MeshStandardMaterial({
      color: new THREE10.Color("#fff9ea"),
      roughness: 0.35,
      metalness: 0
    });
    const limeRindMat = new THREE10.MeshPhysicalMaterial({
      color: new THREE10.Color("#1f9e18"),
      roughness: 0.2,
      metalness: 0,
      clearcoat: 0.14,
      clearcoatRoughness: 0.16,
      specularIntensity: 0.22,
      envMapIntensity: 0.12
    });
    const limePithMat = new THREE10.MeshStandardMaterial({
      color: new THREE10.Color("#f2fae0"),
      roughness: 0.38,
      metalness: 0
    });
    const berrySeedMat = new THREE10.MeshStandardMaterial({
      color: new THREE10.Color("#ffd447"),
      roughness: 0.28,
      metalness: 0
    });
    const leafGreenMat = new THREE10.MeshPhysicalMaterial({
      color: new THREE10.Color("#27a820"),
      roughness: 0.24,
      metalness: 0,
      clearcoat: 0.12,
      clearcoatRoughness: 0.18,
      specularIntensity: 0.2,
      envMapIntensity: 0.12
    });
    const melonRindMat = new THREE10.MeshPhysicalMaterial({
      color: new THREE10.Color("#168a28"),
      roughness: 0.2,
      metalness: 0,
      clearcoat: 0.14,
      clearcoatRoughness: 0.16,
      specularIntensity: 0.22,
      envMapIntensity: 0.12
    });
    const melonPithMat = new THREE10.MeshStandardMaterial({
      color: new THREE10.Color("#e6f5d5"),
      roughness: 0.38,
      metalness: 0
    });
    const darkSeedMat = new THREE10.MeshStandardMaterial({
      color: new THREE10.Color("#1f1210"),
      roughness: 0.14,
      metalness: 0.05
    });
    const starfruitRindMat = new THREE10.MeshPhysicalMaterial({
      color: new THREE10.Color("#b0cf0e"),
      roughness: 0.2,
      metalness: 0,
      clearcoat: 0.14,
      clearcoatRoughness: 0.16,
      specularIntensity: 0.22,
      envMapIntensity: 0.12
    });
    const starfruitSeedMat = new THREE10.MeshStandardMaterial({
      color: new THREE10.Color("#9e6c24"),
      roughness: 0.24,
      metalness: 0
    });
    const registerAccent = (mat, nightEmissive) => {
      mat.emissive.copy(mat.color);
      mat.emissiveIntensity = 0;
      this.materials.push(mat);
      this.accentMats.push({
        mat,
        nightEmissive,
        isPhysical: mat instanceof THREE10.MeshPhysicalMaterial
      });
    };
    registerAccent(woodStickMat, 0.34);
    registerAccent(citrusPithMat, 0.34);
    registerAccent(limeRindMat, 0.42);
    registerAccent(limePithMat, 0.34);
    registerAccent(berrySeedMat, 0.38);
    registerAccent(leafGreenMat, 0.42);
    registerAccent(melonRindMat, 0.42);
    registerAccent(melonPithMat, 0.34);
    registerAccent(darkSeedMat, 0.05);
    registerAccent(starfruitRindMat, 0.42);
    registerAccent(starfruitSeedMat, 0.36);
    const paletteMats = palette.map(
      (hex) => level.ice.shape === "fruit_cube" || level.ice.shape === "popsicle" || level.ice.shape === "citrus" || level.ice.shape === "berry_citrus" || level.ice.shape === "heart" || level.ice.shape === "honeycomb" || level.ice.shape === "half_lime" || level.ice.shape === "strawberry" || level.ice.shape === "watermelon" || level.ice.shape === "starfruit" || level.ice.shape === "citrus_berry" || level.ice.shape === "tropical_slice" || level.ice.shape === "summer_mix" ? makeFruitMat(hex) : makeIceMat(hex)
    );
    const crystalMat = makeIceMat(level.ice.tint);
    const makeHullCollider = (geo, fallback) => {
      const pos = geo.getAttribute("position");
      if (pos && pos.array instanceof Float32Array && pos.count >= 4) {
        const hull = RAPIER3.ColliderDesc.convexHull(pos.array);
        if (hull) return hull;
      }
      return fallback();
    };
    let cubeGeo = null;
    let sphereGeo = null;
    let stickGeo = null;
    let starGeo = null;
    let hexGeo = null;
    let diamondGeo = null;
    let heartGeo = null;
    let honeycombGeo = null;
    let honeycombCoreGeo = null;
    let popsicleBarGeo = null;
    let popsicleStickGeo = null;
    let citrusRindGeo = null;
    let citrusPithGeo = null;
    let citrusFleshGeo = null;
    let halfLimeRindGeo = null;
    let halfLimePithGeo = null;
    let halfLimeFleshGeo = null;
    let strawberryBodyGeo = null;
    let strawberrySeedsGeo = null;
    let strawberryCalyxGeo = null;
    let watermelonRindGeo = null;
    let watermelonPithGeo = null;
    let watermelonFleshGeo = null;
    let watermelonSeedsGeo = null;
    let starfruitRindGeo = null;
    let starfruitFleshGeo = null;
    let starfruitSeedsGeo = null;
    const shape = level.ice.shape;
    if (shape === "sphere") {
      sphereGeo = new THREE10.SphereGeometry(sx * 0.5, 22, 16);
      this.geometries.push(sphereGeo);
    } else if (shape === "stick") {
      const r = sx * 0.5;
      const straightLen = Math.max(0.1, sz - r * 2);
      stickGeo = new THREE10.CapsuleGeometry(r, straightLen, 8, 16);
      stickGeo.rotateX(Math.PI / 2);
      this.geometries.push(stickGeo);
    } else if (shape === "mixed") {
      starGeo = createStarGeometry(sx * 0.52, sy);
      hexGeo = createHexPrismGeometry(sx * 0.46, sy);
      this.geometries.push(starGeo, hexGeo);
    } else if (shape === "diamond") {
      diamondGeo = createDiamondGeometry(sx * 0.52, sy * 1.12);
      this.geometries.push(diamondGeo);
    } else if (shape === "heart") {
      heartGeo = createHeartGeometry(sx * 0.98, sy);
      this.geometries.push(heartGeo);
    } else if (shape === "honeycomb") {
      honeycombGeo = createHoneycombGeometry(sx * 0.5, sy);
      honeycombCoreGeo = createHoneycombGeometry(sx * 0.3, sy * 1.08);
      this.geometries.push(honeycombGeo, honeycombCoreGeo);
    } else if (shape === "gem_heart") {
      diamondGeo = createDiamondGeometry(sx * 0.5, sy * 1.1);
      heartGeo = createHeartGeometry(sx * 0.95, sy * 0.94);
      this.geometries.push(diamondGeo, heartGeo);
    } else if (shape === "royal_mix") {
      diamondGeo = createDiamondGeometry(sx * 0.5, sy * 1.12);
      heartGeo = createHeartGeometry(sx * 0.94, sy * 0.94);
      const sf = createStarfruitGeometries(sx * 0.5, sy * 0.72);
      starfruitRindGeo = sf.rindGeo;
      starfruitFleshGeo = sf.fleshGeo;
      starfruitSeedsGeo = sf.seedsGeo;
      honeycombGeo = createHoneycombGeometry(sx * 0.48, sy * 0.92);
      honeycombCoreGeo = createHoneycombGeometry(sx * 0.28, sy * 0.98);
      this.geometries.push(
        diamondGeo,
        heartGeo,
        starfruitRindGeo,
        starfruitFleshGeo,
        starfruitSeedsGeo,
        honeycombGeo,
        honeycombCoreGeo
      );
    } else if (shape === "half_lime") {
      const hl = createHalfLimeGeometries(sx * 0.52, sy);
      halfLimeRindGeo = hl.rindGeo;
      halfLimePithGeo = hl.pithGeo;
      halfLimeFleshGeo = hl.fleshGeo;
      this.geometries.push(halfLimeRindGeo, halfLimePithGeo, halfLimeFleshGeo);
    } else if (shape === "strawberry") {
      const sb = createStrawberryGeometries(sx, sy, sz);
      strawberryBodyGeo = sb.bodyGeo;
      strawberrySeedsGeo = sb.seedsGeo;
      strawberryCalyxGeo = sb.calyxGeo;
      this.geometries.push(strawberryBodyGeo, strawberrySeedsGeo, strawberryCalyxGeo);
    } else if (shape === "watermelon") {
      const wm = createWatermelonGeometries(sx * 0.52, sy);
      watermelonRindGeo = wm.rindGeo;
      watermelonPithGeo = wm.pithGeo;
      watermelonFleshGeo = wm.fleshGeo;
      watermelonSeedsGeo = wm.seedsGeo;
      this.geometries.push(watermelonRindGeo, watermelonPithGeo, watermelonFleshGeo, watermelonSeedsGeo);
    } else if (shape === "starfruit") {
      const sf = createStarfruitGeometries(sx * 0.52, sy);
      starfruitRindGeo = sf.rindGeo;
      starfruitFleshGeo = sf.fleshGeo;
      starfruitSeedsGeo = sf.seedsGeo;
      this.geometries.push(starfruitRindGeo, starfruitFleshGeo, starfruitSeedsGeo);
    } else if (shape === "citrus_berry") {
      const hl = createHalfLimeGeometries(sx * 0.5, sy * 0.72);
      halfLimeRindGeo = hl.rindGeo;
      halfLimePithGeo = hl.pithGeo;
      halfLimeFleshGeo = hl.fleshGeo;
      const sb = createStrawberryGeometries(sx * 0.88, sy * 1.24, sz * 1.04);
      strawberryBodyGeo = sb.bodyGeo;
      strawberrySeedsGeo = sb.seedsGeo;
      strawberryCalyxGeo = sb.calyxGeo;
      this.geometries.push(
        halfLimeRindGeo,
        halfLimePithGeo,
        halfLimeFleshGeo,
        strawberryBodyGeo,
        strawberrySeedsGeo,
        strawberryCalyxGeo
      );
    } else if (shape === "tropical_slice") {
      const hl = createHalfLimeGeometries(sx * 0.52, sy);
      halfLimeRindGeo = hl.rindGeo;
      halfLimePithGeo = hl.pithGeo;
      halfLimeFleshGeo = hl.fleshGeo;
      const wm = createWatermelonGeometries(sx * 0.5, sy);
      watermelonRindGeo = wm.rindGeo;
      watermelonPithGeo = wm.pithGeo;
      watermelonFleshGeo = wm.fleshGeo;
      watermelonSeedsGeo = wm.seedsGeo;
      const sf = createStarfruitGeometries(sx * 0.5, sy);
      starfruitRindGeo = sf.rindGeo;
      starfruitFleshGeo = sf.fleshGeo;
      starfruitSeedsGeo = sf.seedsGeo;
      this.geometries.push(
        halfLimeRindGeo,
        halfLimePithGeo,
        halfLimeFleshGeo,
        watermelonRindGeo,
        watermelonPithGeo,
        watermelonFleshGeo,
        watermelonSeedsGeo,
        starfruitRindGeo,
        starfruitFleshGeo,
        starfruitSeedsGeo
      );
    } else if (shape === "summer_mix") {
      const hl = createHalfLimeGeometries(sx * 0.52, sy * 0.78);
      halfLimeRindGeo = hl.rindGeo;
      halfLimePithGeo = hl.pithGeo;
      halfLimeFleshGeo = hl.fleshGeo;
      const sb = createStrawberryGeometries(sx * 0.88, sy * 1.28, sz * 1.04);
      strawberryBodyGeo = sb.bodyGeo;
      strawberrySeedsGeo = sb.seedsGeo;
      strawberryCalyxGeo = sb.calyxGeo;
      const wm = createWatermelonGeometries(sx * 0.5, sy * 0.8);
      watermelonRindGeo = wm.rindGeo;
      watermelonPithGeo = wm.pithGeo;
      watermelonFleshGeo = wm.fleshGeo;
      watermelonSeedsGeo = wm.seedsGeo;
      const sf = createStarfruitGeometries(sx * 0.5, sy * 0.78);
      starfruitRindGeo = sf.rindGeo;
      starfruitFleshGeo = sf.fleshGeo;
      starfruitSeedsGeo = sf.seedsGeo;
      this.geometries.push(
        halfLimeRindGeo,
        halfLimePithGeo,
        halfLimeFleshGeo,
        strawberryBodyGeo,
        strawberrySeedsGeo,
        strawberryCalyxGeo,
        watermelonRindGeo,
        watermelonPithGeo,
        watermelonFleshGeo,
        watermelonSeedsGeo,
        starfruitRindGeo,
        starfruitFleshGeo,
        starfruitSeedsGeo
      );
    } else if (shape === "popsicle") {
      popsicleBarGeo = new RoundedBoxGeometry(sx, sy, sz * 0.68, 4, 0.065);
      popsicleBarGeo.translate(0, 0, -sz * 0.14);
      popsicleStickGeo = new RoundedBoxGeometry(sx * 0.24, sy * 0.28, sz * 0.42, 2, 0.012);
      popsicleStickGeo.translate(0, 0, sz * 0.3);
      this.geometries.push(popsicleBarGeo, popsicleStickGeo);
    } else if (shape === "citrus") {
      const r = sx * 0.5;
      citrusRindGeo = new THREE10.CylinderGeometry(r, r, sy, 24);
      citrusPithGeo = new THREE10.CylinderGeometry(r * 0.88, r * 0.88, sy * 1.02, 24);
      citrusFleshGeo = new THREE10.CylinderGeometry(r * 0.78, r * 0.78, sy * 1.05, 20);
      this.geometries.push(citrusRindGeo, citrusPithGeo, citrusFleshGeo);
    } else if (shape === "berry_citrus") {
      sphereGeo = new THREE10.SphereGeometry(sx * 0.45, 20, 14);
      const r = sx * 0.5;
      citrusRindGeo = new THREE10.CylinderGeometry(r, r, sy * 0.62, 22);
      citrusPithGeo = new THREE10.CylinderGeometry(r * 0.87, r * 0.87, sy * 0.64, 22);
      citrusFleshGeo = new THREE10.CylinderGeometry(r * 0.77, r * 0.77, sy * 0.66, 18);
      this.geometries.push(sphereGeo, citrusRindGeo, citrusPithGeo, citrusFleshGeo);
    } else if (shape === "sphere_cube") {
      sphereGeo = new THREE10.SphereGeometry(sx * 0.48, 22, 16);
      cubeGeo = new RoundedBoxGeometry(sx * 0.94, sy * 0.94, sz * 0.94, 4, 0.055);
      this.geometries.push(sphereGeo, cubeGeo);
    } else if (shape === "party_mix") {
      cubeGeo = new RoundedBoxGeometry(sx * 0.92, sy * 1.08, sz * 0.92, 4, 0.055);
      starGeo = createStarGeometry(sx * 0.52, sy);
      const r = sx * 0.48;
      citrusRindGeo = new THREE10.CylinderGeometry(r, r, sy * 0.55, 22);
      citrusPithGeo = new THREE10.CylinderGeometry(r * 0.86, r * 0.86, sy * 0.57, 22);
      citrusFleshGeo = new THREE10.CylinderGeometry(r * 0.76, r * 0.76, sy * 0.59, 18);
      this.geometries.push(cubeGeo, starGeo, citrusRindGeo, citrusPithGeo, citrusFleshGeo);
    } else if (!extraAt(level.ice, 0)) {
      cubeGeo = new RoundedBoxGeometry(sx, sy, sz, 4, 0.055);
      this.geometries.push(cubeGeo);
    }
    const density = level.ice.density ?? 0.92;
    const targetSubmerged = THREE10.MathUtils.clamp(0.72 + (density - 0.92) * 0.22, 0.68, 0.78);
    const buoyancyRatio = 1 / targetSubmerged;
    const buildHoneycombMesh = (idx, isGold) => {
      const grp = new THREE10.Group();
      const hex = palette[idx % palette.length];
      const outerMat = isGold ? this.goldenMat : makeFruitMat(hex);
      const coreMat = isGold ? this.goldenMat : makeFruitMat(new THREE10.Color(hex).offsetHSL(0.01, 0.06, -0.1).getStyle());
      const outer = new THREE10.Mesh(honeycombGeo, outerMat);
      const core = new THREE10.Mesh(honeycombCoreGeo, coreMat);
      outer.castShadow = true;
      outer.receiveShadow = true;
      core.receiveShadow = true;
      grp.add(outer, core);
      return grp;
    };
    const buildHalfLimeMesh = (idx, isGold) => {
      const grp = new THREE10.Group();
      const fleshHex = shape === "half_lime" ? palette[idx % palette.length] : "#84db3b";
      const fleshMat = isGold ? this.goldenMat : makeFruitMat(fleshHex);
      const rind = new THREE10.Mesh(halfLimeRindGeo, isGold ? this.goldenMat : limeRindMat);
      const pith = new THREE10.Mesh(halfLimePithGeo, isGold ? this.goldenMat : limePithMat);
      const flesh = new THREE10.Mesh(halfLimeFleshGeo, fleshMat);
      rind.castShadow = true;
      rind.receiveShadow = true;
      flesh.receiveShadow = true;
      grp.add(rind, pith, flesh);
      return grp;
    };
    const buildStrawberryMesh = (idx, isGold) => {
      const grp = new THREE10.Group();
      const berryHex = shape === "strawberry" ? palette[idx % palette.length] : "#e82c42";
      const bodyMat = isGold ? this.goldenMat : makeFruitMat(berryHex);
      const body = new THREE10.Mesh(strawberryBodyGeo, bodyMat);
      const seeds = new THREE10.Mesh(strawberrySeedsGeo, isGold ? this.goldenMat : berrySeedMat);
      const calyx = new THREE10.Mesh(strawberryCalyxGeo, isGold ? this.goldenMat : leafGreenMat);
      body.castShadow = true;
      body.receiveShadow = true;
      calyx.castShadow = true;
      grp.add(body, seeds, calyx);
      return grp;
    };
    const buildWatermelonMesh = (idx, isGold) => {
      const grp = new THREE10.Group();
      const melonHex = shape === "watermelon" ? palette[idx % palette.length] : "#f23d52";
      const fleshMat = isGold ? this.goldenMat : makeFruitMat(melonHex);
      const rind = new THREE10.Mesh(watermelonRindGeo, isGold ? this.goldenMat : melonRindMat);
      const pith = new THREE10.Mesh(watermelonPithGeo, isGold ? this.goldenMat : melonPithMat);
      const flesh = new THREE10.Mesh(watermelonFleshGeo, fleshMat);
      const seeds = new THREE10.Mesh(watermelonSeedsGeo, isGold ? this.goldenMat : darkSeedMat);
      rind.castShadow = true;
      rind.receiveShadow = true;
      flesh.receiveShadow = true;
      grp.add(rind, pith, flesh, seeds);
      return grp;
    };
    const buildStarfruitMesh = (idx, isGold) => {
      const grp = new THREE10.Group();
      const starHex = shape === "starfruit" ? palette[idx % palette.length] : "#e8e648";
      const fleshMat = isGold ? this.goldenMat : makeFruitMat(starHex);
      const rind = new THREE10.Mesh(starfruitRindGeo, isGold ? this.goldenMat : starfruitRindMat);
      const flesh = new THREE10.Mesh(starfruitFleshGeo, fleshMat);
      const seeds = new THREE10.Mesh(starfruitSeedsGeo, isGold ? this.goldenMat : starfruitSeedMat);
      rind.castShadow = true;
      rind.receiveShadow = true;
      flesh.receiveShadow = true;
      grp.add(rind, flesh, seeds);
      return grp;
    };
    const extraGeos = /* @__PURE__ */ new Map();
    const extraMats = /* @__PURE__ */ new Map();
    const cachedMat = (key, make) => {
      const mat = extraMats.get(key) ?? make();
      extraMats.set(key, mat);
      return mat;
    };
    const extraDetailMat = () => cachedMat("details", () => {
      const m = new THREE10.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0 });
      registerAccent(m, 0.04);
      return m;
    });
    const buildExtra = (id, idx, isGold) => {
      let geo = extraGeos.get(id);
      if (!geo) {
        geo = buildExtraGeometry(id, sx, mergeSimpleGeometries);
        extraGeos.set(id, geo);
        this.geometries.push(geo.body, ...geo.details ? [geo.details] : []);
      }
      const def = EXTRA[id];
      const hex = level.fx ? palette[idx % palette.length] : def.colors[(level.ice.mix ? Math.floor(idx / level.ice.mix.length) : idx) % def.colors.length];
      const body = isGold ? this.goldenMat : cachedMat(`${def.look}${hex}`, () => def.look === "ice" ? makeIceMat(hex) : makeFruitMat(hex));
      return buildExtraMesh(geo, body, extraDetailMat());
    };
    let built = 0;
    for (let row = 0; row < level.tray.rows && built < level.ice.count; row++) {
      for (let col = 0; col < level.tray.cols && built < level.ice.count; col++) {
        const index = built;
        const isGolden = goldenSet.has(index);
        const mat = isGolden ? this.goldenMat : paletteMats[index % paletteMats.length];
        let meshObj;
        let colliderDesc;
        let halfExtents = [sx * 0.48, sy * 0.48, sz * 0.48];
        let isSphere = false;
        let pieceKind = "standard";
        let pieceBuoyancy = buoyancyRatio;
        const extra = extraAt(level.ice, index);
        if (extra) {
          const def = EXTRA[extra];
          const h = def.thick * sx;
          meshObj = buildExtra(extra, index, isGolden);
          colliderDesc = RAPIER3.ColliderDesc.convexHull(extraHull(extra, sx, h)) ?? RAPIER3.ColliderDesc.cylinder(h * 0.5, sx * 0.45);
          halfExtents = [sx * 0.46, h * 0.5, sx * 0.46];
          pieceKind = def.flight;
        } else if (shape === "sphere") {
          const m = new THREE10.Mesh(sphereGeo, mat);
          m.castShadow = true;
          m.receiveShadow = true;
          meshObj = m;
          colliderDesc = RAPIER3.ColliderDesc.ball(sx * 0.48);
          halfExtents = [sx * 0.48, sx * 0.48, sx * 0.48];
          isSphere = true;
        } else if (shape === "stick") {
          const m = new THREE10.Mesh(stickGeo, mat);
          m.castShadow = true;
          m.receiveShadow = true;
          meshObj = m;
          const r = sx * 0.47;
          const halfStraight = Math.max(0.05, sz * 0.5 - r);
          const qx = new THREE10.Quaternion().setFromAxisAngle(new THREE10.Vector3(1, 0, 0), Math.PI / 2);
          colliderDesc = RAPIER3.ColliderDesc.capsule(halfStraight, r).setRotation({
            x: qx.x,
            y: qx.y,
            z: qx.z,
            w: qx.w
          });
          halfExtents = [r, r, sz * 0.5];
        } else if (shape === "mixed") {
          const geo = (col + row) % 2 === 1 ? hexGeo : starGeo;
          const m = new THREE10.Mesh(geo, isGolden ? this.goldenMat : crystalMat);
          m.castShadow = true;
          m.receiveShadow = true;
          meshObj = m;
          colliderDesc = RAPIER3.ColliderDesc.cylinder(sy * 0.46, sx * 0.42);
          halfExtents = [sx * 0.44, sy * 0.48, sx * 0.44];
        } else if (shape === "diamond") {
          const gemMat = isGolden ? this.goldenMat : makeIceMat(palette[index % palette.length], 0.28, 0.05);
          const m = new THREE10.Mesh(diamondGeo, gemMat);
          m.castShadow = true;
          m.receiveShadow = true;
          meshObj = m;
          colliderDesc = makeHullCollider(
            diamondGeo,
            () => RAPIER3.ColliderDesc.cylinder(sy * 0.48, sx * 0.44)
          );
          halfExtents = [sx * 0.46, sy * 0.52, sx * 0.46];
        } else if (shape === "heart") {
          const m = new THREE10.Mesh(heartGeo, mat);
          m.castShadow = true;
          m.receiveShadow = true;
          meshObj = m;
          colliderDesc = makeHullCollider(
            heartGeo,
            () => RAPIER3.ColliderDesc.roundCuboid(sx * 0.44, sy * 0.45, sz * 0.44, 0.03)
          );
          halfExtents = [sx * 0.46, sy * 0.48, sz * 0.46];
        } else if (shape === "honeycomb") {
          meshObj = buildHoneycombMesh(index, isGolden);
          colliderDesc = makeHullCollider(
            honeycombGeo,
            () => RAPIER3.ColliderDesc.cylinder(sy * 0.48, sx * 0.46)
          );
          halfExtents = [sx * 0.46, sy * 0.48, sx * 0.46];
        } else if (shape === "gem_heart") {
          if ((col + row) % 2 === 0) {
            const gemMat = isGolden ? this.goldenMat : makeIceMat(palette[index % palette.length], 0.28, 0.05);
            const m = new THREE10.Mesh(diamondGeo, gemMat);
            m.castShadow = true;
            m.receiveShadow = true;
            meshObj = m;
            colliderDesc = makeHullCollider(
              diamondGeo,
              () => RAPIER3.ColliderDesc.cylinder(sy * 0.48, sx * 0.44)
            );
            halfExtents = [sx * 0.45, sy * 0.5, sx * 0.45];
          } else {
            const heartMat = isGolden ? this.goldenMat : makeFruitMat(palette[index % palette.length]);
            const m = new THREE10.Mesh(heartGeo, heartMat);
            m.castShadow = true;
            m.receiveShadow = true;
            meshObj = m;
            colliderDesc = makeHullCollider(
              heartGeo,
              () => RAPIER3.ColliderDesc.roundCuboid(sx * 0.43, sy * 0.44, sz * 0.43, 0.03)
            );
            halfExtents = [sx * 0.45, sy * 0.46, sz * 0.45];
          }
        } else if (shape === "royal_mix") {
          const kind = index % 4;
          if (kind === 0) {
            const gemMat = isGolden ? this.goldenMat : makeIceMat(palette[index % palette.length], 0.28, 0.05);
            const m = new THREE10.Mesh(diamondGeo, gemMat);
            m.castShadow = true;
            m.receiveShadow = true;
            meshObj = m;
            colliderDesc = makeHullCollider(
              diamondGeo,
              () => RAPIER3.ColliderDesc.cylinder(sy * 0.48, sx * 0.44)
            );
            halfExtents = [sx * 0.45, sy * 0.5, sx * 0.45];
          } else if (kind === 1) {
            const heartMat = isGolden ? this.goldenMat : makeFruitMat(palette[index % palette.length]);
            const m = new THREE10.Mesh(heartGeo, heartMat);
            m.castShadow = true;
            m.receiveShadow = true;
            meshObj = m;
            colliderDesc = makeHullCollider(
              heartGeo,
              () => RAPIER3.ColliderDesc.roundCuboid(sx * 0.43, sy * 0.44, sz * 0.43, 0.03)
            );
            halfExtents = [sx * 0.45, sy * 0.46, sz * 0.45];
          } else if (kind === 2) {
            meshObj = buildStarfruitMesh(index, isGolden);
            colliderDesc = makeHullCollider(
              starfruitRindGeo,
              () => RAPIER3.ColliderDesc.cylinder(sy * 0.36, sx * 0.45)
            );
            halfExtents = [sx * 0.45, sy * 0.38, sx * 0.45];
          } else {
            meshObj = buildHoneycombMesh(index, isGolden);
            colliderDesc = makeHullCollider(
              honeycombGeo,
              () => RAPIER3.ColliderDesc.cylinder(sy * 0.44, sx * 0.45)
            );
            halfExtents = [sx * 0.45, sy * 0.45, sx * 0.45];
          }
        } else if (shape === "popsicle") {
          const grp = new THREE10.Group();
          const bar = new THREE10.Mesh(popsicleBarGeo, mat);
          bar.castShadow = true;
          bar.receiveShadow = true;
          const stick = new THREE10.Mesh(popsicleStickGeo, woodStickMat);
          stick.castShadow = true;
          stick.receiveShadow = true;
          grp.add(bar, stick);
          meshObj = grp;
          colliderDesc = RAPIER3.ColliderDesc.roundCuboid(sx * 0.44, sy * 0.45, sz * 0.46, 0.03);
          halfExtents = [sx * 0.46, sy * 0.46, sz * 0.48];
        } else if (shape === "citrus") {
          const grp = new THREE10.Group();
          const rindMat = isGolden ? this.goldenMat : makeFruitMat(palette[index % palette.length]);
          if (!isGolden) {
            rindMat.transmission = 0;
            rindMat.roughness = 0.09;
          }
          const rind = new THREE10.Mesh(citrusRindGeo, rindMat);
          const pith = new THREE10.Mesh(citrusPithGeo, citrusPithMat);
          const flesh = new THREE10.Mesh(citrusFleshGeo, mat);
          rind.castShadow = true;
          rind.receiveShadow = true;
          flesh.receiveShadow = true;
          grp.add(rind, pith, flesh);
          meshObj = grp;
          colliderDesc = RAPIER3.ColliderDesc.cylinder(sy * 0.5, sx * 0.47);
          halfExtents = [sx * 0.48, sy * 0.5, sx * 0.48];
        } else if (shape === "berry_citrus") {
          if (index % 2 === 0) {
            const m = new THREE10.Mesh(sphereGeo, mat);
            m.castShadow = true;
            m.receiveShadow = true;
            meshObj = m;
            colliderDesc = RAPIER3.ColliderDesc.ball(sx * 0.44);
            halfExtents = [sx * 0.44, sx * 0.44, sx * 0.44];
            isSphere = true;
          } else {
            const grp = new THREE10.Group();
            const rindMat = isGolden ? this.goldenMat : makeFruitMat(palette[index % palette.length]);
            if (!isGolden) {
              rindMat.transmission = 0;
              rindMat.roughness = 0.09;
            }
            const rind = new THREE10.Mesh(citrusRindGeo, rindMat);
            const pith = new THREE10.Mesh(citrusPithGeo, citrusPithMat);
            const flesh = new THREE10.Mesh(citrusFleshGeo, mat);
            rind.castShadow = true;
            rind.receiveShadow = true;
            grp.add(rind, pith, flesh);
            meshObj = grp;
            colliderDesc = RAPIER3.ColliderDesc.cylinder(sy * 0.34, sx * 0.46);
            halfExtents = [sx * 0.47, sy * 0.34, sx * 0.47];
          }
        } else if (shape === "sphere_cube") {
          if ((col + row) % 2 === 0) {
            const m = new THREE10.Mesh(sphereGeo, isGolden ? this.goldenMat : crystalMat);
            m.castShadow = true;
            m.receiveShadow = true;
            meshObj = m;
            colliderDesc = RAPIER3.ColliderDesc.ball(sx * 0.46);
            halfExtents = [sx * 0.46, sx * 0.46, sx * 0.46];
            isSphere = true;
          } else {
            const m = new THREE10.Mesh(cubeGeo, isGolden ? this.goldenMat : crystalMat);
            m.castShadow = true;
            m.receiveShadow = true;
            meshObj = m;
            colliderDesc = RAPIER3.ColliderDesc.roundCuboid(sx * 0.44, sy * 0.44, sz * 0.44, 0.03);
            halfExtents = [sx * 0.46, sy * 0.46, sz * 0.46];
          }
        } else if (shape === "party_mix") {
          const kind = index % 3;
          if (kind === 0) {
            const m = new THREE10.Mesh(
              cubeGeo,
              isGolden ? this.goldenMat : makeFruitMat(palette[index % palette.length])
            );
            m.castShadow = true;
            m.receiveShadow = true;
            meshObj = m;
            colliderDesc = RAPIER3.ColliderDesc.roundCuboid(sx * 0.42, sy * 0.48, sz * 0.42, 0.03);
            halfExtents = [sx * 0.45, sy * 0.51, sz * 0.45];
          } else if (kind === 1) {
            const grp = new THREE10.Group();
            const rindMat = isGolden ? this.goldenMat : makeFruitMat(palette[index % palette.length]);
            if (!isGolden) {
              rindMat.transmission = 0;
              rindMat.roughness = 0.09;
            }
            const rind = new THREE10.Mesh(citrusRindGeo, rindMat);
            const pith = new THREE10.Mesh(citrusPithGeo, citrusPithMat);
            const flesh = new THREE10.Mesh(
              citrusFleshGeo,
              isGolden ? this.goldenMat : makeFruitMat(palette[index % palette.length])
            );
            rind.castShadow = true;
            grp.add(rind, pith, flesh);
            meshObj = grp;
            colliderDesc = RAPIER3.ColliderDesc.cylinder(sy * 0.3, sx * 0.45);
            halfExtents = [sx * 0.46, sy * 0.3, sx * 0.46];
          } else {
            const m = new THREE10.Mesh(starGeo, isGolden ? this.goldenMat : crystalMat);
            m.castShadow = true;
            m.receiveShadow = true;
            meshObj = m;
            colliderDesc = RAPIER3.ColliderDesc.cylinder(sy * 0.45, sx * 0.42);
            halfExtents = [sx * 0.44, sy * 0.48, sx * 0.44];
          }
        } else if (shape === "half_lime") {
          meshObj = buildHalfLimeMesh(index, isGolden);
          colliderDesc = makeHullCollider(
            halfLimeRindGeo,
            () => RAPIER3.ColliderDesc.roundCuboid(sx * 0.46, sy * 0.5, sz * 0.44, 0.015)
          );
          halfExtents = [sx * 0.48, sy * 0.52, sz * 0.46];
          pieceKind = "half_lime";
          pieceBuoyancy = buoyancyRatio * 1.05;
        } else if (shape === "strawberry") {
          meshObj = buildStrawberryMesh(index, isGolden);
          colliderDesc = makeHullCollider(
            strawberryBodyGeo,
            () => RAPIER3.ColliderDesc.ball(sx * 0.45)
          );
          halfExtents = [sx * 0.46, sy * 0.44, sz * 0.48];
          pieceKind = "strawberry";
          pieceBuoyancy = buoyancyRatio * 0.98;
        } else if (shape === "watermelon") {
          meshObj = buildWatermelonMesh(index, isGolden);
          colliderDesc = makeHullCollider(
            watermelonRindGeo,
            () => RAPIER3.ColliderDesc.roundCuboid(sx * 0.44, sy * 0.5, sz * 0.44, 0.015)
          );
          halfExtents = [sx * 0.46, sy * 0.52, sz * 0.46];
          pieceKind = "watermelon";
          pieceBuoyancy = buoyancyRatio * 1.01;
        } else if (shape === "starfruit") {
          meshObj = buildStarfruitMesh(index, isGolden);
          colliderDesc = makeHullCollider(
            starfruitRindGeo,
            () => RAPIER3.ColliderDesc.cylinder(sy * 0.5, sx * 0.45)
          );
          halfExtents = [sx * 0.48, sy * 0.52, sx * 0.48];
          pieceKind = "starfruit";
          pieceBuoyancy = buoyancyRatio * 1.04;
        } else if (shape === "citrus_berry") {
          if (index % 2 === 0) {
            meshObj = buildHalfLimeMesh(index, isGolden);
            colliderDesc = makeHullCollider(
              halfLimeRindGeo,
              () => RAPIER3.ColliderDesc.roundCuboid(sx * 0.45, sy * 0.36, sz * 0.34, 0.015)
            );
            halfExtents = [sx * 0.46, sy * 0.38, sz * 0.36];
            pieceKind = "half_lime";
            pieceBuoyancy = buoyancyRatio * 1.05;
          } else {
            meshObj = buildStrawberryMesh(index, isGolden);
            colliderDesc = makeHullCollider(
              strawberryBodyGeo,
              () => RAPIER3.ColliderDesc.ball(sx * 0.42)
            );
            halfExtents = [sx * 0.43, sy * 0.54, sz * 0.48];
            pieceKind = "strawberry";
            pieceBuoyancy = buoyancyRatio * 0.98;
          }
        } else if (shape === "tropical_slice") {
          const kind = index % 3;
          if (kind === 0) {
            meshObj = buildHalfLimeMesh(index, isGolden);
            colliderDesc = makeHullCollider(
              halfLimeRindGeo,
              () => RAPIER3.ColliderDesc.roundCuboid(sx * 0.46, sy * 0.5, sz * 0.36, 0.015)
            );
            halfExtents = [sx * 0.48, sy * 0.52, sz * 0.38];
            pieceKind = "half_lime";
            pieceBuoyancy = buoyancyRatio * 1.05;
          } else if (kind === 1) {
            meshObj = buildWatermelonMesh(index, isGolden);
            colliderDesc = makeHullCollider(
              watermelonRindGeo,
              () => RAPIER3.ColliderDesc.roundCuboid(sx * 0.44, sy * 0.5, sz * 0.44, 0.015)
            );
            halfExtents = [sx * 0.46, sy * 0.52, sz * 0.46];
            pieceKind = "watermelon";
            pieceBuoyancy = buoyancyRatio * 1.01;
          } else {
            meshObj = buildStarfruitMesh(index, isGolden);
            colliderDesc = makeHullCollider(
              starfruitRindGeo,
              () => RAPIER3.ColliderDesc.cylinder(sy * 0.5, sx * 0.45)
            );
            halfExtents = [sx * 0.46, sy * 0.52, sx * 0.46];
            pieceKind = "starfruit";
            pieceBuoyancy = buoyancyRatio * 1.04;
          }
        } else if (shape === "summer_mix") {
          const kind = index % 4;
          if (kind === 0) {
            meshObj = buildHalfLimeMesh(index, isGolden);
            colliderDesc = makeHullCollider(
              halfLimeRindGeo,
              () => RAPIER3.ColliderDesc.roundCuboid(sx * 0.46, sy * 0.4, sz * 0.36, 0.015)
            );
            halfExtents = [sx * 0.48, sy * 0.42, sz * 0.38];
            pieceKind = "half_lime";
            pieceBuoyancy = buoyancyRatio * 1.05;
          } else if (kind === 1) {
            meshObj = buildStrawberryMesh(index, isGolden);
            colliderDesc = makeHullCollider(
              strawberryBodyGeo,
              () => RAPIER3.ColliderDesc.ball(sx * 0.42)
            );
            halfExtents = [sx * 0.43, sy * 0.54, sz * 0.48];
            pieceKind = "strawberry";
            pieceBuoyancy = buoyancyRatio * 0.98;
          } else if (kind === 2) {
            meshObj = buildWatermelonMesh(index, isGolden);
            colliderDesc = makeHullCollider(
              watermelonRindGeo,
              () => RAPIER3.ColliderDesc.roundCuboid(sx * 0.44, sy * 0.42, sz * 0.44, 0.015)
            );
            halfExtents = [sx * 0.46, sy * 0.44, sz * 0.46];
            pieceKind = "watermelon";
            pieceBuoyancy = buoyancyRatio * 1.01;
          } else {
            meshObj = buildStarfruitMesh(index, isGolden);
            colliderDesc = makeHullCollider(
              starfruitRindGeo,
              () => RAPIER3.ColliderDesc.cylinder(sy * 0.4, sx * 0.45)
            );
            halfExtents = [sx * 0.46, sy * 0.42, sx * 0.46];
            pieceKind = "starfruit";
            pieceBuoyancy = buoyancyRatio * 1.04;
          }
        } else {
          const m = new THREE10.Mesh(cubeGeo, mat);
          m.castShadow = true;
          m.receiveShadow = true;
          meshObj = m;
          colliderDesc = RAPIER3.ColliderDesc.roundCuboid(sx * 0.45, sy * 0.45, sz * 0.45, 0.035);
          halfExtents = [sx * 0.48, sy * 0.48, sz * 0.48];
        }
        const isRainbow = !isGolden && index === rainbowIndex;
        const baseColorHex = isGolden ? "#ffbe1a" : isRainbow ? "#a6f0ff" : extra && !level.fx ? EXTRA[extra].colors[0] : palette[index % palette.length];
        if (isRainbow) {
          meshObj.traverse((child) => {
            if (child instanceof THREE10.Mesh) {
              child.material = this.rainbowMat;
            }
          });
        }
        let surpriseKind = null;
        let surpriseMesh = null;
        if (!isGolden && !isRainbow && index === surpriseIndex) {
          surpriseKind = surpriseKindPick;
          if (meshObj instanceof THREE10.Mesh) {
            meshObj.material = this.surpriseShellMat;
          }
          const coreSize = Math.min(sx, sy, sz) * 0.34;
          if (surpriseKind === "tiny_fruit") {
            const grp = new THREE10.Group();
            const berryGeo = new THREE10.SphereGeometry(coreSize * 0.78, 12, 10);
            const leafGeo = new THREE10.ConeGeometry(coreSize * 0.42, coreSize * 0.52, 5);
            this.geometries.push(berryGeo, leafGeo);
            const berry = new THREE10.Mesh(berryGeo, this.surpriseFruitMat);
            const leaf = new THREE10.Mesh(leafGeo, leafGreenMat);
            leaf.position.y = coreSize * 0.72;
            grp.add(berry, leaf);
            surpriseMesh = grp;
          } else if (surpriseKind === "star") {
            const starInnerGeo = createStarGeometry(coreSize * 1.1, coreSize * 0.65);
            this.geometries.push(starInnerGeo);
            surpriseMesh = new THREE10.Mesh(starInnerGeo, this.surpriseStarMat);
          } else {
            const coinGeo = new THREE10.CylinderGeometry(coreSize * 0.92, coreSize * 0.92, coreSize * 0.34, 16);
            coinGeo.rotateX(Math.PI / 2);
            this.geometries.push(coinGeo);
            surpriseMesh = new THREE10.Mesh(coinGeo, this.surpriseCoinMat);
          }
          surpriseMesh.position.set(0, 0, 0);
          meshObj.add(surpriseMesh);
        }
        meshObj.name = isGolden ? `GoldenPiece_${index}` : isRainbow ? `RainbowPiece_${index}` : surpriseKind ? `SurprisePiece_${index}` : `FrozenPiece_${index}`;
        meshObj.renderOrder = 2;
        meshObj.traverse((child) => {
          child.renderOrder = 2;
        });
        this.group.add(meshObj);
        const bodyDesc = RAPIER3.RigidBodyDesc.kinematicPositionBased().setLinearDamping(0.3).setAngularDamping(0.4).setCcdEnabled(true);
        const body = world.createRigidBody(bodyDesc);
        colliderDesc.setDensity(density).setFriction(level.ice.friction).setRestitution(level.ice.restitution).setActiveEvents(RAPIER3.ActiveEvents.COLLISION_EVENTS);
        colliderDesc.setContactSkin(0.016);
        const collider = world.createCollider(colliderDesc, body);
        collider.setEnabled(false);
        const entity = {
          index,
          col,
          row,
          status: "seated",
          threshold: this.computeThreshold(col, row),
          bond: 1,
          peakStress: 0,
          strain: 0,
          settledTime: 0,
          airTime: 0,
          lastStrainSoundAt: 0,
          hasSplashed: false,
          isGolden,
          isRainbow,
          shattered: false,
          cracked: false,
          meltProgress: 0,
          meltPuddleTimer: 0,
          meltPuddleCount: 0,
          baseColorHex,
          surpriseKind,
          surpriseRevealed: false,
          surpriseMesh,
          hitRim: false,
          poppedTwistId: 0,
          countedLanding: false,
          countedMiss: false,
          halfExtents,
          isSphere,
          buoyancyRatio: pieceBuoyancy,
          submergedFrac: 0,
          mistTrailTimer: 0,
          frostTrailTimer: 0,
          pieceKind,
          wobble: jelly ? new Wobble(meshObj, halfExtents[1]) : null,
          mesh: meshObj,
          body,
          colliderHandle: collider.handle
        };
        this.cubes.push(entity);
        this.colliderToCube.set(collider.handle, entity);
        built++;
      }
    }
    const dpr = Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 2);
    this.mistTexture = createColdMistTexture();
    this.mistPositions = new Float32Array(this.maxMistParticles * 3);
    this.mistSizes = new Float32Array(this.maxMistParticles);
    this.mistAlphas = new Float32Array(this.maxMistParticles);
    for (let i = 0; i < this.maxMistParticles; i++) {
      this.mistParticles.push({
        pos: new THREE10.Vector3(0, -100, 0),
        vel: new THREE10.Vector3(),
        life: 0,
        maxLife: 0.75,
        startSize: 0.2,
        endSize: 0.55,
        maxAlpha: 0.3,
        phase: Math.random() * Math.PI * 2
      });
      this.mistPositions[i * 3 + 1] = -100;
      this.mistSizes[i] = 0;
      this.mistAlphas[i] = 0;
    }
    this.mistGeo = new THREE10.BufferGeometry();
    this.mistGeo.setAttribute("position", new THREE10.BufferAttribute(this.mistPositions, 3));
    this.mistGeo.setAttribute("aSize", new THREE10.BufferAttribute(this.mistSizes, 1));
    this.mistGeo.setAttribute("aAlpha", new THREE10.BufferAttribute(this.mistAlphas, 1));
    const mistMat = new THREE10.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uMap: { value: this.mistTexture },
        uPixelRatio: { value: dpr }
      },
      vertexShader: `
        attribute float aSize;
        attribute float aAlpha;
        uniform float uPixelRatio;
        varying float vAlpha;
        void main() {
          vAlpha = aAlpha;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          float dist = max(0.5, -mvPosition.z);
          gl_PointSize = clamp(aSize * (380.0 * uPixelRatio / dist), 1.0, 128.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.004) discard;
          vec4 tex = texture2D(uMap, gl_PointCoord);
          float a = tex.a * vAlpha;
          if (a <= 0.004) discard;
          gl_FragColor = vec4(tex.rgb, a);
        }
      `
    });
    this.mistPoints = new THREE10.Points(this.mistGeo, mistMat);
    this.mistPoints.frustumCulled = false;
    this.mistPoints.renderOrder = 4;
    this.group.add(this.mistPoints);
    this.frostTexture = createFrostCrystalTexture();
    this.particlePositions = new Float32Array(this.maxParticles * 3);
    this.particleSizes = new Float32Array(this.maxParticles);
    this.particleAlphas = new Float32Array(this.maxParticles);
    for (let i = 0; i < this.maxParticles; i++) {
      this.particles.push({
        pos: new THREE10.Vector3(0, -100, 0),
        vel: new THREE10.Vector3(),
        life: 0,
        maxLife: 0.55,
        baseSize: 0.11,
        phase: Math.random() * Math.PI * 2
      });
      this.particlePositions[i * 3 + 1] = -100;
      this.particleSizes[i] = 0;
      this.particleAlphas[i] = 0;
    }
    this.particleGeo = new THREE10.BufferGeometry();
    this.particleGeo.setAttribute("position", new THREE10.BufferAttribute(this.particlePositions, 3));
    this.particleGeo.setAttribute("aSize", new THREE10.BufferAttribute(this.particleSizes, 1));
    this.particleGeo.setAttribute("aAlpha", new THREE10.BufferAttribute(this.particleAlphas, 1));
    const particleMat = new THREE10.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uMap: { value: this.frostTexture },
        uPixelRatio: { value: dpr }
      },
      vertexShader: `
        attribute float aSize;
        attribute float aAlpha;
        uniform float uPixelRatio;
        varying float vAlpha;
        void main() {
          vAlpha = aAlpha;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          float dist = max(0.5, -mvPosition.z);
          gl_PointSize = clamp(aSize * (320.0 * uPixelRatio / dist), 1.0, 48.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.004) discard;
          vec4 tex = texture2D(uMap, gl_PointCoord);
          float a = tex.a * vAlpha;
          if (a <= 0.004) discard;
          gl_FragColor = vec4(tex.rgb, a);
        }
      `
    });
    this.particlePoints = new THREE10.Points(this.particleGeo, particleMat);
    this.particlePoints.frustumCulled = false;
    this.particlePoints.renderOrder = 5;
    this.group.add(this.particlePoints);
    this.goldenParticlePositions = new Float32Array(this.maxGoldenParticles * 3);
    for (let i = 0; i < this.maxGoldenParticles; i++) {
      this.goldenParticles.push({
        pos: new THREE10.Vector3(0, -100, 0),
        vel: new THREE10.Vector3(),
        life: 0,
        maxLife: 0.55,
        baseSize: 0.115,
        phase: 0
      });
      this.goldenParticlePositions[i * 3 + 1] = -100;
    }
    this.goldenParticleGeo = new THREE10.BufferGeometry();
    this.goldenParticleGeo.setAttribute(
      "position",
      new THREE10.BufferAttribute(this.goldenParticlePositions, 3)
    );
    const goldenParticleMat = new THREE10.PointsMaterial({
      color: new THREE10.Color("#ffd64a"),
      size: 0.115,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      sizeAttenuation: true
    });
    roundSparkle(goldenParticleMat);
    this.goldenParticlePoints = new THREE10.Points(this.goldenParticleGeo, goldenParticleMat);
    this.goldenParticlePoints.frustumCulled = false;
    this.goldenParticlePoints.renderOrder = 5;
    this.group.add(this.goldenParticlePoints);
    this.rainbowParticlePositions = new Float32Array(this.maxRainbowParticles * 3);
    this.rainbowParticleColors = new Float32Array(this.maxRainbowParticles * 3);
    for (let i = 0; i < this.maxRainbowParticles; i++) {
      this.rainbowParticles.push({
        pos: new THREE10.Vector3(0, -100, 0),
        vel: new THREE10.Vector3(),
        life: 0,
        maxLife: 0.65,
        baseSize: 0.13,
        phase: 0
      });
      this.rainbowParticlePositions[i * 3 + 1] = -100;
      this.rainbowParticleColors[i * 3] = 1;
      this.rainbowParticleColors[i * 3 + 1] = 1;
      this.rainbowParticleColors[i * 3 + 2] = 1;
    }
    this.rainbowParticleGeo = new THREE10.BufferGeometry();
    this.rainbowParticleGeo.setAttribute(
      "position",
      new THREE10.BufferAttribute(this.rainbowParticlePositions, 3)
    );
    this.rainbowParticleGeo.setAttribute(
      "color",
      new THREE10.BufferAttribute(this.rainbowParticleColors, 3)
    );
    const rainbowParticleMat = new THREE10.PointsMaterial({
      size: 0.135,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      sizeAttenuation: true
    });
    roundSparkle(rainbowParticleMat);
    this.rainbowParticlePoints = new THREE10.Points(this.rainbowParticleGeo, rainbowParticleMat);
    this.rainbowParticlePoints.frustumCulled = false;
    this.rainbowParticlePoints.renderOrder = 5;
    this.group.add(this.rainbowParticlePoints);
    this.shardGeo = new THREE10.OctahedronGeometry(0.115, 0);
    this.shardGeo.scale(1.18, 0.64, 0.88);
    this.shardMat = new THREE10.MeshPhysicalMaterial({
      color: new THREE10.Color("#ffffff"),
      roughness: 0.06,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      reflectivity: 0.95,
      transparent: true,
      opacity: 0.84
    });
    this.shardMesh = new THREE10.InstancedMesh(this.shardGeo, this.shardMat, this.maxShards);
    this.shardMesh.castShadow = !this.liteMode;
    this.shardMesh.receiveShadow = true;
    this.shardMesh.frustumCulled = false;
    this.shardMesh.renderOrder = 2;
    this.shardMesh.name = "IceShards";
    for (let i = 0; i < this.maxShards; i++) {
      this.shards.push({
        active: false,
        body: null,
        age: 0,
        maxLife: 5.5,
        baseScale: 1,
        inGlass: false,
        hasSplashed: false,
        hasLeftWetSpot: false
      });
      this.shardMesh.setMatrixAt(i, this._shardZeroMat);
      this.shardMesh.setColorAt(i, this._shardColor.set("#d4f2ff"));
    }
    this.shardMesh.instanceMatrix.needsUpdate = true;
    if (this.shardMesh.instanceColor) this.shardMesh.instanceColor.needsUpdate = true;
    this.group.add(this.shardMesh);
  }
  /** Updates the drink tint uniform used for subtle submerged waterline absorption on standard water ice */
  setDrinkColor(hex) {
    this.waterIceUniforms.uDrinkColor.value.set(hex);
  }
  setLiteMode(lite) {
    if (this.liteMode === lite) return;
    this.liteMode = lite;
    const t = this.nightModeAmount;
    for (const entry of this.waterIceMats) {
      entry.mat.transmission = 0;
      entry.mat.transparent = true;
      entry.mat.depthWrite = true;
      entry.mat.opacity = THREE10.MathUtils.lerp(entry.baseOpacity, Math.min(0.84, entry.baseOpacity + 0.04), t);
      entry.mat.envMapIntensity = THREE10.MathUtils.lerp(1.12, 1.22, t);
      entry.mat.clearcoat = 1;
      entry.mat.emissiveIntensity = 0.3 * t;
      entry.mat.needsUpdate = true;
    }
    for (const entry of this.iceMats) {
      entry.mat.transmission = 0;
      entry.mat.transparent = false;
      entry.mat.opacity = 1;
      entry.mat.envMapIntensity = THREE10.MathUtils.lerp(0.1, 0.55, t);
      entry.mat.clearcoat = THREE10.MathUtils.lerp(0.12, 0.92, t);
      entry.mat.emissiveIntensity = 0.42 * t;
      entry.mat.needsUpdate = true;
    }
    for (const entry of this.fruitMats) {
      entry.mat.transmission = 0;
      entry.mat.transparent = false;
      entry.mat.opacity = 1;
      entry.mat.envMapIntensity = THREE10.MathUtils.lerp(0.08, 0.52, t);
      entry.mat.clearcoat = THREE10.MathUtils.lerp(0.1, 0.92, t);
      entry.mat.emissiveIntensity = 0.42 * t;
      entry.mat.needsUpdate = true;
    }
    this.rainbowMat.transmission = 0;
    this.rainbowMat.iridescence = lite ? 0 : 0.35;
    this.rainbowMat.needsUpdate = true;
    this.surpriseShellMat.transmission = 0;
    this.surpriseShellMat.transparent = true;
    this.surpriseShellMat.opacity = THREE10.MathUtils.lerp(0.6, 0.66, t);
    this.surpriseShellMat.depthWrite = true;
    this.surpriseShellMat.envMapIntensity = THREE10.MathUtils.lerp(1.12, 1.22, t);
    this.surpriseShellMat.needsUpdate = true;
    this.shardMesh.castShadow = !lite;
  }
  /** Applies Night Mode vibrancy (color-matched emissive + glossy rim) to all ice cubes, frozen treats, and shards */
  setNightModeAmount(amount) {
    const t = THREE10.MathUtils.clamp(amount, 0, 1);
    if (Math.abs(this.nightModeAmount - t) < 1e-3 && t !== 0 && t !== 1) return;
    this.nightModeAmount = t;
    this.nightIceUniforms.uNightMix.value = t;
    const waterEnv = THREE10.MathUtils.lerp(1.12, 1.22, t);
    const waterEmissive = 0.3 * t;
    for (const entry of this.waterIceMats) {
      entry.mat.envMapIntensity = waterEnv;
      entry.mat.emissiveIntensity = waterEmissive;
      entry.mat.opacity = THREE10.MathUtils.lerp(
        entry.baseOpacity,
        Math.min(0.84, entry.baseOpacity + 0.04),
        t
      );
    }
    const iceEnv = THREE10.MathUtils.lerp(0.1, 0.55, t);
    const iceCoat = THREE10.MathUtils.lerp(0.12, 0.92, t);
    const iceEmissive = 0.42 * t;
    for (const entry of this.iceMats) {
      entry.mat.envMapIntensity = iceEnv;
      entry.mat.clearcoat = iceCoat;
      entry.mat.emissiveIntensity = iceEmissive;
    }
    const fruitEnv = THREE10.MathUtils.lerp(0.08, 0.52, t);
    const fruitCoat = THREE10.MathUtils.lerp(0.1, 0.92, t);
    const fruitEmissive = 0.42 * t;
    for (const entry of this.fruitMats) {
      entry.mat.envMapIntensity = fruitEnv;
      entry.mat.clearcoat = fruitCoat;
      entry.mat.emissiveIntensity = fruitEmissive;
    }
    const accentEnv = THREE10.MathUtils.lerp(0.12, 0.48, t);
    const accentCoat = THREE10.MathUtils.lerp(0.14, 0.65, t);
    for (const entry of this.accentMats) {
      entry.mat.emissiveIntensity = entry.nightEmissive * t;
      if (entry.isPhysical) {
        const phys = entry.mat;
        phys.envMapIntensity = accentEnv;
        phys.clearcoat = accentCoat;
      }
    }
    this.surpriseShellMat.envMapIntensity = waterEnv;
    this.surpriseShellMat.opacity = THREE10.MathUtils.lerp(0.6, 0.66, t);
    this.surpriseShellMat.emissiveIntensity = THREE10.MathUtils.lerp(0.03, 0.28, t);
    if (t <= 1e-3) {
      this.shardMat.emissive.setRGB(0, 0, 0);
      this.shardMat.emissiveIntensity = 0;
    } else {
      this.shardMat.emissive.copy(this._nightIceGlow);
      this.shardMat.emissiveIntensity = 1.65 * t;
    }
  }
  computeThreshold(col, row) {
    const { cx, cz } = getCavityLocalOffset(col, row, this.level.tray);
    const distFromCenter = Math.hypot(
      cx / Math.max(0.01, this.level.tray.halfW),
      cz / Math.max(0.01, this.level.tray.halfD)
    );
    const centerPenalty = distFromCenter < 0.3 ? 0.06 : distFromCenter > 0.68 ? -0.02 : 0.01;
    return this.level.tray.releaseThresholdBase + centerPenalty + this.thresholdRng() * 0.07;
  }
  clearAllShards() {
    let anyCleared = false;
    for (let i = 0; i < this.maxShards; i++) {
      const s = this.shards[i];
      if (s.body) {
        this.world.removeRigidBody(s.body);
        s.body = null;
      }
      if (s.active) {
        s.active = false;
        this.shardMesh.setMatrixAt(i, this._shardZeroMat);
        anyCleared = true;
      }
    }
    if (anyCleared) {
      this.shardMesh.instanceMatrix.needsUpdate = true;
    }
  }
  resetAll(tray, deform) {
    this.activeReveals.length = 0;
    this.clearAllShards();
    for (const cube of this.cubes) {
      cube.status = "seated";
      cube.threshold = this.computeThreshold(cube.col, cube.row);
      cube.bond = 1;
      cube.peakStress = 0;
      cube.strain = 0;
      cube.settledTime = 0;
      cube.airTime = 0;
      cube.lastStrainSoundAt = 0;
      cube.hasSplashed = false;
      cube.shattered = false;
      cube.cracked = false;
      cube.meltProgress = 0;
      cube.meltPuddleTimer = 0;
      cube.meltPuddleCount = 0;
      cube.surpriseRevealed = false;
      cube.hitRim = false;
      cube.poppedTwistId = 0;
      cube.countedLanding = false;
      cube.countedMiss = false;
      cube.submergedFrac = 0;
      cube.mistTrailTimer = 0;
      cube.frostTrailTimer = 0;
      cube.mesh.visible = true;
      cube.mesh.scale.setScalar(1);
      if (cube.surpriseMesh) {
        if (cube.surpriseMesh.parent !== cube.mesh) {
          cube.surpriseMesh.parent?.remove(cube.surpriseMesh);
          cube.mesh.add(cube.surpriseMesh);
        }
        cube.surpriseMesh.position.set(0, 0, 0);
        cube.surpriseMesh.rotation.set(0, 0, 0);
        cube.surpriseMesh.scale.setScalar(1);
        cube.surpriseMesh.visible = true;
      }
      cube.body.setBodyType(RAPIER3.RigidBodyType.KinematicPositionBased, false);
      cube.body.setLinvel({ x: 0, y: 0, z: 0 }, false);
      cube.body.setAngvel({ x: 0, y: 0, z: 0 }, false);
      const collider = this.world.getCollider(cube.colliderHandle);
      if (collider) collider.setEnabled(false);
      const tf = tray.getCavityTransform(cube.col, cube.row, deform);
      cube.mesh.position.copy(tf.worldPos);
      cube.mesh.quaternion.copy(tf.worldQuat);
      cube.body.setTranslation({ x: tf.worldPos.x, y: tf.worldPos.y, z: tf.worldPos.z }, false);
      cube.body.setRotation(
        { x: tf.worldQuat.x, y: tf.worldQuat.y, z: tf.worldQuat.z, w: tf.worldQuat.w },
        false
      );
    }
    for (let i = 0; i < this.maxParticles; i++) {
      this.particles[i].life = 0;
      this.particlePositions[i * 3 + 1] = -100;
      this.particleSizes[i] = 0;
      this.particleAlphas[i] = 0;
    }
    this.particleGeo.getAttribute("position").needsUpdate = true;
    this.particleGeo.getAttribute("aSize").needsUpdate = true;
    this.particleGeo.getAttribute("aAlpha").needsUpdate = true;
    for (let i = 0; i < this.maxMistParticles; i++) {
      this.mistParticles[i].life = 0;
      this.mistPositions[i * 3 + 1] = -100;
      this.mistSizes[i] = 0;
      this.mistAlphas[i] = 0;
    }
    this.mistGeo.getAttribute("position").needsUpdate = true;
    this.mistGeo.getAttribute("aSize").needsUpdate = true;
    this.mistGeo.getAttribute("aAlpha").needsUpdate = true;
    for (let i = 0; i < this.maxGoldenParticles; i++) {
      this.goldenParticles[i].life = 0;
      this.goldenParticlePositions[i * 3 + 1] = -100;
    }
    this.goldenParticleGeo.getAttribute("position").needsUpdate = true;
    for (let i = 0; i < this.maxRainbowParticles; i++) {
      this.rainbowParticles[i].life = 0;
      this.rainbowParticlePositions[i * 3 + 1] = -100;
    }
    this.rainbowParticleGeo.getAttribute("position").needsUpdate = true;
  }
  spawnRainbowBurst(origin, count = 26) {
    const spectrum = [
      [1, 0.36, 0.56],
      [1, 0.76, 0.22],
      [0.32, 0.92, 0.56],
      [0.27, 0.8, 1],
      [0.72, 0.46, 1],
      [1, 0.94, 0.42]
    ];
    for (let i = 0; i < count; i++) {
      const idx = this.rainbowParticleCursor;
      const p = this.rainbowParticles[idx];
      this.rainbowParticleCursor = (this.rainbowParticleCursor + 1) % this.maxRainbowParticles;
      const angle = i / Math.max(1, count) * Math.PI * 2 + Math.random() * 0.45;
      const radSpeed = 0.9 + Math.random() * 2.1;
      p.pos.set(
        origin.x + Math.cos(angle) * 0.14,
        origin.y + Math.random() * 0.16,
        origin.z + Math.sin(angle) * 0.14
      );
      p.vel.set(
        Math.cos(angle) * radSpeed,
        1.7 + Math.random() * 2.5,
        Math.sin(angle) * radSpeed
      );
      p.maxLife = 0.52 + Math.random() * 0.36;
      p.life = p.maxLife;
      const c = spectrum[i % spectrum.length];
      this.rainbowParticleColors[idx * 3] = c[0];
      this.rainbowParticleColors[idx * 3 + 1] = c[1];
      this.rainbowParticleColors[idx * 3 + 2] = c[2];
    }
    this.rainbowParticleGeo.getAttribute("color").needsUpdate = true;
  }
  spawnShardsAt(origin, baseVel, count, colorHex, isRainbow, scaleMul = 1) {
    if (this.physicsDetached) return;
    const rainbowPalette = ["#00d4ff", "#3b66ff", "#9b2cff", "#ff1f96", "#ffae19"];
    for (let k = 0; k < count; k++) {
      const idx = this.shardCursor;
      this.shardCursor = (this.shardCursor + 1) % this.maxShards;
      const shard = this.shards[idx];
      if (shard.body) {
        this.world.removeRigidBody(shard.body);
        shard.body = null;
      }
      const angle = k / Math.max(1, count) * Math.PI * 2 + Math.random() * 0.9;
      const ox = Math.cos(angle) * 0.08;
      const oz = Math.sin(angle) * 0.08;
      const bodyDesc = RAPIER3.RigidBodyDesc.dynamic().setTranslation(origin.x + ox, Math.max(0.08, origin.y + 0.04), origin.z + oz).setLinearDamping(0.45).setAngularDamping(0.65);
      const body = this.world.createRigidBody(bodyDesc);
      const baseScale = (0.72 + Math.random() * 0.45) * scaleMul;
      const colDesc = RAPIER3.ColliderDesc.cuboid(
        0.095 * baseScale,
        0.06 * baseScale,
        0.08 * baseScale
      ).setDensity(0.85).setFriction(0.28).setRestitution(0.26);
      this.world.createCollider(colDesc, body);
      const burstSpeed = 0.85 + Math.random() * 1.15;
      body.setLinvel(
        {
          x: baseVel.x * 0.42 + Math.cos(angle) * burstSpeed,
          y: Math.max(0.95, Math.abs(baseVel.y) * 0.34 + 0.75 + Math.random() * 0.85),
          z: baseVel.z * 0.42 + Math.sin(angle) * burstSpeed
        },
        true
      );
      body.setAngvel(
        {
          x: (Math.random() - 0.5) * 14,
          y: (Math.random() - 0.5) * 14,
          z: (Math.random() - 0.5) * 14
        },
        true
      );
      shard.active = true;
      shard.body = body;
      shard.age = 0;
      shard.maxLife = 5.2 + Math.random() * 1.8;
      shard.baseScale = baseScale;
      shard.inGlass = false;
      shard.hasSplashed = false;
      shard.hasLeftWetSpot = false;
      const tint = isRainbow ? rainbowPalette[k % rainbowPalette.length] : colorHex;
      this.shardMesh.setColorAt(idx, this._shardColor.set(tint));
    }
    if (this.shardMesh.instanceColor) this.shardMesh.instanceColor.needsUpdate = true;
  }
  /**
   * Evaluates high-impact collisions on the wooden table or glass rim.
   * Hard table hits shatter the cube into 3 lightweight dynamic ice shards;
   * hard rim hits chip off 2 crystal shards while keeping the cube playable.
   */
  handleHardImpact(cube, impactSpeed, surface) {
    if (cube.wobble || cube.shattered || cube.status === "seated" || cube.status === "in_glass") {
      return "none";
    }
    const p = cube.body.translation();
    const v2 = cube.body.linvel();
    this._spawnPos.set(p.x, p.y, p.z);
    if (surface === "table" && impactSpeed >= 4.55) {
      cube.shattered = true;
      cube.cracked = true;
      cube.status = "missed";
      cube.settledTime = 1;
      cube.mesh.visible = false;
      cube.body.setLinvel({ x: 0, y: 0, z: 0 }, false);
      cube.body.setAngvel({ x: 0, y: 0, z: 0 }, false);
      const col = this.world.getCollider(cube.colliderHandle);
      if (col) col.setEnabled(false);
      this.spawnShardsAt(this._spawnPos, v2, 3, cube.baseColorHex, cube.isRainbow, 1.05);
      this.spawnFrostBurst(this._spawnPos, 12);
      this.spawnColdMistBurst(this._spawnPos, 5);
      if (cube.isRainbow) {
        this.spawnRainbowBurst(this._spawnPos, 16);
      }
      return "shatter";
    }
    if (surface === "rim" && !cube.cracked && impactSpeed >= 4.25) {
      cube.cracked = true;
      cube.meltProgress = Math.min(0.24, cube.meltProgress + 0.12);
      cube.mesh.scale.setScalar(1 - cube.meltProgress * 0.55);
      this.spawnShardsAt(this._spawnPos, v2, 2, cube.baseColorHex, cube.isRainbow, 0.72);
      this.spawnFrostBurst(this._spawnPos, 8);
      if (cube.isRainbow) {
        this.spawnRainbowBurst(this._spawnPos, 10);
      }
      return "crack";
    }
    return "none";
  }
  spawnFrostBurst(origin, count = 8, inheritVel) {
    for (let i = 0; i < count; i++) {
      const p = this.particles[this.particleCursor];
      this.particleCursor = (this.particleCursor + 1) % this.maxParticles;
      p.pos.copy(origin).addScaledVector(
        this._wiggle.set(Math.random() - 0.5, (Math.random() - 0.25) * 0.55, Math.random() - 0.5),
        0.18
      );
      p.vel.set(
        (Math.random() - 0.5) * 1.45,
        0.45 + Math.random() * 1.15,
        (Math.random() - 0.5) * 1.45
      );
      if (inheritVel) {
        p.vel.addScaledVector(inheritVel, 0.22);
      }
      p.maxLife = 0.42 + Math.random() * 0.34;
      p.life = p.maxLife;
      p.baseSize = 0.085 + Math.random() * 0.065;
      p.phase = Math.random() * Math.PI * 2;
    }
  }
  /** Emits subtle chilled vapor puffs billowing softly off a popping cavity or airborne cube */
  spawnColdMistBurst(origin, count = 5, inheritVel, isTrail = false) {
    for (let i = 0; i < count; i++) {
      const m = this.mistParticles[this.mistCursor];
      this.mistCursor = (this.mistCursor + 1) % this.maxMistParticles;
      const spread = isTrail ? 0.1 : 0.16;
      m.pos.set(
        origin.x + (Math.random() - 0.5) * spread,
        origin.y + (Math.random() - 0.35) * spread * 0.8,
        origin.z + (Math.random() - 0.5) * spread
      );
      const speedScale = isTrail ? 0.36 : 0.72;
      m.vel.set(
        (Math.random() - 0.5) * speedScale,
        (isTrail ? 0.08 : 0.28) + Math.random() * (isTrail ? 0.18 : 0.42),
        (Math.random() - 0.5) * speedScale
      );
      if (inheritVel) {
        m.vel.addScaledVector(inheritVel, isTrail ? 0.18 : 0.12);
      }
      m.maxLife = isTrail ? 0.52 + Math.random() * 0.28 : 0.68 + Math.random() * 0.38;
      m.life = m.maxLife;
      m.startSize = isTrail ? 0.2 + Math.random() * 0.08 : 0.28 + Math.random() * 0.1;
      m.endSize = isTrail ? 0.5 + Math.random() * 0.18 : 0.72 + Math.random() * 0.24;
      m.maxAlpha = isTrail ? 0.3 + Math.random() * 0.1 : 0.42 + Math.random() * 0.12;
      m.phase = Math.random() * Math.PI * 2;
    }
  }
  spawnGoldenBurst(origin, count = 16) {
    for (let i = 0; i < count; i++) {
      const p = this.goldenParticles[this.goldenParticleCursor];
      this.goldenParticleCursor = (this.goldenParticleCursor + 1) % this.maxGoldenParticles;
      const angle = i / Math.max(1, count) * Math.PI * 2 + Math.random() * 0.5;
      const radSpeed = 0.8 + Math.random() * 1.9;
      p.pos.set(
        origin.x + Math.cos(angle) * 0.14,
        origin.y + Math.random() * 0.16,
        origin.z + Math.sin(angle) * 0.14
      );
      p.vel.set(
        Math.cos(angle) * radSpeed,
        1.5 + Math.random() * 2.4,
        Math.sin(angle) * radSpeed
      );
      p.maxLife = 0.48 + Math.random() * 0.34;
      p.life = p.maxLife;
    }
  }
  /** Pops the hidden Frozen Surprise object out of the cube so it floats and sparkles above the glass */
  revealSurprise(cube) {
    if (!cube.surpriseKind || cube.surpriseRevealed) return false;
    cube.surpriseRevealed = true;
    cube.mesh.getWorldPosition(this._revealPos);
    this.spawnGoldenBurst(this._revealPos, 18);
    this.spawnFrostBurst(this._revealPos, 10);
    this.spawnColdMistBurst(this._revealPos, 4);
    if (cube.surpriseMesh) {
      cube.surpriseMesh.parent?.remove(cube.surpriseMesh);
      this.group.add(cube.surpriseMesh);
      cube.surpriseMesh.position.copy(this._revealPos);
      cube.surpriseMesh.scale.setScalar(1.25);
      cube.surpriseMesh.visible = true;
      this.activeReveals.push({
        mesh: cube.surpriseMesh,
        cube,
        age: 0,
        duration: 1.55,
        startPos: this._revealPos.clone()
      });
    }
    return true;
  }
  /** Applies interpolated replay poses directly to cube meshes (used during Satisfying Replay) */
  applyReplayPoses(poses) {
    const n = Math.min(this.cubes.length, poses.length);
    for (let i = 0; i < n; i++) {
      const pose = poses[i];
      const mesh = this.cubes[i].mesh;
      mesh.position.set(pose.x, pose.y, pose.z);
      mesh.quaternion.set(pose.qx, pose.qy, pose.qz, pose.qw);
      mesh.visible = pose.visible;
    }
  }
  /** Restores cube meshes from their live Rapier physics bodies after exiting Replay */
  restoreLivePoses() {
    for (const cube of this.cubes) {
      const t = cube.body.translation();
      const r = cube.body.rotation();
      cube.mesh.position.set(t.x, t.y, t.z);
      cube.mesh.quaternion.set(r.x, r.y, r.z, r.w);
      cube.mesh.visible = !cube.shattered;
    }
  }
  step(dt, timeSec, tray, glass, deform, canPop, onPop, onMicroStrain, onLiquidSplash, onPieceLandedInGlass, onPieceMissed, onTableMelt) {
    this.stepBleed(dt);
    const goldPulse = Math.sin(timeSec * 5) * 0.5 + 0.5;
    this.goldenMat.emissiveIntensity = 0.24 + 0.22 * goldPulse + this.nightModeAmount * (1.25 + 0.35 * goldPulse);
    this.rainbowUniforms.uRainbowTime.value = timeSec;
    this.waterIceUniforms.uLiquidSurfaceY.value = glass.liquidSurfaceY;
    this.waterIceUniforms.uGlassCenterXZ.value.set(glass.center.x, glass.center.z);
    this.waterIceUniforms.uGlassRadiusSq.value = glass.topOuterR * glass.topOuterR;
    const surpriseGlint = 0.02 + 0.06 * Math.pow(Math.sin(timeSec * 3.4) * 0.5 + 0.5, 3) + 0.24 * this.nightModeAmount;
    this.surpriseShellMat.emissiveIntensity = surpriseGlint;
    this.surpriseStarMat.emissiveIntensity = 0.45 + 0.45 * (Math.sin(timeSec * 5.5) * 0.5 + 0.5);
    this.surpriseCoinMat.emissiveIntensity = 0.4 + 0.4 * (Math.sin(timeSec * 4.8) * 0.5 + 0.5);
    this.surpriseFruitMat.emissiveIntensity = 0.35 + 0.35 * (Math.sin(timeSec * 4.2) * 0.5 + 0.5);
    const posAttr = this.particleGeo.getAttribute("position");
    const sizeAttr = this.particleGeo.getAttribute("aSize");
    const alphaAttr = this.particleGeo.getAttribute("aAlpha");
    let particlesDirty = false;
    const frostDrag = Math.max(0.75, 1 - 1.65 * dt);
    for (let i = 0; i < this.maxParticles; i++) {
      const p = this.particles[i];
      if (p.life > 0) {
        p.life -= dt;
        if (p.life <= 0) {
          this.particlePositions[i * 3 + 1] = -100;
          this.particleSizes[i] = 0;
          this.particleAlphas[i] = 0;
        } else {
          const frac = 1 - p.life / p.maxLife;
          p.vel.multiplyScalar(frostDrag);
          p.vel.y -= 1.45 * dt;
          p.pos.x += (p.vel.x + Math.sin(timeSec * 7.5 + p.phase) * 0.12) * dt;
          p.pos.y += p.vel.y * dt;
          p.pos.z += (p.vel.z + Math.cos(timeSec * 6.8 + p.phase) * 0.12) * dt;
          this.particlePositions[i * 3] = p.pos.x;
          this.particlePositions[i * 3 + 1] = p.pos.y;
          this.particlePositions[i * 3 + 2] = p.pos.z;
          const fadeIn = Math.min(1, frac / 0.12);
          const fadeOut = 1 - Math.max(0, (frac - 0.35) / 0.65);
          const twinkle = 0.72 + 0.28 * Math.sin(timeSec * 16 + p.phase);
          this.particleSizes[i] = p.baseSize * (0.75 + 0.35 * (1 - frac));
          this.particleAlphas[i] = fadeIn * fadeOut * twinkle * 0.88;
        }
        particlesDirty = true;
      }
    }
    if (particlesDirty) {
      posAttr.needsUpdate = true;
      sizeAttr.needsUpdate = true;
      alphaAttr.needsUpdate = true;
    }
    const mistPosAttr = this.mistGeo.getAttribute("position");
    const mistSizeAttr = this.mistGeo.getAttribute("aSize");
    const mistAlphaAttr = this.mistGeo.getAttribute("aAlpha");
    let mistDirty = false;
    const mistDrag = Math.max(0.7, 1 - 2.35 * dt);
    for (let i = 0; i < this.maxMistParticles; i++) {
      const m = this.mistParticles[i];
      if (m.life > 0) {
        m.life -= dt;
        if (m.life <= 0) {
          this.mistPositions[i * 3 + 1] = -100;
          this.mistSizes[i] = 0;
          this.mistAlphas[i] = 0;
        } else {
          const frac = 1 - m.life / m.maxLife;
          m.vel.multiplyScalar(mistDrag);
          m.vel.y -= 0.38 * dt;
          m.pos.x += (m.vel.x + Math.sin(timeSec * 3.2 + m.phase) * 0.08) * dt;
          m.pos.y += m.vel.y * dt;
          m.pos.z += (m.vel.z + Math.cos(timeSec * 2.9 + m.phase) * 0.08) * dt;
          this.mistPositions[i * 3] = m.pos.x;
          this.mistPositions[i * 3 + 1] = m.pos.y;
          this.mistPositions[i * 3 + 2] = m.pos.z;
          const expandT = 1 - Math.pow(1 - frac, 2);
          this.mistSizes[i] = THREE10.MathUtils.lerp(m.startSize, m.endSize, expandT);
          const fadeIn = Math.min(1, frac / 0.14);
          const fadeOut = Math.pow(Math.max(0, 1 - frac), 1.35);
          this.mistAlphas[i] = fadeIn * fadeOut * m.maxAlpha;
        }
        mistDirty = true;
      }
    }
    if (mistDirty) {
      mistPosAttr.needsUpdate = true;
      mistSizeAttr.needsUpdate = true;
      mistAlphaAttr.needsUpdate = true;
    }
    const goldPosAttr = this.goldenParticleGeo.getAttribute("position");
    let goldDirty = false;
    for (let i = 0; i < this.maxGoldenParticles; i++) {
      const p = this.goldenParticles[i];
      if (p.life > 0) {
        p.life -= dt;
        if (p.life <= 0) {
          this.goldenParticlePositions[i * 3 + 1] = -100;
        } else {
          p.vel.y -= 3.6 * dt;
          p.pos.addScaledVector(p.vel, dt);
          this.goldenParticlePositions[i * 3] = p.pos.x;
          this.goldenParticlePositions[i * 3 + 1] = p.pos.y;
          this.goldenParticlePositions[i * 3 + 2] = p.pos.z;
        }
        goldDirty = true;
      }
    }
    if (goldDirty) goldPosAttr.needsUpdate = true;
    const rainbowPosAttr = this.rainbowParticleGeo.getAttribute("position");
    let rainbowDirty = false;
    for (let i = 0; i < this.maxRainbowParticles; i++) {
      const p = this.rainbowParticles[i];
      if (p.life > 0) {
        p.life -= dt;
        if (p.life <= 0) {
          this.rainbowParticlePositions[i * 3 + 1] = -100;
        } else {
          p.vel.y -= 3.2 * dt;
          p.pos.addScaledVector(p.vel, dt);
          this.rainbowParticlePositions[i * 3] = p.pos.x;
          this.rainbowParticlePositions[i * 3 + 1] = p.pos.y;
          this.rainbowParticlePositions[i * 3 + 2] = p.pos.z;
        }
        rainbowDirty = true;
      }
    }
    if (rainbowDirty) rainbowPosAttr.needsUpdate = true;
    let shardsDirty = false;
    for (let i = 0; i < this.maxShards; i++) {
      const s = this.shards[i];
      if (!s.active || !s.body) continue;
      s.age += dt;
      const t = s.body.translation();
      const r = s.body.rotation();
      const inGlassNow = this.isInsideGlass(t.x, t.y, t.z, glass);
      if (inGlassNow && !s.inGlass) {
        s.inGlass = true;
        s.maxLife = Math.min(s.maxLife, s.age + 3);
        if (!s.hasSplashed) {
          s.hasSplashed = true;
          if (onLiquidSplash) {
            this._splashPos.set(t.x, glass.liquidSurfaceY, t.z);
            onLiquidSplash(this._splashPos, 0.9);
          }
        }
      }
      if (s.inGlass && t.y < glass.liquidSurfaceY) {
        const mass = s.body.mass();
        const lv = s.body.linvel();
        s.body.applyImpulse(
          {
            x: -lv.x * 2.4 * mass * dt,
            y: (9.81 * 1.12 - lv.y * 3) * mass * dt,
            z: -lv.z * 2.4 * mass * dt
          },
          true
        );
      } else if (!s.inGlass && !s.hasLeftWetSpot && t.y < 0.16 && t.y > -0.05 && s.age > 0.45) {
        s.hasLeftWetSpot = true;
        if (onTableMelt) {
          onTableMelt(t.x, t.z, 0.16);
        }
      }
      if (s.age >= s.maxLife || t.y < -2) {
        this.world.removeRigidBody(s.body);
        s.body = null;
        s.active = false;
        this.shardMesh.setMatrixAt(i, this._shardZeroMat);
        shardsDirty = true;
      } else {
        const lifeFrac = s.age / s.maxLife;
        const meltScale = lifeFrac > 0.55 ? 1 - (lifeFrac - 0.55) / 0.45 : 1;
        const sc = Math.max(0.01, s.baseScale * meltScale);
        this._shardPos.set(t.x, t.y, t.z);
        this._shardQuat.set(r.x, r.y, r.z, r.w);
        this._shardScale.setScalar(sc);
        this._shardMat4.compose(this._shardPos, this._shardQuat, this._shardScale);
        this.shardMesh.setMatrixAt(i, this._shardMat4);
        shardsDirty = true;
      }
    }
    if (shardsDirty) {
      this.shardMesh.instanceMatrix.needsUpdate = true;
    }
    for (let i = this.activeReveals.length - 1; i >= 0; i--) {
      const rev = this.activeReveals[i];
      rev.age += dt;
      const t = Math.min(1, rev.age / rev.duration);
      const lift = (1 - Math.pow(1 - t, 3)) * 0.92;
      const scale = t < 0.25 ? THREE10.MathUtils.lerp(1, 2.25, t / 0.25) : t > 0.78 ? THREE10.MathUtils.lerp(2.25, 0.01, (t - 0.78) / 0.22) : 2.25 + Math.sin(t * 14) * 0.12;
      rev.mesh.position.set(rev.startPos.x, rev.startPos.y + lift, rev.startPos.z);
      rev.mesh.rotation.y += dt * 6.5;
      rev.mesh.rotation.x = Math.sin(rev.age * 4) * 0.25;
      rev.mesh.scale.setScalar(Math.max(0.01, scale));
      if (t >= 1) {
        rev.mesh.visible = false;
        this.activeReveals.splice(i, 1);
      }
    }
    const jelly = !!this.level.fx?.jelly;
    for (const cube of this.cubes) {
      if (cube.status === "seated") {
        const tf = tray.getCavityTransform(cube.col, cube.row, deform);
        const effectiveStrain = tf.localStrain + Math.min(0.45, deform.snapSpeed * 0.13);
        cube.strain = effectiveStrain;
        if (effectiveStrain >= cube.threshold * 0.8) {
          const instantStress = deform.effort + Math.max(0, deform.snapSpeed - 1.6) * 0.3;
          cube.peakStress = Math.max(cube.peakStress, instantStress);
        } else if (deform.effort < 0.25) {
          cube.peakStress = Math.max(0, cube.peakStress - dt * 2.5);
        }
        if (canPop && effectiveStrain >= cube.threshold) {
          const overThresh = effectiveStrain - cube.threshold;
          const drainRate = 5.2 + overThresh * 13.5 + Math.max(0, deform.snapSpeed - 1.5) * 3.8;
          cube.bond = Math.max(0, cube.bond - drainRate * dt);
        } else if (effectiveStrain < cube.threshold * 0.55) {
          cube.bond = Math.min(1, cube.bond + dt * 1.4);
        }
        const strainRatio = Math.min(1, effectiveStrain / cube.threshold);
        const loosenLift = (1 - cube.bond) * 0.085;
        cube.wobble?.hold(dt, Math.min(1, Math.max(0, (strainRatio - 0.25) / 0.75) * 0.85 + (1 - cube.bond) * 0.3), timeSec, cube.index);
        if (strainRatio > 0.32 || loosenLift > 4e-3) {
          const jitterAmp = (Math.max(0, strainRatio - 0.32) * 0.032 + (1 - cube.bond) * 0.018) * (jelly ? 0.3 : 1);
          const phase = timeSec * 46 + cube.index * 1.9;
          this._wiggle.set(
            Math.sin(phase) * jitterAmp,
            Math.max(0, strainRatio - 0.32) * 0.055 + loosenLift,
            Math.cos(phase * 1.15) * jitterAmp
          );
          tf.worldPos.add(this._wiggle);
          if (canPop && strainRatio > 0.62 && timeSec - cube.lastStrainSoundAt > 0.32) {
            cube.lastStrainSoundAt = timeSec;
            onMicroStrain();
          }
        }
        cube.mesh.position.copy(tf.worldPos);
        cube.mesh.quaternion.copy(tf.worldQuat);
        cube.body.setNextKinematicTranslation({
          x: tf.worldPos.x,
          y: tf.worldPos.y,
          z: tf.worldPos.z
        });
        cube.body.setNextKinematicRotation({
          x: tf.worldQuat.x,
          y: tf.worldQuat.y,
          z: tf.worldQuat.z,
          w: tf.worldQuat.w
        });
        if (canPop && cube.bond <= 0) {
          this.popCube(
            cube,
            tf.worldPos,
            tf.worldNormal,
            tf.worldQuat,
            glass,
            deform,
            onPop
          );
        }
      } else if (cube.shattered) {
        cube.status = "missed";
        cube.settledTime = 1;
        if (!cube.countedMiss) {
          cube.countedMiss = true;
          if (onPieceMissed) {
            onPieceMissed(cube);
          }
        }
      } else {
        cube.airTime += dt;
        const t = cube.body.translation();
        const r = cube.body.rotation();
        cube.mesh.position.set(t.x, t.y, t.z);
        cube.mesh.quaternion.set(r.x, r.y, r.z, r.w);
        const lv = cube.body.linvel();
        const av = cube.body.angvel();
        cube.wobble?.free(dt, lv.x, lv.y, lv.z, cube.submergedFrac);
        const speed = Math.hypot(lv.x, lv.y, lv.z);
        const angSpeed = Math.hypot(av.x, av.y, av.z);
        const inGlassNow = this.isInsideGlass(t.x, t.y, t.z, glass);
        let worldHalfY;
        if (cube.isSphere) {
          worldHalfY = cube.halfExtents[1];
        } else {
          const r10 = 2 * (r.x * r.y + r.w * r.z);
          const r11 = 1 - 2 * (r.x * r.x + r.z * r.z);
          const r12 = 2 * (r.y * r.z - r.w * r.x);
          worldHalfY = Math.abs(r10) * cube.halfExtents[0] + Math.abs(r11) * cube.halfExtents[1] + Math.abs(r12) * cube.halfExtents[2];
        }
        worldHalfY = Math.max(0.06, worldHalfY);
        const wave = inGlassNow ? glass.waveAt(t.x, t.z) : 0;
        const localSurfY = glass.liquidSurfaceY + Math.sin(glass.tiltZ) * (t.x - glass.center.x) + wave * 0.55;
        const submergedDepth = localSurfY - (t.y - worldHalfY);
        if (inGlassNow && submergedDepth > 0) {
          const subFrac = Math.min(1, submergedDepth / (2 * worldHalfY));
          cube.submergedFrac = subFrac;
          if (subFrac < 0.98 && cube.hasSplashed) glass.stir(t.x, t.z, lv.y, dt);
          if (!cube.hasSplashed) {
            cube.hasSplashed = true;
            if (onLiquidSplash) {
              this._splashPos.set(t.x, localSurfY, t.z);
              onLiquidSplash(this._splashPos, Math.max(1.2, speed), cube);
            }
          }
          const mass = cube.body.mass();
          const gravity = 9.81;
          const buoyAccel = gravity * cube.buoyancyRatio * subFrac;
          const relVx = lv.x - glass.velX;
          const relVz = lv.z - glass.velZ;
          const verticalDragAccel = -lv.y * (2.6 * subFrac);
          const horizDragRate = 1.6 * subFrac;
          cube.body.applyImpulse(
            {
              x: -relVx * horizDragRate * mass * dt,
              y: (buoyAccel + verticalDragAccel) * mass * dt,
              z: -relVz * horizDragRate * mass * dt
            },
            true
          );
          cube.body.setLinearDamping(0.3 + 1.45 * subFrac);
          cube.body.setAngularDamping(0.42 + 2.45 * subFrac);
        } else {
          cube.submergedFrac = 0;
          if (!inGlassNow && t.y < 0.34 && t.y > -0.1) {
            cube.body.setLinearDamping(this.level.ice.tableLinearDamping);
            cube.body.setAngularDamping(this.level.ice.tableAngularDamping);
          } else {
            cube.body.setLinearDamping(0.3);
            cube.body.setAngularDamping(0.42);
          }
        }
        const isSlow = speed < 0.14 && angSpeed < 0.45;
        const outOfBounds = t.y < -1.5 || Math.hypot(t.x, t.z) > 7.5;
        if (isSlow || outOfBounds || cube.airTime > 5.8) {
          cube.settledTime += dt;
        } else {
          cube.settledTime = Math.max(0, cube.settledTime - dt * 2);
        }
        if (inGlassNow) {
          cube.status = "in_glass";
          if (!cube.countedLanding) {
            cube.countedLanding = true;
            if (onPieceLandedInGlass) {
              onPieceLandedInGlass(cube);
            }
          }
          if (cube.meltProgress < 0.28) {
            cube.meltProgress = Math.min(0.28, cube.meltProgress + dt * 0.014);
            cube.mesh.scale.setScalar(1 - cube.meltProgress * 0.55);
          }
        } else if (cube.settledTime >= 0.45 || outOfBounds) {
          cube.status = "missed";
          if (!cube.countedMiss) {
            cube.countedMiss = true;
            if (onPieceMissed) {
              onPieceMissed(cube);
            }
          }
          if (!outOfBounds && t.y < 0.38 && t.y > -0.12) {
            if (cube.meltProgress < 0.38) {
              cube.meltProgress = Math.min(0.38, cube.meltProgress + dt * 0.028);
              cube.mesh.scale.setScalar(1 - cube.meltProgress * 0.58);
            }
            if (cube.meltPuddleCount < 3) {
              cube.meltPuddleTimer += dt;
              if (cube.meltPuddleTimer >= (cube.meltPuddleCount === 0 ? 0.5 : 2.4)) {
                cube.meltPuddleTimer = 0;
                cube.meltPuddleCount += 1;
                if (onTableMelt) {
                  onTableMelt(t.x, t.z, 0.22 + cube.meltPuddleCount * 0.075);
                }
              }
            }
          }
        } else {
          cube.status = "airborne";
          if (!jelly && !this.level.fx?.glow && cube.airTime < 1.15 && t.y > 0.35 && speed > 0.65) {
            cube.mistTrailTimer -= dt;
            cube.frostTrailTimer -= dt;
            if (cube.mistTrailTimer <= 0) {
              cube.mistTrailTimer = 0.085 + Math.random() * 0.04;
              this._trailPos.set(t.x, t.y, t.z);
              this._trailVel.set(lv.x, lv.y, lv.z);
              this.spawnColdMistBurst(this._trailPos, 1, this._trailVel, true);
            }
            if (cube.frostTrailTimer <= 0) {
              cube.frostTrailTimer = 0.06 + Math.random() * 0.035;
              this._trailPos.set(t.x, t.y, t.z);
              this._trailVel.set(lv.x, lv.y, lv.z);
              this.spawnFrostBurst(this._trailPos, 1, this._trailVel);
            }
          }
        }
      }
    }
  }
  popCube(cube, worldPos, worldNormal, worldQuat, glass, deform, onPop) {
    cube.status = "airborne";
    cube.airTime = 0;
    cube.settledTime = 0;
    cube.hasSplashed = false;
    cube.countedLanding = false;
    cube.countedMiss = false;
    cube.mistTrailTimer = 0.04;
    cube.frostTrailTimer = 0.03;
    const sweetMax = this.level.tray.sweetMax;
    const effortExcess = Math.max(0, deform.effort - sweetMax);
    const speedExcess = Math.max(0, deform.snapSpeed - 1.85);
    const peakExcess = Math.max(0, cube.peakStress - (sweetMax + 0.02));
    const overStress = effortExcess * 2.1 + speedExcess * 0.42 + peakExcess * 1.1;
    const isAggressive = overStress > 0.28;
    const spawnPos = worldPos.clone().addScaledVector(worldNormal, 0.22);
    spawnPos.y += 0.02;
    cube.body.setBodyType(RAPIER3.RigidBodyType.Dynamic, true);
    cube.body.setTranslation({ x: spawnPos.x, y: spawnPos.y, z: spawnPos.z }, true);
    cube.body.setRotation({ x: worldQuat.x, y: worldQuat.y, z: worldQuat.z, w: worldQuat.w }, true);
    const collider = this.world.getCollider(cube.colliderHandle);
    if (collider) collider.setEnabled(true);
    const colMid = (this.level.tray.cols - 1) * 0.5;
    const rowMid = (this.level.tray.rows - 1) * 0.5;
    const colDir = colMid > 0 ? (cube.col - colMid) / colMid : 0;
    const rowDir = rowMid > 0 ? (cube.row - rowMid) / rowMid : 0;
    const targetY = glass.center.y + glass.height + 0.12;
    const spreadX = Math.min(0.22, glass.topInnerR * 0.22);
    const spreadZ = Math.min(0.16, glass.topInnerR * 0.16);
    const targetX = glass.center.x + colDir * spreadX;
    const targetZ = glass.center.z + rowDir * spreadZ;
    this._toGlass.set(targetX - spawnPos.x, targetY - spawnPos.y, targetZ - spawnPos.z);
    const backRowFactor = Math.max(0, this.level.tray.rows - 1 - cube.row);
    const isLong = this.level.ice.shape === "stick" || this.level.ice.shape === "popsicle";
    let flightT = 0.78 + backRowFactor * 0.07 + (isLong ? 0.05 : 0);
    if (cube.pieceKind === "half_lime") {
      flightT += 0.06;
    } else if (cube.pieceKind === "strawberry") {
      flightT += 0.08;
    } else if (cube.pieceKind === "watermelon") {
      flightT += 0.02;
    } else if (cube.pieceKind === "starfruit") {
      flightT += 0.04;
    }
    const gravity = 9.81;
    const sweetVx = this._toGlass.x / flightT;
    const sweetVz = this._toGlass.z / flightT;
    const sweetVy = (this._toGlass.y + 0.5 * gravity * flightT * flightT) / flightT;
    const twistSign = Math.sign(deform.twist) || 1;
    const clampedStress = Math.min(1.35, overStress);
    const spread = this.level.ice.launchSpread;
    const twistAsymmetry = Math.max(0, Math.abs(deform.twist) - Math.abs(deform.bend) * 0.65);
    const shapeSpreadMul = cube.pieceKind === "half_lime" ? 1.08 + twistAsymmetry * 0.16 : cube.pieceKind === "starfruit" ? 1.12 + twistAsymmetry * 0.22 : cube.pieceKind === "watermelon" ? 1.06 : cube.pieceKind === "strawberry" ? 0.94 : 1;
    const wildVx = (worldNormal.x * (1.55 + clampedStress * 1.35) + colDir * (0.9 + clampedStress * 0.85) + twistSign * rowDir * (0.32 + clampedStress * 0.4) + (Math.random() - 0.5) * (0.8 + clampedStress * 0.7)) * spread * shapeSpreadMul;
    const wildVy = Math.max(2.9, sweetVy + 0.55 + clampedStress * 0.95) + (cube.pieceKind === "strawberry" ? 0.22 : cube.pieceKind === "half_lime" ? -0.14 : 0) + (Math.random() - 0.5) * 0.45;
    const wildVz = sweetVz * (1.1 + clampedStress * 0.28) + (worldNormal.z * (0.4 + clampedStress * 0.65) + rowDir * (0.35 + clampedStress * 0.45) + (Math.random() - 0.5) * (0.7 + clampedStress * 0.65)) * spread * shapeSpreadMul;
    const wildBlend = Math.min(1, overStress * 0.92);
    const gentleJitter = 0.14 * spread;
    const discGlideX = cube.pieceKind === "half_lime" || cube.pieceKind === "starfruit" ? deform.twist * (cube.pieceKind === "half_lime" ? 0.22 : 0.18) * (0.4 + Math.abs(colDir) * 0.6) : 0;
    const gentleVx = sweetVx + worldNormal.x * 0.2 * spread + discGlideX + (Math.random() - 0.5) * gentleJitter;
    const gentleVy = Math.max(2.3, sweetVy) + (Math.random() - 0.5) * 0.12;
    const gentleVz = sweetVz + (Math.random() - 0.5) * gentleJitter;
    this._launchVel.set(
      THREE10.MathUtils.lerp(gentleVx, wildVx, wildBlend),
      THREE10.MathUtils.lerp(gentleVy, wildVy, wildBlend),
      THREE10.MathUtils.lerp(gentleVz, wildVz, wildBlend)
    );
    const normalDot = this._launchVel.dot(worldNormal);
    if (normalDot < 1.2) {
      this._launchVel.addScaledVector(worldNormal, 1.2 - normalDot);
    }
    cube.body.setLinvel(
      { x: this._launchVel.x, y: this._launchVel.y, z: this._launchVel.z },
      true
    );
    const angBias = this.level.ice.angularBias;
    const spinBase = (isAggressive ? 11 + overStress * 4.2 : 4) * angBias;
    const pitchBoost = isLong ? 4.8 + Math.random() * 2.2 : 0;
    let angX = (Math.random() - 0.5) * spinBase + deform.twist * 4 * angBias + pitchBoost;
    let angY = (Math.random() - 0.5) * spinBase;
    let angZ = (Math.random() - 0.5) * spinBase + deform.bend * 3.5 * angBias;
    if (cube.pieceKind === "half_lime") {
      angX *= 0.45;
      angZ *= 0.45;
      angY = twistSign * (7.5 + Math.abs(deform.twist) * 7 + Math.random() * 2.5) * angBias;
    } else if (cube.pieceKind === "strawberry") {
      angX = (3.8 + Math.random() * 3.2) * (Math.random() < 0.5 ? 1 : -1) + deform.bend * 4.2;
      angY *= 0.65;
      angZ = deform.twist * 3.8 + (Math.random() - 0.5) * 3;
    } else if (cube.pieceKind === "watermelon") {
      angX = (4.6 + Math.abs(deform.bend) * 5.2) * (twistSign || 1) + (Math.random() - 0.5) * 2.4;
      angZ = deform.twist * 5.5 + (Math.random() - 0.5) * 2.8;
    } else if (cube.pieceKind === "starfruit") {
      angY = twistSign * (9 + Math.abs(deform.twist) * 8.5 + Math.random() * 3) * angBias;
      angX *= 0.72;
      angZ *= 0.72;
    }
    cube.body.setAngvel({ x: angX, y: angY, z: angZ }, true);
    if (!cube.wobble && !this.level.fx?.glow) {
      this.spawnFrostBurst(spawnPos, cube.isGolden ? 12 : isAggressive ? 10 : 7, this._launchVel);
      this.spawnColdMistBurst(spawnPos, cube.isGolden ? 6 : isAggressive ? 6 : 4, this._launchVel, false);
    }
    if (cube.isRainbow) {
      this.spawnRainbowBurst(spawnPos, 14);
    }
    onPop(cube, isAggressive);
  }
  fading = [];
  /** The colour runs out of a piece into the drink, leaving pale frosty ice */
  bleed(cube) {
    const mats = [];
    cube.mesh.traverse((o) => {
      if (!(o instanceof THREE10.Mesh) || !(o.material instanceof THREE10.MeshPhysicalMaterial)) return;
      const m = o.material.clone();
      m.onBeforeCompile = o.material.onBeforeCompile;
      m.customProgramCacheKey = o.material.customProgramCacheKey;
      o.material = m;
      this.materials.push(m);
      mats.push(m);
    });
    this.fading.push({ mats, from: mats.map((m) => m.color.clone()), t: 0 });
  }
  stepBleed(dt) {
    for (const f of this.fading) {
      if (f.t >= 1) continue;
      f.t = Math.min(1, f.t + dt / 1.6);
      f.mats.forEach((m, i) => m.color.copy(f.from[i]).lerp(PALE_ICE, THREE10.MathUtils.smoothstep(f.t, 0, 1) * 0.86));
    }
  }
  isInsideGlass(x, y, z, glass) {
    const dx = x - glass.center.x;
    const dy = y - glass.center.y;
    const dz = z - glass.center.z;
    const cosT = Math.cos(glass.tiltZ);
    const sinT = Math.sin(glass.tiltZ);
    const localX = dx * cosT + dy * sinT;
    const localY = -dx * sinT + dy * cosT;
    if (localY < glass.bowlBaseY - 0.03 || localY > glass.height + 0.16) return false;
    const innerR = glass.getInnerRadiusAtY(localY);
    const dist2 = Math.hypot(localX, dz);
    return dist2 < innerR + 0.01;
  }
  getCounts() {
    let inGlass = 0;
    let seated = 0;
    let airborne = 0;
    let missed = 0;
    let goldenCaught = 0;
    let goldenTotal = 0;
    let rainbowCaught = 0;
    let rainbowTotal = 0;
    let shatteredCount = 0;
    let surpriseTotal = 0;
    let surpriseRevealed = 0;
    let allSettled = true;
    for (const cube of this.cubes) {
      if (cube.isGolden) goldenTotal++;
      if (cube.isRainbow) rainbowTotal++;
      if (cube.shattered) shatteredCount++;
      if (cube.surpriseKind) {
        surpriseTotal++;
        if (cube.surpriseRevealed) surpriseRevealed++;
      }
      if (cube.status === "seated") {
        seated++;
        allSettled = false;
      } else if (cube.status === "airborne") {
        airborne++;
        allSettled = false;
      } else if (cube.status === "in_glass") {
        inGlass++;
        if (cube.isGolden) goldenCaught++;
        if (cube.isRainbow) rainbowCaught++;
        if (cube.settledTime < 0.35 && cube.airTime < 4.5) {
          allSettled = false;
        }
      } else {
        missed++;
      }
    }
    return {
      inGlass,
      seated,
      airborne,
      missed,
      goldenCaught,
      goldenTotal,
      rainbowCaught,
      rainbowTotal,
      shatteredCount,
      surpriseTotal,
      surpriseRevealed,
      allSettled
    };
  }
  /**
   * Detaches Rapier rigid bodies and hides non-glass pieces so caught ice/treats
   * remain visually bobbing inside the glass across Endless Mode waves without
   * blocking incoming physics bodies or allocating new geometries/materials.
   */
  freezeInGlassForStacking(glass) {
    if (this.physicsDetached) return;
    this.physicsDetached = true;
    this.clearAllShards();
    this.particlePoints.visible = false;
    this.mistPoints.visible = false;
    this.goldenParticlePoints.visible = false;
    this.rainbowParticlePoints.visible = false;
    this.shardMesh.visible = false;
    this.stackedFloaters.length = 0;
    for (const cube of this.cubes) {
      if (cube.status === "in_glass") {
        const p = cube.body.translation();
        const relX = (p.x - glass.center.x) * 0.88;
        const relZ = (p.z - glass.center.z) * 0.88;
        const relYOffset = Math.min(-0.14, p.y - glass.liquidSurfaceY - 0.14);
        this.stackedFloaters.push({
          mesh: cube.mesh,
          relX,
          relZ,
          relYOffset,
          phase: cube.index * 1.37 + Math.random() * 2
        });
      } else {
        cube.mesh.visible = false;
      }
      this.world.removeRigidBody(cube.body);
    }
    this.colliderToCube.clear();
  }
  /** Animates frozen-in-glass stacked pieces gently bobbing inside the moving glass */
  stepStackedVisuals(timeSec, glass) {
    if (!this.physicsDetached) return;
    const goldPulse = Math.sin(timeSec * 5) * 0.5 + 0.5;
    this.goldenMat.emissiveIntensity = 0.24 + 0.22 * goldPulse + this.nightModeAmount * (1.25 + 0.35 * goldPulse);
    this.rainbowUniforms.uRainbowTime.value = timeSec;
    this.waterIceUniforms.uLiquidSurfaceY.value = glass.liquidSurfaceY;
    this.waterIceUniforms.uGlassCenterXZ.value.set(glass.center.x, glass.center.z);
    this.waterIceUniforms.uGlassRadiusSq.value = glass.topOuterR * glass.topOuterR;
    const minWorldY = glass.center.y + glass.bowlBaseY + 0.14;
    for (const item of this.stackedFloaters) {
      const bob = Math.sin(timeSec * 2.1 + item.phase) * 0.016;
      const targetY = Math.max(minWorldY, glass.liquidSurfaceY + item.relYOffset + bob);
      item.mesh.position.set(glass.center.x + item.relX, targetY, glass.center.z + item.relZ);
    }
  }
  dispose() {
    this.clearAllShards();
    if (!this.physicsDetached) {
      for (const cube of this.cubes) {
        this.world.removeRigidBody(cube.body);
      }
    }
    this.cubes.length = 0;
    this.activeReveals.length = 0;
    this.stackedFloaters.length = 0;
    this.colliderToCube.clear();
    for (const geo of this.geometries) {
      geo.dispose();
    }
    this.geometries.length = 0;
    for (const mat of this.materials) {
      mat.dispose();
    }
    this.materials.length = 0;
    this.particleGeo.dispose();
    this.particlePoints.material.dispose();
    this.frostTexture.dispose();
    this.mistGeo.dispose();
    this.mistPoints.material.dispose();
    this.mistTexture.dispose();
    this.goldenParticleGeo.dispose();
    this.goldenParticlePoints.material.dispose();
    this.rainbowParticleGeo.dispose();
    this.rainbowParticlePoints.material.dispose();
    this.shardGeo.dispose();
    this.shardMat.dispose();
  }
};

// src/iceShowcase.ts
import * as THREE11 from "three";
import { RoundedBoxGeometry as RoundedBoxGeometry2 } from "three/addons/geometries/RoundedBoxGeometry.js";
var SHOWCASE_ITEMS = [
  // 11 Ice Shapes
  { id: "classic_cube", label: "Classic Cube", category: "shape", tiltX: 0.22, baseY: 0.3, spinOffset: 0.35 },
  { id: "round_sphere", label: "Round Sphere", category: "shape", tiltX: 0, baseY: 0.3, spinOffset: 0.1 },
  { id: "ice_stick", label: "Ice Stick", category: "shape", tiltX: 0.42, baseY: 0.3, spinOffset: 0.55 },
  { id: "heart", label: "Heart", category: "shape", tiltX: 0.62, baseY: 0.31, spinOffset: 0 },
  { id: "diamond_gem", label: "Diamond Gem", category: "shape", tiltX: 0.14, baseY: 0.32, spinOffset: 0.25 },
  { id: "honeycomb", label: "Hexagon Honeycomb", category: "shape", tiltX: 0.52, baseY: 0.29, spinOffset: 0.15 },
  { id: "half_lime", label: "Half Lime Slice", category: "shape", tiltX: 0.64, baseY: 0.3, spinOffset: -0.15 },
  { id: "strawberry", label: "Strawberry", category: "shape", tiltX: 0.36, baseY: 0.31, spinOffset: 0.4 },
  { id: "watermelon", label: "Watermelon Wedge", category: "shape", tiltX: 0.64, baseY: 0.3, spinOffset: 0.1 },
  { id: "starfruit", label: "Starfruit Slice", category: "shape", tiltX: 0.64, baseY: 0.3, spinOffset: 0.2 },
  { id: "fruit_popsicle", label: "Fruit Popsicle", category: "shape", tiltX: 0.52, baseY: 0.31, spinOffset: 0.35 },
  // 5 Special Variants
  {
    id: "var_water",
    label: "Standard Water Ice",
    sublabel: "Frosty Core + Glossy Shell",
    category: "variant",
    tiltX: 0.24,
    baseY: 0.3,
    spinOffset: 0.45
  },
  {
    id: "var_fruit",
    label: "Colored / Fruit Ice",
    sublabel: "Vibrant Candy Tint",
    category: "variant",
    tiltX: 0.24,
    baseY: 0.3,
    spinOffset: 0.7
  },
  {
    id: "var_golden",
    label: "Golden Ice",
    sublabel: "Metallic Shimmer",
    category: "variant",
    tiltX: 0.24,
    baseY: 0.3,
    spinOffset: 0.95
  },
  {
    id: "var_rainbow",
    label: "Rainbow Ice",
    sublabel: "Multi-Color Gradient",
    category: "variant",
    tiltX: 0.24,
    baseY: 0.3,
    spinOffset: 1.2
  },
  {
    id: "var_surprise",
    label: "Frozen Surprise",
    sublabel: "Inner Silhouette",
    category: "variant",
    tiltX: 0.24,
    baseY: 0.3,
    spinOffset: 1.45
  }
];
var MORE_ITEMS = EXTRA_IDS.map((id, i) => ({
  id,
  label: EXTRA[id].name,
  category: "shape",
  tiltX: 0.72,
  baseY: 0.31,
  spinOffset: i * 0.12
}));
var IceShowcase = class {
  /** 0 = original shapes and special ice, 1 = newer shapes */
  page = 0;
  group = new THREE11.Group();
  entries = [];
  geometries = [];
  materials = [];
  nightUniforms = {
    uNightMix: { value: 0 },
    uNightGlowColor: { value: new THREE11.Color("#28eeff") }
  };
  rainbowUniforms = {
    uRainbowTime: { value: 0 },
    uRainbowInvSize: { value: 1.08 / 0.46 }
  };
  goldenMat;
  accentMats = [];
  labelContainer;
  _projVec = new THREE11.Vector3();
  camPos = new THREE11.Vector3(0, 5.4, 4.7);
  camLookAt = new THREE11.Vector3(0, 0.16, 0.18);
  camFov = 38;
  isPortraitLayout = false;
  spinAngle = 0;
  constructor(labelContainer) {
    this.labelContainer = labelContainer;
    this.group.name = "IceShowcaseGroup";
    this.group.visible = false;
    const waterIceMaps = getWaterIceMaps();
    const applyWaterIceShader = (mat) => {
      mat.customProgramCacheKey = () => "showcase-water-ice-v1";
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uNightMix = this.nightUniforms.uNightMix;
        shader.vertexShader = shader.vertexShader.replace(
          "#include <common>",
          `#include <common>
            varying vec3 vWaterWorldPos;
            varying vec3 vWaterWorldNormal;`
        ).replace(
          "#include <worldpos_vertex>",
          `#include <worldpos_vertex>
            vWaterWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
            vWaterWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
        );
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <common>",
          `#include <common>
            uniform float uNightMix;
            varying vec3 vWaterWorldPos;
            varying vec3 vWaterWorldNormal;`
        ).replace(
          "#include <color_fragment>",
          `#include <color_fragment>
            float wFrostSample = 0.22;
            #ifdef USE_ROUGHNESSMAP
              wFrostSample = texture2D(roughnessMap, vRoughnessMapUv).g;
            #endif
            float wFrostMask = smoothstep(0.08, 0.30, wFrostSample);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.96, 0.99, 1.0), wFrostMask * 0.38);`
        ).replace(
          "#include <emissivemap_fragment>",
          `#include <emissivemap_fragment>
            vec3 wViewDir = normalize(vViewPosition);
            float wNdotV = clamp(abs(dot(normal, wViewDir)), 0.0, 1.0);
            float wFresnel = pow(1.0 - wNdotV, 3.35);
            float wSharpRim = pow(1.0 - wNdotV, 5.5);
            float wDayMask = 1.0 - clamp(uNightMix, 0.0, 1.0);
            float wWetPatch = 1.0 - wFrostMask * 0.52;
            vec3 wWorldN = normalize(vWaterWorldNormal);
            vec3 wWorldV = normalize(cameraPosition - vWaterWorldPos);
            vec3 wKeyHalf = normalize(normalize(vec3(0.40, 0.84, 0.36)) + wWorldV);
            vec3 wTopHalf = normalize(normalize(vec3(-0.18, 0.94, 0.28)) + wWorldV);
            float wKeyGlint = pow(max(dot(wWorldN, wKeyHalf), 0.0), 48.0) * 0.62;
            float wTopSheen = pow(max(dot(wWorldN, wTopHalf), 0.0), 22.0) * smoothstep(0.45, 0.95, wWorldN.y) * 0.30;
            float wWetGlint = (wKeyGlint + wTopSheen) * wWetPatch;
            vec3 dayEdgeGlow = (vec3(0.96, 0.99, 1.0) * (wFresnel * 0.30 + wSharpRim * 0.28) + vec3(0.98, 0.995, 1.0) * wWetGlint) * wDayMask;
            vec3 nightEdgeGlow = (vec3(0.72, 0.95, 1.0) * (wFresnel * 0.82 + wSharpRim * 0.36) + vec3(0.88, 0.97, 1.0) * (wWetGlint * 0.55)) * uNightMix;
            totalEmissiveRadiance += dayEdgeGlow + nightEdgeGlow;`
        ).replace(
          "#include <opaque_fragment>",
          `
            vec3 wSpec = totalSpecular;
            #ifdef USE_CLEARCOAT
              wSpec += (clearcoatSpecularDirect + clearcoatSpecularIndirect) * material.clearcoat;
            #endif
            float wSpecLum = max(wSpec.r, max(wSpec.g, wSpec.b));
            float wFresnelA = pow(clamp(1.0 - abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 3.1);
            float wAlphaBoost = wFresnelA * mix(0.16, 0.20, uNightMix) + smoothstep(0.14, 0.85, wSpecLum) * 0.20;
            float wFinalAlpha = clamp(diffuseColor.a + wAlphaBoost, 0.50, mix(0.92, 0.96, uNightMix));
            gl_FragColor = vec4(outgoingLight, wFinalAlpha);`
        );
      };
    };
    const applyFruitShader = (mat, cacheKey, cyanMix) => {
      mat.customProgramCacheKey = () => cacheKey;
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uNightMix = this.nightUniforms.uNightMix;
        shader.uniforms.uNightGlowColor = this.nightUniforms.uNightGlowColor;
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <common>",
          `#include <common>
            uniform float uNightMix;
            uniform vec3 uNightGlowColor;`
        ).replace(
          "#include <color_fragment>",
          `#include <color_fragment>
            vec3 nOrigColor = diffuseColor.rgb;
            float dayMask = 1.0 - clamp(uNightMix, 0.0, 1.0);
            if (dayMask > 0.001) {
              vec3 richCube = pow(max(diffuseColor.rgb, vec3(0.001)), vec3(1.55)) * 0.78;
              diffuseColor.rgb = mix(diffuseColor.rgb, richCube, dayMask);
            }
            if (uNightMix > 0.001) {
              vec3 nightBase = pow(max(diffuseColor.rgb, vec3(0.001)), vec3(1.25)) * 0.72;
              diffuseColor.rgb = mix(diffuseColor.rgb, nightBase, uNightMix);
            }`
        ).replace(
          "#include <emissivemap_fragment>",
          `#include <emissivemap_fragment>
            if (dayMask > 0.001) {
              vec3 richGlow = pow(max(nOrigColor, vec3(0.001)), vec3(1.65)) * 0.16;
              totalEmissiveRadiance += richGlow * dayMask;
            }
            if (uNightMix > 0.001) {
              vec3 nViewDir = normalize(vViewPosition);
              float nFresnel = pow(clamp(1.0 - abs(dot(normal, nViewDir)), 0.0, 1.0), 2.4);
              float cMax = max(0.02, max(nOrigColor.r, max(nOrigColor.g, nOrigColor.b)));
              vec3 satOrig = pow(max(nOrigColor / cMax, vec3(0.001)), vec3(1.35));
              vec3 richNeon = mix(satOrig, uNightGlowColor, ${cyanMix.toFixed(2)});
              vec3 coreNeon = richNeon * 0.10;
              vec3 hotEdge = mix(richNeon, vec3(1.0), 0.28) * (nFresnel * 0.82);
              totalEmissiveRadiance += (coreNeon + hotEdge) * uNightMix;
            }`
        );
      };
    };
    const makeWaterIceMat = (opacity = 0.76) => {
      const mat = new THREE11.MeshPhysicalMaterial({
        color: new THREE11.Color("#e2f6ff"),
        emissive: new THREE11.Color("#b8f0ff"),
        emissiveIntensity: 0,
        roughness: 1,
        roughnessMap: waterIceMaps.roughnessMap,
        alphaMap: waterIceMaps.alphaMap,
        metalness: 0,
        transmission: 0,
        ior: 1.31,
        clearcoat: 1,
        clearcoatRoughness: 0.035,
        reflectivity: 0.96,
        specularIntensity: 1,
        specularColor: new THREE11.Color("#ffffff"),
        transparent: true,
        opacity,
        depthWrite: true,
        envMapIntensity: 1.15
      });
      applyWaterIceShader(mat);
      this.materials.push(mat);
      return mat;
    };
    const makeFruitMat = (hex, isCrystal = false) => {
      const col = new THREE11.Color(hex);
      const specCol = col.clone().lerp(new THREE11.Color("#ffffff"), 0.2);
      const mat = new THREE11.MeshPhysicalMaterial({
        color: col,
        emissive: col.clone(),
        emissiveIntensity: 0,
        roughness: isCrystal ? 0.14 : 0.18,
        metalness: 0,
        transmission: 0,
        ior: isCrystal ? 1.31 : 1.34,
        clearcoat: isCrystal ? 0.18 : 0.12,
        clearcoatRoughness: 0.14,
        reflectivity: 0.35,
        specularIntensity: 0.24,
        specularColor: specCol,
        envMapIntensity: 0.12
      });
      applyFruitShader(mat, isCrystal ? "showcase-crystal-v1" : "showcase-fruit-v1", isCrystal ? 0.12 : 0);
      this.materials.push(mat);
      return mat;
    };
    const registerAccent = (mat, nightEmissive) => {
      mat.emissive.copy(mat.color);
      mat.emissiveIntensity = 0;
      this.materials.push(mat);
      this.accentMats.push({ mat, nightEmissive });
      return mat;
    };
    const waterIceMat = makeWaterIceMat(0.76);
    const frostyCoreMat = new THREE11.MeshStandardMaterial({
      color: new THREE11.Color("#f4fbff"),
      emissive: new THREE11.Color("#d8f2ff"),
      emissiveIntensity: 0.18,
      roughness: 0.45,
      metalness: 0,
      transparent: true,
      opacity: 0.72
    });
    this.materials.push(frostyCoreMat);
    const surpriseShellMat = makeWaterIceMat(0.54);
    const surpriseStarMat = new THREE11.MeshPhysicalMaterial({
      color: new THREE11.Color("#ffd633"),
      emissive: new THREE11.Color("#ffb703"),
      emissiveIntensity: 0.65,
      roughness: 0.1,
      metalness: 0.45,
      clearcoat: 1,
      clearcoatRoughness: 0.04
    });
    this.materials.push(surpriseStarMat);
    this.goldenMat = new THREE11.MeshPhysicalMaterial({
      color: new THREE11.Color("#ffbe1a"),
      emissive: new THREE11.Color("#ff8c00"),
      emissiveIntensity: 0.42,
      roughness: 0.14,
      metalness: 0.72,
      clearcoat: 0.22,
      clearcoatRoughness: 0.12,
      reflectivity: 0.7,
      envMapIntensity: 0.6
    });
    this.materials.push(this.goldenMat);
    const rainbowMat = new THREE11.MeshPhysicalMaterial({
      color: new THREE11.Color("#ffffff"),
      emissive: new THREE11.Color("#ffffff"),
      emissiveIntensity: 1,
      roughness: 0.14,
      metalness: 0.04,
      transmission: 0,
      ior: 1.38,
      clearcoat: 0.15,
      clearcoatRoughness: 0.12,
      reflectivity: 0.4,
      specularIntensity: 0.28,
      envMapIntensity: 0.18
    });
    rainbowMat.customProgramCacheKey = () => "showcase-rainbow-v1";
    rainbowMat.onBeforeCompile = (shader) => {
      shader.uniforms.uRainbowTime = this.rainbowUniforms.uRainbowTime;
      shader.uniforms.uRainbowInvSize = this.rainbowUniforms.uRainbowInvSize;
      shader.uniforms.uNightMix = this.nightUniforms.uNightMix;
      shader.vertexShader = shader.vertexShader.replace(
        "#include <common>",
        `#include <common>
          varying vec3 vRainbowLocalPos;`
      ).replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
          vRainbowLocalPos = position;`
      );
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <common>",
        `#include <common>
          uniform float uRainbowTime;
          uniform float uRainbowInvSize;
          uniform float uNightMix;
          varying vec3 vRainbowLocalPos;

          vec3 evalRainbowGradient(float t) {
            float p = fract(t);
            vec3 cCyan    = vec3(0.004, 0.78, 1.00);
            vec3 cBlue    = vec3(0.025, 0.14, 1.00);
            vec3 cPurple  = vec3(0.48,  0.02, 1.00);
            vec3 cMagenta = vec3(1.00,  0.015, 0.44);
            vec3 cGold    = vec3(1.00,  0.54, 0.005);
            vec3 cMint    = vec3(0.04,  0.96, 0.36);

            vec3 rawCol;
            if (p < 0.18) rawCol = mix(cCyan, cBlue, smoothstep(0.0, 0.18, p));
            else if (p < 0.36) rawCol = mix(cBlue, cPurple, smoothstep(0.18, 0.36, p));
            else if (p < 0.56) rawCol = mix(cPurple, cMagenta, smoothstep(0.36, 0.56, p));
            else if (p < 0.74) rawCol = mix(cMagenta, cGold, smoothstep(0.56, 0.74, p));
            else if (p < 0.88) rawCol = mix(cGold, cMint, smoothstep(0.74, 0.88, p));
            else rawCol = mix(cMint, cCyan, smoothstep(0.88, 1.0, p));

            float maxC = max(0.05, max(rawCol.r, max(rawCol.g, rawCol.b)));
            vec3 pureHue = pow(max(rawCol / maxC, vec3(0.001)), vec3(1.22));
            return pureHue * maxC;
          }

          float rainbowHash31(vec3 p) {
            p = fract(p * vec3(443.8975, 397.2973, 491.1871));
            p += dot(p, p.yxz + 19.19);
            return fract((p.x + p.y) * p.z);
          }`
      ).replace(
        "#include <color_fragment>",
        `#include <color_fragment>
          vec3 rPos = vRainbowLocalPos * uRainbowInvSize;
          float rWave = 0.065 * sin(rPos.x * 5.2 - rPos.z * 4.4 + uRainbowTime * 1.15)
                      + 0.045 * cos(rPos.y * 6.0 + rPos.x * 3.8 - uRainbowTime * 0.85);
          float rGradT = rPos.x * 0.56 + rPos.z * 0.44 + rPos.y * 0.34 + 0.48 + rWave + uRainbowTime * 0.055;
          vec3 rainbowCol = evalRainbowGradient(rGradT);
          float facetMod = 0.94 + 0.14 * sin(rPos.x * 11.0 + rPos.y * 9.0) * cos(rPos.z * 11.0 - rPos.y * 7.0);
          diffuseColor.rgb = rainbowCol * facetMod;`
      ).replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
          vec3 rViewDir = normalize(vViewPosition);
          float rFresnel = pow(clamp(1.0 - abs(dot(normal, rViewDir)), 0.0, 1.0), 2.2);
          vec3 rimCol = evalRainbowGradient(rGradT + 0.18);
          vec3 glitterCell = floor(rPos * 16.0);
          float gSeed = rainbowHash31(glitterCell);
          float gTwinkle = sin(uRainbowTime * (3.5 + gSeed * 5.0) + gSeed * 31.4159 + dot(rViewDir, vec3(7.3, 5.1, 6.7)) * 2.5);
          float gSpark = step(0.86, gSeed) * pow(max(0.0, gTwinkle), 10.0);
          vec3 sparkCol = mix(rimCol, vec3(1.0, 0.96, 0.82), 0.55);
          float rPulse = 0.90 + 0.14 * sin(uRainbowTime * 3.2);
          float dayGoldenBoost = 1.0 - clamp(uNightMix, 0.0, 1.0);
          float baseEmissive = mix(0.28, 0.38, dayGoldenBoost);
          totalEmissiveRadiance = rainbowCol * (baseEmissive * rPulse) + rimCol * (rFresnel * (0.56 + 2.27 * uNightMix)) + sparkCol * (gSpark * 1.45);`
      );
    };
    this.materials.push(rainbowMat);
    const woodStickMat = registerAccent(
      new THREE11.MeshStandardMaterial({ color: "#e3be8d", roughness: 0.78, metalness: 0 }),
      0.34
    );
    const limeRindMat = registerAccent(
      new THREE11.MeshPhysicalMaterial({ color: "#1f9e18", roughness: 0.2, clearcoat: 0.14, envMapIntensity: 0.12 }),
      0.42
    );
    const limePithMat = registerAccent(
      new THREE11.MeshStandardMaterial({ color: "#f2fae0", roughness: 0.38 }),
      0.34
    );
    const berrySeedMat = registerAccent(
      new THREE11.MeshStandardMaterial({ color: "#ffd447", roughness: 0.28 }),
      0.38
    );
    const leafGreenMat = registerAccent(
      new THREE11.MeshPhysicalMaterial({ color: "#27a820", roughness: 0.24, clearcoat: 0.12, envMapIntensity: 0.12 }),
      0.42
    );
    const melonRindMat = registerAccent(
      new THREE11.MeshPhysicalMaterial({ color: "#168a28", roughness: 0.2, clearcoat: 0.14, envMapIntensity: 0.12 }),
      0.42
    );
    const melonPithMat = registerAccent(
      new THREE11.MeshStandardMaterial({ color: "#e6f5d5", roughness: 0.38 }),
      0.34
    );
    const darkSeedMat = registerAccent(
      new THREE11.MeshStandardMaterial({ color: "#1f1210", roughness: 0.14, metalness: 0.05 }),
      0.05
    );
    const starfruitRindMat = registerAccent(
      new THREE11.MeshPhysicalMaterial({ color: "#b0cf0e", roughness: 0.2, clearcoat: 0.14, envMapIntensity: 0.12 }),
      0.42
    );
    const starfruitSeedMat = registerAccent(
      new THREE11.MeshStandardMaterial({ color: "#9e6c24", roughness: 0.24 }),
      0.36
    );
    const heartMat = makeFruitMat("#ff1e70");
    const diamondMat = makeFruitMat("#00c8ff", true);
    const honeyOuterMat = makeFruitMat("#ffb400");
    const honeyCoreMat = makeFruitMat("#e08400");
    const limeFleshMat = makeFruitMat("#4ae028");
    const berryMat = makeFruitMat("#ff1e45");
    const melonFleshMat = makeFruitMat("#ff2244");
    const starfruitFleshMat = makeFruitMat("#ffe01a");
    const popsicleMat = makeFruitMat("#ff6a00");
    const variantFruitMat = makeFruitMat("#ff1e70");
    const shadowGeo = new THREE11.PlaneGeometry(0.76, 0.76);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE11.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      uniforms: { uOpacity: { value: 0.34 } },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float d = length(vUv - 0.5) * 2.0;
          float a = (1.0 - smoothstep(0.18, 1.0, d)) * uOpacity;
          gl_FragColor = vec4(0.14, 0.08, 0.04, a);
        }
      `
    });
    this.geometries.push(shadowGeo);
    this.materials.push(shadowMat);
    const cubeGeo = new RoundedBoxGeometry2(0.46, 0.46, 0.46, 4, 0.055);
    const frostyCoreGeo = new RoundedBoxGeometry2(0.24, 0.24, 0.24, 3, 0.06);
    this.geometries.push(cubeGeo, frostyCoreGeo);
    const extraDetails = registerAccent(new THREE11.MeshStandardMaterial({ vertexColors: true, roughness: 0.3 }), 0.04);
    const buildPieceMesh = (id) => {
      if (isExtra(id)) {
        const geo = buildExtraGeometry(id, 0.54, mergeSimpleGeometries);
        this.geometries.push(geo.body, ...geo.details ? [geo.details] : []);
        const def = EXTRA[id];
        return buildExtraMesh(geo, id === "snowflake" ? waterIceMat : makeFruitMat(def.colors[0], def.look === "ice"), extraDetails);
      }
      if (id === "classic_cube") {
        const m = new THREE11.Mesh(cubeGeo, waterIceMat);
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      }
      if (id === "round_sphere") {
        const g = new THREE11.SphereGeometry(0.245, 24, 18);
        this.geometries.push(g);
        const m = new THREE11.Mesh(g, waterIceMat);
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      }
      if (id === "ice_stick") {
        const g = new THREE11.CapsuleGeometry(0.115, 0.34, 8, 18);
        g.rotateX(Math.PI / 2);
        this.geometries.push(g);
        const m = new THREE11.Mesh(g, waterIceMat);
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      }
      if (id === "heart") {
        const g = createHeartGeometry(0.5, 0.25);
        this.geometries.push(g);
        const m = new THREE11.Mesh(g, heartMat);
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      }
      if (id === "diamond_gem") {
        const g = createDiamondGeometry(0.26, 0.48);
        this.geometries.push(g);
        const m = new THREE11.Mesh(g, diamondMat);
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      }
      if (id === "honeycomb") {
        const outerG = createHoneycombGeometry(0.25, 0.24);
        const coreG = createHoneycombGeometry(0.15, 0.265);
        this.geometries.push(outerG, coreG);
        const grp2 = new THREE11.Group();
        const outer = new THREE11.Mesh(outerG, honeyOuterMat);
        const core = new THREE11.Mesh(coreG, honeyCoreMat);
        outer.castShadow = true;
        outer.receiveShadow = true;
        grp2.add(outer, core);
        return grp2;
      }
      if (id === "half_lime") {
        const hl = createHalfLimeGeometries(0.29, 0.14);
        this.geometries.push(hl.rindGeo, hl.pithGeo, hl.fleshGeo);
        const grp2 = new THREE11.Group();
        const rind = new THREE11.Mesh(hl.rindGeo, limeRindMat);
        const pith = new THREE11.Mesh(hl.pithGeo, limePithMat);
        const flesh = new THREE11.Mesh(hl.fleshGeo, limeFleshMat);
        rind.castShadow = true;
        rind.receiveShadow = true;
        grp2.add(rind, pith, flesh);
        return grp2;
      }
      if (id === "strawberry") {
        const sb = createStrawberryGeometries(0.42, 0.38, 0.5);
        this.geometries.push(sb.bodyGeo, sb.seedsGeo, sb.calyxGeo);
        const grp2 = new THREE11.Group();
        const body = new THREE11.Mesh(sb.bodyGeo, berryMat);
        const seeds = new THREE11.Mesh(sb.seedsGeo, berrySeedMat);
        const calyx = new THREE11.Mesh(sb.calyxGeo, leafGreenMat);
        body.castShadow = true;
        body.receiveShadow = true;
        calyx.castShadow = true;
        grp2.add(body, seeds, calyx);
        return grp2;
      }
      if (id === "watermelon") {
        const wm = createWatermelonGeometries(0.27, 0.15);
        this.geometries.push(wm.rindGeo, wm.pithGeo, wm.fleshGeo, wm.seedsGeo);
        const grp2 = new THREE11.Group();
        const rind = new THREE11.Mesh(wm.rindGeo, melonRindMat);
        const pith = new THREE11.Mesh(wm.pithGeo, melonPithMat);
        const flesh = new THREE11.Mesh(wm.fleshGeo, melonFleshMat);
        const seeds = new THREE11.Mesh(wm.seedsGeo, darkSeedMat);
        rind.castShadow = true;
        rind.receiveShadow = true;
        grp2.add(rind, pith, flesh, seeds);
        return grp2;
      }
      if (id === "starfruit") {
        const sf = createStarfruitGeometries(0.28, 0.14);
        this.geometries.push(sf.rindGeo, sf.fleshGeo, sf.seedsGeo);
        const grp2 = new THREE11.Group();
        const rind = new THREE11.Mesh(sf.rindGeo, starfruitRindMat);
        const flesh = new THREE11.Mesh(sf.fleshGeo, starfruitFleshMat);
        const seeds = new THREE11.Mesh(sf.seedsGeo, starfruitSeedMat);
        rind.castShadow = true;
        rind.receiveShadow = true;
        grp2.add(rind, flesh, seeds);
        return grp2;
      }
      if (id === "fruit_popsicle") {
        const barGeo = new RoundedBoxGeometry2(0.32, 0.17, 0.42, 4, 0.055);
        barGeo.translate(0, 0, -0.09);
        const stickGeo = new RoundedBoxGeometry2(0.08, 0.055, 0.28, 2, 0.012);
        stickGeo.translate(0, 0, 0.19);
        this.geometries.push(barGeo, stickGeo);
        const grp2 = new THREE11.Group();
        const bar = new THREE11.Mesh(barGeo, popsicleMat);
        const stick = new THREE11.Mesh(stickGeo, woodStickMat);
        bar.castShadow = true;
        bar.receiveShadow = true;
        stick.castShadow = true;
        grp2.add(bar, stick);
        return grp2;
      }
      if (id === "var_water") {
        const grp2 = new THREE11.Group();
        const core = new THREE11.Mesh(frostyCoreGeo, frostyCoreMat);
        core.renderOrder = 1;
        const shell2 = new THREE11.Mesh(cubeGeo, waterIceMat);
        shell2.castShadow = true;
        shell2.receiveShadow = true;
        shell2.renderOrder = 2;
        grp2.add(core, shell2);
        return grp2;
      }
      if (id === "var_fruit") {
        const m = new THREE11.Mesh(cubeGeo, variantFruitMat);
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      }
      if (id === "var_golden") {
        const m = new THREE11.Mesh(cubeGeo, this.goldenMat);
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      }
      if (id === "var_rainbow") {
        const m = new THREE11.Mesh(cubeGeo, rainbowMat);
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      }
      const grp = new THREE11.Group();
      const innerStarGeo = createStarGeometry(0.16, 0.095);
      this.geometries.push(innerStarGeo);
      const innerStar = new THREE11.Mesh(innerStarGeo, surpriseStarMat);
      innerStar.rotation.x = Math.PI / 2;
      innerStar.renderOrder = 1;
      const shell = new THREE11.Mesh(cubeGeo, surpriseShellMat);
      shell.castShadow = true;
      shell.receiveShadow = true;
      shell.renderOrder = 2;
      grp.add(innerStar, shell);
      return grp;
    };
    for (const def of [...SHOWCASE_ITEMS, ...MORE_ITEMS]) {
      const root = new THREE11.Group();
      root.name = `Showcase_${def.id}`;
      const shadowDisc = new THREE11.Mesh(shadowGeo, shadowMat);
      shadowDisc.position.y = 8e-3;
      root.add(shadowDisc);
      const spinPivot = new THREE11.Group();
      spinPivot.position.y = def.baseY;
      const mesh = buildPieceMesh(def.id);
      mesh.rotation.x = def.tiltX;
      spinPivot.add(mesh);
      root.add(spinPivot);
      this.group.add(root);
      let labelEl = null;
      if (this.labelContainer) {
        labelEl = document.createElement("div");
        labelEl.className = `showcase-label${def.category === "variant" ? " variant" : ""}`;
        const titleSpan = document.createElement("span");
        titleSpan.className = "showcase-label-title";
        titleSpan.textContent = def.label;
        labelEl.appendChild(titleSpan);
        if (def.sublabel) {
          const subSpan = document.createElement("span");
          subSpan.className = "showcase-label-sub";
          subSpan.textContent = def.sublabel;
          labelEl.appendChild(subSpan);
        }
        this.labelContainer.appendChild(labelEl);
      }
      this.entries.push({
        page: isExtra(def.id) ? 1 : 0,
        def,
        root,
        spinPivot,
        shadowDisc,
        labelEl,
        worldX: 0,
        worldZ: 0,
        labelAnchorOffsetY: 0.02,
        labelAnchorOffsetZ: 0.36
      });
    }
    this.updateLayout(16 / 9);
  }
  setNightModeAmount(n) {
    const clamped = THREE11.MathUtils.clamp(n, 0, 1);
    this.nightUniforms.uNightMix.value = clamped;
    for (const entry of this.accentMats) {
      entry.mat.emissiveIntensity = entry.nightEmissive * clamped;
    }
  }
  updateLayout(aspect) {
    const shown = this.entries.filter((e) => e.page === this.page);
    for (const e of this.entries) {
      e.root.visible = e.page === this.page;
      if (e.labelEl) e.labelEl.style.display = e.page === this.page ? "" : "none";
    }
    const portrait = aspect < 0.98;
    this.isPortraitLayout = portrait;
    if (!portrait) {
      const colSpacing = 1.08;
      const rowZs = [-1.28, -0.02, 1.32];
      const rowCounts = this.page ? [4, 4, 4] : [6, 5, 5];
      let idx = 0;
      for (let r = 0; r < rowCounts.length; r++) {
        const count = rowCounts[r];
        const rowWidth = (count - 1) * colSpacing;
        for (let c = 0; c < count && idx < shown.length; c++) {
          const entry = shown[idx++];
          entry.worldX = -rowWidth * 0.5 + c * colSpacing;
          entry.worldZ = rowZs[r];
          entry.root.position.set(entry.worldX, 0, entry.worldZ);
          entry.labelAnchorOffsetZ = 0.37;
        }
      }
      const halfSpanX = 2.72;
      const halfSpanZ = 1.48;
      const pitch = THREE11.MathUtils.degToRad(50);
      this.camFov = 38;
      const vFovRad = THREE11.MathUtils.degToRad(this.camFov);
      const tanHalfV = Math.tan(vFovRad * 0.5);
      const tanHalfH = tanHalfV * Math.max(0.8, aspect);
      const distX = (halfSpanX + 0.62) / tanHalfH;
      const distZ = ((halfSpanZ + 0.68) * Math.sin(pitch) + 0.58) / tanHalfV;
      const dist2 = Math.max(distX, distZ) * 1.12;
      this.camLookAt.set(0, 0.16, 0.12);
      this.camPos.set(
        0,
        this.camLookAt.y + Math.sin(pitch) * dist2,
        this.camLookAt.z + Math.cos(pitch) * dist2
      );
    } else {
      const colSpacing = 1.74;
      const rowSpacing = 1.32;
      const rowCounts = this.page ? [3, 3, 3, 3] : [3, 3, 3, 2, 3, 2];
      const totalRows = rowCounts.length;
      const gridD = (totalRows - 1) * rowSpacing;
      let idx = 0;
      for (let r = 0; r < totalRows; r++) {
        const count = rowCounts[r];
        const rowWidth = (count - 1) * colSpacing;
        const sectionGap = r >= 4 ? 0.22 : 0;
        const z = -gridD * 0.5 + r * rowSpacing + sectionGap - 0.12;
        for (let c = 0; c < count && idx < shown.length; c++) {
          const entry = shown[idx++];
          entry.worldX = -rowWidth * 0.5 + c * colSpacing;
          entry.worldZ = z;
          entry.root.position.set(entry.worldX, 0, entry.worldZ);
          entry.labelAnchorOffsetZ = 0.28;
        }
      }
      const halfSpanX = colSpacing;
      const halfSpanZ = gridD * 0.5 + 0.18;
      const pitch = THREE11.MathUtils.degToRad(58);
      this.camFov = 44;
      const vFovRad = THREE11.MathUtils.degToRad(this.camFov);
      const tanHalfV = Math.tan(vFovRad * 0.5);
      const tanHalfH = tanHalfV * Math.max(0.35, aspect);
      const distX = (halfSpanX + 0.56) / tanHalfH;
      const distZ = ((halfSpanZ + 0.85) * Math.sin(pitch) + 0.72) / tanHalfV;
      const dist2 = Math.max(distX, distZ) * 1.1;
      this.camLookAt.set(0, 0.14, 0.56);
      this.camPos.set(
        0,
        this.camLookAt.y + Math.sin(pitch) * dist2,
        this.camLookAt.z + Math.cos(pitch) * dist2
      );
    }
  }
  applyCamera(camera) {
    if (camera.fov !== this.camFov) {
      camera.fov = this.camFov;
      camera.updateProjectionMatrix();
    }
    camera.position.copy(this.camPos);
    camera.lookAt(this.camLookAt);
    camera.updateMatrixWorld();
  }
  step(dt, timeSec) {
    this.spinAngle += dt * 0.48;
    this.rainbowUniforms.uRainbowTime.value = timeSec;
    this.goldenMat.emissiveIntensity = 0.4 + Math.sin(timeSec * 4.2) * 0.12;
    for (let i = 0; i < this.entries.length; i++) {
      const entry = this.entries[i];
      entry.spinPivot.rotation.y = this.spinAngle + entry.def.spinOffset;
      entry.spinPivot.position.y = entry.def.baseY + Math.sin(timeSec * 1.8 + i * 0.55) * 0.014;
    }
  }
  updateHtmlLabels(camera, viewW, viewH) {
    camera.updateMatrixWorld();
    for (const entry of this.entries) {
      if (!entry.labelEl) continue;
      this._projVec.set(
        entry.worldX,
        entry.labelAnchorOffsetY,
        entry.worldZ + entry.labelAnchorOffsetZ
      );
      this._projVec.project(camera);
      const sx = (this._projVec.x * 0.5 + 0.5) * viewW;
      const sy = (-this._projVec.y * 0.5 + 0.5) * viewH;
      entry.labelEl.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, 0)`;
    }
  }
  /**
   * Synchronously renders the WebGL frame, composites all projected piece labels + header onto
   * a full-resolution 2D canvas, and triggers a PNG download (`ice-showcase.png`).
   */
  exportPng(webglCanvas, camera, renderNow, lightingMode) {
    try {
      this.applyCamera(camera);
      renderNow();
      const w = webglCanvas.width;
      const h = webglCanvas.height;
      if (w <= 0 || h <= 0) return false;
      const out = document.createElement("canvas");
      out.width = w;
      out.height = h;
      const ctx = out.getContext("2d");
      if (!ctx) return false;
      ctx.drawImage(webglCanvas, 0, 0, w, h);
      const scale = Math.max(1, w / Math.max(1, webglCanvas.clientWidth || window.innerWidth || w));
      const isNight = lightingMode === "night";
      const drawPill = (x, y, pw, ph, r) => {
        const rr = Math.min(r, pw * 0.5, ph * 0.5);
        ctx.beginPath();
        ctx.moveTo(x + rr, y);
        ctx.lineTo(x + pw - rr, y);
        ctx.quadraticCurveTo(x + pw, y, x + pw, y + rr);
        ctx.lineTo(x + pw, y + ph - rr);
        ctx.quadraticCurveTo(x + pw, y + ph, x + pw - rr, y + ph);
        ctx.lineTo(x + rr, y + ph);
        ctx.quadraticCurveTo(x, y + ph, x, y + ph - rr);
        ctx.lineTo(x, y + rr);
        ctx.quadraticCurveTo(x, y, x + rr, y);
        ctx.closePath();
      };
      const headerFontPx = Math.round((this.isPortraitLayout ? 18 : 22) * scale);
      const subFontPx = Math.round((this.isPortraitLayout ? 11 : 13) * scale);
      const headerTitle = "Make the Perfect Drink \u2014 Ice Showcase";
      const headerSub = "23 Ice Shapes \xB7 5 Special Variants";
      ctx.font = `700 ${headerFontPx}px "Lilita One", system-ui, sans-serif`;
      const titleW = ctx.measureText(headerTitle).width;
      ctx.font = `600 ${subFontPx}px "Varela Round", system-ui, sans-serif`;
      const subW = ctx.measureText(headerSub).width;
      const padX = Math.round(18 * scale);
      const padY = Math.round(10 * scale);
      const headerW = Math.max(titleW, subW) + padX * 2;
      const headerH = headerFontPx + subFontPx + padY * 2 + Math.round(4 * scale);
      const headerX = (w - headerW) * 0.5;
      const headerY = Math.round(16 * scale);
      ctx.save();
      drawPill(headerX, headerY, headerW, headerH, 16 * scale);
      ctx.fillStyle = isNight ? "rgba(18, 24, 48, 0.88)" : "rgba(255, 250, 243, 0.92)";
      ctx.fill();
      ctx.lineWidth = Math.max(1.5, 1.5 * scale);
      ctx.strokeStyle = isNight ? "rgba(130, 190, 255, 0.38)" : "rgba(145, 112, 92, 0.28)";
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.font = `700 ${headerFontPx}px "Lilita One", system-ui, sans-serif`;
      ctx.fillStyle = isNight ? "#f4f8ff" : "#3c2f28";
      ctx.fillText(headerTitle, w * 0.5, headerY + padY);
      ctx.font = `600 ${subFontPx}px "Varela Round", system-ui, sans-serif`;
      ctx.fillStyle = isNight ? "#9ec2eb" : "#766257";
      ctx.fillText(headerSub, w * 0.5, headerY + padY + headerFontPx + Math.round(3 * scale));
      ctx.restore();
      const labelTitlePx = Math.round((this.isPortraitLayout ? 10.5 : 13) * scale);
      const labelSubPx = Math.round((this.isPortraitLayout ? 8.5 : 10) * scale);
      camera.updateMatrixWorld();
      for (const entry of this.entries) {
        if (entry.page !== this.page) continue;
        this._projVec.set(
          entry.worldX,
          entry.labelAnchorOffsetY,
          entry.worldZ + entry.labelAnchorOffsetZ
        );
        this._projVec.project(camera);
        const cx = (this._projVec.x * 0.5 + 0.5) * w;
        const topY = (-this._projVec.y * 0.5 + 0.5) * h;
        const isVariant = entry.def.category === "variant";
        ctx.font = `700 ${labelTitlePx}px "Varela Round", system-ui, sans-serif`;
        const tW = ctx.measureText(entry.def.label).width;
        let sW = 0;
        if (entry.def.sublabel) {
          ctx.font = `600 ${labelSubPx}px "Varela Round", system-ui, sans-serif`;
          sW = ctx.measureText(entry.def.sublabel).width;
        }
        const pillPadX = Math.round(9 * scale);
        const pillPadY = Math.round(5 * scale);
        const pw = Math.max(tW, sW) + pillPadX * 2;
        const ph = labelTitlePx + (entry.def.sublabel ? labelSubPx + Math.round(2 * scale) : 0) + pillPadY * 2;
        const px = THREE11.MathUtils.clamp(cx - pw * 0.5, 6 * scale, w - pw - 6 * scale);
        const py = THREE11.MathUtils.clamp(topY, 6 * scale, h - ph - 6 * scale);
        ctx.save();
        drawPill(px, py, pw, ph, 10 * scale);
        if (isNight) {
          ctx.fillStyle = isVariant ? "rgba(30, 38, 72, 0.90)" : "rgba(18, 24, 48, 0.86)";
          ctx.strokeStyle = isVariant ? "rgba(255, 206, 92, 0.55)" : "rgba(130, 190, 255, 0.34)";
        } else {
          ctx.fillStyle = isVariant ? "rgba(255, 246, 224, 0.94)" : "rgba(255, 250, 243, 0.92)";
          ctx.strokeStyle = isVariant ? "rgba(217, 147, 38, 0.52)" : "rgba(145, 112, 92, 0.28)";
        }
        ctx.fill();
        ctx.lineWidth = Math.max(1.2, 1.3 * scale);
        ctx.stroke();
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.font = `700 ${labelTitlePx}px "Varela Round", system-ui, sans-serif`;
        ctx.fillStyle = isNight ? "#f4f8ff" : isVariant ? "#6e4206" : "#3c2f28";
        ctx.fillText(entry.def.label, px + pw * 0.5, py + pillPadY);
        if (entry.def.sublabel) {
          ctx.font = `600 ${labelSubPx}px "Varela Round", system-ui, sans-serif`;
          ctx.fillStyle = isNight ? "#a7c6e8" : "#7c624d";
          ctx.fillText(
            entry.def.sublabel,
            px + pw * 0.5,
            py + pillPadY + labelTitlePx + Math.round(2 * scale)
          );
        }
        ctx.restore();
      }
      const dataUrl = out.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = "ice-showcase.png";
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      link.remove();
      return true;
    } catch {
      return false;
    }
  }
  dispose() {
    for (const entry of this.entries) {
      entry.labelEl?.remove();
    }
    this.entries.length = 0;
    for (const geo of this.geometries) {
      geo.dispose();
    }
    for (const mat of this.materials) {
      mat.dispose();
    }
  }
};

// src/music.ts
var string = (n, bright, len) => Array.from({ length: n }, (_, i) => [(i + 1) * (1 + 35e-5 * (i + 1) ** 2), 1 / (i + 1) ** bright, len / (1 + i * 0.55)]);
var VOICES = [
  { name: "Kalimba", parts: [[1, 1, 1.5], [2.01, 0.1, 0.6], [5.42, 0.2, 0.13], [8.9, 0.06, 0.05]], attack: 3e-3, knock: 0.16, gain: 0.5, tune: [0, 2, 3, 5, 4, 3, 5, 7, 6, 5, 3, 5] },
  { name: "Music Box", parts: [[1, 0.8, 2], [2, 0.16, 1.3], [3.01, 0.22, 0.9], [6.27, 0.13, 0.25], [9.1, 0.05, 0.08]], attack: 15e-4, knock: 0.05, gain: 0.36, oct: 1, tune: [3, 5, 4, 2, 3, 0, 2, 3, 5, 7, 5, 3] },
  { name: "Marimba", parts: [[1, 1, 0.75], [3.93, 0.26, 0.2], [9.2, 0.07, 0.05]], attack: 3e-3, knock: 0.22, gain: 0.62, tune: [0, 3, 2, 5, 3, 4, 7, 5, 3, 6, 5, 3] },
  { name: "Harp", parts: string(9, 1.55, 2.1), attack: 4e-3, knock: 0.05, gain: 0.44, tune: [0, 1, 2, 3, 5, 6, 7, 8, 7, 5, 3, 5] },
  { name: "Steel Drum", parts: [[1, 1, 1], [2, 0.5, 0.8], [3, 0.2, 0.5], [4.12, 0.12, 0.3], [5.95, 0.05, 0.15]], attack: 6e-3, knock: 0.1, gain: 0.52, tune: [5, 3, 5, 6, 5, 3, 2, 3, 5, 7, 6, 5] },
  { name: "Hand Bells", parts: [[1, 0.8, 2.3], [2, 0.35, 1.5], [2.98, 0.2, 1], [4.2, 0.12, 0.5]], attack: 4e-3, knock: 0.03, gain: 0.34, tune: [2, 3, 5, 3, 6, 5, 4, 3, 5, 7, 5, 8] },
  { name: "Ice Glass", parts: [[1, 1, 2.4], [2.76, 0.24, 1], [5.4, 0.1, 0.35], [1.004, 0.45, 2.4]], attack: 0.01, knock: 0.02, gain: 0.42, oct: 1, tune: [0, 3, 5, 2, 4, 7, 3, 5, 8, 5, 7, 5] },
  { name: "Neon Pluck", parts: string(12, 1.05, 0.95), attack: 3e-3, knock: 0, gain: 0.55, tune: [0, 5, 3, 5, 2, 5, 4, 7, 5, 8, 7, 5] },
  { name: "Soft Piano", parts: string(8, 1.9, 2.2), attack: 5e-3, knock: 0.08, gain: 0.42, tune: [0, 2, 3, 4, 5, 7, 5, 4, 3, 5, 6, 5] }
];
var STEPS = [0, 2, 4, 7, 9];
var BASE2 = 698.456;
var hz = (step) => 466.164 * 2 ** (Math.floor(step / 5) + STEPS[(step % 5 + 5) % 5] / 12);
function renderVoice(v2, rate) {
  const len = Math.floor(rate * 2.6);
  const dry = new Float32Array(len);
  const base = BASE2 * 2 ** Math.round(v2.oct ?? 0);
  for (const [ratio, amp, fade] of v2.parts) {
    if (base * ratio > rate * 0.42) continue;
    const w = 2 * Math.PI * base * ratio / rate;
    const cw = Math.cos(w);
    const sw = Math.sin(w);
    const k = Math.exp(-5.2 / (fade * rate));
    let c = 1;
    let s = 0;
    let a = amp;
    const n = Math.min(len, Math.floor(fade * rate * 1.35));
    for (let i = 0; i < n; i++) {
      dry[i] += s * a;
      const t = c * cw - s * sw;
      s = c * sw + s * cw;
      c = t;
      a *= k;
    }
  }
  let low = 0;
  for (let i = 0; i < rate * 0.03; i++) {
    low += (Math.random() * 2 - 1 - low) * 0.22;
    dry[i] += low * v2.knock * 3 * Math.exp(-i / rate * 190);
  }
  const at = Math.max(1, Math.floor(v2.attack * rate));
  for (let i = 0; i < at; i++) dry[i] *= i / at;
  const out = dry.slice();
  for (const [ms, g] of [[31, 0.2], [47, 0.17], [73, 0.14], [109, 0.12], [167, 0.09], [241, 0.07], [353, 0.05]]) {
    const d = Math.floor(ms / 1e3 * rate);
    let lp = 0;
    for (let i = d; i < len; i++) {
      lp += (dry[i - d] - lp) * 0.35;
      out[i] += lp * g;
    }
  }
  let peak = 1e-3;
  for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(out[i]));
  const end = Math.floor(rate * 0.25);
  for (let i = 0; i < len; i++) out[i] = out[i] / peak * Math.min(1, (len - i) / end);
  return out;
}
var IceMusic = class {
  bufs = /* @__PURE__ */ new Map();
  voice = 0;
  step = 0;
  freeAt = 0;
  /** New round: the tune starts from the top */
  begin(voice) {
    this.voice = (voice % VOICES.length + VOICES.length) % VOICES.length;
    this.step = 0;
    this.freeAt = 0;
  }
  buffer(ctx) {
    let b = this.bufs.get(this.voice);
    if (!b) {
      const data = renderVoice(VOICES[this.voice], ctx.sampleRate);
      b = ctx.createBuffer(1, data.length, ctx.sampleRate);
      b.getChannelData(0).set(data);
      this.bufs.set(this.voice, b);
    }
    return b;
  }
  /** Gets the sound ready early, so the first plop is on time */
  warm(ctx) {
    this.buffer(ctx);
  }
  /** A piece landed. Pieces that land together are spread into a quick run instead of a clump */
  land(ctx, out, force, pan) {
    const now = ctx.currentTime;
    const at = Math.min(now + 0.5, Math.max(now, this.freeAt));
    this.freeAt = at + 0.085;
    const tune = VOICES[this.voice].tune;
    this.note(ctx, out, tune[this.step++ % tune.length], at, 0.62 + 0.38 * Math.min(1, force), pan);
  }
  /** Everything in with one clean twist: the tune ends itself, up and home */
  finish(ctx, out) {
    const start = Math.max(ctx.currentTime, this.freeAt) + 0.13;
    [3, 5, 7, 8, 10].forEach((s, i) => this.note(ctx, out, s, start + i * 0.115, 0.5 + i * 0.07, (i - 2) * 0.18));
    [0, 5].forEach((s) => this.note(ctx, out, s, start + 4 * 0.115, 0.42, 0));
    this.freeAt = start + 0.8;
    return start + 0.6 - ctx.currentTime;
  }
  note(ctx, out, step, at, loud, pan) {
    const src = ctx.createBufferSource();
    src.buffer = this.buffer(ctx);
    src.playbackRate.value = hz(step) / BASE2;
    const g = ctx.createGain();
    g.gain.value = VOICES[this.voice].gain * loud;
    src.connect(g);
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-0.6, Math.min(0.6, pan));
      g.connect(p);
      p.connect(out);
    } else g.connect(out);
    src.start(at);
  }
};
function inKey(f) {
  let best = f;
  let gap = 99;
  for (let s = -10; s <= 15; s++) {
    const d = Math.abs(Math.log2(f / hz(s)));
    if (d < gap) {
      gap = d;
      best = hz(s);
    }
  }
  return best;
}

// vendor/web-kit/platform.ts
var HOST_STORAGE_TIMEOUT_MS = 2e3;
var timedOutStorages = /* @__PURE__ */ new WeakSet();
function getPillowfort() {
  return globalThis.pillowfort;
}
function callHostStorage(storage, fn) {
  if (timedOutStorages.has(storage)) {
    return Promise.reject(new Error("Host storage timed out"));
  }
  return new Promise((resolve, reject) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      timedOutStorages.add(storage);
      console.warn(
        "[web-kit] host storage timed out; falling back to localStorage for this session."
      );
      reject(new Error("Host storage timed out"));
    }, HOST_STORAGE_TIMEOUT_MS);
    Promise.resolve().then(fn).then(
      (value) => {
        clearTimeout(timer);
        if (!settled) {
          settled = true;
          resolve(value);
        }
      },
      (err) => {
        clearTimeout(timer);
        if (!settled) {
          settled = true;
          reject(err);
        }
      }
    );
  });
}
function readLocalStorage(key, defaultValue) {
  try {
    const raw = globalThis.localStorage?.getItem(key);
    if (raw === null || raw === void 0) return defaultValue;
    return JSON.parse(raw);
  } catch {
    return defaultValue;
  }
}
function writeLocalStorage(key, value) {
  try {
    if (value === void 0) {
      globalThis.localStorage?.removeItem(key);
      return;
    }
    const serialized = JSON.stringify(value);
    if (serialized !== void 0) {
      globalThis.localStorage?.setItem(key, serialized);
    }
  } catch {
  }
}
async function loadState(key, defaultValue) {
  const storage = getPillowfort()?.storage;
  if (storage?.get) {
    try {
      const value = await callHostStorage(
        storage,
        () => storage.get(key, defaultValue)
      );
      return value === null || value === void 0 ? defaultValue : value;
    } catch {
    }
  }
  return readLocalStorage(key, defaultValue);
}
async function saveState(key, value) {
  const storage = getPillowfort()?.storage;
  if (storage?.set) {
    try {
      return await callHostStorage(storage, () => storage.set(key, value));
    } catch {
    }
  }
  writeLocalStorage(key, value);
  return value;
}

// vendor/web-kit/audio.ts
function clamp01(v2) {
  return Number.isFinite(v2) ? Math.min(1, Math.max(0, v2)) : 0;
}
async function readSavedMute(key) {
  const val = await loadState(key, null);
  return typeof val === "boolean" ? val : null;
}
function writeSavedMute(key, muted) {
  void saveState(key, muted);
}
function createAudio(options = {}) {
  let bgmVolume = clamp01(options.bgmVolume ?? 0.5);
  let sfxVolume = clamp01(options.sfxVolume ?? 0.8);
  let muted = Boolean(options.muted ?? false);
  const muteStorageKey = options.muteStorageKey;
  const defaultSfxMinGapMs = Math.max(0, options.defaultSfxMinGapMs ?? 40);
  const now = options.now ?? (() => performance.now());
  let ctx = null;
  let masterGain = null;
  let bgmGain = null;
  let sfxGain = null;
  let disposed = false;
  let muteExplicitlySet = false;
  const rawBytes = /* @__PURE__ */ new Map();
  const decoded = /* @__PURE__ */ new Map();
  const pendingLoads = /* @__PURE__ */ new Map();
  const registeredKeys = /* @__PURE__ */ new Set();
  const pendingDecodes = /* @__PURE__ */ new Map();
  const lastSfxAt = /* @__PURE__ */ new Map();
  let currentBgm = null;
  let pendingBgm = null;
  let loadingBgmKey = null;
  let bgmGeneration = 0;
  if (muteStorageKey) {
    void readSavedMute(muteStorageKey).then((saved) => {
      if (!disposed && !muteExplicitlySet && saved !== null) {
        muted = saved;
        syncGains();
      }
    });
  }
  function syncGains() {
    if (masterGain) masterGain.gain.value = muted ? 0 : 1;
    if (bgmGain) bgmGain.gain.value = bgmVolume;
    if (sfxGain) sfxGain.gain.value = sfxVolume;
  }
  function ensureContext() {
    if (disposed) return null;
    if (ctx) return ctx;
    const ctor = options.createContext ?? (() => {
      const AudioCtx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
      if (!AudioCtx) throw new Error("AudioContext unavailable");
      return new AudioCtx();
    });
    try {
      ctx = ctor();
      masterGain = ctx.createGain();
      bgmGain = ctx.createGain();
      sfxGain = ctx.createGain();
      bgmGain.connect(masterGain);
      sfxGain.connect(masterGain);
      masterGain.connect(ctx.destination);
      syncGains();
      return ctx;
    } catch {
      ctx = null;
      return null;
    }
  }
  async function fetchBytes(url) {
    try {
      const res = await fetch(String(url));
      if (!res.ok) return null;
      return await res.arrayBuffer();
    } catch {
      return null;
    }
  }
  async function resolveBuffer(keyOrUrl) {
    if (disposed) return null;
    const cached = decoded.get(keyOrUrl);
    if (cached) return cached;
    const inflight = pendingDecodes.get(keyOrUrl);
    if (inflight) return inflight;
    const task = (async () => {
      try {
        const pendingLoad = pendingLoads.get(keyOrUrl);
        if (pendingLoad) {
          await pendingLoad;
          if (disposed) return null;
          const afterLoad = decoded.get(keyOrUrl);
          if (afterLoad) return afterLoad;
        }
        const audioCtx = ensureContext();
        if (!audioCtx) return null;
        let bytes = rawBytes.get(keyOrUrl);
        if (!bytes) {
          if (registeredKeys.has(keyOrUrl)) return null;
          const fetched = await fetchBytes(keyOrUrl);
          if (!fetched || disposed) return null;
          bytes = fetched;
        }
        const buf = await audioCtx.decodeAudioData(bytes.slice(0));
        if (disposed) return null;
        rawBytes.delete(keyOrUrl);
        decoded.set(keyOrUrl, buf);
        return buf;
      } catch {
        rawBytes.delete(keyOrUrl);
        return null;
      } finally {
        pendingDecodes.delete(keyOrUrl);
      }
    })();
    pendingDecodes.set(keyOrUrl, task);
    return task;
  }
  function stopBgm(fadeMs = 0) {
    bgmGeneration++;
    pendingBgm = null;
    loadingBgmKey = null;
    if (!currentBgm) return;
    const active = currentBgm;
    currentBgm = null;
    try {
      if (fadeMs > 0 && ctx && active.gain.gain.linearRampToValueAtTime) {
        const t = ctx.currentTime;
        active.gain.gain.cancelScheduledValues?.(t);
        active.gain.gain.setValueAtTime?.(active.gain.gain.value, t);
        active.gain.gain.linearRampToValueAtTime(0, t + fadeMs / 1e3);
        active.source.stop(t + fadeMs / 1e3);
      } else {
        active.source.stop();
      }
    } catch {
    }
  }
  function startBgmNow(key, opts, gen) {
    loadingBgmKey = key;
    void resolveBuffer(key).then((buffer) => {
      if (gen === bgmGeneration && loadingBgmKey === key) {
        loadingBgmKey = null;
      }
      if (disposed || gen !== bgmGeneration || !buffer || !ctx || !bgmGain) {
        return;
      }
      if (ctx.state === "suspended") {
        pendingBgm = { key, opts };
        return;
      }
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      const targetVol = clamp01(opts.volume ?? 1);
      source.buffer = buffer;
      source.loop = opts.loop ?? true;
      source.connect(gain);
      gain.connect(bgmGain);
      const fadeMs = Math.max(0, opts.fadeMs ?? 0);
      if (fadeMs > 0 && gain.gain.linearRampToValueAtTime) {
        const t = ctx.currentTime;
        gain.gain.setValueAtTime?.(0, t);
        gain.gain.linearRampToValueAtTime(targetVol, t + fadeMs / 1e3);
      } else {
        gain.gain.value = targetVol;
      }
      source.onended = () => {
        if (currentBgm?.source === source) {
          currentBgm = null;
        }
      };
      source.start();
      currentBgm = { key, source, gain };
    });
  }
  function playBgm(keyOrUrl, opts = {}) {
    if (disposed) return;
    if (currentBgm?.key === keyOrUrl || loadingBgmKey === keyOrUrl) return;
    stopBgm(opts.fadeMs ?? 0);
    const gen = ++bgmGeneration;
    const audioCtx = ensureContext();
    if (!audioCtx || audioCtx.state === "suspended") {
      pendingBgm = { key: keyOrUrl, opts };
      return;
    }
    startBgmNow(keyOrUrl, opts, gen);
  }
  async function unlock() {
    if (disposed) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === "suspended") {
      try {
        await audioCtx.resume();
      } catch {
        return;
      }
    }
    if (audioCtx.state === "running") {
      abort.abort();
      if (pendingBgm && !disposed) {
        const { key, opts } = pendingBgm;
        pendingBgm = null;
        startBgmNow(key, opts, bgmGeneration);
      }
    }
  }
  const abort = new AbortController();
  const win = globalThis.window;
  if (win?.addEventListener) {
    const onGesture = () => {
      void unlock();
    };
    win.addEventListener("pointerdown", onGesture, { signal: abort.signal });
    win.addEventListener("keydown", onGesture, { signal: abort.signal });
  }
  return {
    get context() {
      return ctx;
    },
    get bgmGain() {
      return bgmGain;
    },
    get sfxGain() {
      return sfxGain;
    },
    unlock,
    async load(tracks) {
      if (disposed) return { loaded: [], failed: Object.keys(tracks) };
      const loaded = [];
      const failed = [];
      await Promise.all(
        Object.entries(tracks).map(([key, url]) => {
          registeredKeys.add(key);
          const task = (async () => {
            const bytes = await fetchBytes(url);
            if (!bytes || disposed) {
              failed.push(key);
              return;
            }
            if (ctx) {
              try {
                const buf = await ctx.decodeAudioData(bytes.slice(0));
                if (disposed) {
                  failed.push(key);
                  return;
                }
                decoded.set(key, buf);
                loaded.push(key);
                return;
              } catch {
                failed.push(key);
                return;
              }
            }
            rawBytes.set(key, bytes);
            loaded.push(key);
          })();
          const tracked = task.finally(() => {
            if (pendingLoads.get(key) === tracked) {
              pendingLoads.delete(key);
            }
          });
          pendingLoads.set(key, tracked);
          return tracked;
        })
      );
      return { loaded, failed };
    },
    playBgm,
    stopBgm,
    playSfx(keyOrUrl, opts = {}) {
      if (disposed || muted) return;
      const audioCtx = ensureContext();
      if (!audioCtx || audioCtx.state === "suspended" || !sfxGain) return;
      const minGap = opts.minGapMs ?? defaultSfxMinGapMs;
      const t = now();
      const prev = lastSfxAt.get(keyOrUrl);
      if (minGap > 0 && prev !== void 0 && t - prev < minGap) return;
      lastSfxAt.set(keyOrUrl, t);
      void resolveBuffer(keyOrUrl).then((buffer) => {
        if (disposed || muted || !buffer || !ctx || !sfxGain) return;
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        source.buffer = buffer;
        const baseRate = opts.rate ?? 1;
        const jitter = opts.jitter ?? 0;
        if (source.playbackRate) {
          source.playbackRate.value = jitter > 0 ? Math.max(0.25, baseRate + (Math.random() * 2 - 1) * jitter) : baseRate;
        }
        gain.gain.value = clamp01(opts.volume ?? 1);
        source.connect(gain);
        gain.connect(sfxGain);
        source.start();
      });
    },
    setMuted(next) {
      muteExplicitlySet = true;
      muted = Boolean(next);
      syncGains();
      if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
    },
    toggleMute() {
      muteExplicitlySet = true;
      muted = !muted;
      syncGains();
      if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
      return muted;
    },
    isMuted: () => muted,
    setBgmVolume(volume) {
      bgmVolume = clamp01(volume);
      syncGains();
    },
    setSfxVolume(volume) {
      sfxVolume = clamp01(volume);
      syncGains();
    },
    dispose() {
      disposed = true;
      stopBgm();
      abort.abort();
      const toClose = ctx;
      ctx = null;
      masterGain = null;
      bgmGain = null;
      sfxGain = null;
      void toClose?.close?.().catch(() => {
      });
    }
  };
}

// src/audio.ts
var SoundEngine = class {
  manager;
  noiseBuffer = null;
  bgmStarted = false;
  lastCreakMs = 0;
  lastClinkMs = 0;
  lastRimChimeMs = 0;
  lastThudMs = 0;
  lastIceTapMs = 0;
  lastFizzMs = 0;
  clinkBurstCount = 0;
  lastAnyClinkMs = 0;
  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.28,
      sfxVolume: 0.85,
      muteStorageKey: "pop_the_tray_muted",
      defaultSfxMinGapMs: 28
    });
  }
  async preload() {
    await this.manager.load({
      bgm: "assets/audio/bgm_cozy.mp3"
    });
  }
  unlockAndStartBgm() {
    this.manager.unlock();
    this.ensureNoiseBuffer();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm("bgm", { loop: true, volume: 0.28, fadeMs: 700 });
    }
  }
  isMuted() {
    return this.manager.isMuted();
  }
  toggleMute() {
    this.manager.unlock();
    const muted = this.manager.toggleMute();
    if (!muted && !this.bgmStarted) {
      this.unlockAndStartBgm();
    }
    return muted;
  }
  setPageHidden(hidden) {
    const ctx = this.manager.context;
    if (!ctx) return;
    if (hidden) {
      if (ctx.state === "running") {
        ctx.suspend().catch(() => void 0);
      }
    } else if (!this.manager.isMuted() && ctx.state === "suspended") {
      ctx.resume().catch(() => void 0);
    }
  }
  ensureNoiseBuffer() {
    const ctx = this.manager.context;
    if (!ctx) return null;
    if (this.noiseBuffer) return this.noiseBuffer;
    const length = Math.floor(ctx.sampleRate * 1);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }
  getReadyAudio() {
    if (this.manager.isMuted()) return null;
    const ctx = this.manager.context;
    const out = this.manager.sfxGain;
    if (!ctx || !out || ctx.state === "suspended") return null;
    return { ctx, out };
  }
  /** Soft silicone rubber stretch / flex creak */
  playRubberCreak(effort, rate) {
    const nowMs = performance.now();
    if (nowMs - this.lastCreakMs < 95) return;
    const ready = this.getReadyAudio();
    if (!ready) return;
    const noiseBuf = this.ensureNoiseBuffer();
    if (!noiseBuf) return;
    this.lastCreakMs = nowMs;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const dur = 0.085 + Math.min(0.08, rate * 0.03);
    const vol = Math.min(0.22, 0.04 + effort * 0.1 + rate * 0.06);
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    const baseFreq = 260 + effort * 240 + Math.random() * 55;
    filter.frequency.setValueAtTime(baseFreq, t);
    filter.frequency.exponentialRampToValueAtTime(baseFreq * (1.22 + Math.random() * 0.15), t + dur);
    filter.Q.value = 5.5;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(1e-4, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(1e-4, t + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    src.start(t, Math.random() * 0.25, dur + 0.02);
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(115 + effort * 45, t);
    osc.frequency.exponentialRampToValueAtTime(155 + effort * 65, t + dur);
    const oscGain = ctx.createGain();
    oscGain.gain.setValueAtTime(1e-4, t);
    oscGain.gain.linearRampToValueAtTime(vol * 0.35, t + 0.015);
    oscGain.gain.exponentialRampToValueAtTime(1e-4, t + dur);
    osc.connect(oscGain);
    oscGain.connect(out);
    osc.start(t);
    osc.stop(t + dur + 0.01);
  }
  /** Crisp amplified ice crack + silicone pop snap */
  playIcePop(aggressive = false) {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const noiseBuf = this.ensureNoiseBuffer();
    if (!noiseBuf) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const pitchVar = 0.92 + Math.random() * 0.22;
    const crack = ctx.createBufferSource();
    crack.buffer = noiseBuf;
    const hp = ctx.createBiquadFilter();
    hp.type = "bandpass";
    hp.frequency.setValueAtTime((aggressive ? 3600 : 2900) * pitchVar, t);
    hp.Q.value = 1.8;
    const crackGain = ctx.createGain();
    crackGain.gain.setValueAtTime(1e-4, t);
    crackGain.gain.linearRampToValueAtTime(aggressive ? 0.5 : 0.38, t + 4e-3);
    crackGain.gain.exponentialRampToValueAtTime(1e-4, t + 0.055);
    crack.connect(hp);
    hp.connect(crackGain);
    crackGain.connect(out);
    crack.start(t, Math.random() * 0.2, 0.065);
    const popOsc = ctx.createOscillator();
    popOsc.type = "sine";
    popOsc.frequency.setValueAtTime(240 * pitchVar, t);
    popOsc.frequency.exponentialRampToValueAtTime((aggressive ? 760 : 590) * pitchVar, t + 0.042);
    const popGain = ctx.createGain();
    popGain.gain.setValueAtTime(1e-4, t);
    popGain.gain.linearRampToValueAtTime(0.32, t + 5e-3);
    popGain.gain.exponentialRampToValueAtTime(1e-4, t + 0.062);
    popOsc.connect(popGain);
    popGain.connect(out);
    popOsc.start(t);
    popOsc.stop(t + 0.07);
    const ping = ctx.createOscillator();
    ping.type = "sine";
    ping.frequency.setValueAtTime(4150 * pitchVar, t + 3e-3);
    const pingGain = ctx.createGain();
    pingGain.gain.setValueAtTime(1e-4, t + 3e-3);
    pingGain.gain.linearRampToValueAtTime(0.11, t + 8e-3);
    pingGain.gain.exponentialRampToValueAtTime(1e-4, t + 0.09);
    ping.connect(pingGain);
    pingGain.connect(out);
    ping.start(t + 3e-3);
    ping.stop(t + 0.1);
  }
  /** Subtle micro-crack when a cube strains in its cavity without popping */
  playMicroStrain() {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(2200 + Math.random() * 900, t);
    osc.frequency.exponentialRampToValueAtTime(1100, t + 0.025);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(1e-4, t);
    gain.gain.linearRampToValueAtTime(0.07, t + 3e-3);
    gain.gain.exponentialRampToValueAtTime(1e-4, t + 0.03);
    osc.connect(gain);
    gain.connect(out);
    osc.start(t);
    osc.stop(t + 0.035);
  }
  /** Softly attenuates rapid clink bursts so 4-6 cubes landing together stay crisp without clipping */
  computeClinkBurstGain(nowMs) {
    if (nowMs - this.lastAnyClinkMs < 190) {
      this.clinkBurstCount = Math.min(6, this.clinkBurstCount + 1);
    } else {
      this.clinkBurstCount = 0;
    }
    this.lastAnyClinkMs = nowMs;
    return 1 / (1 + this.clinkBurstCount * 0.14);
  }
  /** Delicate crystal glass-rim chime or inner glass-wall clink when ice hits or lands in the glass */
  playGlassClink(impactSpeed, isRim = false, fillRatio = 0) {
    const nowMs = performance.now();
    const minGap = isRim ? 62 : 52;
    if (isRim) {
      if (nowMs - this.lastRimChimeMs < minGap || nowMs - this.lastClinkMs < 26) return;
    } else {
      if (nowMs - this.lastClinkMs < minGap) return;
    }
    const ready = this.getReadyAudio();
    if (!ready) return;
    if (isRim) this.lastRimChimeMs = nowMs;
    this.lastClinkMs = nowMs;
    const burstDuck = this.computeClinkBurstGain(nowMs);
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const clampedFill = Math.min(1, Math.max(0, fillRatio));
    const velNorm = Math.min(1, Math.max(0, (impactSpeed - 0.3) / 5.2));
    const strength = (0.16 + velNorm * 0.84) * burstDuck;
    const pitchMul = (1 + velNorm * 0.075) * (1 - clampedFill * 0.065) * (0.965 + Math.random() * 0.07);
    const noiseBuf = this.ensureNoiseBuffer();
    if (noiseBuf) {
      const click = ctx.createBufferSource();
      click.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime((isRim ? 5800 : 4600) * pitchMul, t);
      bp.Q.value = 2.6;
      const cGain = ctx.createGain();
      cGain.gain.setValueAtTime(1e-4, t);
      cGain.gain.linearRampToValueAtTime((isRim ? 0.11 : 0.095) * strength, t + 18e-4);
      cGain.gain.exponentialRampToValueAtTime(1e-4, t + 0.015);
      click.connect(bp);
      bp.connect(cGain);
      cGain.connect(out);
      click.start(t, Math.random() * 0.2, 0.022);
    }
    const partials = isRim ? [
      { freq: 2360 * pitchMul, amp: 0.21 * strength, decay: 0.34 },
      { freq: 4180 * pitchMul, amp: 0.135 * strength, decay: 0.22 },
      { freq: 6240 * pitchMul, amp: 0.065 * strength, decay: 0.12 }
    ] : [
      { freq: 1890 * pitchMul, amp: 0.22 * strength, decay: 0.25 - clampedFill * 0.04 },
      { freq: 3240 * pitchMul, amp: 0.135 * strength, decay: 0.17 - clampedFill * 0.03 },
      { freq: 5060 * pitchMul, amp: 0.065 * strength, decay: 0.095 }
    ];
    for (const p of partials) {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(p.freq, t);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-4, t);
      gain.gain.linearRampToValueAtTime(p.amp, t + 25e-4);
      gain.gain.exponentialRampToValueAtTime(1e-4, t + p.decay);
      osc.connect(gain);
      gain.connect(out);
      osc.start(t);
      osc.stop(t + p.decay + 0.02);
    }
  }
  /** Crisp ice-on-ice clink with crystalline knock transient and subtle in-glass chime coupling */
  playIceClink(impactSpeed, inGlass = false) {
    const nowMs = performance.now();
    if (nowMs - this.lastIceTapMs < 48) return;
    const ready = this.getReadyAudio();
    if (!ready) return;
    this.lastIceTapMs = nowMs;
    const burstDuck = this.computeClinkBurstGain(nowMs);
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const velNorm = Math.min(1, Math.max(0, (impactSpeed - 0.25) / 4.5));
    const strength = (0.14 + velNorm * 0.86) * burstDuck;
    const pitchMul = (1 + velNorm * 0.11) * (0.93 + Math.random() * 0.14);
    const noiseBuf = this.ensureNoiseBuffer();
    if (noiseBuf) {
      const knock = ctx.createBufferSource();
      knock.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(5600 * pitchMul, t);
      bp.Q.value = 2.4;
      const kGain = ctx.createGain();
      kGain.gain.setValueAtTime(1e-4, t);
      kGain.gain.linearRampToValueAtTime(0.14 * strength, t + 15e-4);
      kGain.gain.exponentialRampToValueAtTime(1e-4, t + 0.016);
      knock.connect(bp);
      bp.connect(kGain);
      kGain.connect(out);
      knock.start(t, Math.random() * 0.2, 0.024);
    }
    const icePartials = [
      { freq: 2820 * pitchMul, amp: 0.165 * strength, decay: 0.062 },
      { freq: 4610 * pitchMul, amp: 0.095 * strength, decay: 0.042 }
    ];
    for (const p of icePartials) {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(p.freq, t);
      osc.frequency.exponentialRampToValueAtTime(p.freq * 0.93, t + p.decay);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-4, t);
      gain.gain.linearRampToValueAtTime(p.amp, t + 18e-4);
      gain.gain.exponentialRampToValueAtTime(1e-4, t + p.decay + 8e-3);
      osc.connect(gain);
      gain.connect(out);
      osc.start(t);
      osc.stop(t + p.decay + 0.018);
    }
    if (inGlass) {
      const chime = ctx.createOscillator();
      chime.type = "sine";
      chime.frequency.setValueAtTime(2160 * (0.97 + Math.random() * 0.06), t + 2e-3);
      const cGain = ctx.createGain();
      cGain.gain.setValueAtTime(1e-4, t + 2e-3);
      cGain.gain.linearRampToValueAtTime(0.065 * strength, t + 6e-3);
      cGain.gain.exponentialRampToValueAtTime(1e-4, t + 0.16);
      chime.connect(cGain);
      cGain.connect(out);
      chime.start(t + 2e-3);
      chime.stop(t + 0.18);
    }
  }
  /** Gentle warm wooden table thud for missed ice cubes */
  playWoodThud(impactSpeed) {
    const nowMs = performance.now();
    if (nowMs - this.lastThudMs < 45) return;
    const ready = this.getReadyAudio();
    if (!ready) return;
    const noiseBuf = this.ensureNoiseBuffer();
    if (!noiseBuf) return;
    this.lastThudMs = nowMs;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const strength = Math.min(1, Math.max(0.14, impactSpeed / 5.2));
    const jitter = 0.92 + Math.random() * 0.16;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(195 * jitter, t);
    osc.frequency.exponentialRampToValueAtTime(88 * jitter, t + 0.075);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(1e-4, t);
    gain.gain.linearRampToValueAtTime(0.32 * strength, t + 4e-3);
    gain.gain.exponentialRampToValueAtTime(1e-4, t + 0.095);
    osc.connect(gain);
    gain.connect(out);
    osc.start(t);
    osc.stop(t + 0.11);
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = "bandpass";
    lp.frequency.value = 620 * jitter;
    lp.Q.value = 2;
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(1e-4, t);
    nGain.gain.linearRampToValueAtTime(0.14 * strength, t + 3e-3);
    nGain.gain.exponentialRampToValueAtTime(1e-4, t + 0.045);
    noise.connect(lp);
    lp.connect(nGain);
    nGain.connect(out);
    noise.start(t, Math.random() * 0.2, 0.055);
  }
  /** Soft muffled silicone thump when an airborne cube bounces off the tray */
  playSiliconeBounce(impactSpeed) {
    const nowMs = performance.now();
    if (nowMs - this.lastThudMs < 40) return;
    const ready = this.getReadyAudio();
    if (!ready) return;
    this.lastThudMs = nowMs;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const strength = Math.min(1, Math.max(0.12, impactSpeed / 5));
    const jitter = 0.9 + Math.random() * 0.2;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(160 * jitter, t);
    osc.frequency.exponentialRampToValueAtTime(72 * jitter, t + 0.065);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(1e-4, t);
    gain.gain.linearRampToValueAtTime(0.22 * strength, t + 5e-3);
    gain.gain.exponentialRampToValueAtTime(1e-4, t + 0.075);
    osc.connect(gain);
    gain.connect(out);
    osc.start(t);
    osc.stop(t + 0.085);
  }
  /** Soft tactile UI click */
  playUiClick() {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, t);
    osc.frequency.exponentialRampToValueAtTime(760, t + 0.032);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(1e-4, t);
    gain.gain.linearRampToValueAtTime(0.14, t + 4e-3);
    gain.gain.exponentialRampToValueAtTime(1e-4, t + 0.045);
    osc.connect(gain);
    gain.connect(out);
    osc.start(t);
    osc.stop(t + 0.055);
  }
  /** Cozy round completion chime (with extra sparkle for 3-star & Perfect One-Twist Bonus) */
  playRoundComplete(perfectOneTwist, allCaught, stars = 0) {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const notes = perfectOneTwist ? [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98] : allCaught || stars >= 3 ? [523.25, 659.25, 783.99, 1046.5] : stars >= 1 ? [440, 554.37, 659.25] : [392, 349.23];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.072;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(inKey(freq), start);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-4, start);
      gain.gain.linearRampToValueAtTime(0.18, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(1e-4, start + 0.45);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.5);
      if (perfectOneTwist || stars >= 3) {
        const bell = ctx.createOscillator();
        bell.type = "triangle";
        bell.frequency.setValueAtTime(inKey(freq) * 2, start + 0.01);
        const bellGain = ctx.createGain();
        bellGain.gain.setValueAtTime(1e-4, start + 0.01);
        bellGain.gain.linearRampToValueAtTime(perfectOneTwist ? 0.07 : 0.045, start + 0.02);
        bellGain.gain.exponentialRampToValueAtTime(1e-4, start + 0.34);
        bell.connect(bellGain);
        bellGain.connect(out);
        bell.start(start + 0.01);
        bell.stop(start + 0.38);
      }
    });
  }
  /** Refreshing liquid splash + delicate carbonated micro-bubble sparkle when ice/fruit lands in the drink */
  playLiquidSplash(impactSpeed) {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const noiseBuf = this.ensureNoiseBuffer();
    if (!noiseBuf) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const strength = Math.min(1, Math.max(0.22, impactSpeed / 5));
    const pitchVar = 0.92 + Math.random() * 0.18;
    const plop = ctx.createOscillator();
    plop.type = "sine";
    plop.frequency.setValueAtTime(260 * pitchVar, t);
    plop.frequency.exponentialRampToValueAtTime(640 * pitchVar, t + 0.062);
    const plopGain = ctx.createGain();
    plopGain.gain.setValueAtTime(1e-4, t);
    plopGain.gain.linearRampToValueAtTime(0.22 * strength, t + 8e-3);
    plopGain.gain.exponentialRampToValueAtTime(1e-4, t + 0.095);
    plop.connect(plopGain);
    plopGain.connect(out);
    plop.start(t);
    plop.stop(t + 0.11);
    const splash = ctx.createBufferSource();
    splash.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(820 * pitchVar, t);
    bp.frequency.exponentialRampToValueAtTime(1250 * pitchVar, t + 0.08);
    bp.Q.value = 2.2;
    const splashGain = ctx.createGain();
    splashGain.gain.setValueAtTime(1e-4, t);
    splashGain.gain.linearRampToValueAtTime(0.095 * strength, t + 0.01);
    splashGain.gain.exponentialRampToValueAtTime(1e-4, t + 0.1);
    splash.connect(bp);
    bp.connect(splashGain);
    splashGain.connect(out);
    splash.start(t, Math.random() * 0.2, 0.12);
    const bubbleCount = 3;
    for (let i = 0; i < bubbleCount; i++) {
      const start = t + 0.025 + i * 0.036 + Math.random() * 0.022;
      const baseFreq = (1450 + i * 520 + Math.random() * 650) * pitchVar;
      const dur = 0.016 + Math.random() * 0.012;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(baseFreq, start);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.45, start + dur);
      const bGain = ctx.createGain();
      bGain.gain.setValueAtTime(1e-4, start);
      bGain.gain.linearRampToValueAtTime((0.032 - i * 5e-3) * strength, start + 3e-3);
      bGain.gain.exponentialRampToValueAtTime(1e-4, start + dur + 8e-3);
      osc.connect(bGain);
      bGain.connect(out);
      osc.start(start);
      osc.stop(start + dur + 0.012);
    }
  }
  /** Subtle, crisp ascending carbonation fizz swell + delicate rising micro-bubbles when ice drops into the glass */
  playCarbonationFizz(impactSpeed) {
    const nowMs = performance.now();
    if (nowMs - this.lastFizzMs < 180) return;
    const ready = this.getReadyAudio();
    if (!ready) return;
    const noiseBuf = this.ensureNoiseBuffer();
    if (!noiseBuf) return;
    this.lastFizzMs = nowMs;
    const { ctx, out } = ready;
    const t = ctx.currentTime + 0.02;
    const strength = Math.min(1, Math.max(0.32, impactSpeed / 4.8));
    const fizzDur = 0.56 + strength * 0.24;
    const hiss = ctx.createBufferSource();
    hiss.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(3800 + Math.random() * 500, t);
    bp.frequency.exponentialRampToValueAtTime(6400 + Math.random() * 600, t + fizzDur);
    bp.Q.value = 1.65;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(8400, t);
    const hissGain = ctx.createGain();
    hissGain.gain.setValueAtTime(1e-4, t);
    hissGain.gain.linearRampToValueAtTime(0.048 * strength, t + 0.07);
    hissGain.gain.exponentialRampToValueAtTime(0.016 * strength, t + fizzDur * 0.62);
    hissGain.gain.exponentialRampToValueAtTime(1e-4, t + fizzDur);
    hiss.connect(bp);
    bp.connect(lp);
    lp.connect(hissGain);
    hissGain.connect(out);
    hiss.start(t, Math.random() * 0.18, fizzDur + 0.04);
    const popCount = 5 + Math.floor(strength * 3);
    for (let i = 0; i < popCount; i++) {
      const progress = i / popCount;
      const start = t + 0.04 + progress * (fizzDur * 0.78) + Math.random() * 0.04;
      const baseFreq = 2100 + progress * 1900 + Math.random() * 900;
      const dur = 0.014 + Math.random() * 0.012;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(baseFreq, start);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.52, start + dur);
      const pGain = ctx.createGain();
      const peak = (0.017 + (1 - progress) * 9e-3) * strength;
      pGain.gain.setValueAtTime(1e-4, start);
      pGain.gain.linearRampToValueAtTime(peak, start + 25e-4);
      pGain.gain.exponentialRampToValueAtTime(1e-4, start + dur + 6e-3);
      osc.connect(pGain);
      pGain.connect(out);
      osc.start(start);
      osc.stop(start + dur + 0.012);
    }
  }
  /** Bright cheerful chime for unlocking/equipping an upgrade in the Glass Shop */
  playShopBuy() {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const notes = [659.25, 880, 1174.66, 1318.51];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.055;
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, start);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-4, start);
      gain.gain.linearRampToValueAtTime(0.16, start + 8e-3);
      gain.gain.exponentialRampToValueAtTime(1e-4, start + 0.26);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.28);
    });
  }
  /** Shimmering golden coin chime when a Golden Bonus piece lands in the glass */
  playGoldenCatch() {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const notes = [880, 1174.66, 1567.98, 2093];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.048;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(inKey(freq), start);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-4, start);
      gain.gain.linearRampToValueAtTime(0.2, start + 6e-3);
      gain.gain.exponentialRampToValueAtTime(1e-4, start + 0.36);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.38);
    });
  }
  /** Snappy ascending chord callout for Multi-Pop Combos (3+ pieces in one twist) */
  playComboChime(comboCount) {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const stepLift = Math.min(5, Math.max(0, comboCount - 3));
    const baseMul = Math.pow(1.06, stepLift);
    const notes = [587.33, 739.99, 880, 1174.66];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.04;
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(inKey(freq * baseMul), start);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-4, start);
      gain.gain.linearRampToValueAtTime(0.16, start + 6e-3);
      gain.gain.exponentialRampToValueAtTime(1e-4, start + 0.28);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.3);
    });
  }
  /** Cute celebratory pop + sparkle when the drink garnish perches on the glass */
  playGarnishPop() {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const pop = ctx.createOscillator();
    pop.type = "sine";
    pop.frequency.setValueAtTime(340, t);
    pop.frequency.exponentialRampToValueAtTime(860, t + 0.06);
    const popGain = ctx.createGain();
    popGain.gain.setValueAtTime(1e-4, t);
    popGain.gain.linearRampToValueAtTime(0.22, t + 8e-3);
    popGain.gain.exponentialRampToValueAtTime(1e-4, t + 0.11);
    pop.connect(popGain);
    popGain.connect(out);
    pop.start(t);
    pop.stop(t + 0.12);
    const sparkle = ctx.createOscillator();
    sparkle.type = "triangle";
    sparkle.frequency.setValueAtTime(1318.5, t + 0.05);
    sparkle.frequency.exponentialRampToValueAtTime(1760, t + 0.18);
    const sGain = ctx.createGain();
    sGain.gain.setValueAtTime(1e-4, t + 0.05);
    sGain.gain.linearRampToValueAtTime(0.12, t + 0.065);
    sGain.gain.exponentialRampToValueAtTime(1e-4, t + 0.28);
    sparkle.connect(sGain);
    sGain.connect(out);
    sparkle.start(t + 0.05);
    sparkle.stop(t + 0.3);
  }
  /** Soft descending two-note tone when a Daily Challenge constraint is broken */
  playConstraintFailed() {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const notes = [392, 293.66];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.11;
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.92, start + 0.16);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-4, start);
      gain.gain.linearRampToValueAtTime(0.18, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(1e-4, start + 0.19);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.21);
    });
  }
  /** Distinct tactile warning pulse when a piece misses in Endless Mode */
  playMissWarning(misses, maxMisses) {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const isFinal = misses >= maxMisses;
    const notes = isFinal ? [349.23, 293.66, 220] : misses === maxMisses - 1 ? [369.99, 277.18] : [329.63, 261.63];
    notes.forEach((freq, idx) => {
      const start = t + idx * (isFinal ? 0.095 : 0.085);
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.9, start + 0.14);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-4, start);
      gain.gain.linearRampToValueAtTime(isFinal ? 0.22 : 0.17, start + 8e-3);
      gain.gain.exponentialRampToValueAtTime(1e-4, start + (isFinal ? 0.24 : 0.17));
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.26);
    });
  }
  /** Festive sparkling arpeggio when a full stacked drink is served in Endless Mode */
  playDrinkServed() {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.06;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(inKey(freq), start);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-4, start);
      gain.gain.linearRampToValueAtTime(0.19, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(1e-4, start + 0.42);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.45);
    });
  }
  /** Upbeat golden fanfare when Golden Mode activates */
  playGoldenModeStart() {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const notes = [659.25, 880, 1108.73, 1318.51, 1760];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.045;
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(inKey(freq), start);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-4, start);
      gain.gain.linearRampToValueAtTime(0.21, start + 8e-3);
      gain.gain.exponentialRampToValueAtTime(1e-4, start + 0.38);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.4);
    });
  }
  /** Ascending golden streak pop chime pitched by active multiplier */
  playGoldenStreakPop(multiplier) {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const lift = Math.pow(1.075, Math.min(8, Math.max(0, multiplier - 2)));
    const base = 783.99 * lift;
    [base, base * 1.25].forEach((freq, idx) => {
      const start = t + idx * 0.036;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(inKey(freq), start);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-4, start);
      gain.gain.linearRampToValueAtTime(0.18, start + 5e-3);
      gain.gain.exponentialRampToValueAtTime(1e-4, start + 0.24);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.26);
    });
  }
  /** Celebratory golden streak completion chord */
  playGoldenStreakComplete() {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const notes = [587.33, 739.99, 880, 1174.66, 1479.98, 1760];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.052;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(inKey(freq), start);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-4, start);
      gain.gain.linearRampToValueAtTime(0.2, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(1e-4, start + 0.5);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.54);
    });
  }
  /** Soft descending tone when Golden Mode streak breaks on a miss */
  playGoldenStreakBreak() {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const notes = [440, 349.23];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.09;
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.86, start + 0.14);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-4, start);
      gain.gain.linearRampToValueAtTime(0.15, start + 8e-3);
      gain.gain.exponentialRampToValueAtTime(1e-4, start + 0.17);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.19);
    });
  }
  /** Cinematic slow-mo whoosh entering/exiting Satisfying Replay */
  playReplayWhoosh(entering) {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const noiseBuf = this.ensureNoiseBuffer();
    if (!noiseBuf) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 2.4;
    filter.frequency.setValueAtTime(entering ? 1400 : 420, t);
    filter.frequency.exponentialRampToValueAtTime(entering ? 320 : 1500, t + 0.28);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(1e-4, t);
    gain.gain.linearRampToValueAtTime(0.18, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(1e-4, t + 0.3);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    src.start(t, 0, 0.32);
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(entering ? 520 : 280, t);
    osc.frequency.exponentialRampToValueAtTime(entering ? 240 : 580, t + 0.25);
    const oGain = ctx.createGain();
    oGain.gain.setValueAtTime(1e-4, t);
    oGain.gain.linearRampToValueAtTime(0.12, t + 0.03);
    oGain.gain.exponentialRampToValueAtTime(1e-4, t + 0.28);
    osc.connect(oGain);
    oGain.connect(out);
    osc.start(t);
    osc.stop(t + 0.3);
  }
  /** Magical crystalline reveal chime when a Frozen Surprise opens */
  playSurpriseReveal() {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const notes = [783.99, 1046.5, 1318.51, 1567.98, 2093];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.038;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(inKey(freq), start);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-4, start);
      gain.gain.linearRampToValueAtTime(0.17, start + 6e-3);
      gain.gain.exponentialRampToValueAtTime(1e-4, start + 0.34);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.36);
    });
  }
  nextFizzSparkleMs = 0;
  /** Delicate, non-intrusive carbonated micro-pops when fizz is elevated */
  playFizzHiss(fizzLevel) {
    const nowMs = performance.now();
    if (nowMs < this.nextFizzSparkleMs) return;
    const ready = this.getReadyAudio();
    if (!ready) return;
    const intensity = Math.min(1, Math.max(0, (fizzLevel - 0.15) / 0.85));
    this.nextFizzSparkleMs = nowMs + (460 - intensity * 180) + Math.random() * 240;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const noise = this.ensureNoiseBuffer();
    if (noise) {
      const src = ctx.createBufferSource();
      src.buffer = noise;
      src.loop = true;
      const band = ctx.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = 5200 + Math.random() * 1600;
      band.Q.value = 0.9;
      const breath = ctx.createGain();
      breath.gain.setValueAtTime(1e-4, t);
      breath.gain.linearRampToValueAtTime(4e-3 + intensity * 0.014, t + 0.4);
      breath.gain.linearRampToValueAtTime(1e-4, t + 1.2);
      src.connect(band);
      band.connect(breath);
      breath.connect(out);
      src.start(t, Math.random() * noise.duration);
      src.stop(t + 1.25);
    }
    const popCount = 1 + Math.round(intensity * 2 + Math.random() * 0.6);
    for (let i = 0; i < popCount; i++) {
      const start = t + i * (0.045 + Math.random() * 0.055);
      const baseFreq = 2200 + Math.random() * 2400 + intensity * 600;
      const dur = 0.011 + Math.random() * 0.01;
      const amp = (0.014 + intensity * 0.016) * (0.75 + Math.random() * 0.4);
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(baseFreq, start);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * (1.3 + Math.random() * 0.25), start + dur);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-4, start);
      gain.gain.linearRampToValueAtTime(amp, start + 25e-4);
      gain.gain.exponentialRampToValueAtTime(1e-4, start + dur + 6e-3);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + dur + 0.01);
    }
  }
  /** Gentle, lively effervescent bubble cascade when drink fizz overflows the rim */
  playFizzOverflow() {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const noiseBuf = this.ensureNoiseBuffer();
    if (!noiseBuf) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.setValueAtTime(6200, t);
    hp.frequency.exponentialRampToValueAtTime(8400, t + 0.34);
    const airGain = ctx.createGain();
    airGain.gain.setValueAtTime(1e-4, t);
    airGain.gain.linearRampToValueAtTime(0.042, t + 0.06);
    airGain.gain.exponentialRampToValueAtTime(1e-4, t + 0.36);
    src.connect(hp);
    hp.connect(airGain);
    airGain.connect(out);
    src.start(t, Math.random() * 0.15, 0.38);
    const bubbleCount = 8;
    for (let i = 0; i < bubbleCount; i++) {
      const start = t + i * 0.042 + Math.random() * 0.025;
      const isSparkle = i % 2 === 1;
      const baseFreq = isSparkle ? 1850 + i * 240 + Math.random() * 550 : 480 + i * 65 + Math.random() * 140;
      const dur = isSparkle ? 0.018 + Math.random() * 0.012 : 0.032 + Math.random() * 0.016;
      const amp = isSparkle ? 0.045 : 0.085 * (1 - i * 0.06);
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(baseFreq, start);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * (isSparkle ? 1.48 : 1.72), start + dur);
      const bGain = ctx.createGain();
      bGain.gain.setValueAtTime(1e-4, start);
      bGain.gain.linearRampToValueAtTime(amp, start + 4e-3);
      bGain.gain.exponentialRampToValueAtTime(1e-4, start + dur + 0.014);
      osc.connect(bGain);
      bGain.connect(out);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    }
  }
  /** Shimmering prism arpeggio + crystal sparkle when a Rainbow Ice cube lands in the glass */
  playRainbowSplash() {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const notes = [659.25, 783.99, 987.77, 1174.66, 1479.98, 1760, 2349.32];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.032;
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(inKey(freq), start);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-4, start);
      gain.gain.linearRampToValueAtTime(0.15 - idx * 0.012, start + 6e-3);
      gain.gain.exponentialRampToValueAtTime(1e-4, start + 0.36);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.38);
    });
  }
  noiseBurst(at, dur, type, f0, f1, q, gain, attack) {
    const ready = this.getReadyAudio();
    const noise = this.ensureNoiseBuffer();
    if (!ready || !noise) return;
    const { ctx, out } = ready;
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(f0, at);
    f.frequency.exponentialRampToValueAtTime(f1, at + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(1e-4, at);
    g.gain.linearRampToValueAtTime(gain, at + attack);
    g.gain.exponentialRampToValueAtTime(1e-4, at + dur);
    src.connect(f);
    f.connect(g);
    g.connect(out);
    src.start(at, Math.random() * 0.8);
    src.stop(at + dur + 0.02);
  }
  tone(at, f0, f1, dur, gain, attack = 6e-3) {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const o = ctx.createOscillator();
    o.frequency.setValueAtTime(f0, at);
    o.frequency.exponentialRampToValueAtTime(f1, at + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(1e-4, at);
    g.gain.linearRampToValueAtTime(gain, at + attack);
    g.gain.exponentialRampToValueAtTime(1e-4, at + dur);
    o.connect(g);
    g.connect(out);
    o.start(at);
    o.stop(at + dur + 0.02);
  }
  music = new IceMusic();
  beginTune(voice) {
    this.music.begin(voice);
    const ctx = this.manager.context;
    if (ctx) this.music.warm(ctx);
  }
  playLandingNote(force, pan) {
    const r = this.getReadyAudio();
    if (r) this.music.land(r.ctx, r.out, force, pan);
  }
  playTuneEnd() {
    const r = this.getReadyAudio();
    if (r) this.music.finish(r.ctx, r.out);
  }
  /** Light spreading through the drink: a warm swell under the note */
  playGlowSwell() {
    const t = this.getReadyAudio()?.ctx.currentTime;
    if (t === void 0) return;
    this.tone(t, 116.54, 116.2, 1.5, 0.15, 0.14);
    this.tone(t, 233.08, 234.2, 1.2, 0.06, 0.18);
    this.noiseBurst(t, 0.9, "bandpass", 900, 3800, 2.2, 0.035, 0.25);
  }
  lastSquishMs = 0;
  /** Jelly letting go of the tray: a wet little suction pop with a bouncy tail */
  playJellyPop() {
    const t = this.getReadyAudio()?.ctx.currentTime;
    if (t === void 0) return;
    const k = 0.9 + Math.random() * 0.25;
    this.noiseBurst(t, 0.05, "bandpass", 700, 2300, 2.5, 0.22, 0.012);
    this.tone(t + 0.02, 150 * k, 560 * k, 0.085, 0.34, 4e-3);
    this.tone(t + 0.1, 330 * k, 190 * k, 0.16, 0.1, 0.01);
  }
  /** Soft jelly against something */
  playSquish(speed) {
    const now = performance.now();
    if (now - this.lastSquishMs < 55) return;
    this.lastSquishMs = now;
    const t = this.getReadyAudio()?.ctx.currentTime;
    if (t === void 0) return;
    const v2 = Math.min(1, 0.25 + speed * 0.22);
    const k = 0.85 + Math.random() * 0.4;
    this.tone(t, 240 * k, 105 * k, 0.12, 0.24 * v2, 6e-3);
    this.noiseBurst(t, 0.08, "lowpass", 1300, 300, 3, 0.16 * v2, 0.01);
    this.tone(t + 0.07, 130 * k, 185 * k, 0.09, 0.08 * v2, 0.015);
  }
  /** Jelly being pulled: a tiny rubbery squeak */
  playJellyStretch() {
    const t = this.getReadyAudio()?.ctx.currentTime;
    if (t === void 0) return;
    const f = 260 + Math.random() * 120;
    this.tone(t, f, f * 1.45, 0.16, 0.035, 0.05);
    this.noiseBurst(t, 0.15, "bandpass", 500, 1100, 5, 0.06, 0.05);
  }
  /** Colour bursting under water: a round low bloom, a watery sweep and one soft note, climbing a gentle scale */
  playColourBloom(step) {
    const t = this.getReadyAudio()?.ctx.currentTime;
    if (t === void 0) return;
    this.tone(t, 150, 62, 0.42, 0.24, 0.02);
    this.noiseBurst(t, 0.6, "bandpass", 380, 1500, 1.4, 0.1, 0.07);
    const f = 466.16 * 2 ** ([0, 2, 4, 7, 9, 12, 14, 16][step % 8] / 12);
    this.tone(t + 0.05, f, f * 0.998, 1.1, 0.085, 0.012);
    this.tone(t + 0.05, f * 2, f * 1.996, 0.6, 0.026, 0.012);
  }
  lastCrackMs = 0;
  /** Crisp brittle ice fracture or shatter SFX when ice hits the table or rim hard */
  playIceCrack(impactSpeed, shatter = false) {
    const nowMs = performance.now();
    if (nowMs - this.lastCrackMs < 55) return;
    const ready = this.getReadyAudio();
    if (!ready) return;
    const noiseBuf = this.ensureNoiseBuffer();
    if (!noiseBuf) return;
    this.lastCrackMs = nowMs;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const strength = Math.min(1, Math.max(0.35, (impactSpeed - 3) / 3.5));
    const pitchMul = 0.92 + Math.random() * 0.18;
    const snap = ctx.createBufferSource();
    snap.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime((shatter ? 4800 : 4100) * pitchMul, t);
    bp.Q.value = 1.9;
    const snapGain = ctx.createGain();
    snapGain.gain.setValueAtTime(1e-4, t);
    snapGain.gain.linearRampToValueAtTime((shatter ? 0.44 : 0.3) * strength, t + 2e-3);
    snapGain.gain.exponentialRampToValueAtTime(1e-4, t + (shatter ? 0.068 : 0.042));
    snap.connect(bp);
    bp.connect(snapGain);
    snapGain.connect(out);
    snap.start(t, Math.random() * 0.2, 0.08);
    const shardCount = shatter ? 4 : 2;
    for (let i = 0; i < shardCount; i++) {
      const start = t + 6e-3 + i * (0.018 + Math.random() * 0.016);
      const freq = (3200 + i * 740 + Math.random() * 900) * pitchMul;
      const dur = 0.038 + Math.random() * 0.032;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.88, start + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(1e-4, start);
      g.gain.linearRampToValueAtTime((shatter ? 0.14 : 0.095) * strength * (1 - i * 0.14), start + 2e-3);
      g.gain.exponentialRampToValueAtTime(1e-4, start + dur + 0.01);
      osc.connect(g);
      g.connect(out);
      osc.start(start);
      osc.stop(start + dur + 0.015);
    }
  }
  dispose() {
    this.manager.dispose();
  }
};

// src/dailyChallenge.ts
var DAILY_BONUS_COINS = 75;
var DAILY_CONSTRAINTS = [
  {
    id: "one_twist",
    name: "One-Twist Wonder",
    shortLabel: "1 Twist Max",
    description: "Empty the entire tray in a single twist (75%+ in glass).",
    maxTwists: 1
  },
  {
    id: "zero_waste",
    name: "Zero Waste",
    shortLabel: "0 Misses Allowed",
    description: "Every single piece must splash into the glass \u2014 no misses!"
  },
  {
    id: "gentle_hands",
    name: "Gentle Hands",
    shortLabel: "No Over-Twist",
    description: "Keep flex pressure below the red line throughout the pour.",
    maxEffort: 0.86
  },
  {
    id: "combo_master",
    name: "Combo Master",
    shortLabel: "4x+ Combo",
    description: "Land at least 4 pieces into the glass from a single twist.",
    minCombo: 4
  }
];
var DAILY_PRESETS = [
  {
    name: "Diamond Fizz Special",
    subtitle: "9 Sparkling Diamond Gems",
    garnish: "citrus_wedge",
    glassId: "goblet",
    drinkId: "blue_lagoon",
    tray: {
      cols: 3,
      rows: 3,
      layout: "grid",
      halfW: 1.32,
      halfD: 1.04,
      spacingX: 0.6,
      spacingZ: 0.6,
      cavityHalfW: 0.23,
      cavityHalfD: 0.23,
      cavityDepth: 0.28,
      cavityShape: "diamond",
      stiffness: 1.12,
      releaseThresholdBase: 0.49,
      sweetMin: 0.48,
      sweetMax: 0.84,
      color: "#5b8ec4",
      stressColor: "#3f6da3",
      sheenColor: "#d4ecff",
      attenuationColor: "#2f5380"
    },
    ice: {
      shape: "diamond",
      count: 9,
      pieceName: "diamond gems",
      size: [0.39, 0.34, 0.39],
      restitution: 0.28,
      friction: 0.14,
      tableLinearDamping: 1.12,
      tableAngularDamping: 1.18,
      launchSpread: 1.04,
      angularBias: 1.25,
      tint: "#d9f4ff",
      palette: ["#c7f0ff", "#e8dcff", "#ccf7f0"],
      goldenIndices: [4]
    },
    glass: {
      offsetX: 0,
      offsetZ: 0.78,
      height: 1.68,
      bottomOuterR: 0.78,
      topOuterR: 1.02,
      wallThickness: 0.08,
      color: "#d4f2ff",
      attenuationColor: "#6ab4db",
      rimColor: "#f2fbff"
    }
  },
  {
    name: "Sweetheart Spritz Special",
    subtitle: "6 Rose & Berry Hearts \xB7 Heart Tray",
    garnish: "cherry",
    glassId: "retro_soda",
    drinkId: "berry_blast",
    tray: {
      cols: 6,
      rows: 1,
      shape: "heart",
      layout: "heart",
      halfW: 1.34,
      halfD: 1.26,
      spacingX: 0,
      spacingZ: 0,
      cavityHalfW: 0.205,
      cavityHalfD: 0.205,
      cavityDepth: 0.27,
      cavityShape: "heart",
      stiffness: 1.14,
      releaseThresholdBase: 0.49,
      sweetMin: 0.48,
      sweetMax: 0.84,
      color: "#cf6f8d",
      stressColor: "#b3496b",
      sheenColor: "#ffd9e5",
      attenuationColor: "#873853"
    },
    ice: {
      shape: "heart",
      count: 6,
      pieceName: "heart cubes",
      size: [0.39, 0.26, 0.39],
      restitution: 0.26,
      friction: 0.18,
      tableLinearDamping: 1.2,
      tableAngularDamping: 1.25,
      launchSpread: 1.04,
      angularBias: 1.15,
      density: 1.04,
      tint: "#ff7096",
      palette: ["#ff5c8a", "#ff8fab", "#e04f7b"],
      goldenIndices: [2, 4]
    },
    glass: {
      offsetX: 0,
      offsetZ: 0.78,
      height: 1.68,
      bottomOuterR: 0.76,
      topOuterR: 1.01,
      wallThickness: 0.08,
      color: "#ffd9e6",
      attenuationColor: "#cf7495",
      rimColor: "#fff2f7"
    }
  },
  {
    name: "Zesty Lime Special",
    subtitle: "7 Half Lime Slices \xB7 Round Tray",
    garnish: "citrus_wedge",
    glassId: "tumbler",
    drinkId: "citrus_pop",
    tray: {
      cols: 7,
      rows: 1,
      shape: "round",
      layout: "radial",
      halfW: 1.26,
      halfD: 1.2,
      spacingX: 0.64,
      spacingZ: 0,
      cavityHalfW: 0.215,
      cavityHalfD: 0.205,
      cavityDepth: 0.23,
      cavityShape: "half_lime",
      stiffness: 1.15,
      releaseThresholdBase: 0.49,
      sweetMin: 0.48,
      sweetMax: 0.84,
      color: "#5fa89c",
      stressColor: "#3f8a7d",
      sheenColor: "#cff5ee",
      attenuationColor: "#316e63"
    },
    ice: {
      shape: "half_lime",
      count: 7,
      pieceName: "lime slices",
      size: [0.38, 0.15, 0.36],
      restitution: 0.31,
      friction: 0.17,
      tableLinearDamping: 1.12,
      tableAngularDamping: 1.16,
      launchSpread: 1.05,
      angularBias: 1.32,
      density: 0.9,
      tint: "#99e854",
      palette: ["#99e854", "#b5f268", "#7cd943"],
      goldenIndices: [0]
    },
    glass: {
      offsetX: 0,
      offsetZ: 0.78,
      height: 1.66,
      bottomOuterR: 0.77,
      topOuterR: 1.01,
      wallThickness: 0.08,
      color: "#e5f7cf",
      attenuationColor: "#8fc75c",
      rimColor: "#f6ffeb"
    }
  },
  {
    name: "Golden Honeycomb Special",
    subtitle: "7 Honeycombs \xB7 Hexagon Tray",
    garnish: "umbrella",
    glassId: "mason",
    drinkId: "peach_spritz",
    tray: {
      cols: 7,
      rows: 1,
      shape: "hexagon",
      layout: "honeycomb",
      halfW: 1.32,
      halfD: 1.22,
      spacingX: 0.62,
      spacingZ: 0,
      cavityHalfW: 0.21,
      cavityHalfD: 0.21,
      cavityDepth: 0.27,
      cavityShape: "hexagon",
      stiffness: 1.18,
      releaseThresholdBase: 0.5,
      sweetMin: 0.48,
      sweetMax: 0.84,
      color: "#d49a42",
      stressColor: "#ba7327",
      sheenColor: "#fff0c7",
      attenuationColor: "#8f5d1a"
    },
    ice: {
      shape: "honeycomb",
      count: 7,
      pieceName: "honeycombs",
      size: [0.38, 0.25, 0.38],
      restitution: 0.26,
      friction: 0.19,
      tableLinearDamping: 1.22,
      tableAngularDamping: 1.25,
      launchSpread: 1.04,
      angularBias: 1.15,
      density: 1.06,
      tint: "#f7b733",
      palette: ["#f7b733", "#ffd452", "#e89623"],
      goldenIndices: [0, 4]
    },
    glass: {
      offsetX: 0,
      offsetZ: 0.78,
      height: 1.68,
      bottomOuterR: 0.78,
      topOuterR: 1.02,
      wallThickness: 0.08,
      color: "#ffecd1",
      attenuationColor: "#d49a55",
      rimColor: "#fff8ed"
    }
  },
  {
    name: "Royal Mixology Special",
    subtitle: "7 Mixed Gems, Hearts & Starfruit \xB7 Blossom Tray",
    garnish: "umbrella",
    glassId: "highball",
    drinkId: "lavender_lemonade",
    tray: {
      cols: 7,
      rows: 1,
      shape: "flower",
      layout: "radial",
      halfW: 1.34,
      halfD: 1.28,
      spacingX: 0.66,
      spacingZ: 0,
      cavityHalfW: 0.215,
      cavityHalfD: 0.215,
      cavityDepth: 0.27,
      cavityShape: "hexagon",
      stiffness: 1.2,
      releaseThresholdBase: 0.5,
      sweetMin: 0.49,
      sweetMax: 0.83,
      color: "#8f74ba",
      stressColor: "#704fa6",
      sheenColor: "#e8dcff",
      attenuationColor: "#543c7a"
    },
    ice: {
      shape: "royal_mix",
      count: 7,
      pieceName: "royal treats",
      size: [0.38, 0.26, 0.38],
      restitution: 0.29,
      friction: 0.17,
      tableLinearDamping: 1.15,
      tableAngularDamping: 1.18,
      launchSpread: 1.06,
      angularBias: 1.25,
      density: 1,
      tint: "#d9c7ff",
      palette: ["#78d5ff", "#ff6b94", "#ffd042", "#f2a93b"],
      goldenIndices: [0, 3]
    },
    glass: {
      offsetX: 0,
      offsetZ: 0.78,
      height: 1.7,
      bottomOuterR: 0.77,
      topOuterR: 1.01,
      wallThickness: 0.08,
      color: "#ece0ff",
      attenuationColor: "#9b78d4",
      rimColor: "#f8f4ff"
    }
  },
  {
    name: "Matcha Jewel Special",
    subtitle: "9 Gems & Hearts \xB7 Chevron Tray",
    garnish: "cherry",
    glassId: "goblet",
    drinkId: "iced_matcha",
    tray: {
      cols: 3,
      rows: 3,
      layout: "diagonal",
      halfW: 1.36,
      halfD: 1.08,
      spacingX: 0.58,
      spacingZ: 0.58,
      cavityHalfW: 0.22,
      cavityHalfD: 0.22,
      cavityDepth: 0.28,
      cavityShape: "diamond",
      stiffness: 1.16,
      releaseThresholdBase: 0.49,
      sweetMin: 0.48,
      sweetMax: 0.84,
      color: "#7aa874",
      stressColor: "#588752",
      sheenColor: "#dbf5d5",
      attenuationColor: "#456e3f"
    },
    ice: {
      shape: "gem_heart",
      count: 9,
      pieceName: "jewel treats",
      size: [0.38, 0.28, 0.38],
      restitution: 0.27,
      friction: 0.16,
      tableLinearDamping: 1.16,
      tableAngularDamping: 1.2,
      launchSpread: 1.05,
      angularBias: 1.2,
      density: 1,
      tint: "#ff8aa8",
      palette: ["#d4f7ff", "#ff6b8f", "#b8f2d8"],
      goldenIndices: [4]
    },
    glass: {
      offsetX: 0,
      offsetZ: 0.78,
      height: 1.66,
      bottomOuterR: 0.77,
      topOuterR: 1.02,
      wallThickness: 0.08,
      color: "#e2f5da",
      attenuationColor: "#86ba75",
      rimColor: "#f5fcf2"
    }
  }
];
function getLocalDateKey(date = /* @__PURE__ */ new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function getYesterdayDateKey(date = /* @__PURE__ */ new Date()) {
  const prev = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1);
  return getLocalDateKey(prev);
}
function formatDisplayDate(date = /* @__PURE__ */ new Date()) {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ];
  return `${date.getDate()} ${months[date.getMonth()]}`;
}
function getDailyChallenge(date = /* @__PURE__ */ new Date()) {
  const dateKey = getLocalDateKey(date);
  const displayDate = formatDisplayDate(date);
  const seed = hashString(`perfect-drink-daily-${dateKey}`);
  const rng = mulberry32(seed);
  const dayNumber = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5
  );
  const constraintIdx = (dayNumber % DAILY_CONSTRAINTS.length + DAILY_CONSTRAINTS.length) % DAILY_CONSTRAINTS.length;
  const baseConstraint = DAILY_CONSTRAINTS[constraintIdx];
  const presetIdx = Math.floor(rng() * DAILY_PRESETS.length);
  const preset = DAILY_PRESETS[presetIdx];
  const allowMotion = baseConstraint.id !== "zero_waste" && baseConstraint.id !== "one_twist" && rng() < 0.35;
  const glassCfg = {
    ...preset.glass,
    // Slightly widen rim on Zero Waste / One-Twist for fair, joyful completions
    topOuterR: baseConstraint.id === "zero_waste" || baseConstraint.id === "one_twist" ? Math.max(preset.glass.topOuterR, 1.04) : preset.glass.topOuterR,
    motion: allowMotion ? {
      type: "swayX",
      amplitude: 0.3,
      speed: 0.85
    } : void 0
  };
  const constraint = baseConstraint.id === "gentle_hands" ? {
    ...baseConstraint,
    maxEffort: Math.round((preset.tray.sweetMax + 0.04) * 100) / 100
  } : { ...baseConstraint };
  const { goldenIndices: _ignoredGolden, ...presetIceRest } = preset.ice;
  const level = {
    id: `daily-${dateKey}`,
    index: 0,
    name: preset.name,
    subtitle: `${preset.subtitle} \xB7 ${constraint.shortLabel}`,
    difficulty: "Tricky",
    description: constraint.description,
    parTwists: constraint.id === "one_twist" ? 1 : 2,
    garnish: preset.garnish,
    tray: { ...preset.tray },
    ice: {
      ...presetIceRest,
      palette: preset.ice.palette ? [...preset.ice.palette] : void 0
    },
    glass: glassCfg
  };
  return {
    dateKey,
    displayDate,
    constraint,
    glassId: preset.glassId,
    drinkId: preset.drinkId,
    bonusCoins: DAILY_BONUS_COINS,
    level
  };
}

// src/shopCatalog.ts
var GLASS_SHAPES = [
  {
    id: "tumbler",
    name: "Classic Tumbler",
    cost: 0,
    perk: "Balanced catch",
    description: "Clean tapered silhouette with a crisp everyday rim.",
    rimScale: 0.93,
    bottomScale: 0.95,
    heightScale: 1,
    stemRatio: 0,
    iconSvg: '<path d="M6 4h12l-1.5 16H7.5L6 4z" /><path d="M7 10h10" stroke-dasharray="2 2" opacity="0.5"/>'
  },
  {
    id: "highball",
    name: "Tall Highball",
    cost: 55,
    perk: "Extra tall walls",
    description: "Sleek narrow chimney that keeps high-arc bounces inside.",
    rimScale: 0.85,
    bottomScale: 0.89,
    heightScale: 1.15,
    stemRatio: 0,
    iconSvg: '<path d="M7.5 2.5h9L16 21.5H8L7.5 2.5z" /><path d="M8 9h8" stroke-dasharray="2 2" opacity="0.5"/>'
  },
  {
    id: "goblet",
    name: "Caf\xE9 Goblet",
    cost: 105,
    perk: "Raised chalice bowl",
    description: "Elegant stemmed bowl with a sculpted, trimmed rim for clean pours.",
    rimScale: 0.94,
    bottomScale: 0.82,
    heightScale: 1.04,
    stemRatio: 0.25,
    iconSvg: '<path d="M5.5 4h13c-.4 5.5-2.4 8.5-6.5 8.5S5.9 9.5 5.5 4z"/><path d="M12 12.5V20M8 20h8"/>'
  },
  {
    id: "mason",
    name: "Mason Jar",
    cost: 150,
    perk: "Snug jar collar",
    description: "Charming threaded collar jar with a cosy belly and tidy mouth.",
    rimScale: 0.87,
    bottomScale: 1,
    heightScale: 1.02,
    stemRatio: 0,
    iconSvg: '<path d="M8 3.5h8M7.5 6h9M7 6c-1.2 1.2-1.5 2.5-1.5 4.5v7.5a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-7.5c0-2-.3-3.3-1.5-4.5"/>'
  },
  {
    id: "retro_soda",
    name: "Retro Soda Glass",
    cost: 210,
    perk: "Sculpted catch lip",
    description: "Classic fountain glass with a pinched waist and neat flared lip.",
    rimScale: 0.95,
    bottomScale: 0.88,
    heightScale: 1.08,
    stemRatio: 0,
    iconSvg: '<path d="M5.5 3.5h13c-1.4 3.5-2.3 5.5-1.4 9.5.6 2.5.4 5-.5 7.5H7.4c-.9-2.5-1.1-5-.5-7.5.9-4 0-6-1.4-9.5z"/>'
  }
];
var DRINK_THEMES = [
  {
    id: "fizzy_cola",
    name: "Fizzy Cola",
    cost: 0,
    tagline: "Amber caramel sparkle with crisp fizz",
    liquidColor: "#c44b08",
    liquidDeepColor: "#591a04",
    foamColor: "#ffd9a8",
    bubbleColor: "#ffe4bd",
    glassTint: "#f2dfd0",
    glassAttenuation: "#c48f68",
    rimColor: "#fff5eb",
    fizziness: 1,
    liquidOpacity: 0.92,
    swatchGradient: "linear-gradient(135deg, #d96b1f 0%, #6b2208 100%)"
  },
  {
    id: "citrus_pop",
    name: "Citrus Pop",
    cost: 45,
    tagline: "Zesty lemon-lime soda with bright bubbles",
    liquidColor: "#8ee62e",
    liquidDeepColor: "#48a824",
    foamColor: "#efffd4",
    bubbleColor: "#f6ffe0",
    glassTint: "#dff7cf",
    glassAttenuation: "#7ac767",
    rimColor: "#f3ffeb",
    fizziness: 1,
    liquidOpacity: 0.9,
    swatchGradient: "linear-gradient(135deg, #d7f76a 0%, #4db848 100%)"
  },
  {
    id: "berry_blast",
    name: "Berry Blast",
    cost: 90,
    tagline: "Ruby-plum wild berry fizz with rose foam",
    liquidColor: "#e0246e",
    liquidDeepColor: "#780e4c",
    foamColor: "#ffd4ea",
    bubbleColor: "#ffe0f2",
    glassTint: "#f5d4e5",
    glassAttenuation: "#c46a9c",
    rimColor: "#fff0f7",
    fizziness: 0.92,
    liquidOpacity: 0.91,
    swatchGradient: "linear-gradient(135deg, #eb528d 0%, #6b1b59 100%)"
  },
  {
    id: "iced_matcha",
    name: "Iced Matcha",
    cost: 140,
    tagline: "Creamy whisked pastel green latte",
    liquidColor: "#76c947",
    liquidDeepColor: "#488c34",
    foamColor: "#edf7e4",
    bubbleColor: "#f5faee",
    glassTint: "#e2f2db",
    glassAttenuation: "#89b879",
    rimColor: "#f6fcf3",
    fizziness: 0.32,
    liquidOpacity: 0.94,
    swatchGradient: "linear-gradient(135deg, #bce39e 0%, #5f964e 100%)"
  },
  {
    id: "tropical_punch",
    name: "Tropical Punch",
    cost: 195,
    tagline: "Sunset mango-guava sparkle",
    liquidColor: "#ff5500",
    liquidDeepColor: "#d92b3a",
    foamColor: "#ffe8cc",
    bubbleColor: "#fff0d6",
    glassTint: "#ffe0d4",
    glassAttenuation: "#e0846c",
    rimColor: "#fff4ef",
    fizziness: 0.85,
    liquidOpacity: 0.92,
    swatchGradient: "linear-gradient(135deg, #ffb347 0%, #e84369 100%)"
  },
  {
    id: "blue_lagoon",
    name: "Blue Lagoon",
    cost: 120,
    tagline: "Sparkling azure island fizz with sea-foam bubbles",
    liquidColor: "#0ca6f2",
    liquidDeepColor: "#0b5ca8",
    foamColor: "#d9f6ff",
    bubbleColor: "#ebfbff",
    glassTint: "#d6f4ff",
    glassAttenuation: "#5db9e0",
    rimColor: "#f2fcff",
    fizziness: 0.96,
    liquidOpacity: 0.9,
    swatchGradient: "linear-gradient(135deg, #54d4ff 0%, #1565b0 100%)"
  },
  {
    id: "peach_spritz",
    name: "Peach Spritz",
    cost: 165,
    tagline: "Sun-ripened orchard peach & sparkling spritz",
    liquidColor: "#ff6a00",
    liquidDeepColor: "#d94218",
    foamColor: "#fff0e0",
    bubbleColor: "#fff6eb",
    glassTint: "#ffe8dc",
    glassAttenuation: "#e09172",
    rimColor: "#fff7f2",
    fizziness: 0.9,
    liquidOpacity: 0.92,
    swatchGradient: "linear-gradient(135deg, #ffc496 0%, #e0604a 100%)"
  },
  {
    id: "lavender_lemonade",
    name: "Lavender Fizz",
    cost: 235,
    tagline: "Floral twilight lavender & zesty lemon sparkle",
    liquidColor: "#9c5cf5",
    liquidDeepColor: "#5629a8",
    foamColor: "#f2e8ff",
    bubbleColor: "#f8f2ff",
    glassTint: "#ece0ff",
    glassAttenuation: "#9d76d9",
    rimColor: "#f9f5ff",
    fizziness: 0.88,
    liquidOpacity: 0.9,
    swatchGradient: "linear-gradient(135deg, #c9a6ff 0%, #633da8 100%)"
  }
];
function getGlassShape(id) {
  return GLASS_SHAPES.find((g) => g.id === id) ?? GLASS_SHAPES[0];
}
function getDrinkTheme(id) {
  return DRINK_THEMES.find((d) => d.id === id) ?? DRINK_THEMES[0];
}

// src/hud.ts
var STORAGE_KEY = "pop_the_tray_progress_v1";
var DAILY_LOCAL_STORAGE_KEY = "pop_the_tray_daily_v1";
var ENDLESS_LOCAL_STORAGE_KEY = "pop_the_tray_endless_v1";
var DEFAULT_LEVEL_RECORD = {
  bestScore: 0,
  bestStars: 0,
  bestCaught: 0,
  fewestTwistsAllCaught: null,
  perfectOneTwist: false
};
var DEFAULT_DAILY_PROGRESS = {
  lastCompletedDate: null,
  streak: 0,
  bestStreak: 0,
  totalCompleted: 0
};
var DEFAULT_ENDLESS_PROGRESS = {
  bestWave: 0,
  bestDrinksStacked: 0,
  bestCoinsRun: 0,
  totalRuns: 0
};
var DEFAULT_PERFECT_GLASS_PROGRESS = {
  bestStars: 0,
  bestAccuracyPct: 0,
  perfectCount: 0,
  totalPlayed: 0
};
var DEFAULT_SAVE = {
  schemaVersion: 6,
  lastLevelId: LEVELS[0].id,
  levels: {},
  levelStars: {},
  highestUnlockedLevel: 1,
  maxCoinsEarned: {},
  tutorialCompleted: false,
  coins: 0,
  unlockedGlasses: ["tumbler"],
  unlockedDrinks: ["fizzy_cola"],
  selectedGlassId: "tumbler",
  selectedDrinkId: "fizzy_cola",
  daily: { ...DEFAULT_DAILY_PROGRESS },
  endless: { ...DEFAULT_ENDLESS_PROGRESS },
  perfectGlass: { ...DEFAULT_PERFECT_GLASS_PROGRESS }
};
function setText(el, text) {
  if (el.textContent !== text) el.textContent = text;
}
function setWidth(el, width) {
  if (el.dataset.w !== width) {
    el.dataset.w = width;
    el.style.width = width;
  }
}
var HudController = class {
  uiLayer = document.getElementById("ui-layer");
  hudTop = document.getElementById("hud-top");
  hudBottom = document.getElementById("hud-bottom");
  hudLevelBtn = document.getElementById("hud-level-btn");
  hudLevelNum = document.getElementById("hud-level-num");
  hudLevelName = document.getElementById("hud-level-name");
  hudCubes = document.getElementById("hud-cubes");
  hudTwists = document.getElementById("hud-twists");
  hudPar = document.getElementById("hud-par");
  hudCoins = document.getElementById("hud-coins");
  tensionWrap = document.querySelector(".tension-wrap");
  tensionFill = document.getElementById("tension-fill");
  tensionSweetZone = document.getElementById("tension-sweet-zone");
  tensionLimitMarker = document.getElementById("tension-limit-marker");
  fizzWrap = document.getElementById("fizz-wrap");
  fizzFill = document.getElementById("fizz-fill");
  goldenModeBar = document.getElementById("golden-mode-bar");
  goldenMultText = document.getElementById("golden-mult-text");
  goldenTimerFill = document.getElementById("golden-timer-fill");
  goldenTimerText = document.getElementById("golden-timer-text");
  perfectGlassBar = document.getElementById("perfect-glass-bar");
  pgFillPct = document.getElementById("pg-fill-pct");
  pgTargetPct = document.getElementById("pg-target-pct");
  pgSpills = document.getElementById("pg-spills");
  btnServeDrink = document.getElementById("btn-serve-drink");
  dailyConstraintBar = document.getElementById("daily-constraint-bar");
  dailyBarTag = document.getElementById("daily-bar-tag");
  dailyBarName = document.getElementById("daily-bar-name");
  dailyBarStatus = document.getElementById("daily-bar-status");
  endlessStatusBar = document.getElementById("endless-status-bar");
  endlessHudDrinks = document.getElementById("endless-hud-drinks");
  endlessMissDots = document.getElementById("endless-miss-dots");
  endlessHudMisses = document.getElementById("endless-hud-misses");
  endlessHudRunCoins = document.getElementById("endless-hud-run-coins");
  endlessHudBest = document.getElementById("endless-hud-best");
  toastBanner = document.getElementById("toast-banner");
  comboCallout = document.getElementById("combo-callout");
  controlHint = document.getElementById("control-hint");
  howtoStep1 = document.getElementById("howto-step-1");
  // Interactive Tutorial DOM elements
  tutorialOverlay = document.getElementById("tutorial-overlay");
  tutorialDragCue = document.getElementById("tutorial-drag-cue");
  tutorialStepPill = document.getElementById("tutorial-step-pill");
  tutorialTitle = document.getElementById("tutorial-title");
  tutorialBody = document.getElementById("tutorial-body");
  tutorialDots = document.getElementById("tutorial-dots");
  btnTutorialNext = document.getElementById("btn-tutorial-next");
  btnTutorialSkip = document.getElementById("btn-tutorial-skip");
  btnTitleTutorial = document.getElementById("btn-title-tutorial");
  btnPauseTutorial = document.getElementById("btn-pause-tutorial");
  overlayTitle = document.getElementById("overlay-title");
  btnStart = document.getElementById("btn-start");
  titlePlaySub = document.getElementById("title-play-sub");
  btnTitleEndless = document.getElementById("btn-title-endless");
  titleEndlessBest = document.getElementById("title-endless-best");
  btnTitleDaily = document.getElementById("btn-title-daily");
  titleDailyLabel = document.getElementById("title-daily-label");
  titleDailyReward = document.getElementById("title-daily-reward");
  btnTitleLevels = document.getElementById("btn-title-levels");
  titleLevelsMeta = document.getElementById("title-levels-meta");
  btnTitleShop = document.getElementById("btn-title-shop");
  titleShopCoins = document.getElementById("title-shop-coins");
  btnTitlePerfectGlass = document.getElementById("btn-title-perfect-glass");
  titlePerfectMeta = document.getElementById("title-perfect-meta");
  btnTitleMute = document.getElementById("btn-title-mute");
  titleIconSoundOn = document.getElementById("title-icon-sound-on");
  titleIconSoundOff = document.getElementById("title-icon-sound-off");
  titleBest = document.getElementById("title-best");
  overlaySummary = document.getElementById("overlay-summary");
  summaryLevelEyebrow = document.getElementById("summary-level-eyebrow");
  summaryStarsEl = document.getElementById("summary-stars");
  summaryHeading = document.getElementById("summary-heading");
  summarySub = document.getElementById("summary-sub");
  summaryDailyBonus = document.getElementById("summary-daily-bonus");
  summaryBonus = document.getElementById("summary-bonus");
  summaryGoldenBonus = document.getElementById("summary-golden-bonus");
  summaryGateBanner = document.getElementById("summary-gate-banner");
  summaryGateText = document.getElementById("summary-gate-text");
  summaryCoinsStrip = document.getElementById("summary-coins-strip");
  statCaught = document.getElementById("stat-caught");
  statCaughtLabel = document.getElementById("stat-caught-label");
  statTwists = document.getElementById("stat-twists");
  statTwistsLabel = document.getElementById("stat-twists-label");
  statMissed = document.getElementById("stat-missed");
  statMissedLabel = document.getElementById("stat-missed-label");
  statScoreLabel = document.getElementById("stat-score-label");
  statScore = document.getElementById("stat-score");
  statCoinsLabel = document.getElementById("stat-coins-label");
  statCoinsEarned = document.getElementById("stat-coins-earned");
  summaryNewBest = document.getElementById("summary-new-best");
  summaryBest = document.getElementById("summary-best");
  btnNextLevel = document.getElementById("btn-next-level");
  btnPlayAgain = document.getElementById("btn-play-again");
  btnSummaryReplay = document.getElementById("btn-summary-replay");
  btnSummaryShop = document.getElementById("btn-summary-shop");
  btnSummaryLevels = document.getElementById("btn-summary-levels");
  replayOverlay = document.getElementById("replay-overlay");
  replayLabelText = document.getElementById("replay-label-text");
  replayProgressFill = document.getElementById("replay-progress-fill");
  btnReplayAgain = document.getElementById("btn-replay-again");
  btnReplayShare = document.getElementById("btn-replay-share");
  btnReplayDone = document.getElementById("btn-replay-done");
  btnReplayDoneTop = document.getElementById("btn-replay-done-top");
  overlayPause = document.getElementById("overlay-pause");
  pauseLevelTitle = document.getElementById("pause-level-title");
  btnPause = document.getElementById("btn-pause");
  btnPauseClose = document.getElementById("btn-pause-close");
  btnPauseResume = document.getElementById("btn-pause-resume");
  pauseSoundLabel = document.getElementById("pause-sound-label");
  overlayLevels = document.getElementById("overlay-levels");
  levelsList = document.getElementById("levels-list");
  levelsTotalStars = document.getElementById("levels-total-stars");
  btnLevelsShop = document.getElementById("btn-levels-shop");
  btnLevelsClose = document.getElementById("btn-levels-close");
  overlayShop = document.getElementById("overlay-shop");
  shopCoinsBalance = document.getElementById("shop-coins-balance");
  btnShopClose = document.getElementById("btn-shop-close");
  shopTabGlasses = document.getElementById("shop-tab-glasses");
  shopTabDrinks = document.getElementById("shop-tab-drinks");
  shopGrid = document.getElementById("shop-grid");
  btnMenu = document.getElementById("btn-menu");
  btnEndless = document.getElementById("btn-endless");
  btnDaily = document.getElementById("btn-daily");
  btnShop = document.getElementById("btn-shop");
  btnLevels = document.getElementById("btn-levels");
  btnReset = document.getElementById("btn-reset");
  btnMute = document.getElementById("btn-mute");
  iconSoundOn = document.getElementById("icon-sound-on");
  iconSoundOff = document.getElementById("icon-sound-off");
  btnPauseLighting = document.getElementById("btn-pause-lighting");
  pauseLightingPill = document.getElementById("pause-lighting-pill");
  pauseIconDaylight = document.getElementById("pause-icon-daylight");
  pauseIconSunset = document.getElementById("pause-icon-sunset");
  btnPauseNight = document.getElementById("btn-pause-night");
  pauseNightPill = document.getElementById("pause-night-pill");
  btnPauseEco = document.getElementById("btn-pause-eco");
  pauseEcoPill = document.getElementById("pause-eco-pill");
  btnPauseShowcase = document.getElementById("btn-pause-showcase");
  showcaseOverlay = document.getElementById("showcase-overlay");
  showcaseLabels = document.getElementById("showcase-labels");
  btnShowcaseClose = document.getElementById("btn-showcase-close");
  btnShowcaseCloseBottom = document.getElementById("btn-showcase-close-bottom");
  btnShowcaseExport = document.getElementById("btn-showcase-export");
  btnTitleLighting = document.getElementById("btn-title-lighting");
  titleIconDaylight = document.getElementById("title-icon-daylight");
  titleIconSunset = document.getElementById("title-icon-sunset");
  btnTitleNight = document.getElementById("btn-title-night");
  callbacks;
  toastTimer = null;
  comboTimer = null;
  progress = structuredClone(DEFAULT_SAVE);
  currentLevel = LEVELS[0];
  activeDaily = null;
  endlessActive = false;
  perfectGlassActive = false;
  summaryMode = "level";
  summaryNextBlockedByGate = false;
  pauseMenuOpen = false;
  levelSelectOpen = false;
  shopOpen = false;
  showcaseOpen = false;
  shopTab = "glasses";
  isTouchDevice = false;
  // Deferred High-Score Delta coin session state
  pendingSession = null;
  // Interactive tutorial state
  tutorialActive = false;
  tutorialStep = 0;
  tutorialTwistAdvanced = false;
  tutorialPopAdvanced = false;
  constructor(callbacks) {
    this.callbacks = callbacks;
    this.applyDeviceCopy();
    this.btnStart.addEventListener("click", () => callbacks.onStart());
    this.btnTitleTutorial.addEventListener("click", () => {
      callbacks.onUiClick();
      callbacks.onStartTutorial();
    });
    this.btnPauseTutorial.addEventListener("click", () => {
      callbacks.onUiClick();
      this.closePauseMenu();
      this.startTutorial(true);
    });
    this.btnTutorialNext.addEventListener("click", () => {
      callbacks.onUiClick();
      this.advanceTutorial();
    });
    this.btnTutorialSkip.addEventListener("click", () => {
      callbacks.onUiClick();
      this.skipTutorial();
    });
    this.btnTitleEndless.addEventListener("click", () => callbacks.onStartEndless());
    this.btnEndless.addEventListener("click", () => {
      this.closePauseMenu();
      callbacks.onStartEndless();
    });
    this.btnTitleDaily.addEventListener("click", () => callbacks.onStartDaily());
    this.btnDaily.addEventListener("click", () => {
      this.closePauseMenu();
      callbacks.onStartDaily();
    });
    this.btnTitlePerfectGlass.addEventListener("click", () => callbacks.onStartPerfectGlass());
    this.btnServeDrink.addEventListener("click", () => callbacks.onServePerfectGlass());
    this.btnSummaryReplay.addEventListener("click", () => callbacks.onPlayReplay());
    this.btnReplayAgain.addEventListener("click", () => callbacks.onPlayReplay());
    this.btnReplayShare.addEventListener("click", () => callbacks.onShareReplay());
    this.btnReplayDone.addEventListener("click", () => callbacks.onStopReplay());
    this.btnReplayDoneTop.addEventListener("click", () => callbacks.onStopReplay());
    this.btnPlayAgain.addEventListener("click", () => {
      if (this.summaryMode === "endless") {
        callbacks.onBackToMenu();
      } else {
        this.discardPendingSessionCoins();
        callbacks.onReset();
      }
    });
    this.btnNextLevel.addEventListener("click", () => {
      if (this.summaryMode === "endless") {
        callbacks.onStartEndless();
      } else if (this.summaryMode === "level" && this.summaryNextBlockedByGate) {
        this.commitPendingSessionCoins();
        callbacks.onUiClick();
        this.openLevelSelect();
      } else {
        this.commitPendingSessionCoins();
        callbacks.onNextLevel();
      }
    });
    this.btnMenu.addEventListener("click", () => {
      this.closePauseMenu();
      this.commitPendingSessionCoins();
      callbacks.onBackToMenu();
    });
    this.btnReset.addEventListener("click", () => {
      this.closePauseMenu();
      this.discardPendingSessionCoins();
      callbacks.onReset();
    });
    this.btnPause.addEventListener("click", () => {
      callbacks.onUiClick();
      this.openPauseMenu();
    });
    this.btnPauseClose.addEventListener("click", () => {
      callbacks.onUiClick();
      this.closePauseMenu();
    });
    this.btnPauseResume.addEventListener("click", () => {
      callbacks.onUiClick();
      this.closePauseMenu();
    });
    this.overlayPause.addEventListener("click", (e) => {
      if (e.target === this.overlayPause) {
        callbacks.onUiClick();
        this.closePauseMenu();
      }
    });
    const openLevels = () => {
      callbacks.onUiClick();
      this.commitPendingSessionCoins();
      this.closePauseMenu();
      this.closeShop();
      this.openLevelSelect();
    };
    this.btnLevels.addEventListener("click", openLevels);
    this.hudLevelBtn.addEventListener("click", openLevels);
    this.btnTitleLevels.addEventListener("click", openLevels);
    this.btnSummaryLevels.addEventListener("click", openLevels);
    this.btnLevelsClose.addEventListener("click", () => {
      callbacks.onUiClick();
      this.closeLevelSelect();
    });
    this.overlayLevels.addEventListener("click", (e) => {
      if (e.target === this.overlayLevels) {
        callbacks.onUiClick();
        this.closeLevelSelect();
      }
    });
    const openShop = () => {
      callbacks.onUiClick();
      this.commitPendingSessionCoins();
      this.closePauseMenu();
      this.closeLevelSelect();
      this.openShop();
    };
    this.btnShop.addEventListener("click", openShop);
    this.btnTitleShop.addEventListener("click", openShop);
    this.btnSummaryShop.addEventListener("click", openShop);
    this.btnLevelsShop.addEventListener("click", openShop);
    this.btnShopClose.addEventListener("click", () => {
      callbacks.onUiClick();
      this.closeShop();
    });
    this.overlayShop.addEventListener("click", (e) => {
      if (e.target === this.overlayShop) {
        callbacks.onUiClick();
        this.closeShop();
      }
    });
    this.shopTabGlasses.addEventListener("click", () => {
      callbacks.onUiClick();
      this.shopTab = "glasses";
      this.renderShop();
    });
    this.shopTabDrinks.addEventListener("click", () => {
      callbacks.onUiClick();
      this.shopTab = "drinks";
      this.renderShop();
    });
    const toggleMute = () => {
      const muted = callbacks.onToggleMute();
      this.setMutedIcon(muted);
    };
    this.btnMute.addEventListener("click", toggleMute);
    this.btnTitleMute.addEventListener("click", toggleMute);
    const toggleLighting = () => {
      callbacks.onUiClick();
      const mode = callbacks.onToggleLightingMode();
      this.setLightingModeUi(mode);
    };
    this.btnPauseLighting.addEventListener("click", toggleLighting);
    this.btnTitleLighting.addEventListener("click", toggleLighting);
    const toggleNight = () => {
      callbacks.onUiClick();
      const mode = callbacks.onToggleNightMode();
      this.setLightingModeUi(mode);
    };
    this.btnPauseNight.addEventListener("click", toggleNight);
    this.btnTitleNight.addEventListener("click", toggleNight);
    this.btnPauseEco.addEventListener("click", () => {
      callbacks.onUiClick();
      const enabled = callbacks.onToggleEcoMode();
      this.setEcoModeUi(enabled);
    });
    this.btnPauseShowcase.addEventListener("click", () => {
      callbacks.onUiClick();
      this.closePauseMenu();
      callbacks.onOpenShowcase();
    });
    this.btnShowcaseClose.addEventListener("click", () => {
      callbacks.onUiClick();
      callbacks.onCloseShowcase();
    });
    this.btnShowcaseCloseBottom.addEventListener("click", () => {
      callbacks.onUiClick();
      callbacks.onCloseShowcase();
    });
    const pageBtn = document.getElementById("btn-showcase-page");
    pageBtn.addEventListener("click", () => {
      pageBtn.textContent = callbacks.onShowcasePage() ? "First shapes" : "More shapes";
    });
    this.btnShowcaseExport.addEventListener("click", () => {
      callbacks.onUiClick();
      callbacks.onExportShowcase();
    });
    window.addEventListener("pagehide", () => {
      this.commitPendingSessionCoins();
    });
    this.renderTitleDailyButton();
    this.renderTitleEndlessButton();
  }
  applyDeviceCopy(forceTouch = false) {
    const isCoarse = forceTouch || (window.matchMedia?.("(pointer: coarse)").matches ?? false) || typeof navigator !== "undefined" && (navigator.maxTouchPoints ?? 0) > 0;
    this.isTouchDevice = isCoarse;
    if (isCoarse) {
      this.controlHint.textContent = "Drag tray edge to twist";
      this.howtoStep1.textContent = "Touch and drag the left or right edge \u2014 or use two thumbs \u2014 to twist the tray.";
    } else {
      this.controlHint.textContent = "Drag a tray edge to twist";
      this.howtoStep1.textContent = "Click and drag the left or right edge to twist and bend the silicone tray.";
    }
    if (this.tutorialActive) {
      this.renderTutorialStep();
    }
  }
  setTouchInputActive() {
    this.applyDeviceCopy(true);
  }
  isModalOpen() {
    return this.externalModal || this.pauseMenuOpen || this.levelSelectOpen || this.shopOpen || this.showcaseOpen;
  }
  /** Start over: clears levels, stars, coins and unlocks. Daily, endless and other bests stay. */
  resetProgress() {
    this.pendingSession = null;
    const { daily, endless, perfectGlass } = this.progress;
    this.progress = { ...structuredClone(DEFAULT_SAVE), tutorialCompleted: true, daily, endless, perfectGlass };
    saveState(STORAGE_KEY, this.progress).catch(() => void 0);
  }
  externalModal = false;
  /** Set by the map and its sheets, which sit above the 3D scene */
  setExternalModal(open) {
    this.externalModal = open;
  }
  isLevelSelectOpen() {
    return this.levelSelectOpen;
  }
  isShopOpen() {
    return this.shopOpen;
  }
  isShowcaseOpen() {
    return this.showcaseOpen;
  }
  getShowcaseLabelContainer() {
    return this.showcaseLabels;
  }
  setShowcaseVisible(visible, isNight = false) {
    this.showcaseOpen = visible;
    this.showcaseOverlay.classList.toggle("visible", visible);
    this.showcaseOverlay.classList.toggle("night-theme", isNight);
    if (visible) {
      this.hudTop.classList.remove("visible");
      this.hudBottom.classList.remove("visible");
      this.tutorialOverlay.classList.remove("visible");
      this.tutorialDragCue.classList.remove("visible");
    }
  }
  openPauseMenu() {
    this.pauseMenuOpen = true;
    this.overlayPause.classList.remove("hidden");
  }
  closePauseMenu() {
    this.pauseMenuOpen = false;
    this.overlayPause.classList.add("hidden");
  }
  openLevelSelect() {
    this.levelSelectOpen = true;
    this.renderLevelSelectList();
    this.overlayLevels.classList.remove("hidden");
  }
  closeLevelSelect() {
    this.levelSelectOpen = false;
    this.overlayLevels.classList.add("hidden");
  }
  openShop() {
    this.shopOpen = true;
    this.renderShop();
    this.overlayShop.classList.remove("hidden");
  }
  closeShop() {
    this.shopOpen = false;
    this.overlayShop.classList.add("hidden");
  }
  closeAllModals() {
    this.closePauseMenu();
    this.closeLevelSelect();
    this.closeShop();
  }
  readLocalDailyFallback() {
    try {
      const raw = window.localStorage?.getItem(DAILY_LOCAL_STORAGE_KEY);
      if (!raw) return null;
      const parsed2 = JSON.parse(raw);
      return parsed2 && typeof parsed2 === "object" ? parsed2 : null;
    } catch {
      return null;
    }
  }
  writeLocalDailyMirror(daily) {
    try {
      window.localStorage?.setItem(DAILY_LOCAL_STORAGE_KEY, JSON.stringify(daily));
    } catch {
    }
  }
  readLocalEndlessFallback() {
    try {
      const raw = window.localStorage?.getItem(ENDLESS_LOCAL_STORAGE_KEY);
      if (!raw) return null;
      const parsed2 = JSON.parse(raw);
      return parsed2 && typeof parsed2 === "object" ? parsed2 : null;
    } catch {
      return null;
    }
  }
  writeLocalEndlessMirror(endless) {
    try {
      window.localStorage?.setItem(ENDLESS_LOCAL_STORAGE_KEY, JSON.stringify(endless));
    } catch {
    }
  }
  async loadProgress() {
    const raw = await loadState(STORAGE_KEY, DEFAULT_SAVE);
    const hydratedLevels = {};
    const hydratedLevelStars = {};
    const hydratedMaxCoins = {};
    const rawLevelStars = raw?.levelStars && typeof raw.levelStars === "object" ? raw.levelStars : {};
    const rawMaxCoins = raw?.maxCoinsEarned && typeof raw.maxCoinsEarned === "object" ? raw.maxCoinsEarned : {};
    let totalHydratedStars = 0;
    let derivedHighestUnlocked = 1;
    for (const lvl of LEVELS) {
      const entry = raw?.levels && typeof raw.levels === "object" ? raw.levels[lvl.id] : void 0;
      const recordStars = entry && typeof entry === "object" && Number.isFinite(entry.bestStars) ? Math.max(0, Math.min(3, Math.floor(Number(entry.bestStars)))) : 0;
      const mapStars = Number.isFinite(rawLevelStars[lvl.id]) ? Math.max(0, Math.min(3, Math.floor(Number(rawLevelStars[lvl.id])))) : 0;
      const bestStars = Math.max(recordStars, mapStars);
      if (bestStars > 0) {
        hydratedLevelStars[lvl.id] = bestStars;
        totalHydratedStars += bestStars;
        derivedHighestUnlocked = Math.max(
          derivedHighestUnlocked,
          Math.min(LEVELS.length, lvl.index + 1)
        );
      }
      if (entry && typeof entry === "object") {
        hydratedLevels[lvl.id] = {
          bestScore: Number.isFinite(entry.bestScore) ? Number(entry.bestScore) : 0,
          bestStars,
          bestCaught: Number.isFinite(entry.bestCaught) ? Number(entry.bestCaught) : 0,
          fewestTwistsAllCaught: entry.fewestTwistsAllCaught !== null && Number.isFinite(entry.fewestTwistsAllCaught) ? Number(entry.fewestTwistsAllCaught) : null,
          perfectOneTwist: Boolean(entry.perfectOneTwist)
        };
      } else if (bestStars > 0) {
        hydratedLevels[lvl.id] = {
          ...DEFAULT_LEVEL_RECORD,
          bestStars
        };
      }
      const savedMaxCoin = rawMaxCoins[lvl.id];
      if (Number.isFinite(savedMaxCoin) && Number(savedMaxCoin) > 0) {
        hydratedMaxCoins[lvl.id] = Math.floor(Number(savedMaxCoin));
      } else if (bestStars > 0) {
        hydratedMaxCoins[lvl.id] = bestStars * 15;
      }
    }
    const rawHighest = Number.isFinite(raw?.highestUnlockedLevel) && Number(raw?.highestUnlockedLevel) >= 1 ? Math.floor(Number(raw?.highestUnlockedLevel)) : 1;
    const highestUnlockedLevel = Math.max(
      1,
      Math.min(LEVELS.length, Math.max(rawHighest, derivedHighestUnlocked))
    );
    const tutorialCompleted = typeof raw?.tutorialCompleted === "boolean" ? raw.tutorialCompleted : totalHydratedStars > 0;
    let validLastId = LEVELS.some((l) => l.id === raw?.lastLevelId) ? String(raw?.lastLevelId) : LEVELS[0].id;
    const lastLevelObj = LEVELS.find((l) => l.id === validLastId);
    if (!lastLevelObj || !checkLevelPlayability(lastLevelObj.index, highestUnlockedLevel, totalHydratedStars).playable) {
      let fallbackLvl = LEVELS[0];
      for (const lvl of LEVELS) {
        if (checkLevelPlayability(lvl.index, highestUnlockedLevel, totalHydratedStars).playable) {
          fallbackLvl = lvl;
        }
      }
      validLastId = fallbackLvl.id;
    }
    const validGlassIds = new Set(GLASS_SHAPES.map((g) => g.id));
    const validDrinkIds = new Set(DRINK_THEMES.map((d) => d.id));
    const unlockedGlasses = Array.isArray(raw?.unlockedGlasses) ? raw.unlockedGlasses.filter((id) => validGlassIds.has(id)) : ["tumbler"];
    if (!unlockedGlasses.includes("tumbler")) unlockedGlasses.unshift("tumbler");
    const unlockedDrinks = Array.isArray(raw?.unlockedDrinks) ? raw.unlockedDrinks.filter((id) => validDrinkIds.has(id)) : ["fizzy_cola"];
    if (!unlockedDrinks.includes("fizzy_cola")) unlockedDrinks.unshift("fizzy_cola");
    const selectedGlassId = raw?.selectedGlassId && unlockedGlasses.includes(raw.selectedGlassId) ? raw.selectedGlassId : "tumbler";
    const selectedDrinkId = raw?.selectedDrinkId && unlockedDrinks.includes(raw.selectedDrinkId) ? raw.selectedDrinkId : "fizzy_cola";
    const localDaily = this.readLocalDailyFallback();
    const rawDaily = raw?.daily && typeof raw.daily === "object" ? raw.daily : localDaily;
    const hydratedDaily = {
      lastCompletedDate: typeof rawDaily?.lastCompletedDate === "string" && rawDaily.lastCompletedDate.length === 10 ? rawDaily.lastCompletedDate : null,
      streak: Number.isFinite(rawDaily?.streak) && Number(rawDaily?.streak) >= 0 ? Math.floor(Number(rawDaily?.streak)) : 0,
      bestStreak: Number.isFinite(rawDaily?.bestStreak) && Number(rawDaily?.bestStreak) >= 0 ? Math.floor(Number(rawDaily?.bestStreak)) : 0,
      totalCompleted: Number.isFinite(rawDaily?.totalCompleted) && Number(rawDaily?.totalCompleted) >= 0 ? Math.floor(Number(rawDaily?.totalCompleted)) : 0
    };
    const todayKey = getLocalDateKey();
    const yesterdayKey = getYesterdayDateKey();
    if (hydratedDaily.lastCompletedDate && hydratedDaily.lastCompletedDate !== todayKey && hydratedDaily.lastCompletedDate !== yesterdayKey) {
      hydratedDaily.streak = 0;
    }
    const localEndless = this.readLocalEndlessFallback();
    const rawEndless = raw?.endless && typeof raw.endless === "object" ? raw.endless : localEndless;
    const hydratedEndless = {
      bestWave: Math.max(
        Number.isFinite(rawEndless?.bestWave) && Number(rawEndless?.bestWave) >= 0 ? Math.floor(Number(rawEndless?.bestWave)) : 0,
        Number.isFinite(localEndless?.bestWave) && Number(localEndless?.bestWave) >= 0 ? Math.floor(Number(localEndless?.bestWave)) : 0
      ),
      bestDrinksStacked: Math.max(
        Number.isFinite(rawEndless?.bestDrinksStacked) && Number(rawEndless?.bestDrinksStacked) >= 0 ? Math.floor(Number(rawEndless?.bestDrinksStacked)) : 0,
        Number.isFinite(localEndless?.bestDrinksStacked) && Number(localEndless?.bestDrinksStacked) >= 0 ? Math.floor(Number(localEndless?.bestDrinksStacked)) : 0
      ),
      bestCoinsRun: Math.max(
        Number.isFinite(rawEndless?.bestCoinsRun) && Number(rawEndless?.bestCoinsRun) >= 0 ? Math.floor(Number(rawEndless?.bestCoinsRun)) : 0,
        Number.isFinite(localEndless?.bestCoinsRun) && Number(localEndless?.bestCoinsRun) >= 0 ? Math.floor(Number(localEndless?.bestCoinsRun)) : 0
      ),
      totalRuns: Math.max(
        Number.isFinite(rawEndless?.totalRuns) && Number(rawEndless?.totalRuns) >= 0 ? Math.floor(Number(rawEndless?.totalRuns)) : 0,
        Number.isFinite(localEndless?.totalRuns) && Number(localEndless?.totalRuns) >= 0 ? Math.floor(Number(localEndless?.totalRuns)) : 0
      )
    };
    const rawPg = raw?.perfectGlass && typeof raw.perfectGlass === "object" ? raw.perfectGlass : null;
    const hydratedPerfectGlass = {
      bestStars: Number.isFinite(rawPg?.bestStars) && Number(rawPg?.bestStars) >= 0 ? Math.min(3, Math.floor(Number(rawPg?.bestStars))) : 0,
      bestAccuracyPct: Number.isFinite(rawPg?.bestAccuracyPct) && Number(rawPg?.bestAccuracyPct) >= 0 ? Math.min(100, Math.floor(Number(rawPg?.bestAccuracyPct))) : 0,
      perfectCount: Number.isFinite(rawPg?.perfectCount) && Number(rawPg?.perfectCount) >= 0 ? Math.floor(Number(rawPg?.perfectCount)) : 0,
      totalPlayed: Number.isFinite(rawPg?.totalPlayed) && Number(rawPg?.totalPlayed) >= 0 ? Math.floor(Number(rawPg?.totalPlayed)) : 0
    };
    this.progress = {
      schemaVersion: 6,
      lastLevelId: validLastId,
      levels: hydratedLevels,
      levelStars: hydratedLevelStars,
      highestUnlockedLevel,
      maxCoinsEarned: hydratedMaxCoins,
      tutorialCompleted,
      coins: Number.isFinite(raw?.coins) && Number(raw?.coins) >= 0 ? Math.floor(Number(raw?.coins)) : 0,
      unlockedGlasses,
      unlockedDrinks,
      selectedGlassId,
      selectedDrinkId,
      daily: hydratedDaily,
      endless: hydratedEndless,
      perfectGlass: hydratedPerfectGlass
    };
    this.syncCoinsUI();
    this.renderTitleBest();
    this.renderTitleDailyButton();
    this.renderTitleEndlessButton();
    this.renderTitlePerfectGlassButton();
    return this.progress;
  }
  getCoins() {
    return this.progress.coins;
  }
  getHighestUnlockedLevel() {
    return this.progress.highestUnlockedLevel;
  }
  getPendingSessionCoins() {
    return this.pendingSession ? this.pendingSession.sessionCoins : 0;
  }
  commitPendingSessionCoins() {
    if (!this.pendingSession) return 0;
    const { levelId, sessionCoins } = this.pendingSession;
    this.pendingSession = null;
    const prevMax = this.progress.maxCoinsEarned[levelId] ?? 0;
    const delta = Math.max(0, sessionCoins - prevMax);
    if (delta > 0) {
      this.progress.coins += delta;
      this.progress.maxCoinsEarned[levelId] = Math.max(prevMax, sessionCoins);
      this.syncCoinsUI();
      this.renderTitleBest();
      if (this.shopOpen) this.renderShop();
      saveState(STORAGE_KEY, this.progress).catch(() => void 0);
    }
    return delta;
  }
  discardPendingSessionCoins() {
    this.pendingSession = null;
  }
  getLevelPlayability(oneBasedLevelIndex) {
    const { earned } = this.getTotalStars();
    return checkLevelPlayability(oneBasedLevelIndex, this.progress.highestUnlockedLevel, earned);
  }
  getDailyProgress() {
    return { ...this.progress.daily };
  }
  getEndlessProgress() {
    return { ...this.progress.endless };
  }
  isDailyCompletedToday(dateKey = getLocalDateKey()) {
    return this.progress.daily.lastCompletedDate === dateKey;
  }
  getSelectedGlassId() {
    return this.progress.selectedGlassId;
  }
  getSelectedDrinkId() {
    return this.progress.selectedDrinkId;
  }
  addCoins(amount) {
    this.progress.coins = Math.max(0, this.progress.coins + Math.floor(amount));
    this.syncCoinsUI();
    if (this.shopOpen) this.renderShop();
    saveState(STORAGE_KEY, this.progress).catch(() => void 0);
  }
  selectGlass(glassId) {
    if (!this.progress.unlockedGlasses.includes(glassId)) {
      this.progress.unlockedGlasses.push(glassId);
    }
    this.progress.selectedGlassId = glassId;
    saveState(STORAGE_KEY, this.progress).catch(() => void 0);
    this.renderTitleBest();
    if (this.shopOpen) this.renderShop();
  }
  selectDrink(drinkId) {
    if (!this.progress.unlockedDrinks.includes(drinkId)) {
      this.progress.unlockedDrinks.push(drinkId);
    }
    this.progress.selectedDrinkId = drinkId;
    saveState(STORAGE_KEY, this.progress).catch(() => void 0);
    this.renderTitleBest();
    if (this.shopOpen) this.renderShop();
  }
  syncCoinsUI() {
    this.hudCoins.textContent = `${this.progress.coins}`;
    this.shopCoinsBalance.textContent = `${this.progress.coins}`;
    this.titleShopCoins.textContent = `${this.progress.coins} Coins`;
  }
  getLevelRecord(levelId) {
    return this.progress.levels[levelId] ?? { ...DEFAULT_LEVEL_RECORD };
  }
  getTotalStars() {
    let earned = 0;
    for (const lvl of LEVELS) {
      const fromMap = this.progress.levelStars[lvl.id] ?? 0;
      const fromRec = this.progress.levels[lvl.id]?.bestStars ?? 0;
      earned += Math.max(fromMap, fromRec);
    }
    return { earned, max: LEVELS.length * 3 };
  }
  // === Interactive New-Player Tutorial ===
  isTutorialCompleted() {
    return this.progress.tutorialCompleted;
  }
  isTutorialActive() {
    return this.tutorialActive;
  }
  getTutorialStep() {
    return this.tutorialStep;
  }
  maybeStartFirstTimeTutorial(levelIndex) {
    if (levelIndex === 1 && !this.progress.tutorialCompleted && !this.activeDaily && !this.endlessActive && !this.perfectGlassActive) {
      this.startTutorial(false);
    }
  }
  startTutorial(force = true) {
    if (!force && this.progress.tutorialCompleted) return;
    this.tutorialActive = true;
    this.tutorialStep = 0;
    this.tutorialTwistAdvanced = false;
    this.tutorialPopAdvanced = false;
    this.renderTutorialStep();
    this.tutorialOverlay.classList.add("visible");
  }
  hideTutorialVisuals() {
    this.tutorialOverlay.classList.remove("visible");
    this.tutorialDragCue.classList.remove("visible");
    this.tensionWrap?.classList.remove("tutorial-highlight");
  }
  advanceTutorial() {
    if (!this.tutorialActive) return;
    if (this.tutorialStep < 3) {
      this.tutorialStep += 1;
      this.renderTutorialStep();
    } else {
      this.completeTutorial();
    }
  }
  skipTutorial() {
    this.completeTutorial();
  }
  completeTutorial() {
    this.tutorialActive = false;
    this.hideTutorialVisuals();
    if (!this.progress.tutorialCompleted) {
      this.progress.tutorialCompleted = true;
      saveState(STORAGE_KEY, this.progress).catch(() => void 0);
    }
  }
  notifyTutorialTwist(effort) {
    if (!this.tutorialActive || this.tutorialStep !== 0) return;
    if (!this.tutorialTwistAdvanced && effort >= 0.28) {
      this.tutorialTwistAdvanced = true;
      this.tutorialStep = 1;
      this.renderTutorialStep();
    }
  }
  notifyTutorialPop() {
    if (!this.tutorialActive || this.tutorialStep !== 1) return;
    if (!this.tutorialPopAdvanced) {
      this.tutorialPopAdvanced = true;
      this.tutorialStep = 2;
      this.renderTutorialStep();
    }
  }
  renderTutorialStep() {
    const steps = [
      {
        title: "1. Grab & Twist the Tray",
        body: this.isTouchDevice ? "Touch and drag either edge of the silicone tray up or down \u2014 or use two thumbs \u2014 to twist it." : "Click and drag either edge of the silicone tray up or down to twist and bend it.",
        nextLabel: "Next \u2192"
      },
      {
        title: "2. Hit the Green Sweet Spot",
        body: "Watch the Flex gauge at the bottom-left! Gentle flex wiggles cubes, the green sweet spot pops them cleanly into the glass, and red over-twisting flings them onto the table.",
        nextLabel: "Next \u2192"
      },
      {
        title: "3. Avoid Misses & Fizz Overflow",
        body: "Steady, rhythmic twists land clean combos without flinging ice onto the table or making the fizzy drink overflow.",
        nextLabel: "Next \u2192"
      },
      {
        title: "4. Earn Stars & Unlock Chapters",
        body: "Finish within Par twists for 3 \u2605! Earn at least 1 \u2605 to unlock the next level, and collect total stars to open Chapter Star Gates.",
        nextLabel: "Got It!"
      }
    ];
    const step = steps[Math.max(0, Math.min(steps.length - 1, this.tutorialStep))];
    this.tutorialStepPill.textContent = `Tour ${this.tutorialStep + 1} of ${steps.length}`;
    this.tutorialTitle.textContent = step.title;
    this.tutorialBody.textContent = step.body;
    this.btnTutorialNext.textContent = step.nextLabel;
    const dots = this.tutorialDots.querySelectorAll(".tutorial-dot");
    dots.forEach((dot) => {
      const idx = Number(dot.dataset.dot || "0");
      dot.classList.toggle("active", idx === this.tutorialStep);
    });
    this.tutorialDragCue.classList.toggle("visible", this.tutorialActive && this.tutorialStep === 0);
    this.tensionWrap?.classList.toggle("tutorial-highlight", this.tutorialActive && this.tutorialStep === 1);
  }
  applySweetZoneGauge(level, maxEffortLimit) {
    const maxGauge = 1.35;
    const leftPct = Math.max(0, Math.min(95, level.tray.sweetMin / maxGauge * 100));
    const widthPct = Math.max(
      8,
      Math.min(100 - leftPct, (level.tray.sweetMax - level.tray.sweetMin) / maxGauge * 100)
    );
    this.tensionSweetZone.style.left = `${leftPct.toFixed(1)}%`;
    this.tensionSweetZone.style.width = `${widthPct.toFixed(1)}%`;
    if (maxEffortLimit !== void 0) {
      const limitPct = Math.max(10, Math.min(98, maxEffortLimit / maxGauge * 100));
      this.tensionLimitMarker.style.left = `${limitPct.toFixed(1)}%`;
      this.tensionLimitMarker.classList.add("visible");
    } else {
      this.tensionLimitMarker.classList.remove("visible");
    }
  }
  setCurrentLevel(level, daily = null) {
    this.currentLevel = level;
    this.activeDaily = daily;
    this.endlessActive = false;
    this.perfectGlassActive = false;
    this.uiLayer.classList.remove("endless-active");
    this.endlessStatusBar.classList.remove("visible", "danger", "miss-shake");
    this.perfectGlassBar.classList.remove("visible", "in-target", "over-target");
    this.hudLevelNum.classList.remove("endless-mode");
    if (daily) {
      this.hudLevelNum.textContent = "Daily";
      this.hudLevelNum.classList.add("daily-mode");
      this.hudLevelName.textContent = daily.level.name;
      this.pauseLevelTitle.textContent = `Daily \xB7 ${daily.constraint.name}`;
      this.hudPar.textContent = daily.constraint.maxTwists === 1 ? "Max 1" : `Par ${level.parTwists}`;
      this.dailyBarTag.textContent = `DAILY \xB7 ${daily.displayDate}`;
      this.dailyBarName.textContent = daily.constraint.name;
      this.dailyConstraintBar.classList.remove("satisfied", "broken");
      this.uiLayer.classList.add("daily-active");
    } else {
      this.progress.lastLevelId = level.id;
      this.hudLevelNum.textContent = `Lv ${level.index}`;
      this.hudLevelNum.classList.remove("daily-mode");
      this.hudLevelName.textContent = level.name;
      this.pauseLevelTitle.textContent = `Lv ${level.index} \xB7 ${level.name}`;
      this.hudPar.textContent = `Par ${level.parTwists}`;
      this.uiLayer.classList.remove("daily-active");
      this.dailyConstraintBar.classList.remove("visible", "satisfied", "broken");
    }
    const limit = daily?.constraint.id === "gentle_hands" ? daily.constraint.maxEffort : void 0;
    this.applySweetZoneGauge(level, limit);
    this.renderTitleBest();
  }
  setEndlessWave(wave, drinkNumber, level) {
    this.currentLevel = level;
    this.activeDaily = null;
    this.endlessActive = true;
    this.perfectGlassActive = false;
    this.hudLevelNum.textContent = `W${wave}`;
    this.hudLevelNum.classList.remove("daily-mode");
    this.hudLevelNum.classList.add("endless-mode");
    this.hudLevelName.textContent = level.name;
    this.pauseLevelTitle.textContent = `Endless \xB7 Wave ${wave}`;
    this.hudPar.textContent = `#${drinkNumber}`;
    this.uiLayer.classList.remove("daily-active");
    this.uiLayer.classList.add("endless-active");
    this.dailyConstraintBar.classList.remove("visible", "satisfied", "broken");
    this.perfectGlassBar.classList.remove("visible", "in-target", "over-target");
    this.endlessStatusBar.classList.add("visible");
    this.applySweetZoneGauge(level, void 0);
  }
  setPerfectGlassStage(stage, totalStages) {
    this.currentLevel = stage.level;
    this.activeDaily = null;
    this.endlessActive = false;
    this.perfectGlassActive = true;
    this.hudLevelNum.textContent = `PG ${stage.index}`;
    this.hudLevelNum.classList.remove("daily-mode");
    this.hudLevelNum.classList.add("endless-mode");
    this.hudLevelName.textContent = stage.name;
    this.pauseLevelTitle.textContent = `Perfect Glass \xB7 ${stage.name}`;
    this.hudPar.textContent = `${Math.round(stage.targetFillRatio * 100)}%`;
    this.uiLayer.classList.remove("daily-active");
    this.uiLayer.classList.add("endless-active");
    this.dailyConstraintBar.classList.remove("visible", "satisfied", "broken");
    this.endlessStatusBar.classList.remove("visible", "danger", "miss-shake");
    this.perfectGlassBar.classList.add("visible");
    this.applySweetZoneGauge(stage.level, void 0);
  }
  updatePerfectGlassHud(fillPct, targetPct, spills, state, canServe) {
    setText(this.pgFillPct, `${fillPct}%`);
    setText(this.pgTargetPct, `${targetPct}%`);
    setText(this.pgSpills, `${spills}`);
    this.btnServeDrink.disabled = !canServe;
    this.perfectGlassBar.classList.toggle("in-target", state === "perfect");
    this.perfectGlassBar.classList.toggle("over-target", state === "over");
  }
  updateGoldenMode(active, timeLeft, maxTime, multiplier) {
    this.goldenModeBar.classList.toggle("visible", active);
    if (!active) return;
    setText(this.goldenMultText, `x${multiplier}`);
    setText(this.goldenTimerText, `${Math.max(0, timeLeft).toFixed(1)}s`);
    const pct = Math.max(0, Math.min(100, timeLeft / Math.max(0.1, maxTime) * 100));
    setWidth(this.goldenTimerFill, `${pct.toFixed(1)}%`);
  }
  updateFizzGauge(level) {
    const visible = level > 0.08;
    this.fizzWrap.classList.toggle("visible", visible);
    if (!visible) {
      this.fizzWrap.classList.remove("fizz-warn", "fizz-danger");
      return;
    }
    const pct = Math.max(0, Math.min(100, level * 100));
    setWidth(this.fizzFill, `${pct.toFixed(1)}%`);
    this.fizzWrap.classList.toggle("fizz-warn", level >= 0.52 && level < 0.78);
    this.fizzWrap.classList.toggle("fizz-danger", level >= 0.78);
  }
  setReplayOverlayVisible(visible, label, progress = 0) {
    this.replayOverlay.classList.toggle("visible", visible);
    this.uiLayer.style.visibility = visible ? "hidden" : "";
    if (visible) {
      this.replayLabelText.textContent = label ? `\xB7 ${label}` : "\xB7 Highlight";
      this.replayProgressFill.style.width = `${Math.max(0, Math.min(100, progress * 100)).toFixed(1)}%`;
    }
  }
  updateReplayProgress(progress) {
    this.replayProgressFill.style.width = `${Math.max(0, Math.min(100, progress * 100)).toFixed(1)}%`;
  }
  setReplayExporting(exporting) {
    this.btnReplayShare.disabled = exporting;
    this.btnReplayShare.textContent = exporting ? "Recording\u2026" : "Save / Share Clip";
  }
  updateEndlessHud(drinksStacked, misses, maxMisses, runCoins, bestWave, missedJustNow = false) {
    this.endlessHudDrinks.textContent = `${drinksStacked}`;
    this.endlessHudMisses.textContent = `${misses}/${maxMisses}`;
    this.endlessHudRunCoins.textContent = `+${runCoins}`;
    this.endlessHudBest.textContent = `Best W${bestWave}`;
    const slots = this.endlessMissDots.querySelectorAll(".miss-slot");
    slots.forEach((slot) => {
      const idx = Number(slot.dataset.missSlot || "0");
      slot.classList.toggle("lost", idx <= misses);
    });
    this.endlessStatusBar.classList.toggle("danger", misses >= maxMisses - 1);
    if (missedJustNow) {
      this.endlessStatusBar.classList.remove("miss-shake");
      void this.endlessStatusBar.offsetWidth;
      this.endlessStatusBar.classList.add("miss-shake");
    }
  }
  updateDailyStatus(statusText, state) {
    this.dailyBarStatus.textContent = statusText;
    this.dailyConstraintBar.classList.toggle("satisfied", state === "satisfied");
    this.dailyConstraintBar.classList.toggle("broken", state === "broken");
  }
  setReady() {
    this.btnStart.disabled = false;
    this.btnStart.dataset.gate = "ready";
    const playMain = document.getElementById("title-play-main");
    if (playMain) {
      playMain.textContent = "Play";
    } else {
      this.btnStart.textContent = "Play";
    }
  }
  setMutedIcon(muted) {
    this.iconSoundOn.style.display = muted ? "none" : "block";
    this.iconSoundOff.style.display = muted ? "block" : "none";
    this.titleIconSoundOn.style.display = muted ? "none" : "block";
    this.titleIconSoundOff.style.display = muted ? "block" : "none";
    this.pauseSoundLabel.textContent = muted ? "Sound Off" : "Sound On";
  }
  setLightingModeUi(mode) {
    const isGolden = mode === "golden_hour";
    const isNight = mode === "night";
    this.btnPauseLighting.classList.toggle("active", isGolden);
    this.btnPauseLighting.setAttribute("aria-pressed", isGolden ? "true" : "false");
    this.pauseLightingPill.textContent = isGolden ? "On" : "Off";
    this.pauseIconDaylight.style.display = isGolden ? "none" : "block";
    this.pauseIconSunset.style.display = isGolden ? "block" : "none";
    this.btnTitleLighting.classList.toggle("active", isGolden);
    this.btnTitleLighting.setAttribute("aria-pressed", isGolden ? "true" : "false");
    this.titleIconDaylight.style.display = isGolden ? "none" : "block";
    this.titleIconSunset.style.display = isGolden ? "block" : "none";
    this.btnPauseNight.classList.toggle("active", isNight);
    this.btnPauseNight.setAttribute("aria-pressed", isNight ? "true" : "false");
    this.pauseNightPill.textContent = isNight ? "On" : "Off";
    this.btnTitleNight.classList.toggle("active", isNight);
    this.btnTitleNight.setAttribute("aria-pressed", isNight ? "true" : "false");
    document.body.classList.toggle("golden-hour", isGolden);
    document.body.classList.toggle("night-mode", isNight);
  }
  setEcoModeUi(enabled) {
    this.btnPauseEco.classList.toggle("active", enabled);
    this.btnPauseEco.setAttribute("aria-pressed", enabled ? "true" : "false");
    this.pauseEcoPill.textContent = enabled ? "On" : "Off";
    document.body.classList.toggle("eco-mode", enabled);
  }
  setScreen(screen) {
    const replayOpen = this.replayOverlay.classList.contains("visible");
    const playing = screen === "playing" && !replayOpen;
    this.hudTop.classList.toggle("visible", playing);
    this.hudBottom.classList.toggle("visible", playing);
    this.dailyConstraintBar.classList.toggle("visible", playing && this.activeDaily !== null);
    this.endlessStatusBar.classList.toggle("visible", playing && this.endlessActive);
    this.perfectGlassBar.classList.toggle("visible", playing && this.perfectGlassActive);
    if (!playing) {
      this.goldenModeBar.classList.remove("visible");
      this.comboCallout.classList.remove("show");
      this.fizzWrap.classList.remove("visible");
      this.hideTutorialVisuals();
    } else if (this.tutorialActive) {
      this.renderTutorialStep();
      this.tutorialOverlay.classList.add("visible");
    }
    this.overlayTitle.classList.toggle("hidden", screen !== "title" || replayOpen);
    this.overlaySummary.classList.toggle("hidden", screen !== "gameover" || replayOpen);
    if (playing) {
      this.controlHint.classList.remove("faded");
    }
  }
  updateStats(inGlass, total, twists) {
    setText(this.hudCubes, `${inGlass}/${total}`);
    setText(this.hudTwists, `${twists}`);
    if (twists > 0) {
      this.controlHint.classList.add("faded");
    }
  }
  updateTension(effort) {
    const pct = Math.max(0, Math.min(100, effort / 1.35 * 100));
    setWidth(this.tensionFill, `${pct.toFixed(1)}%`);
    const wrap = this.tensionFill.closest(".tension-wrap");
    if (wrap) {
      const { sweetMin, sweetMax } = this.currentLevel.tray;
      wrap.classList.toggle("active", effort > 0.02);
      wrap.classList.toggle("in-sweet", effort >= sweetMin && effort <= sweetMax);
      wrap.classList.toggle("over-stress", effort > sweetMax);
    }
  }
  showToast(message, durationMs = 1900) {
    this.toastBanner.textContent = message;
    this.toastBanner.classList.add("show");
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastBanner.classList.remove("show");
      this.toastTimer = null;
    }, durationMs);
  }
  showComboCallout(message, variant = "combo", durationMs = 1800) {
    this.comboCallout.textContent = message;
    this.comboCallout.classList.remove("combo", "golden", "rainbow", "show");
    void this.comboCallout.offsetWidth;
    this.comboCallout.classList.add(variant, "show");
    if (this.comboTimer !== null) window.clearTimeout(this.comboTimer);
    this.comboTimer = window.setTimeout(() => {
      this.comboCallout.classList.remove("show");
      this.comboTimer = null;
    }, durationMs);
  }
  applySummaryReplayButton(hasReplay, label) {
    if (hasReplay) {
      this.btnSummaryReplay.style.display = "";
      this.btnSummaryReplay.textContent = label ? `\u25B6 Replay: ${label}` : "\u25B6 Replay Highlight";
    } else {
      this.btnSummaryReplay.style.display = "none";
    }
  }
  formatExtraBonusesHtml(summary) {
    const chips = [];
    if (summary.goldenCaught > 0) {
      const streakTxt = summary.goldenStreakCompleted ? ` \xB7 Streak x${summary.goldenMaxMultiplier ?? 2}` : "";
      chips.push(`Golden${streakTxt} +${summary.goldenBonusCoins + (summary.goldenStreakBonusCoins ?? 0)}c`);
    }
    if ((summary.rainbowCaught ?? 0) > 0 && (summary.rainbowBonusCoins ?? 0) > 0) {
      chips.push(`Rainbow +${summary.rainbowBonusCoins}c`);
    }
    if ((summary.surpriseBonusCoins ?? 0) > 0) {
      chips.push(`Surprise +${summary.surpriseBonusCoins}c`);
    }
    if ((summary.fizzPrecisionBonusCoins ?? 0) > 0) {
      chips.push(`Fizz Control +${summary.fizzPrecisionBonusCoins}c`);
    }
    if (chips.length === 0) return null;
    return `<span>\u2605</span><span>${chips.join(" \xB7 ")}</span>`;
  }
  resetNextLevelBtnClasses() {
    this.btnNextLevel.disabled = false;
    this.btnNextLevel.classList.remove("next-level-ready", "star-gate-locked", "next-level-locked");
    this.summaryGateBanner.classList.remove("visible");
    this.summaryCoinsStrip.classList.remove("maxed");
    this.summaryNextBlockedByGate = false;
  }
  async recordAndShowSummary(summary) {
    if (summary.isPerfectGlass) {
      await this.recordAndShowPerfectGlassSummary(summary);
      return;
    }
    if (summary.isDaily) {
      await this.recordAndShowDailySummary(summary);
      return;
    }
    this.summaryMode = "level";
    this.resetNextLevelBtnClasses();
    this.summaryStarsEl.style.display = "";
    this.statCaughtLabel.textContent = "In Drink";
    this.statMissedLabel.textContent = "Missed";
    this.statScoreLabel.textContent = "Score";
    this.statCoinsLabel.textContent = "New Coins";
    const prev = this.getLevelRecord(summary.levelId);
    const prevSavedStars = Math.max(prev.bestStars, this.progress.levelStars[summary.levelId] ?? 0);
    const newBestStars = summary.stars > prevSavedStars ? summary.stars : prevSavedStars;
    const isNewBest = summary.score > prev.bestScore;
    if (summary.stars > prevSavedStars) {
      this.progress.levelStars[summary.levelId] = summary.stars;
    } else if (prevSavedStars > 0) {
      this.progress.levelStars[summary.levelId] = prevSavedStars;
    }
    if (summary.levelIndex === this.progress.highestUnlockedLevel && summary.stars >= 1) {
      this.progress.highestUnlockedLevel = Math.min(
        LEVELS.length,
        this.progress.highestUnlockedLevel + 1
      );
    }
    const updatedRecord = {
      bestScore: Math.max(prev.bestScore, summary.score),
      bestStars: newBestStars,
      bestCaught: Math.max(prev.bestCaught, summary.caught),
      fewestTwistsAllCaught: summary.caught === summary.total && summary.twists > 0 ? prev.fewestTwistsAllCaught === null ? summary.twists : Math.min(prev.fewestTwistsAllCaught, summary.twists) : prev.fewestTwistsAllCaught,
      perfectOneTwist: prev.perfectOneTwist || summary.perfectOneTwist
    };
    this.progress.levels[summary.levelId] = updatedRecord;
    this.progress.lastLevelId = summary.levelId;
    const sessionCoins = Math.max(0, Math.floor(summary.coinsEarned));
    const prevMaxCoins = this.progress.maxCoinsEarned[summary.levelId] ?? 0;
    const deltaCoins = Math.max(0, sessionCoins - prevMaxCoins);
    this.pendingSession = {
      levelId: summary.levelId,
      sessionCoins,
      deltaCoins
    };
    this.syncCoinsUI();
    this.summaryDailyBonus.classList.remove("visible", "fail-badge", "endless-badge");
    this.summaryDailyBonus.classList.add("daily-badge");
    const chapter = getChapterForLevelIndex(summary.levelIndex);
    this.summaryLevelEyebrow.textContent = `Ch.${chapter.index} \xB7 Level ${summary.levelIndex} \xB7 ${summary.levelName}`;
    const starNodes = this.summaryStarsEl.querySelectorAll(".summary-star");
    starNodes.forEach((node) => {
      const starIdx = Number(node.dataset.star || "0");
      node.classList.toggle("earned", starIdx <= summary.stars);
    });
    const drinkName = getDrinkTheme(this.progress.selectedDrinkId).name;
    if (summary.perfectOneTwist) {
      this.summaryHeading.textContent = "Perfect Drink!";
      this.summarySub.textContent = `Flawless one-twist ${drinkName} \u2014 every piece splashed cleanly!`;
    } else if (summary.stars === 3) {
      this.summaryHeading.textContent = "Crisp & Refreshing!";
      this.summarySub.textContent = `All ${summary.total} ${summary.pieceName} landed in your ${drinkName}.`;
    } else if (summary.stars === 2) {
      this.summaryHeading.textContent = "Tasty Pour!";
      this.summarySub.textContent = `${summary.caught} of ${summary.total} ${summary.pieceName} chilled the drink.`;
    } else if (summary.stars === 1) {
      this.summaryHeading.textContent = "Nearly There!";
      this.summarySub.textContent = "Try holding the flex right inside the green sweet spot.";
    } else {
      this.summaryHeading.textContent = "Splash & Scatter!";
      this.summarySub.textContent = "Ease off the twist \u2014 steady pressure lands cleaner arcs.";
    }
    this.summaryBonus.classList.toggle("visible", summary.perfectOneTwist);
    const extraHtml = this.formatExtraBonusesHtml(summary);
    if (extraHtml) {
      this.summaryGoldenBonus.innerHTML = extraHtml;
      this.summaryGoldenBonus.classList.add("visible");
    } else {
      this.summaryGoldenBonus.classList.remove("visible");
    }
    this.statCaught.textContent = `${summary.caught} / ${summary.total}`;
    this.statTwists.textContent = `${summary.twists}`;
    this.statTwistsLabel.textContent = `Twists (Par ${summary.parTwists})`;
    this.statMissed.textContent = `${summary.missed}`;
    this.statScore.textContent = `${summary.score}`;
    if (deltaCoins > 0) {
      this.statCoinsEarned.textContent = `+${deltaCoins}`;
      this.summaryCoinsStrip.classList.remove("maxed");
    } else {
      this.statCoinsEarned.textContent = prevMaxCoins > 0 ? "Maxed" : "+0";
      this.summaryCoinsStrip.classList.add("maxed");
    }
    this.summaryNewBest.classList.toggle("visible", isNewBest && summary.score > 0);
    this.applySummaryReplayButton(summary.hasReplay, summary.replayLabel);
    const { earned: totalStars } = this.getTotalStars();
    if (summary.hasNextLevel) {
      const nextPlayability = checkLevelPlayability(
        summary.levelIndex + 1,
        this.progress.highestUnlockedLevel,
        totalStars
      );
      this.btnNextLevel.style.display = "";
      this.btnPlayAgain.textContent = "Retry";
      if (nextPlayability.playable) {
        this.btnNextLevel.classList.add("next-level-ready");
        this.btnNextLevel.disabled = false;
        this.btnNextLevel.textContent = "Next Level \u2192";
      } else if (nextPlayability.reason === "star_gate") {
        this.summaryNextBlockedByGate = true;
        this.btnNextLevel.classList.add("star-gate-locked");
        this.btnNextLevel.disabled = false;
        this.btnNextLevel.textContent = `\u{1F512} Ch.${nextPlayability.chapter.index}: ${totalStars}/${nextPlayability.chapter.requiredStars} \u2605`;
        this.summaryGateText.textContent = `Star Gate! Earn ${nextPlayability.starsNeeded} more \u2605 in earlier levels to unlock Chapter ${nextPlayability.chapter.index}: ${nextPlayability.chapter.name}.`;
        this.summaryGateBanner.classList.add("visible");
      } else {
        this.btnNextLevel.classList.add("next-level-locked");
        this.btnNextLevel.disabled = true;
        this.btnNextLevel.textContent = "\u{1F512} Earn 1\u2605 to Unlock";
      }
    } else {
      this.btnNextLevel.style.display = "none";
      this.btnPlayAgain.textContent = "Play Again";
    }
    const walletPreview = this.progress.coins + deltaCoins;
    const parts = [
      deltaCoins > 0 ? `Wallet: ${this.progress.coins} (+${deltaCoins} on exit \u2192 ${walletPreview})` : `Wallet: ${this.progress.coins} Coins`
    ];
    if (updatedRecord.bestScore > 0) {
      parts.push(`Level best: ${updatedRecord.bestScore}`);
    }
    if (updatedRecord.fewestTwistsAllCaught !== null) {
      parts.push(`Fewest twists: ${updatedRecord.fewestTwistsAllCaught}`);
    }
    this.summaryBest.textContent = parts.join("  \u2022  ");
    this.renderTitleBest();
    this.setScreen("gameover");
    await saveState(STORAGE_KEY, this.progress);
  }
  async recordAndShowDailySummary(summary) {
    this.summaryMode = "daily";
    this.resetNextLevelBtnClasses();
    this.summaryStarsEl.style.display = "";
    this.statCaughtLabel.textContent = "In Drink";
    this.statMissedLabel.textContent = "Missed";
    this.statScoreLabel.textContent = "Score";
    this.statCoinsLabel.textContent = "Coins";
    const todayKey = summary.dailyDateKey ?? getLocalDateKey();
    const yesterdayKey = getYesterdayDateKey();
    const passed = Boolean(summary.dailyPassed);
    const alreadyClaimed = this.progress.daily.lastCompletedDate === todayKey;
    let dailyBonusCoins = 0;
    if (passed && !alreadyClaimed) {
      dailyBonusCoins = summary.dailyBonusCoins ?? 75;
      const continuedStreak = this.progress.daily.lastCompletedDate === yesterdayKey;
      this.progress.daily.streak = continuedStreak ? this.progress.daily.streak + 1 : 1;
      this.progress.daily.bestStreak = Math.max(
        this.progress.daily.bestStreak,
        this.progress.daily.streak
      );
      this.progress.daily.totalCompleted += 1;
      this.progress.daily.lastCompletedDate = todayKey;
      this.writeLocalDailyMirror(this.progress.daily);
    }
    const totalCoinsEarned = passed && !alreadyClaimed ? summary.coinsEarned + dailyBonusCoins : 0;
    if (totalCoinsEarned > 0) {
      this.progress.coins += totalCoinsEarned;
    }
    this.syncCoinsUI();
    await saveState(STORAGE_KEY, this.progress);
    this.summaryLevelEyebrow.textContent = `Daily Challenge \xB7 ${summary.dailyDisplayDate ?? todayKey}`;
    const starNodes = this.summaryStarsEl.querySelectorAll(".summary-star");
    starNodes.forEach((node) => {
      const starIdx = Number(node.dataset.star || "0");
      node.classList.toggle("earned", passed && starIdx <= summary.stars);
    });
    if (passed) {
      this.summaryHeading.textContent = "Daily Complete!";
      this.summarySub.textContent = `Cleared "${summary.dailyConstraintName ?? "Daily Challenge"}" \u2014 ${summary.caught} of ${summary.total} ${summary.pieceName} landed!`;
      this.summaryDailyBonus.classList.remove("fail-badge", "endless-badge");
      this.summaryDailyBonus.classList.add("daily-badge", "visible");
      if (dailyBonusCoins > 0) {
        const streakLabel = this.progress.daily.streak > 1 ? ` \xB7 ${this.progress.daily.streak}-Day Streak!` : " \xB7 Streak Started!";
        this.summaryDailyBonus.innerHTML = `<span>\u2605</span><span>Daily Bonus! +${dailyBonusCoins} Coins${streakLabel}</span>`;
      } else {
        this.summaryDailyBonus.innerHTML = `<span>\u2713</span><span>Daily Claimed Today \xB7 ${this.progress.daily.streak}-Day Streak</span>`;
      }
    } else {
      this.summaryHeading.textContent = "Constraint Broken!";
      this.summarySub.textContent = summary.dailyFailReason ?? "The Daily Challenge twist constraint was broken \u2014 give it another go!";
      this.summaryDailyBonus.classList.remove("daily-badge", "endless-badge");
      this.summaryDailyBonus.classList.add("fail-badge", "visible");
      this.summaryDailyBonus.innerHTML = `<span>!</span><span>${summary.dailyConstraintName ?? "Daily Constraint"} Failed</span>`;
    }
    this.summaryBonus.classList.toggle("visible", passed && summary.perfectOneTwist);
    if (passed && summary.goldenCaught > 0) {
      const plural = summary.goldenCaught === 1 ? "Golden Bonus" : `${summary.goldenCaught} Golden Bonuses`;
      this.summaryGoldenBonus.innerHTML = `<span>\u2605</span><span>${plural}! +${summary.goldenBonusCoins} Coins</span>`;
      this.summaryGoldenBonus.classList.add("visible");
    } else {
      this.summaryGoldenBonus.classList.remove("visible");
    }
    this.statCaught.textContent = `${summary.caught} / ${summary.total}`;
    this.statTwists.textContent = `${summary.twists}`;
    this.statTwistsLabel.textContent = `Twists (Par ${summary.parTwists})`;
    this.statMissed.textContent = `${summary.missed}`;
    this.statScore.textContent = `${passed ? summary.score : 0}`;
    if (passed && alreadyClaimed) {
      this.statCoinsEarned.textContent = "Claimed";
      this.summaryCoinsStrip.classList.add("maxed");
    } else {
      this.statCoinsEarned.textContent = `+${totalCoinsEarned}`;
    }
    this.summaryNewBest.classList.remove("visible");
    this.applySummaryReplayButton(summary.hasReplay, summary.replayLabel);
    if (passed) {
      this.btnNextLevel.style.display = "";
      this.btnNextLevel.classList.add("next-level-ready");
      this.btnNextLevel.textContent = "Play Levels";
      this.btnPlayAgain.textContent = "Replay Daily";
    } else {
      this.btnNextLevel.style.display = "none";
      this.btnPlayAgain.textContent = "Retry Daily";
    }
    const parts = [
      `Coins: ${this.progress.coins}`,
      `Streak: ${this.progress.daily.streak} day${this.progress.daily.streak === 1 ? "" : "s"}`
    ];
    if (this.progress.daily.bestStreak > 1) {
      parts.push(`Best streak: ${this.progress.daily.bestStreak}`);
    }
    this.summaryBest.textContent = parts.join("  \u2022  ");
    this.renderTitleBest();
    this.renderTitleDailyButton();
    this.setScreen("gameover");
  }
  async recordAndShowPerfectGlassSummary(summary) {
    this.summaryMode = "perfect_glass";
    this.resetNextLevelBtnClasses();
    this.summaryStarsEl.style.display = "";
    const pg = this.progress.perfectGlass ?? { ...DEFAULT_PERFECT_GLASS_PROGRESS };
    const acc = summary.perfectGlassAccuracyPct ?? 0;
    const isNewBest = acc > pg.bestAccuracyPct && acc > 0;
    pg.bestStars = Math.max(pg.bestStars, summary.stars);
    pg.bestAccuracyPct = Math.max(pg.bestAccuracyPct, acc);
    if (summary.stars === 3) pg.perfectCount += 1;
    pg.totalPlayed += 1;
    this.progress.perfectGlass = pg;
    this.progress.coins += summary.coinsEarned;
    this.syncCoinsUI();
    await saveState(STORAGE_KEY, this.progress);
    this.summaryLevelEyebrow.textContent = `Perfect Glass \xB7 ${summary.perfectGlassStageName ?? summary.levelName}`;
    const starNodes = this.summaryStarsEl.querySelectorAll(".summary-star");
    starNodes.forEach((node) => {
      const starIdx = Number(node.dataset.star || "0");
      node.classList.toggle("earned", starIdx <= summary.stars);
    });
    const targetPct = summary.perfectGlassTargetPct ?? 65;
    const actualPct = summary.perfectGlassActualPct ?? 0;
    if (summary.stars === 3) {
      this.summaryHeading.textContent = "Perfectly Prepared!";
      this.summarySub.textContent = `Spot-on ${actualPct}% fill (Target ${targetPct}%) with zero spills and zero overflow!`;
    } else if (summary.stars === 2) {
      this.summaryHeading.textContent = "Smooth Precision!";
      this.summarySub.textContent = `Filled to ${actualPct}% vs ${targetPct}% target \u2014 almost flawless!`;
    } else if (summary.stars === 1) {
      this.summaryHeading.textContent = "Close Measure!";
      this.summarySub.textContent = `Filled to ${actualPct}% (Target ${targetPct}%). Watch the target ring and fizz!`;
    } else {
      this.summaryHeading.textContent = "Off the Mark!";
      this.summarySub.textContent = `Filled to ${actualPct}% (Target ${targetPct}%). Stop right when the ring glows green!`;
    }
    this.summaryDailyBonus.classList.remove("daily-badge", "fail-badge");
    this.summaryDailyBonus.classList.add("endless-badge", "visible");
    this.summaryDailyBonus.innerHTML = summary.stars === 3 ? `<span>\u2726</span><span>3-Star Perfect Pour! ${acc}% Accuracy</span>` : `<span>\u{1F3AF}</span><span>Accuracy: ${acc}% \xB7 Target ${targetPct}%</span>`;
    this.summaryBonus.classList.remove("visible");
    const extraHtml = this.formatExtraBonusesHtml(summary);
    if (extraHtml) {
      this.summaryGoldenBonus.innerHTML = extraHtml;
      this.summaryGoldenBonus.classList.add("visible");
    } else {
      this.summaryGoldenBonus.classList.remove("visible");
    }
    this.statCaughtLabel.textContent = "Fill / Target";
    this.statCaught.textContent = `${actualPct}% / ${targetPct}%`;
    this.statTwistsLabel.textContent = "Overflows";
    this.statTwists.textContent = `${summary.fizzOverflows ?? 0}`;
    this.statMissedLabel.textContent = "Spills";
    this.statMissed.textContent = `${summary.missed}`;
    this.statScoreLabel.textContent = "Score";
    this.statScore.textContent = `${summary.score}`;
    this.statCoinsLabel.textContent = "Coins";
    this.statCoinsEarned.textContent = `+${summary.coinsEarned}`;
    this.summaryNewBest.classList.toggle("visible", isNewBest);
    this.applySummaryReplayButton(summary.hasReplay, summary.replayLabel);
    this.btnNextLevel.style.display = "";
    this.btnNextLevel.classList.add("next-level-ready");
    this.btnNextLevel.textContent = summary.perfectGlassHasNextStage ? "Next Glass \u2192" : "Play Again";
    this.btnPlayAgain.textContent = "Retry Glass";
    this.summaryBest.textContent = `Coins: ${this.progress.coins}  \u2022  Perfect Pours: ${pg.perfectCount}  \u2022  Best Accuracy: ${pg.bestAccuracyPct}%`;
    this.renderTitleBest();
    this.renderTitlePerfectGlassButton();
    this.setScreen("gameover");
  }
  async recordAndShowEndlessSummary(summary, coinsToBank) {
    this.summaryMode = "endless";
    this.resetNextLevelBtnClasses();
    this.summaryStarsEl.style.display = "none";
    const prevBestWave = this.progress.endless.bestWave;
    const achievedWave = summary.wavesCleared;
    const isNewBestWave = summary.isNewBestWave || achievedWave > prevBestWave;
    this.progress.endless.bestWave = Math.max(prevBestWave, achievedWave);
    this.progress.endless.bestDrinksStacked = Math.max(
      this.progress.endless.bestDrinksStacked,
      summary.drinksStacked
    );
    this.progress.endless.bestCoinsRun = Math.max(
      this.progress.endless.bestCoinsRun,
      summary.coinsEarned
    );
    this.progress.endless.totalRuns += 1;
    if (coinsToBank > 0) {
      this.progress.coins += Math.floor(coinsToBank);
    }
    this.writeLocalEndlessMirror(this.progress.endless);
    this.syncCoinsUI();
    await saveState(STORAGE_KEY, this.progress);
    this.summaryLevelEyebrow.textContent = `Endless Mode \xB7 Stopped on Wave ${summary.stoppedOnWave}`;
    if (achievedWave >= 8) {
      this.summaryHeading.textContent = "Endless Legend!";
      this.summarySub.textContent = `Cleared ${achievedWave} waves and stacked ${summary.drinksStacked} drinks before 3 misses!`;
    } else if (summary.drinksStacked >= 2) {
      this.summaryHeading.textContent = "Super Drink Stack!";
      this.summarySub.textContent = `${summary.drinksStacked} drinks served across ${achievedWave} cleared waves \u2014 coins banked!`;
    } else if (achievedWave >= 1) {
      this.summaryHeading.textContent = "Sweet Endless Run!";
      this.summarySub.textContent = `Cleared ${achievedWave} wave${achievedWave === 1 ? "" : "s"} with ${summary.piecesCaught} pieces splashed in!`;
    } else {
      this.summaryHeading.textContent = "3 Misses Reached!";
      this.summarySub.textContent = "Ease into the green sweet spot to keep your streak alive!";
    }
    this.summaryDailyBonus.classList.remove("daily-badge", "fail-badge");
    this.summaryDailyBonus.classList.add("endless-badge", "visible");
    if (isNewBestWave && achievedWave > 0) {
      this.summaryDailyBonus.innerHTML = `<span>\u2605</span><span>New Best Wave! Wave ${this.progress.endless.bestWave}</span>`;
    } else {
      this.summaryDailyBonus.innerHTML = `<span>\u221E</span><span>Best Wave: ${this.progress.endless.bestWave} \xB7 3 Misses Limit</span>`;
    }
    this.summaryBonus.classList.remove("visible");
    if (summary.goldenCaught > 0) {
      const plural = summary.goldenCaught === 1 ? "Golden Piece" : `${summary.goldenCaught} Golden Pieces`;
      this.summaryGoldenBonus.innerHTML = `<span>\u2605</span><span>${plural} Caught! +${summary.goldenCaught * 10} Bonus Coins</span>`;
      this.summaryGoldenBonus.classList.add("visible");
    } else {
      this.summaryGoldenBonus.classList.remove("visible");
    }
    this.statCaught.textContent = `${achievedWave}`;
    this.statCaughtLabel.textContent = "Waves Cleared";
    this.statTwists.textContent = `${summary.drinksStacked}`;
    this.statTwistsLabel.textContent = "Drinks Stacked";
    this.statMissed.textContent = `${this.progress.endless.bestWave}`;
    this.statMissedLabel.textContent = "Best Wave";
    this.statScoreLabel.textContent = "Caught";
    this.statScore.textContent = `${summary.piecesCaught}`;
    this.summaryNewBest.classList.toggle("visible", isNewBestWave && achievedWave > 0);
    this.statCoinsLabel.textContent = "Coins Earned";
    this.statCoinsEarned.textContent = `+${summary.coinsEarned}`;
    this.applySummaryReplayButton(summary.hasReplay, summary.replayLabel);
    this.btnNextLevel.style.display = "";
    this.btnNextLevel.classList.add("next-level-ready");
    this.btnNextLevel.textContent = "Play Again";
    this.btnPlayAgain.textContent = "Back to Menu";
    const parts = [
      `Balance: ${this.progress.coins} Coins`,
      `Best Drinks: ${this.progress.endless.bestDrinksStacked}`,
      `Runs: ${this.progress.endless.totalRuns}`
    ];
    this.summaryBest.textContent = parts.join("  \u2022  ");
    this.renderTitleBest();
    this.renderTitleEndlessButton();
    this.setScreen("gameover");
  }
  recordEndlessBestMidRun(wavesCleared, drinksStacked, coinsEarned) {
    let changed = false;
    if (wavesCleared > this.progress.endless.bestWave) {
      this.progress.endless.bestWave = wavesCleared;
      changed = true;
    }
    if (drinksStacked > this.progress.endless.bestDrinksStacked) {
      this.progress.endless.bestDrinksStacked = drinksStacked;
      changed = true;
    }
    if (coinsEarned > this.progress.endless.bestCoinsRun) {
      this.progress.endless.bestCoinsRun = coinsEarned;
      changed = true;
    }
    if (changed) {
      this.writeLocalEndlessMirror(this.progress.endless);
      this.renderTitleEndlessButton();
      saveState(STORAGE_KEY, this.progress).catch(() => void 0);
    }
  }
  renderTitlePerfectGlassButton() {
    const pg = this.progress.perfectGlass ?? DEFAULT_PERFECT_GLASS_PROGRESS;
    if (pg.perfectCount > 0) {
      this.titlePerfectMeta.textContent = `\u2605 ${pg.perfectCount} Perfect`;
    } else if (pg.bestAccuracyPct > 0) {
      this.titlePerfectMeta.textContent = `Best ${pg.bestAccuracyPct}%`;
    } else {
      this.titlePerfectMeta.textContent = "Precision";
    }
  }
  renderTitleEndlessButton() {
    if (this.progress.endless.bestWave > 0) {
      this.titleEndlessBest.textContent = `Best: W${this.progress.endless.bestWave}`;
    } else {
      this.titleEndlessBest.textContent = "3 Misses";
    }
  }
  renderTitleDailyButton() {
    const daily = getDailyChallenge();
    const completedToday = this.isDailyCompletedToday(daily.dateKey);
    this.titleDailyLabel.textContent = `${daily.constraint.name} (${daily.displayDate})`;
    if (completedToday) {
      const streakTxt = this.progress.daily.streak > 1 ? ` \xB7 ${this.progress.daily.streak}d Streak` : "";
      this.titleDailyReward.textContent = `\u2713 Done${streakTxt}`;
      this.titleDailyReward.classList.add("claimed");
    } else {
      this.titleDailyReward.textContent = `+${daily.bonusCoins} Coins`;
      this.titleDailyReward.classList.remove("claimed");
    }
  }
  renderTitleBest() {
    const { earned, max } = this.getTotalStars();
    const glassName = getGlassShape(this.progress.selectedGlassId).name;
    const drinkName = getDrinkTheme(this.progress.selectedDrinkId).name;
    this.titleLevelsMeta.textContent = `\u2605 ${earned}/${max}`;
    this.titlePlaySub.textContent = `Lv ${this.currentLevel.index} \xB7 ${this.currentLevel.name}`;
    if (earned > 0 || this.progress.coins > 0) {
      this.titleBest.textContent = `\u2605 ${earned}/${max}  \u2022  ${this.progress.coins} Coins  \u2022  ${drinkName} in ${glassName}`;
    } else {
      this.titleBest.textContent = `Serving ${drinkName} in ${glassName}`;
    }
  }
  renderLevelSelectList() {
    const { earned, max } = this.getTotalStars();
    const streakNote = this.progress.daily.streak > 0 ? `  \u2022  ${this.progress.daily.streak}-Day Streak` : "";
    this.levelsTotalStars.innerHTML = `<span class="star-icon">\u2605</span> ${earned} / ${max} Stars  \u2022  ${this.progress.coins} Coins${streakNote}`;
    this.levelsList.innerHTML = "";
    const endlessCard = document.createElement("button");
    endlessCard.type = "button";
    endlessCard.className = `endless-featured-card${this.endlessActive ? " active" : ""}`;
    endlessCard.dataset.endlessCard = "true";
    const bestWaveBadge = this.progress.endless.bestWave > 0 ? `<span class="endless-mode-chip">Best: Wave ${this.progress.endless.bestWave}</span>` : `<span class="endless-mode-chip">3 Misses Max</span>`;
    const bestDrinksChip = this.progress.endless.bestDrinksStacked > 0 ? `<span class="daily-streak-chip">${this.progress.endless.bestDrinksStacked} Drinks Best</span>` : "";
    endlessCard.innerHTML = `
      <div class="level-card-left">
        <span class="endless-swatch">\u221E</span>
        <div class="level-meta">
          <div class="level-title-row">
            <span class="level-name">Endless Mode</span>
            ${bestWaveBadge}
            ${bestDrinksChip}
          </div>
          <div class="level-desc">Trays get trickier every wave while drinks stack with coin rewards until 3 misses.</div>
        </div>
      </div>
      <div class="level-card-right">
        <span class="endless-title-best">Play \u221E</span>
        <div class="level-best-mini">Scaling Coins</div>
      </div>
    `;
    endlessCard.addEventListener("click", () => {
      this.closeLevelSelect();
      this.callbacks.onStartEndless();
    });
    this.levelsList.appendChild(endlessCard);
    const pgProg = this.progress.perfectGlass ?? DEFAULT_PERFECT_GLASS_PROGRESS;
    const pgCard = document.createElement("button");
    pgCard.type = "button";
    pgCard.className = `endless-featured-card${this.perfectGlassActive ? " active" : ""}`;
    pgCard.dataset.perfectGlassCard = "true";
    const pgBestBadge = pgProg.perfectCount > 0 ? `<span class="endless-mode-chip">\u2605 ${pgProg.perfectCount} Perfect</span>` : `<span class="endless-mode-chip">3-Star Precision</span>`;
    pgCard.innerHTML = `
      <div class="level-card-left">
        <span class="endless-swatch">\u{1F3AF}</span>
        <div class="level-meta">
          <div class="level-title-row">
            <span class="level-name">Perfect Glass Challenge</span>
            ${pgBestBadge}
          </div>
          <div class="level-desc">Fill the glass right to the glowing target line with zero spills and zero fizz overflow!</div>
        </div>
      </div>
      <div class="level-card-right">
        <span class="endless-title-best">Play \u{1F3AF}</span>
        <div class="level-best-mini">Best: ${pgProg.bestAccuracyPct}%</div>
      </div>
    `;
    pgCard.addEventListener("click", () => {
      this.closeLevelSelect();
      this.callbacks.onStartPerfectGlass();
    });
    this.levelsList.appendChild(pgCard);
    const daily = getDailyChallenge();
    const completedToday = this.isDailyCompletedToday(daily.dateKey);
    const isDailyActive = this.activeDaily !== null;
    const dailyDrinkName = getDrinkTheme(daily.drinkId).name;
    const dailyGlassName = getGlassShape(daily.glassId).name;
    const dailyCard = document.createElement("button");
    dailyCard.type = "button";
    dailyCard.className = `daily-featured-card${isDailyActive ? " active" : ""}`;
    dailyCard.dataset.dailyCard = "true";
    const streakChip = this.progress.daily.streak > 0 ? `<span class="daily-streak-chip">${this.progress.daily.streak}-Day Streak</span>` : "";
    const rewardChip = completedToday ? `<span class="daily-title-reward claimed">\u2713 Claimed Today</span>` : `<span class="daily-title-reward">+${daily.bonusCoins} Coins</span>`;
    dailyCard.innerHTML = `
      <div class="level-card-left">
        <span class="daily-swatch">\u2605</span>
        <div class="level-meta">
          <div class="level-title-row">
            <span class="level-name">Daily Challenge \xB7 ${daily.displayDate}</span>
            <span class="daily-constraint-chip">${daily.constraint.name}</span>
            ${streakChip}
          </div>
          <div class="level-desc">${daily.constraint.description} (${dailyDrinkName} in ${dailyGlassName})</div>
        </div>
      </div>
      <div class="level-card-right">
        ${rewardChip}
        <div class="level-best-mini">${daily.level.subtitle}</div>
      </div>
    `;
    dailyCard.addEventListener("click", () => {
      this.closeLevelSelect();
      this.callbacks.onStartDaily();
    });
    this.levelsList.appendChild(dailyCard);
    const shapeChipMap = {
      round: "Round Tray",
      hexagon: "Hex Tray",
      heart: "Heart Tray",
      flower: "Blossom Tray"
    };
    for (const chapter of CHAPTERS) {
      const chapterUnlocked = isChapterUnlocked(chapter, earned);
      const chapterLevels = LEVELS.filter(
        (lvl) => lvl.index >= chapter.startLevel && lvl.index <= chapter.endLevel
      );
      let chapterStarsEarned = 0;
      for (const lvl of chapterLevels) {
        chapterStarsEarned += Math.max(
          this.progress.levelStars[lvl.id] ?? 0,
          this.progress.levels[lvl.id]?.bestStars ?? 0
        );
      }
      const chapterStarsMax = chapterLevels.length * 3;
      if (chapter.requiredStars > 0) {
        const gateEl = document.createElement("div");
        gateEl.className = `star-gate-banner${chapterUnlocked ? " unlocked" : ""}`;
        gateEl.dataset.starGateChapter = String(chapter.index);
        if (chapterUnlocked) {
          gateEl.innerHTML = `
            <div class="star-gate-top">
              <span class="star-gate-title">\u2713 Chapter ${chapter.index} Star Gate Open</span>
              <span class="star-gate-count">\u2605 ${earned} / ${chapter.requiredStars}</span>
            </div>
          `;
        } else {
          const pct = Math.max(0, Math.min(100, earned / chapter.requiredStars * 100));
          const needed = chapter.requiredStars - earned;
          gateEl.innerHTML = `
            <div class="star-gate-top">
              <span class="star-gate-title">\u{1F512} Star Gate \u2014 Chapter ${chapter.index}: ${chapter.name}</span>
              <span class="star-gate-count">\u2605 ${earned} / ${chapter.requiredStars}</span>
            </div>
            <div class="star-gate-bar-track">
              <div class="star-gate-bar-fill" style="width:${pct.toFixed(1)}%;"></div>
            </div>
            <div class="star-gate-hint">Earn ${needed} more \u2605 in earlier levels to unlock Levels ${chapter.startLevel}\u2013${chapter.endLevel}.</div>
          `;
        }
        this.levelsList.appendChild(gateEl);
      }
      const headerEl = document.createElement("div");
      headerEl.className = `chapter-header-card${chapterUnlocked ? "" : " locked"}`;
      headerEl.innerHTML = `
        <div class="chapter-header-left">
          <span class="chapter-title">${chapterUnlocked ? "" : "\u{1F512} "}Chapter ${chapter.index}: ${chapter.name}</span>
          <span class="chapter-sub">Levels ${chapter.startLevel}\u2013${chapter.endLevel} \xB7 ${chapter.subtitle}</span>
        </div>
        <span class="chapter-stars-pill">\u2605 ${chapterStarsEarned} / ${chapterStarsMax}</span>
      `;
      this.levelsList.appendChild(headerEl);
      for (const lvl of chapterLevels) {
        const idx = lvl.index - 1;
        const rec = this.getLevelRecord(lvl.id);
        const savedStars = Math.max(rec.bestStars, this.progress.levelStars[lvl.id] ?? 0);
        const playability = checkLevelPlayability(
          lvl.index,
          this.progress.highestUnlockedLevel,
          earned
        );
        const isLocked = !playability.playable;
        const isCurrent = !isLocked && !isDailyActive && !this.endlessActive && !this.perfectGlassActive && lvl.id === this.currentLevel.id;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `level-card${isCurrent ? " active" : ""}${isLocked ? " locked" : ""}`;
        btn.dataset.levelIndex = String(idx);
        btn.dataset.locked = String(isLocked);
        if (isLocked) {
          btn.setAttribute("aria-disabled", "true");
        }
        let starsHtml = "";
        for (let s = 1; s <= 3; s++) {
          starsHtml += `<span class="${s <= savedStars ? "on" : "off"}">\u2605</span>`;
        }
        const bestText = isLocked ? playability.reason === "star_gate" ? `Need ${playability.chapter.requiredStars} \u2605` : `Clear Lv ${lvl.index - 1}` : rec.bestScore > 0 ? `Best ${rec.bestScore}` : `Par ${lvl.parTwists} \xB7 ${lvl.subtitle}`;
        const oneTwistHtml = !isLocked && rec.perfectOneTwist ? `<span class="one-twist-chip">1-Twist!</span>` : "";
        const goldenCount = lvl.ice.goldenIndices?.length ?? 0;
        const goldenChipHtml = !isLocked && goldenCount > 0 ? `<span class="one-twist-chip">\u2605 ${goldenCount > 1 ? `${goldenCount} Gold` : "Gold"}</span>` : "";
        const shapeChipLabel = lvl.tray.shape ? shapeChipMap[lvl.tray.shape] : void 0;
        const shapeChipHtml = !isLocked && shapeChipLabel ? `<span class="tray-shape-chip">${shapeChipLabel}</span>` : "";
        const lockChipHtml = isLocked ? playability.reason === "star_gate" ? `<span class="level-lock-chip">\u{1F512} ${earned}/${playability.chapter.requiredStars} \u2605</span>` : `<span class="level-lock-chip seq">\u{1F512} Complete Lv ${lvl.index - 1}</span>` : "";
        btn.innerHTML = `
          <div class="level-card-left">
            <span class="level-swatch" style="background:${lvl.tray.color};">${isLocked ? "\u{1F512}" : lvl.index}</span>
            <div class="level-meta">
              <div class="level-title-row">
                <span class="level-name">${lvl.name}</span>
                <span class="diff-badge ${lvl.difficulty}">${lvl.difficulty}</span>
                ${lockChipHtml}
                ${shapeChipHtml}
                ${goldenChipHtml}
                ${oneTwistHtml}
              </div>
              <div class="level-desc">${lvl.description}</div>
            </div>
          </div>
          <div class="level-card-right">
            <div class="level-stars" aria-label="${savedStars} of 3 stars">${starsHtml}</div>
            <div class="level-best-mini">${bestText}</div>
          </div>
        `;
        btn.addEventListener("click", () => {
          if (isLocked) {
            this.callbacks.onUiClick();
            if (playability.reason === "star_gate") {
              this.showToast(
                `Star Gate locked! Earn ${playability.starsNeeded} more \u2605 in earlier levels to open Chapter ${playability.chapter.index}.`,
                2600
              );
            } else {
              this.showToast(
                `Complete Level ${lvl.index - 1} with at least 1 \u2605 to unlock Level ${lvl.index}.`,
                2300
              );
            }
            return;
          }
          this.closeLevelSelect();
          this.callbacks.onSelectLevel(idx);
        });
        this.levelsList.appendChild(btn);
      }
    }
  }
  renderShop() {
    this.syncCoinsUI();
    this.shopTabGlasses.classList.toggle("active", this.shopTab === "glasses");
    this.shopTabDrinks.classList.toggle("active", this.shopTab === "drinks");
    this.shopTabGlasses.setAttribute("aria-selected", String(this.shopTab === "glasses"));
    this.shopTabDrinks.setAttribute("aria-selected", String(this.shopTab === "drinks"));
    this.shopGrid.innerHTML = "";
    if (this.shopTab === "glasses") {
      for (const item of GLASS_SHAPES) {
        const unlocked = this.progress.unlockedGlasses.includes(item.id);
        const equipped = this.progress.selectedGlassId === item.id;
        const canAfford = this.progress.coins >= item.cost;
        const card = document.createElement("div");
        card.className = `shop-item-card${equipped ? " equipped" : ""}`;
        card.innerHTML = `
          <div>
            <div class="shop-item-top">
              <div class="shop-swatch">
                <svg viewBox="0 0 24 24" aria-hidden="true">${item.iconSvg}</svg>
              </div>
              <div class="shop-item-info">
                <div class="shop-item-name">${item.name}</div>
                <span class="shop-item-perk">${item.perk}</span>
              </div>
            </div>
            <div class="shop-item-desc" style="margin-top:8px;">${item.description}</div>
          </div>
        `;
        const btn = document.createElement("button");
        btn.type = "button";
        if (equipped) {
          btn.className = "shop-action-btn equipped";
          btn.textContent = "\u2713 Equipped";
          btn.disabled = true;
        } else if (unlocked) {
          btn.className = "shop-action-btn equip";
          btn.textContent = "Equip Glass";
          btn.addEventListener("click", () => {
            this.progress.selectedGlassId = item.id;
            saveState(STORAGE_KEY, this.progress).catch(() => void 0);
            this.callbacks.onUiClick();
            this.callbacks.onSelectGlass(item.id);
            this.renderTitleBest();
            this.renderShop();
          });
        } else {
          btn.className = "shop-action-btn buy";
          btn.disabled = !canAfford;
          btn.innerHTML = `<span class="coin-dot" style="width:17px;height:17px;font-size:10px;">C</span> Unlock \xB7 ${item.cost}`;
          btn.addEventListener("click", () => {
            if (this.progress.coins < item.cost) return;
            this.progress.coins -= item.cost;
            this.progress.unlockedGlasses.push(item.id);
            this.progress.selectedGlassId = item.id;
            saveState(STORAGE_KEY, this.progress).catch(() => void 0);
            this.callbacks.onShopPurchase();
            this.callbacks.onSelectGlass(item.id);
            this.renderTitleBest();
            this.renderShop();
          });
        }
        card.appendChild(btn);
        this.shopGrid.appendChild(card);
      }
    } else {
      for (const drink of DRINK_THEMES) {
        const unlocked = this.progress.unlockedDrinks.includes(drink.id);
        const equipped = this.progress.selectedDrinkId === drink.id;
        const canAfford = this.progress.coins >= drink.cost;
        const card = document.createElement("div");
        card.className = `shop-item-card${equipped ? " equipped" : ""}`;
        card.innerHTML = `
          <div>
            <div class="shop-item-top">
              <div class="shop-swatch" style="background:${drink.swatchGradient};border-color:rgba(60,47,40,0.18);"></div>
              <div class="shop-item-info">
                <div class="shop-item-name">${drink.name}</div>
                <span class="shop-item-perk">${drink.fizziness >= 0.7 ? "Fizzy Soda" : "Creamy Chill"}</span>
              </div>
            </div>
            <div class="shop-item-desc" style="margin-top:8px;">${drink.tagline}</div>
          </div>
        `;
        const btn = document.createElement("button");
        btn.type = "button";
        if (equipped) {
          btn.className = "shop-action-btn equipped";
          btn.textContent = "\u2713 Equipped";
          btn.disabled = true;
        } else if (unlocked) {
          btn.className = "shop-action-btn equip";
          btn.textContent = "Pour Drink";
          btn.addEventListener("click", () => {
            this.progress.selectedDrinkId = drink.id;
            saveState(STORAGE_KEY, this.progress).catch(() => void 0);
            this.callbacks.onUiClick();
            this.callbacks.onSelectDrink(drink.id);
            this.renderTitleBest();
            this.renderShop();
          });
        } else {
          btn.className = "shop-action-btn buy";
          btn.disabled = !canAfford;
          btn.innerHTML = `<span class="coin-dot" style="width:17px;height:17px;font-size:10px;">C</span> Unlock \xB7 ${drink.cost}`;
          btn.addEventListener("click", () => {
            if (this.progress.coins < drink.cost) return;
            this.progress.coins -= drink.cost;
            this.progress.unlockedDrinks.push(drink.id);
            this.progress.selectedDrinkId = drink.id;
            saveState(STORAGE_KEY, this.progress).catch(() => void 0);
            this.callbacks.onShopPurchase();
            this.callbacks.onSelectDrink(drink.id);
            this.renderTitleBest();
            this.renderShop();
          });
        }
        card.appendChild(btn);
        this.shopGrid.appendChild(card);
      }
    }
  }
};

// src/shaderWarmup.ts
import * as THREE12 from "three";
async function warmupShaders({
  renderer,
  scene,
  camera,
  composer,
  deferredObjects = [],
  textures = []
}) {
  const savedState = [];
  const liveVisibleLights = /* @__PURE__ */ new Set();
  scene.traverseVisible((obj) => {
    if (obj instanceof THREE12.Light) liveVisibleLights.add(obj);
  });
  const stagingGroup = new THREE12.Group();
  stagingGroup.name = "_ShaderWarmupStaging";
  for (const obj of deferredObjects) {
    if (!obj.parent) stagingGroup.add(obj);
  }
  if (stagingGroup.children.length > 0) scene.add(stagingGroup);
  const prevTarget = renderer.getRenderTarget();
  const usesOffscreenPass = composer !== void 0 && composer.passes.filter((pass) => pass.enabled).length > 1;
  try {
    scene.traverse((obj) => {
      if (obj instanceof THREE12.Light) {
        if (obj.visible && !liveVisibleLights.has(obj)) {
          savedState.push({
            obj,
            visible: obj.visible,
            frustumCulled: obj.frustumCulled
          });
          obj.visible = false;
        }
        return;
      }
      if (obj instanceof THREE12.Camera) return;
      if (!obj.visible || obj.frustumCulled) {
        savedState.push({
          obj,
          visible: obj.visible,
          frustumCulled: obj.frustumCulled
        });
        obj.visible = true;
        obj.frustumCulled = false;
      }
    });
    for (const tex of textures) renderer.initTexture(tex);
    if (usesOffscreenPass && composer) {
      renderer.setRenderTarget(composer.readBuffer);
    }
    await renderer.compileAsync(scene, camera);
    if (usesOffscreenPass) renderer.setRenderTarget(prevTarget);
    if (composer) composer.render();
    else renderer.render(scene, camera);
    await new Promise((resolve) => requestAnimationFrame(() => resolve()));
  } finally {
    if (usesOffscreenPass) renderer.setRenderTarget(prevTarget);
    for (const entry of savedState) {
      entry.obj.visible = entry.visible;
      entry.obj.frustumCulled = entry.frustumCulled;
    }
    if (stagingGroup.parent) {
      for (const child of [...stagingGroup.children]) stagingGroup.remove(child);
      scene.remove(stagingGroup);
    }
  }
}

// src/endlessMode.ts
var ENDLESS_MAX_MISSES = 3;
var WAVES_PER_DRINK = 2;
var ARCHETYPES = [
  {
    name: "Classic Ice",
    pieceName: "ice cubes",
    shape: "cube",
    cavityShape: "square",
    size: [0.36, 0.32, 0.36],
    cavityHalfW: 0.215,
    cavityHalfD: 0.215,
    cavityDepth: 0.28,
    restitution: 0.26,
    friction: 0.16,
    tableLinearDamping: 1.15,
    tableAngularDamping: 1.2,
    launchSpread: 0.98,
    angularBias: 1,
    tint: "#dff5ff",
    trayColor: "#76b5a9",
    stressColor: "#56978b",
    sheenColor: "#d9f5ef",
    attenuationColor: "#3f786d",
    garnish: "citrus_wedge",
    minWave: 1
  },
  {
    name: "Crystal Spheres",
    pieceName: "round cubes",
    shape: "sphere",
    cavityShape: "round",
    size: [0.36, 0.36, 0.36],
    cavityHalfW: 0.215,
    cavityHalfD: 0.215,
    cavityDepth: 0.28,
    restitution: 0.31,
    friction: 0.14,
    tableLinearDamping: 1.08,
    tableAngularDamping: 1.12,
    launchSpread: 1.02,
    angularBias: 1.15,
    tint: "#e2f7ff",
    trayColor: "#7b9ec9",
    stressColor: "#5b7ea8",
    sheenColor: "#dcecff",
    attenuationColor: "#436085",
    garnish: "cherry",
    minWave: 1
  },
  {
    name: "Zesty Citrus",
    pieceName: "citrus slices",
    shape: "citrus",
    cavityShape: "citrus",
    size: [0.38, 0.16, 0.38],
    cavityHalfW: 0.215,
    cavityHalfD: 0.215,
    cavityDepth: 0.23,
    restitution: 0.29,
    friction: 0.18,
    tableLinearDamping: 1.15,
    tableAngularDamping: 1.18,
    launchSpread: 1.04,
    angularBias: 1.25,
    density: 0.92,
    tint: "#ffe052",
    palette: ["#ffe052", "#ff9b42", "#9be34d"],
    trayColor: "#e0a958",
    stressColor: "#c28836",
    sheenColor: "#fff2d1",
    attenuationColor: "#96631c",
    garnish: "citrus_wedge",
    minWave: 2
  },
  {
    name: "Berry Fruit Cubes",
    pieceName: "fruit cubes",
    shape: "fruit_cube",
    cavityShape: "square",
    size: [0.36, 0.31, 0.36],
    cavityHalfW: 0.215,
    cavityHalfD: 0.215,
    cavityDepth: 0.27,
    restitution: 0.27,
    friction: 0.18,
    tableLinearDamping: 1.18,
    tableAngularDamping: 1.22,
    launchSpread: 1.01,
    angularBias: 1.08,
    density: 1.02,
    tint: "#ff7b9c",
    palette: ["#ff6b8b", "#ffb347", "#9c72e8", "#6fd68f"],
    trayColor: "#d9897c",
    stressColor: "#bd685b",
    sheenColor: "#ffe3dd",
    attenuationColor: "#8f473c",
    garnish: "cherry",
    minWave: 2
  },
  {
    name: "Chilled Ice Sticks",
    pieceName: "ice sticks",
    shape: "stick",
    cavityShape: "stick",
    size: [0.22, 0.24, 0.56],
    cavityHalfW: 0.15,
    cavityHalfD: 0.31,
    cavityDepth: 0.26,
    restitution: 0.28,
    friction: 0.16,
    tableLinearDamping: 1.16,
    tableAngularDamping: 1.2,
    launchSpread: 1.04,
    angularBias: 1.22,
    tint: "#d9f6ff",
    trayColor: "#6aa9c4",
    stressColor: "#4c8ba6",
    sheenColor: "#d9f2fc",
    attenuationColor: "#36687d",
    garnish: "citrus_wedge",
    minWave: 3
  },
  {
    name: "Mini Popsicles",
    pieceName: "popsicles",
    shape: "popsicle",
    cavityShape: "popsicle",
    size: [0.25, 0.22, 0.54],
    cavityHalfW: 0.165,
    cavityHalfD: 0.31,
    cavityDepth: 0.26,
    restitution: 0.26,
    friction: 0.18,
    tableLinearDamping: 1.2,
    tableAngularDamping: 1.24,
    launchSpread: 1.05,
    angularBias: 1.25,
    density: 1,
    tint: "#ff8aa3",
    palette: ["#ff7096", "#ffb347", "#7dd87d", "#70c8ff"],
    trayColor: "#d67892",
    stressColor: "#b55671",
    sheenColor: "#ffdce6",
    attenuationColor: "#85394f",
    garnish: "umbrella",
    minWave: 3
  },
  {
    name: "Sparkling Diamonds",
    pieceName: "diamond gems",
    shape: "diamond",
    cavityShape: "diamond",
    size: [0.37, 0.33, 0.37],
    cavityHalfW: 0.215,
    cavityHalfD: 0.215,
    cavityDepth: 0.28,
    restitution: 0.29,
    friction: 0.14,
    tableLinearDamping: 1.12,
    tableAngularDamping: 1.18,
    launchSpread: 1.05,
    angularBias: 1.28,
    tint: "#d9f4ff",
    palette: ["#c7f0ff", "#e8dcff", "#ccf7f0"],
    trayColor: "#5b8ec4",
    stressColor: "#3f6da3",
    sheenColor: "#d4ecff",
    attenuationColor: "#2f5380",
    garnish: "citrus_wedge",
    minWave: 3
  },
  {
    name: "Rose Berry Hearts",
    pieceName: "heart cubes",
    shape: "heart",
    cavityShape: "heart",
    size: [0.38, 0.25, 0.38],
    cavityHalfW: 0.21,
    cavityHalfD: 0.21,
    cavityDepth: 0.27,
    restitution: 0.27,
    friction: 0.18,
    tableLinearDamping: 1.2,
    tableAngularDamping: 1.25,
    launchSpread: 1.05,
    angularBias: 1.18,
    density: 1.04,
    tint: "#ff7096",
    palette: ["#ff5c8a", "#ff8fab", "#e04f7b"],
    trayColor: "#cf6f8d",
    stressColor: "#b3496b",
    sheenColor: "#ffd9e5",
    attenuationColor: "#873853",
    garnish: "cherry",
    minWave: 4
  },
  {
    name: "Half Lime Slices",
    pieceName: "lime slices",
    shape: "half_lime",
    cavityShape: "half_lime",
    size: [0.38, 0.15, 0.36],
    cavityHalfW: 0.21,
    cavityHalfD: 0.2,
    cavityDepth: 0.22,
    restitution: 0.31,
    friction: 0.17,
    tableLinearDamping: 1.12,
    tableAngularDamping: 1.16,
    launchSpread: 1.06,
    angularBias: 1.32,
    density: 0.9,
    tint: "#99e854",
    palette: ["#99e854", "#b5f268", "#7cd943"],
    trayColor: "#5fa874",
    stressColor: "#408a56",
    sheenColor: "#d5f7de",
    attenuationColor: "#2c6b3f",
    garnish: "citrus_wedge",
    minWave: 4
  },
  {
    name: "Plump Strawberries",
    pieceName: "strawberries",
    shape: "strawberry",
    cavityShape: "strawberry",
    size: [0.35, 0.3, 0.4],
    cavityHalfW: 0.2,
    cavityHalfD: 0.22,
    cavityDepth: 0.27,
    restitution: 0.27,
    friction: 0.19,
    tableLinearDamping: 1.18,
    tableAngularDamping: 1.22,
    launchSpread: 1.04,
    angularBias: 1.22,
    density: 1.02,
    tint: "#eb3b5a",
    palette: ["#eb3b5a", "#fc5c65", "#d6304c"],
    trayColor: "#d46c72",
    stressColor: "#b54c53",
    sheenColor: "#ffd9dc",
    attenuationColor: "#873238",
    garnish: "cherry",
    minWave: 4
  },
  {
    name: "Watermelon Wedges",
    pieceName: "watermelon wedges",
    shape: "watermelon",
    cavityShape: "watermelon",
    size: [0.38, 0.16, 0.4],
    cavityHalfW: 0.21,
    cavityHalfD: 0.215,
    cavityDepth: 0.24,
    restitution: 0.29,
    friction: 0.18,
    tableLinearDamping: 1.16,
    tableAngularDamping: 1.2,
    launchSpread: 1.06,
    angularBias: 1.28,
    density: 0.96,
    tint: "#ff5268",
    palette: ["#ff5268", "#ff6b7d", "#eb3d56"],
    trayColor: "#66a87f",
    stressColor: "#488a62",
    sheenColor: "#d6f5e2",
    attenuationColor: "#316947",
    garnish: "umbrella",
    minWave: 5
  },
  {
    name: "Starfruit Slices",
    pieceName: "starfruit slices",
    shape: "starfruit",
    cavityShape: "starfruit",
    size: [0.39, 0.15, 0.39],
    cavityHalfW: 0.215,
    cavityHalfD: 0.215,
    cavityDepth: 0.23,
    restitution: 0.31,
    friction: 0.17,
    tableLinearDamping: 1.12,
    tableAngularDamping: 1.16,
    launchSpread: 1.08,
    angularBias: 1.36,
    density: 0.91,
    tint: "#e8e04d",
    palette: ["#e8e04d", "#f5ec69", "#d6cf3a"],
    trayColor: "#c9b355",
    stressColor: "#ab9435",
    sheenColor: "#faf2c8",
    attenuationColor: "#7d6b1f",
    garnish: "umbrella",
    minWave: 5
  },
  {
    name: "Citrus & Berry Mix",
    pieceName: "citrus & berries",
    shape: "citrus_berry",
    cavityShape: "round",
    size: [0.36, 0.24, 0.36],
    cavityHalfW: 0.205,
    cavityHalfD: 0.205,
    cavityDepth: 0.25,
    restitution: 0.29,
    friction: 0.18,
    tableLinearDamping: 1.15,
    tableAngularDamping: 1.2,
    launchSpread: 1.06,
    angularBias: 1.25,
    density: 0.96,
    tint: "#ff6b81",
    palette: ["#99e854", "#eb3b5a", "#ffd23f", "#fc5c65"],
    trayColor: "#d6896b",
    stressColor: "#b8684a",
    sheenColor: "#ffe4d6",
    attenuationColor: "#87462e",
    garnish: "citrus_wedge",
    minWave: 6
  },
  {
    name: "Tropical Slice Party",
    pieceName: "tropical slices",
    shape: "tropical_slice",
    cavityShape: "starfruit",
    size: [0.37, 0.16, 0.37],
    cavityHalfW: 0.205,
    cavityHalfD: 0.205,
    cavityDepth: 0.23,
    restitution: 0.3,
    friction: 0.17,
    tableLinearDamping: 1.14,
    tableAngularDamping: 1.18,
    launchSpread: 1.07,
    angularBias: 1.32,
    density: 0.94,
    tint: "#ff6b7d",
    palette: ["#ff5268", "#e8e04d", "#99e854"],
    trayColor: "#5fa89c",
    stressColor: "#3f8a7d",
    sheenColor: "#cff5ee",
    attenuationColor: "#316e63",
    garnish: "umbrella",
    minWave: 6
  },
  {
    name: "Royal Mixology",
    pieceName: "royal treats",
    shape: "royal_mix",
    cavityShape: "hexagon",
    size: [0.36, 0.25, 0.36],
    cavityHalfW: 0.2,
    cavityHalfD: 0.2,
    cavityDepth: 0.26,
    restitution: 0.29,
    friction: 0.17,
    tableLinearDamping: 1.15,
    tableAngularDamping: 1.18,
    launchSpread: 1.07,
    angularBias: 1.26,
    density: 1,
    tint: "#d9c7ff",
    palette: ["#78d5ff", "#ff6b94", "#ffd042", "#f2a93b"],
    trayColor: "#8f74ba",
    stressColor: "#704fa6",
    sheenColor: "#e8dcff",
    attenuationColor: "#543c7a",
    garnish: "cherry",
    minWave: 7
  },
  {
    name: "Summer Feast Mix",
    pieceName: "summer treats",
    shape: "summer_mix",
    cavityShape: "round",
    size: [0.36, 0.22, 0.36],
    cavityHalfW: 0.2,
    cavityHalfD: 0.2,
    cavityDepth: 0.25,
    restitution: 0.3,
    friction: 0.17,
    tableLinearDamping: 1.14,
    tableAngularDamping: 1.18,
    launchSpread: 1.08,
    angularBias: 1.3,
    density: 0.96,
    tint: "#ff8a65",
    palette: ["#99e854", "#eb3b5a", "#ff5268", "#e8e04d"],
    trayColor: "#e08963",
    stressColor: "#c26942",
    sheenColor: "#ffe3d4",
    attenuationColor: "#8f4729",
    garnish: "umbrella",
    minWave: 8
  },
  ...EXTRA_IDS.map((id, i) => {
    const e = EXTRA[id];
    return {
      name: e.name,
      pieceName: e.piece,
      shape: id,
      cavityShape: "round",
      size: [0.38, 0.38 * e.thick, 0.38],
      cavityHalfW: 0.21,
      cavityHalfD: 0.21,
      cavityDepth: 0.27,
      restitution: 0.28,
      friction: 0.16,
      tableLinearDamping: 1.15,
      tableAngularDamping: 1.2,
      launchSpread: 1.05,
      angularBias: 1.2,
      tint: e.colors[0],
      palette: e.colors,
      trayColor: e.tray,
      stressColor: shade(e.tray, -0.28),
      sheenColor: shade(e.tray, 0.7),
      attenuationColor: shade(e.tray, -0.45),
      garnish: "umbrella",
      minWave: 2 + i % 6
    };
  })
];
function computeWaveClearCoins(wave) {
  return 15 + Math.min(85, wave * 5);
}
function computeDrinkServedCoins(drinksStacked) {
  return 25 + Math.min(75, drinksStacked * 5);
}
function computeComboBonusCoins(comboCount) {
  if (comboCount >= 5) return 15;
  if (comboCount === 4) return 10;
  if (comboCount === 3) return 5;
  return 0;
}
function generateEndlessWave(wave, runSeed, startDrinkIndex = 0) {
  const safeWave = Math.max(1, Math.floor(wave));
  const rng = mulberry32((runSeed ^ safeWave * 2654435761) >>> 0);
  const drinkNumber = Math.floor((safeWave - 1) / WAVES_PER_DRINK) + 1;
  const waveInDrink = (safeWave - 1) % WAVES_PER_DRINK + 1;
  const drinkTheme = DRINK_THEMES[(startDrinkIndex + drinkNumber - 1) % DRINK_THEMES.length];
  const eligible = ARCHETYPES.filter((a) => a.minWave <= safeWave);
  let archetype;
  if (safeWave === 1) {
    archetype = ARCHETYPES[0];
  } else if (safeWave === 2) {
    archetype = eligible[1 + Math.floor(rng() * Math.min(3, eligible.length - 1))];
  } else {
    const recentPool = eligible.filter((a) => a.minWave >= Math.min(5, Math.floor(safeWave / 2)));
    const pool = recentPool.length >= 3 && rng() < 0.72 ? recentPool : eligible;
    archetype = pool[Math.floor(rng() * pool.length)];
  }
  let trayShape = "rectangle";
  let layout = "grid";
  let cols;
  let rows;
  let count;
  let cavHalfW;
  let cavHalfD;
  let spacingX;
  let spacingZ;
  let halfW;
  let halfD;
  let denseScale = 1;
  const isLong = archetype.shape === "stick" || archetype.shape === "popsicle";
  const useShapedTray = safeWave >= 2 && !isLong && rng() < (safeWave === 2 ? 0.65 : 0.55);
  if (useShapedTray) {
    if (archetype.shape === "heart" || archetype.shape === "strawberry") {
      trayShape = "heart";
      layout = "heart";
      cols = 6;
      rows = 1;
      count = 6;
      halfW = 1.34;
      halfD = 1.26;
      spacingX = 0;
      spacingZ = 0;
      cavHalfW = 0.205;
      cavHalfD = 0.205;
    } else if (archetype.shape === "diamond" || archetype.shape === "royal_mix") {
      trayShape = "hexagon";
      layout = "honeycomb";
      cols = 7;
      rows = 1;
      count = 7;
      halfW = 1.32;
      halfD = 1.22;
      spacingX = 0.62;
      spacingZ = 0;
      cavHalfW = 0.21;
      cavHalfD = 0.21;
    } else if (archetype.shape === "starfruit" || archetype.shape === "tropical_slice" || archetype.shape === "summer_mix") {
      trayShape = "flower";
      layout = "radial";
      cols = 7;
      rows = 1;
      count = 7;
      halfW = 1.34;
      halfD = 1.28;
      spacingX = 0.66;
      spacingZ = 0;
      cavHalfW = 0.21;
      cavHalfD = 0.21;
    } else {
      const shapes = ["round", "hexagon", "flower"];
      trayShape = shapes[Math.floor(rng() * shapes.length)];
      layout = trayShape === "hexagon" ? "honeycomb" : "radial";
      cols = 7;
      rows = 1;
      count = 7;
      halfW = trayShape === "round" ? 1.24 : 1.32;
      halfD = trayShape === "round" ? 1.18 : 1.24;
      spacingX = trayShape === "flower" ? 0.66 : 0.63;
      spacingZ = 0;
      cavHalfW = 0.21;
      cavHalfD = 0.21;
    }
  } else {
    if (safeWave === 1) {
      cols = 3;
      rows = 2;
    } else if (safeWave === 2) {
      cols = 3;
      rows = 3;
    } else if (safeWave <= 4) {
      if (isLong) {
        cols = 4;
        rows = 2;
      } else {
        cols = rng() < 0.5 ? 3 : 4;
        rows = cols === 4 ? 2 : 3;
      }
    } else if (safeWave <= 7) {
      cols = 4;
      rows = isLong ? 2 : 3;
    } else if (safeWave <= 10) {
      cols = 4;
      rows = isLong ? 3 : rng() < 0.65 ? 3 : 4;
    } else {
      cols = 4;
      rows = isLong ? 3 : rng() < 0.45 ? 3 : 4;
    }
    count = cols * rows;
    if (safeWave >= 3 && !isLong && rows <= 3) {
      const r = rng();
      if (safeWave >= 6 && r < 0.28) layout = "chevron";
      else if (safeWave >= 5 && r < 0.54) layout = "diagonal";
      else if (r < 0.78) layout = "staggered";
    }
    denseScale = rows >= 4 ? 0.84 : cols >= 4 && rows >= 3 ? 0.91 : 1;
    cavHalfW = Number((archetype.cavityHalfW * denseScale).toFixed(3));
    cavHalfD = Number((archetype.cavityHalfD * denseScale).toFixed(3));
    spacingX = Number(
      (isLong ? Math.max(0.44, cavHalfW * 2 + 0.14) : Math.max(0.48, cavHalfW * 2 + 0.13)).toFixed(3)
    );
    spacingZ = Number(
      (isLong ? Math.max(0.7, cavHalfD * 2 + 0.12) : Math.max(0.48, cavHalfD * 2 + 0.13)).toFixed(3)
    );
    const staggerPadX = layout === "staggered" ? spacingX * 0.24 : 0;
    const diagPadZ = layout === "diagonal" || layout === "chevron" ? 0.16 : 0;
    halfW = Number(((cols - 1) * spacingX * 0.5 + cavHalfW + staggerPadX + 0.4).toFixed(3));
    halfD = Number(((rows - 1) * spacingZ * 0.5 + cavHalfD + diagPadZ + 0.24).toFixed(3));
  }
  const tier = Math.min(14, safeWave - 1);
  const stiffness = Number((1 + tier * 0.032).toFixed(2));
  const releaseThresholdBase = Number((0.46 + tier * 6e-3).toFixed(3));
  const sweetMin = Number((0.45 + tier * 5e-3).toFixed(3));
  const sweetMax = Number((0.86 - tier * 65e-4).toFixed(3));
  const enableMotion = safeWave >= 6 && (safeWave >= 9 || rng() < 0.55);
  const motionType = safeWave >= 10 && rng() < 0.4 ? "orbit" : "swayX";
  const motionAmp = Number(Math.min(0.36, 0.2 + (safeWave - 6) * 0.022).toFixed(2));
  const motionSpeed = Number(Math.min(1.18, 0.72 + (safeWave - 6) * 0.055).toFixed(2));
  const topOuterR = Number(Math.max(0.97, 1.03 - Math.max(0, safeWave - 3) * 5e-3).toFixed(3));
  const bottomOuterR = Number((topOuterR - 0.24).toFixed(3));
  const difficulty = safeWave <= 2 ? "Easy" : safeWave <= 5 ? "Medium" : safeWave <= 8 ? "Tricky" : "Master";
  const scaledSize = [
    Number((archetype.size[0] * denseScale).toFixed(3)),
    Number((archetype.size[1] * denseScale).toFixed(3)),
    Number((archetype.size[2] * denseScale).toFixed(3))
  ];
  const shapeLabel = trayShape === "round" ? "Round" : trayShape === "hexagon" ? "Hex" : trayShape === "heart" ? "Heart" : trayShape === "flower" ? "Blossom" : `${cols}\xD7${rows}`;
  const level = {
    id: `endless-wave-${safeWave}`,
    index: safeWave,
    name: archetype.name,
    subtitle: `Wave ${safeWave} \xB7 ${shapeLabel} ${archetype.pieceName}`,
    difficulty,
    description: `Stack ${archetype.pieceName} into your ${drinkTheme.name} \u2014 don't miss 3!`,
    parTwists: count >= 12 ? 3 : 2,
    garnish: archetype.garnish,
    tray: {
      cols,
      rows,
      shape: trayShape,
      layout,
      halfW,
      halfD,
      spacingX,
      spacingZ,
      cavityHalfW: cavHalfW,
      cavityHalfD: cavHalfD,
      cavityDepth: archetype.cavityDepth,
      cavityShape: archetype.cavityShape,
      stiffness,
      releaseThresholdBase,
      sweetMin,
      sweetMax,
      color: archetype.trayColor,
      stressColor: archetype.stressColor,
      sheenColor: archetype.sheenColor,
      attenuationColor: archetype.attenuationColor
    },
    ice: {
      shape: archetype.shape,
      count,
      pieceName: archetype.pieceName,
      size: scaledSize,
      restitution: archetype.restitution,
      friction: archetype.friction,
      tableLinearDamping: archetype.tableLinearDamping,
      tableAngularDamping: archetype.tableAngularDamping,
      launchSpread: Number((archetype.launchSpread + Math.min(0.12, tier * 8e-3)).toFixed(3)),
      angularBias: archetype.angularBias,
      density: archetype.density,
      tint: archetype.tint,
      palette: archetype.palette ? [...archetype.palette] : void 0
    },
    glass: {
      offsetX: 0,
      offsetZ: 0.78,
      height: 1.68,
      bottomOuterR,
      topOuterR,
      wallThickness: 0.08,
      color: drinkTheme.glassTint,
      attenuationColor: drinkTheme.glassAttenuation,
      rimColor: drinkTheme.rimColor,
      motion: enableMotion ? {
        type: motionType,
        amplitude: motionAmp,
        speed: motionSpeed
      } : void 0
    }
  };
  return {
    wave: safeWave,
    drinkNumber,
    waveInDrink,
    drinkId: drinkTheme.id,
    level
  };
}

// src/perfectGlassMode.ts
var PERFECT_GLASS_STAGES = [
  {
    index: 1,
    id: "pg-measured-tumbler",
    name: "Measured Tumbler",
    subtitle: "Target 65% \xB7 Classic Ice",
    description: "Pop just enough cubes to kiss the glowing target line \u2014 zero spills, zero overflow!",
    glassId: "tumbler",
    drinkId: "fizzy_cola",
    targetFillRatio: 0.65,
    fillPerPiece: 0.11,
    bonusCoins: 45,
    level: {
      id: "pg-measured-tumbler",
      index: 1,
      name: "Measured Tumbler",
      subtitle: "Perfect Glass \xB7 Target 65%",
      difficulty: "Easy",
      description: "Stop right at the target line without spilling or overflowing!",
      parTwists: 3,
      garnish: "citrus_wedge",
      tray: {
        cols: 3,
        rows: 3,
        shape: "rectangle",
        layout: "grid",
        halfW: 1.24,
        halfD: 0.98,
        spacingX: 0.56,
        spacingZ: 0.56,
        cavityHalfW: 0.215,
        cavityHalfD: 0.215,
        cavityDepth: 0.28,
        cavityShape: "square",
        stiffness: 1,
        releaseThresholdBase: 0.45,
        sweetMin: 0.44,
        sweetMax: 0.85,
        color: "#6bb8a8",
        stressColor: "#4c9687",
        sheenColor: "#d9f5ef",
        attenuationColor: "#367065"
      },
      ice: {
        shape: "cube",
        count: 9,
        pieceName: "ice cubes",
        size: [0.36, 0.32, 0.36],
        restitution: 0.25,
        friction: 0.16,
        tableLinearDamping: 1.15,
        tableAngularDamping: 1.2,
        launchSpread: 0.94,
        angularBias: 0.95,
        tint: "#dff5ff"
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.72,
        bottomOuterR: 0.78,
        topOuterR: 1.02,
        wallThickness: 0.08,
        color: "#d8f1f5",
        attenuationColor: "#b7e3eb",
        rimColor: "#f5fcff"
      }
    }
  },
  {
    index: 2,
    id: "pg-citrus-highball",
    name: "Citrus Highball",
    subtitle: "Target 72% \xB7 Zesty Slices",
    description: "Pace your pops to keep fizz calm while hitting the 72% target line.",
    glassId: "highball",
    drinkId: "citrus_pop",
    targetFillRatio: 0.72,
    fillPerPiece: 0.12,
    bonusCoins: 55,
    level: {
      id: "pg-citrus-highball",
      index: 2,
      name: "Citrus Highball",
      subtitle: "Perfect Glass \xB7 Target 72%",
      difficulty: "Medium",
      description: "Precision pour into a tall highball \u2014 control the fizz!",
      parTwists: 3,
      garnish: "citrus_wedge",
      tray: {
        cols: 3,
        rows: 3,
        shape: "rectangle",
        layout: "staggered",
        halfW: 1.32,
        halfD: 0.98,
        spacingX: 0.56,
        spacingZ: 0.56,
        cavityHalfW: 0.215,
        cavityHalfD: 0.215,
        cavityDepth: 0.23,
        cavityShape: "citrus",
        stiffness: 1.08,
        releaseThresholdBase: 0.48,
        sweetMin: 0.46,
        sweetMax: 0.83,
        color: "#e0a958",
        stressColor: "#c28836",
        sheenColor: "#fff2d1",
        attenuationColor: "#96631c"
      },
      ice: {
        shape: "citrus",
        count: 9,
        pieceName: "citrus slices",
        size: [0.38, 0.16, 0.38],
        restitution: 0.28,
        friction: 0.18,
        tableLinearDamping: 1.15,
        tableAngularDamping: 1.18,
        launchSpread: 0.98,
        angularBias: 1.15,
        density: 0.92,
        tint: "#ffe052",
        palette: ["#ffe052", "#ff9b42", "#9be34d"]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.72,
        bottomOuterR: 0.76,
        topOuterR: 1,
        wallThickness: 0.08,
        color: "#ffe0eb",
        attenuationColor: "#ffc2d7",
        rimColor: "#fff5f8"
      }
    }
  },
  {
    index: 3,
    id: "pg-berry-goblet",
    name: "Berry Goblet",
    subtitle: "Target 58% \xB7 Plump Berries",
    description: "A lower target line \u2014 resist popping too many from the heart mould!",
    glassId: "goblet",
    drinkId: "berry_blast",
    targetFillRatio: 0.58,
    fillPerPiece: 0.145,
    bonusCoins: 65,
    level: {
      id: "pg-berry-goblet",
      index: 3,
      name: "Berry Goblet",
      subtitle: "Perfect Glass \xB7 Target 58%",
      difficulty: "Medium",
      description: "Land 4 berries cleanly in the stemmed goblet without spilling.",
      parTwists: 2,
      garnish: "cherry",
      tray: {
        cols: 6,
        rows: 1,
        shape: "heart",
        layout: "heart",
        halfW: 1.34,
        halfD: 1.26,
        spacingX: 0,
        spacingZ: 0,
        cavityHalfW: 0.205,
        cavityHalfD: 0.205,
        cavityDepth: 0.27,
        cavityShape: "strawberry",
        stiffness: 1.14,
        releaseThresholdBase: 0.49,
        sweetMin: 0.47,
        sweetMax: 0.82,
        color: "#d46c72",
        stressColor: "#b54c53",
        sheenColor: "#ffd9dc",
        attenuationColor: "#873238"
      },
      ice: {
        shape: "strawberry",
        count: 6,
        pieceName: "strawberries",
        size: [0.35, 0.3, 0.4],
        restitution: 0.27,
        friction: 0.19,
        tableLinearDamping: 1.18,
        tableAngularDamping: 1.22,
        launchSpread: 1,
        angularBias: 1.18,
        density: 1.02,
        tint: "#eb3b5a",
        palette: ["#eb3b5a", "#fc5c65", "#d6304c"]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.72,
        bottomOuterR: 0.78,
        topOuterR: 1.02,
        wallThickness: 0.08,
        color: "#ebd9ff",
        attenuationColor: "#d4b5ff",
        rimColor: "#f8f2ff"
      }
    }
  },
  {
    index: 4,
    id: "pg-tropical-mason",
    name: "Tropical Mason",
    subtitle: "Target 80% \xB7 Starfruit Mix",
    description: "Fill high to 80% in the mason jar while keeping fizzy bubbles under control!",
    glassId: "mason",
    drinkId: "tropical_punch",
    targetFillRatio: 0.8,
    fillPerPiece: 0.1,
    bonusCoins: 75,
    level: {
      id: "pg-tropical-mason",
      index: 4,
      name: "Tropical Mason",
      subtitle: "Perfect Glass \xB7 Target 80%",
      difficulty: "Tricky",
      description: "High-fill precision test \u2014 let the fizz settle between twists!",
      parTwists: 4,
      garnish: "umbrella",
      tray: {
        cols: 4,
        rows: 3,
        shape: "rectangle",
        layout: "grid",
        halfW: 1.48,
        halfD: 0.96,
        spacingX: 0.52,
        spacingZ: 0.52,
        cavityHalfW: 0.195,
        cavityHalfD: 0.195,
        cavityDepth: 0.23,
        cavityShape: "starfruit",
        stiffness: 1.22,
        releaseThresholdBase: 0.5,
        sweetMin: 0.48,
        sweetMax: 0.8,
        color: "#5fa89c",
        stressColor: "#3f8a7d",
        sheenColor: "#cff5ee",
        attenuationColor: "#316e63"
      },
      ice: {
        shape: "tropical_slice",
        count: 12,
        pieceName: "tropical slices",
        size: [0.35, 0.15, 0.35],
        restitution: 0.29,
        friction: 0.17,
        tableLinearDamping: 1.14,
        tableAngularDamping: 1.18,
        launchSpread: 1.02,
        angularBias: 1.25,
        density: 0.94,
        tint: "#ff6b7d",
        palette: ["#ff5268", "#e8e04d", "#99e854"]
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.72,
        bottomOuterR: 0.78,
        topOuterR: 1,
        wallThickness: 0.08,
        color: "#d9f7ee",
        attenuationColor: "#b3ebd9",
        rimColor: "#f2fffb"
      }
    }
  }
];
function getPerfectGlassStage(zeroBasedIndex) {
  const safe = (Math.floor(zeroBasedIndex) % PERFECT_GLASS_STAGES.length + PERFECT_GLASS_STAGES.length) % PERFECT_GLASS_STAGES.length;
  return PERFECT_GLASS_STAGES[safe];
}
function evaluatePerfectGlass(stage, caught, missed, overflows) {
  const targetPct = Math.round(stage.targetFillRatio * 100);
  const actualFillRatio = Math.min(1.15, caught * stage.fillPerPiece);
  const actualPct = Math.round(actualFillRatio * 100);
  const errorPct = Math.abs(actualPct - targetPct);
  const accuracyPct = Math.max(0, Math.min(100, 100 - errorPct * 2));
  let stars = 0;
  if (caught > 0) {
    if (errorPct <= 6 && missed === 0 && overflows === 0) {
      stars = 3;
    } else if (errorPct <= 13 && missed <= 1 && overflows === 0) {
      stars = 2;
    } else if (errorPct <= 22 && overflows <= 1) {
      stars = 1;
    }
  }
  const isPerfect = stars === 3;
  const score = Math.max(
    0,
    Math.round(accuracyPct * 12 + stars * 250 - missed * 120 - overflows * 180)
  );
  const coinsEarned = stars === 3 ? stage.bonusCoins : stars === 2 ? Math.round(stage.bonusCoins * 0.6) : stars === 1 ? Math.round(stage.bonusCoins * 0.3) : 5;
  return {
    targetPct,
    actualPct,
    errorPct,
    accuracyPct,
    stars,
    isPerfect,
    score,
    coinsEarned
  };
}

// src/backdrop.ts
import * as THREE13 from "three";
var THEMES = [
  { wall: "#ffd9a0", glow: "#fff3cf", accents: ["#ff8a5c", "#5cc4b0", "#ffc93c", "#f26d7d"], table: "#ffffff", map: ["#ffd27a", "#ff9f6b"], motif: "shelf" },
  { wall: "#ffb7a8", glow: "#ffe9d6", accents: ["#e4572e", "#7bc67b", "#ffd166", "#b56bd6"], table: "#fff1e6", map: ["#ff9f8f", "#f2668b"], motif: "shelf" },
  { wall: "#8fd3c4", glow: "#e9fff4", accents: ["#ff9f43", "#3aa6b9", "#ffe066", "#ee6c7b"], table: "#ffffff", map: ["#6fd0bb", "#2f9fa8"], motif: "shelf" },
  { wall: "#b9a4ee", glow: "#fbe9ff", accents: ["#ff7eb6", "#64b5f6", "#ffd54f", "#81c995"], table: "#fff0ea", map: ["#b193f2", "#7a5fd6"], motif: "shelf" },
  { wall: "#7fd6f7", glow: "#fff6c9", accents: ["#ffd23f", "#ff8c42", "#3bb273", "#ffffff"], table: "#fff3d6", map: ["#5fcbf2", "#ffd36b"], motif: "beach" },
  { wall: "#bfe89a", glow: "#fffbe0", accents: ["#e63e6d", "#7b4fb5", "#ff9ec4", "#4f9d3a"], table: "#ffeedd", map: ["#a5dc7a", "#e6709d"], motif: "garden" },
  { wall: "#a9d8ff", glow: "#ffffff", accents: ["#5a8ee6", "#ffffff", "#8fb8ff", "#d5ecff"], table: "#f2ecee", map: ["#8cc8ff", "#5b83e0"], motif: "peaks" },
  { wall: "#5b3f9e", glow: "#ff8fd0", accents: ["#ff4fa3", "#37e0d8", "#ffd84d", "#9b6bff"], table: "#e6cfe0", map: ["#7a4fd0", "#e0489a"], motif: "neon" },
  { wall: "#8c3b4f", glow: "#ffd98a", accents: ["#ffcf56", "#d9566b", "#7c4fc4", "#ffe9b8"], table: "#f2d6c8", map: ["#b8475f", "#6b3fa0"], motif: "shelf" }
];
var themeFor = (chapterIndex) => THEMES[(chapterIndex - 1) % THEMES.length];
function rand(seed) {
  let s = seed;
  return () => ((s = s * 16807 % 2147483647) - 1) / 2147483646;
}
function paint(t, seed) {
  const W2 = 128;
  const H = 64;
  const c = document.createElement("canvas");
  c.width = W2;
  c.height = H;
  const x = c.getContext("2d");
  const r = rand(seed * 977 + 13);
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, t.wall);
  g.addColorStop(1, t.glow);
  x.fillStyle = g;
  x.fillRect(0, 0, W2, H);
  const dot = (px, py, rad, col, a = 1) => {
    x.globalAlpha = a;
    x.fillStyle = col;
    x.beginPath();
    x.arc(px, py, rad, 0, 7);
    x.fill();
    x.globalAlpha = 1;
  };
  const pick = () => t.accents[Math.floor(r() * t.accents.length)];
  if (t.motif === "shelf") {
    for (const [wx, ww] of [[8, 26], [94, 26]]) {
      x.fillStyle = t.glow;
      x.fillRect(wx, 6, ww, 40);
      x.fillStyle = "#ffffff";
      x.globalAlpha = 0.75;
      x.fillRect(wx + 2, 8, ww / 2 - 3, 36);
      x.fillRect(wx + ww / 2 + 1, 8, ww / 2 - 3, 36);
      x.globalAlpha = 1;
    }
    for (const sy of [24, 44]) {
      x.fillStyle = "#8a5a3a";
      x.fillRect(40, sy, 48, 2);
      for (let px = 42; px < 84; ) {
        const w = 3 + r() * 3;
        const h = 6 + r() * 8;
        x.fillStyle = pick();
        x.fillRect(px, sy - h, w, h);
        x.fillRect(px + w * 0.3, sy - h - 3, w * 0.4, 3);
        px += w + 1.5 + r() * 2;
      }
    }
    for (const px of [38, 64, 90]) {
      dot(px, 6, 6, "#fff6d8", 0.45);
      dot(px, 6, 3, "#ffffff", 0.95);
    }
  } else if (t.motif === "beach") {
    dot(98, 16, 14, "#fff7cf", 0.6);
    dot(98, 16, 8, "#ffffff", 0.95);
    x.fillStyle = "#38b6d8";
    x.fillRect(0, 38, W2, 14);
    x.fillStyle = "#ffe6a8";
    x.fillRect(0, 50, W2, 14);
    for (const px of [16, 34, 112]) {
      x.fillStyle = "#9b6b3f";
      x.fillRect(px, 22, 3, 32);
      for (let i = 0; i < 6; i++) dot(px + Math.cos(i) * 8, 20 + Math.sin(i) * 4, 5, "#3bb273", 0.9);
    }
  } else if (t.motif === "garden") {
    for (let i = 0; i < 46; i++) dot(r() * W2, 26 + r() * 38, 4 + r() * 6, i % 3 ? "#6fbf52" : "#4f9d3a", 0.8);
    for (let i = 0; i < 40; i++) dot(r() * W2, 24 + r() * 36, 1.5 + r() * 2, pick());
  } else if (t.motif === "peaks") {
    for (const [px, h, col] of [[24, 40, "#7fa9e8"], [70, 50, "#94baf0"], [110, 38, "#7fa9e8"]]) {
      x.fillStyle = col;
      x.beginPath();
      x.moveTo(px - 34, 64);
      x.lineTo(px, 64 - h);
      x.lineTo(px + 34, 64);
      x.fill();
      x.fillStyle = "#ffffff";
      x.beginPath();
      x.moveTo(px - 11, 64 - h * 0.68);
      x.lineTo(px, 64 - h);
      x.lineTo(px + 11, 64 - h * 0.68);
      x.fill();
    }
    for (let i = 0; i < 30; i++) dot(r() * W2, r() * 50, 0.8 + r(), "#ffffff", 0.9);
  } else {
    for (let i = 0; i < 14; i++) {
      x.fillStyle = pick();
      x.globalAlpha = 0.85;
      if (i % 2) x.fillRect(r() * W2, 6 + r() * 40, 10 + r() * 12, 2);
      else x.fillRect(r() * W2, 6 + r() * 30, 2, 10 + r() * 12);
      x.globalAlpha = 1;
    }
    for (let i = 0; i < 18; i++) dot(r() * W2, r() * 50, 2 + r() * 5, pick(), 0.35);
  }
  for (let i = 0; i < 12; i++) dot(r() * W2, r() * 44, 3 + r() * 6, "#ffffff", 0.1);
  let cur = c;
  for (let s = 2; s <= 4; s *= 2) {
    const n = document.createElement("canvas");
    n.width = W2 * s;
    n.height = H * s;
    const nx = n.getContext("2d");
    nx.imageSmoothingEnabled = true;
    nx.imageSmoothingQuality = "high";
    [[0, 0], [2, 0], [0, 2], [2, 2]].forEach(([ox, oy], i) => {
      nx.globalAlpha = 1 / (i + 1);
      nx.drawImage(cur, ox - 2, oy - 2, n.width + 2, n.height + 2);
    });
    cur = n;
  }
  return cur;
}
var Backdrop = class {
  mesh;
  index = -1;
  constructor() {
    this.mesh = new THREE13.Mesh(
      new THREE13.PlaneGeometry(44, 11),
      new THREE13.MeshBasicMaterial({ fog: false, toneMapped: false })
    );
    this.mesh.position.set(0, 2.9, -9);
    this.mesh.renderOrder = -1;
  }
  setChapter(chapterIndex) {
    if (this.index === chapterIndex) return false;
    this.index = chapterIndex;
    const tex = new THREE13.CanvasTexture(paint(themeFor(chapterIndex), chapterIndex));
    tex.colorSpace = THREE13.SRGBColorSpace;
    tex.wrapS = THREE13.MirroredRepeatWrapping;
    tex.repeat.x = 3;
    tex.generateMipmaps = false;
    tex.minFilter = THREE13.LinearFilter;
    this.mesh.material.map?.dispose();
    this.mesh.material.map = tex;
    this.mesh.material.needsUpdate = true;
    return true;
  }
  setMood(golden, night) {
    this.mesh.material.color.setRGB(1, 1 - golden * 0.14, 1 - golden * 0.3).multiplyScalar(1 - night * 0.975);
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.map?.dispose();
    this.mesh.material.dispose();
  }
};

// src/meta/economy.ts
var TUNING = {
  maxLives: 5,
  lifeMinutes: 15,
  refillLivesCost: 100,
  extraTwists: 2,
  extraTwistsCost: 60,
  starsPerChest: 15,
  streakLength: 3,
  /** Coins for every third win in a row */
  streakCoins: 25,
  replayWinCoins: 8,
  wideGlassScale: 1.13,
  /** Paid instead when a reward contains a power the player hasn't met yet */
  lockedBoosterCoins: 40
};
var BOOSTERS = [
  {
    id: "wide",
    name: "Wide Glass",
    cost: 80,
    unlock: 10,
    blurb: "Makes the rim wider for this level",
    when: "Use it when pieces keep bouncing off the rim.",
    after: "See the bigger rim? It stays for the whole level."
  },
  {
    id: "steady",
    name: "Steady Hand",
    cost: 60,
    unlock: 18,
    blurb: "Stops you twisting past the green zone",
    when: "Use it when your ice flies everywhere.",
    after: "Twist as far as you like. The tray now stops in the green zone."
  },
  {
    id: "still",
    name: "Still Glass",
    cost: 60,
    unlock: 27,
    blurb: "Stops a moving glass for this level",
    when: "Use it when the glass drifts away from your ice.",
    after: "The glass has stopped. Take your time and aim."
  },
  {
    id: "magnet",
    name: "Ice Magnet",
    cost: 110,
    unlock: 40,
    blurb: "Pulls flying ice towards the glass",
    when: "Save it for the levels marked Hard.",
    after: "Now twist, and watch the ice curve towards the glass."
  }
];
var DAILY_GIFTS = [
  { coins: 30 },
  { wide: 1 },
  { coins: 50 },
  { steady: 1 },
  { coins: 80 },
  { magnet: 1 },
  { coins: 120, wide: 1, still: 1, magnet: 1 }
];
var QUEST_POOL = [
  [
    { stat: "catch", goal: 25, text: "Land 25 pieces in the glass", reward: { coins: 30 } },
    { stat: "catch", goal: 40, text: "Land 40 pieces in the glass", reward: { coins: 45 } }
  ],
  [
    { stat: "win", goal: 3, text: "Win 3 levels", reward: { wide: 1 } },
    { stat: "threeStar", goal: 2, text: "Get 3 stars on 2 levels", reward: { steady: 1 } }
  ],
  [
    { stat: "golden", goal: 3, text: "Catch 3 golden pieces", reward: { coins: 50 } },
    { stat: "combo", goal: 3, text: "Land 4 or more from one twist, 3 times", reward: { magnet: 1 } }
  ]
];
var KEY = "mpd_meta_v1";
var freshQuests = () => ({ catch: 0, win: 0, golden: 0, combo: 0, threeStar: 0 });
var DEFAULT = {
  v: 2,
  lives: TUNING.maxLives,
  lifeFrom: 0,
  boosters: { wide: 0, steady: 0, still: 0, magnet: 0 },
  gifted: [],
  streak: 0,
  chests: 0,
  chestsOut: [],
  giftDate: "",
  giftDay: 0,
  questDate: "",
  quests: freshQuests(),
  questsClaimed: [false, false, false]
};
var int = (v2, lo, hi, d) => typeof v2 === "number" && Number.isFinite(v2) ? Math.max(lo, Math.min(hi, Math.floor(v2))) : d;
var dayKey = (d = /* @__PURE__ */ new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
var Economy = class {
  constructor(addCoins) {
    this.addCoins = addCoins;
  }
  addCoins;
  s = structuredClone(DEFAULT);
  async load() {
    const raw = await loadState(KEY, null).catch(() => null) ?? {};
    const b = raw.boosters ?? {};
    const q = raw.quests ?? {};
    this.s = {
      ...structuredClone(DEFAULT),
      lives: int(raw.lives, 0, TUNING.maxLives, TUNING.maxLives),
      lifeFrom: int(raw.lifeFrom, 0, Number.MAX_SAFE_INTEGER, 0),
      boosters: { wide: int(b.wide, 0, 999, 0), steady: int(b.steady, 0, 999, 0), still: int(b.still, 0, 999, 0), magnet: int(b.magnet, 0, 999, 0) },
      // Saves from before the guided intros meet each power again, one level at a time
      gifted: raw.v === 2 ? BOOSTERS.map((x) => x.id).filter((id) => raw.gifted?.includes(id)) : [],
      streak: int(raw.streak, 0, 9999, 0),
      chests: int(raw.chests, 0, 999, 0),
      chestsOut: Array.isArray(raw.chestsOut) ? raw.chestsOut.filter((n) => Number.isInteger(n) && n > int(raw.chests, 0, 999, 0) && n < 999) : [],
      giftDate: typeof raw.giftDate === "string" ? raw.giftDate : "",
      giftDay: int(raw.giftDay, 0, 6, 0),
      questDate: typeof raw.questDate === "string" ? raw.questDate : "",
      quests: { ...freshQuests(), ...Object.fromEntries(Object.entries(q).map(([k, v2]) => [k, int(v2, 0, 9999, 0)])) },
      questsClaimed: [0, 1, 2].map((i) => raw.questsClaimed?.[i] === true)
    };
    this.lives();
    this.rollQuests();
  }
  save() {
    saveState(KEY, this.s).catch(() => void 0);
  }
  // ----- lives -----
  /** Current lives after adding any that refilled while away */
  lives() {
    const s = this.s;
    if (s.lives >= TUNING.maxLives) return s.lives;
    const step = TUNING.lifeMinutes * 6e4;
    const now = Date.now();
    if (s.lifeFrom > now) s.lifeFrom = now;
    const gained = Math.floor((now - s.lifeFrom) / step);
    if (gained > 0) {
      s.lives = Math.min(TUNING.maxLives, s.lives + gained);
      s.lifeFrom += gained * step;
      this.save();
    }
    return s.lives;
  }
  /** "12:34" until the next life, or "" when full */
  lifeTimer() {
    if (this.lives() >= TUNING.maxLives) return "";
    const left = Math.max(0, this.s.lifeFrom + TUNING.lifeMinutes * 6e4 - Date.now());
    const sec = Math.ceil(left / 1e3);
    return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
  }
  loseLife() {
    if (this.lives() >= TUNING.maxLives) this.s.lifeFrom = Date.now();
    this.s.lives = Math.max(0, this.s.lives - 1);
    this.s.streak = 0;
    this.save();
  }
  refillLives() {
    this.s.lives = TUNING.maxLives;
    this.save();
  }
  // ----- boosters -----
  count(id) {
    return this.s.boosters[id];
  }
  add(id, n) {
    this.s.boosters[id] = Math.max(0, this.s.boosters[id] + n);
    this.save();
  }
  /** Powers stay hidden until their guided intro has been played */
  unlocked(id) {
    return this.s.gifted.includes(id);
  }
  /** The power to introduce on this level, if any. Only ever one at a time. */
  nextIntro(level, glassMoves) {
    const b = BOOSTERS.find((x) => !this.unlocked(x.id));
    return b && level >= b.unlock && (b.id !== "still" || glassMoves) ? b : null;
  }
  /** Called when the free try is used: unlocks the power and leaves one to keep */
  finishIntro(id) {
    if (this.unlocked(id)) return;
    this.s.gifted.push(id);
    this.add(id, 1);
  }
  reset() {
    const { giftDate, giftDay } = this.s;
    this.s = { ...structuredClone(DEFAULT), giftDate, giftDay };
    this.rollQuests();
    this.save();
  }
  /** Swaps powers the player hasn't met yet for coins */
  fit(r) {
    const out = { ...r };
    for (const b of BOOSTERS) {
      if (!out[b.id] || this.unlocked(b.id)) continue;
      out.coins = (out.coins ?? 0) + out[b.id] * TUNING.lockedBoosterCoins;
      delete out[b.id];
    }
    return out;
  }
  grant(r) {
    if (r.coins) this.addCoins(r.coins);
    for (const b of BOOSTERS) if (r[b.id]) this.s.boosters[b.id] += r[b.id];
    if (r.lives) this.s.lives = TUNING.maxLives;
    this.save();
  }
  // ----- streak -----
  get streak() {
    return this.s.streak;
  }
  // ----- star chests -----
  chest(totalStars) {
    const from = this.s.chests * TUNING.starsPerChest;
    return {
      have: Math.max(0, Math.min(TUNING.starsPerChest, totalStars - from)),
      need: TUNING.starsPerChest,
      ready: totalStars - from >= TUNING.starsPerChest
    };
  }
  chestReward(n) {
    const id = BOOSTERS[n % BOOSTERS.length].id;
    return this.fit({ coins: 60 + Math.min(90, n * 10), [id]: n % 5 === 4 ? 2 : 1 });
  }
  /** Earned chests not claimed yet. s.chests is always the lowest of them; s.chestsOut holds any claimed ahead of it. */
  waitingChests(totalStars) {
    const out = [];
    for (let n = this.s.chests; n < Math.floor(totalStars / TUNING.starsPerChest); n++) if (!this.s.chestsOut.includes(n)) out.push(n);
    return out;
  }
  openChest(totalStars, n) {
    if (!this.waitingChests(totalStars).includes(n)) return null;
    const s = this.s;
    s.chestsOut.push(n);
    while (s.chestsOut.includes(s.chests)) s.chests++;
    s.chestsOut = s.chestsOut.filter((k) => k > s.chests);
    const r = this.chestReward(n);
    this.grant(r);
    return r;
  }
  // ----- daily gift -----
  giftReady() {
    return this.s.giftDate !== dayKey();
  }
  /** Position in the 7-day row. Missing a day never resets it. */
  get giftDay() {
    return this.s.giftDay;
  }
  claimGift() {
    if (!this.giftReady()) return null;
    const r = this.fit(DAILY_GIFTS[this.s.giftDay]);
    this.s.giftDate = dayKey();
    this.s.giftDay = (this.s.giftDay + 1) % DAILY_GIFTS.length;
    this.grant(r);
    return r;
  }
  // ----- quests -----
  rollQuests() {
    const today = dayKey();
    if (this.s.questDate === today) return;
    this.s.questDate = today;
    this.s.quests = freshQuests();
    this.s.questsClaimed = [false, false, false];
    this.save();
  }
  quests() {
    this.rollQuests();
    const day = Number(this.s.questDate.replace(/-/g, ""));
    return QUEST_POOL.map((pool, i) => {
      const q = pool[(day + i) % pool.length];
      const have = Math.min(q.goal, this.s.quests[q.stat]);
      return { ...q, reward: this.fit(q.reward), have, done: have >= q.goal, claimed: this.s.questsClaimed[i] };
    });
  }
  claimQuest(i) {
    const q = this.quests()[i];
    if (!q?.done || q.claimed) return null;
    this.s.questsClaimed[i] = true;
    this.grant(q.reward);
    return q.reward;
  }
  /** Returns bonus coins when the win completes a streak of three */
  recordRound(r) {
    this.rollQuests();
    const q = this.s.quests;
    q.catch += r.caught;
    q.golden += r.golden;
    if (r.combo >= 4) q.combo++;
    if (r.won) {
      q.win++;
      if (r.stars === 3) q.threeStar++;
      this.s.streak++;
    }
    this.save();
    const bonus = r.won && this.s.streak % TUNING.streakLength === 0 ? TUNING.streakCoins : 0;
    if (bonus) this.addCoins(bonus);
    return bonus;
  }
};

// src/meta/calibration.json
var calibration_default = { "1": { t: 3 }, "2": { t: 5 }, "3": { t: 3 }, "4": { t: 6 }, "5": { t: 6 }, "6": { t: 4 }, "7": { t: 6 }, "8": { t: 6 }, "9": { t: 8 }, "10": { t: 3 }, "11": { t: 6 }, "12": { t: 5 }, "13": { t: 5, m: 0 }, "14": { t: 3 }, "15": { t: 4 }, "16": { t: 6 }, "17": { t: 6 }, "18": { t: 4, m: 3 }, "19": { t: 8 }, "20": { t: 4 }, "21": { t: 8 }, "22": { t: 6 }, "23": { t: 9, m: 1 }, "24": { t: 3 }, "25": { t: 8 }, "26": { t: 10 }, "27": { t: 10 }, "28": { t: 6, m: 0 }, "29": { t: 5 }, "30": { t: 4 }, "31": { t: 10 }, "32": { t: 9 }, "33": { t: 6, m: 3 }, "34": { t: 4 }, "35": { t: 4 }, "36": { t: 9 }, "37": { t: 5 }, "38": { t: 5, m: 1 }, "39": { t: 10 }, "40": { t: 3 }, "41": { t: 6 }, "42": { t: 9 }, "43": { t: 9, m: 3 }, "44": { t: 4 }, "45": { t: 9 }, "46": { t: 10 }, "47": { t: 7 }, "48": { t: 5, m: 2 }, "49": { t: 12 }, "50": { t: 4 }, "51": { t: 5 }, "52": { t: 8 }, "53": { t: 5, m: 2 }, "54": { t: 3 }, "55": { t: 11 }, "56": { t: 4 }, "57": { t: 5 }, "58": { t: 5, m: 2 }, "59": { t: 11 }, "60": { t: 2 }, "61": { t: 7 }, "62": { t: 5 }, "63": { t: 8, m: 2 }, "64": { t: 3 }, "65": { t: 10 }, "66": { t: 5 }, "67": { t: 8 }, "68": { t: 6, m: 0 }, "69": { t: 5 }, "70": { t: 3 }, "71": { t: 5 }, "72": { t: 10 }, "73": { t: 9, m: 1 }, "74": { t: 4 }, "75": { t: 10 }, "76": { t: 10 }, "77": { t: 8 }, "78": { t: 10, m: 2 }, "79": { t: 8 }, "80": { t: 3 }, "81": { t: 9 }, "82": { t: 7 }, "83": { t: 5, m: 2 }, "84": { t: 4 }, "85": { t: 8 }, "86": { t: 4 }, "87": { t: 8 }, "88": { t: 5, m: 2 }, "89": { t: 8 }, "90": { t: 4 }, "91": { t: 5 }, "92": { t: 5 }, "93": { t: 5, m: 2 }, "94": { t: 4 }, "95": { t: 5 }, "96": { t: 6 }, "97": { t: 4 }, "98": { t: 9, m: 1 }, "99": { t: 8 }, "100": { t: 4 }, "101": { t: 5 }, "102": { t: 9 }, "103": { t: 5, m: 1 }, "104": { t: 2 }, "105": { t: 6 }, "106": { t: 5 }, "107": { t: 10 }, "108": { t: 9, m: 1 }, "109": { t: 11 }, "110": { t: 4 }, "111": { t: 10 }, "112": { t: 7 }, "113": { t: 11, m: 1 }, "114": { t: 3 }, "115": { t: 9 }, "116": { t: 9 }, "117": { t: 7 }, "118": { t: 4, m: 3 }, "119": { t: 10 }, "120": { t: 4 } };

// src/meta/goals.ts
function getGoal(level) {
  const n = level.index;
  const count = level.ice.count;
  const c = calibration_default[String(n)];
  const kind = goalKind(n);
  const target = c?.t ?? Math.ceil(count * 0.6);
  const twists = level.parTwists + 1;
  const maxMiss = c?.m ?? 0;
  const s = target === 1 ? "" : "s";
  const text = {
    catch: [`Land ${target} piece${s}`, "Hold the flex in the green zone, then let the ice go."],
    golden: [`Catch ${target} golden piece${s}`, "Only golden pieces count here."],
    combo: [`Land ${target} from one twist`, "One clean twist, everything at once."],
    tidy: [`Land ${target}, miss ${maxMiss} at most`, "Slow, small twists keep the table dry."]
  };
  return { kind, target, twists, maxMiss, title: text[kind][0], hint: text[kind][1] };
}
function goalProgress(g, f) {
  return Math.min(g.target, g.kind === "golden" ? f.golden : g.kind === "combo" ? f.combo : f.caught);
}
function goalBroken(g, f) {
  return g.kind === "tidy" && f.missed > g.maxMiss;
}
function goalMet(g, f) {
  return goalProgress(g, f) >= g.target && !goalBroken(g, f);
}

// src/meta/icons.ts
var svg = (b, v2 = "0 0 48 48") => `<svg viewBox="${v2}" aria-hidden="true">${b}</svg>`;
var STAR = "M24 4l6 12.6 13.8 1.8-10.1 9.6 2.5 13.7L24 35l-12.2 6.700 2.500-13.700L4.200 18.400 18 16.600z";
var star = (on) => `<svg viewBox="0 0 48 48" class="${on ? "on" : ""}" aria-hidden="true"><path d="${STAR}" fill="${on ? "#ffc93c" : "#ead5c4"}" stroke="${on ? "#d98a06" : "#d9bfab"}" stroke-width="3" stroke-linejoin="round"/>${on ? '<path d="M18 19l5-9" stroke="#fff" stroke-width="3.500" stroke-linecap="round" opacity=".8"/>' : ""}</svg>`;
var ICON = {
  heart: svg('<path d="M24 42C8 31 4 23 4 16.500A10.500 10.500 0 0 1 24 12a10.500 10.500 0 0 1 20 4.500C44 23 40 31 24 42z" fill="#f0447c" stroke="#c22460" stroke-width="3"/><path d="M11 16a5 5 0 0 1 5-5" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/>'),
  broken: svg('<path d="M24 42C8 31 4 23 4 16.500A10.500 10.500 0 0 1 24 12a10.500 10.500 0 0 1 20 4.500C44 23 40 31 24 42z" fill="#c9a9b8" stroke="#94707f" stroke-width="3"/><path d="M24 12l-5 9 8 5-5 9" stroke="#fff8ee" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>'),
  coin: svg('<circle cx="24" cy="24" r="19" fill="#ffc93c" stroke="#d98a06" stroke-width="3"/><circle cx="24" cy="24" r="12.500" fill="#ffe07a"/><path d="M19 17h10l-1.500 15h-7z" fill="#d98a06"/><path d="M12 17a14 14 0 0 1 6-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'),
  coins: svg('<ellipse cx="17" cy="37" rx="13" ry="6" fill="#d98a06"/><ellipse cx="17" cy="33" rx="13" ry="6" fill="#ffc93c"/><ellipse cx="17" cy="28" rx="13" ry="6" fill="#d98a06"/><ellipse cx="17" cy="24" rx="13" ry="6" fill="#ffe07a"/><circle cx="33" cy="22" r="12" fill="#ffc93c" stroke="#d98a06" stroke-width="3"/><path d="M29 17h8l-1 10h-6z" fill="#d98a06"/>'),
  wide: svg('<path d="M4 10h40l-7 32H11z" fill="#bfeefb" stroke="#1b8fb5" stroke-width="3" stroke-linejoin="round"/><path d="M8 24h32l-4.500 16h-23z" fill="#ff7aa5"/><path d="M14 17h20M14 17l4-4M14 17l4 4M34 17l-4-4M34 17l-4 4" stroke="#1b8fb5" stroke-width="3" stroke-linecap="round" fill="none"/>'),
  steady: svg('<rect x="4" y="15" width="40" height="20" rx="8" fill="#ffd27a" stroke="#d98a06" stroke-width="3"/><rect x="17" y="19" width="14" height="12" rx="4" fill="#45dccb" stroke="#0b8175" stroke-width="2.500"/><circle cx="24" cy="25" r="3.500" fill="#fff"/><path d="M10 9v-4M24 9v-5M38 9v-4" stroke="#0b8175" stroke-width="3" stroke-linecap="round"/>'),
  still: svg('<path d="M10 8h28l-4.500 30h-19z" fill="#bfeefb" stroke="#1b8fb5" stroke-width="3" stroke-linejoin="round"/><path d="M13 22h22l-2.500 14h-17z" fill="#ff7aa5"/><rect x="15" y="14" width="6.500" height="18" rx="2.500" fill="#fff" stroke="#0b8175" stroke-width="2.500"/><rect x="26.500" y="14" width="6.500" height="18" rx="2.500" fill="#fff" stroke="#0b8175" stroke-width="2.500"/><path d="M6 43h36" stroke="#0b8175" stroke-width="4" stroke-linecap="round"/>'),
  hand: svg('<path d="M18 30V9a4 4 0 0 1 8 0v13l11 3c3 1 4 3 3.500 6L38 44H20L9 31c-2-3 2-6 5-4z" fill="#fff" stroke="#4a2340" stroke-width="3" stroke-linejoin="round"/>'),
  magnet: svg('<path d="M8 6h11v18a5 5 0 0 0 10 0V6h11v18a16 16 0 0 1-32 0z" fill="#f0447c" stroke="#a31850" stroke-width="3" stroke-linejoin="round"/><path d="M8 6h11v8H8zM29 6h11v8H29z" fill="#fff" stroke="#a31850" stroke-width="3" stroke-linejoin="round"/>'),
  twist: svg('<path d="M9 28a15.500 15.500 0 0 1 27-12" fill="none" stroke="#17b3a3" stroke-width="6" stroke-linecap="round"/><path d="M39 7v12H27z" fill="#17b3a3"/><path d="M39 22a15.500 15.500 0 0 1-27 12" fill="none" stroke="#f0447c" stroke-width="6" stroke-linecap="round"/><path d="M9 42V30h12z" fill="#f0447c"/>'),
  gift: svg('<rect x="7" y="20" width="34" height="23" rx="4" fill="#f0447c" stroke="#a31850" stroke-width="3"/><rect x="4" y="13" width="40" height="10" rx="4" fill="#ff7aa5" stroke="#a31850" stroke-width="3"/><path d="M20 13h8v30h-8z" fill="#ffc93c"/><path d="M24 13c-4-9-14-9-13-3 .500 3 8 3 13 3 5 0 12.500 0 13-3 1-6-9-6-13 3z" fill="none" stroke="#d98a06" stroke-width="3.500"/>'),
  chest: svg('<path d="M5 21a13 13 0 0 1 13-12h12a13 13 0 0 1 13 12z" fill="#b4693a" stroke="#6e3a1a" stroke-width="3"/><rect x="5" y="21" width="38" height="20" rx="4" fill="#d18a4f" stroke="#6e3a1a" stroke-width="3"/><path d="M11 9.500v31M37 9.500v31" stroke="#ffc93c" stroke-width="4"/><rect x="18" y="17" width="12" height="13" rx="4" fill="#ffc93c" stroke="#6e3a1a" stroke-width="3"/>'),
  quest: svg('<rect x="8" y="7" width="32" height="37" rx="6" fill="#fff" stroke="#7c4fc4" stroke-width="3"/><rect x="16" y="3" width="16" height="9" rx="4" fill="#b193f2" stroke="#7c4fc4" stroke-width="3"/><path d="M14 21l3 3 5-6M14 33l3 3 5-6" stroke="#17b3a3" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M27 22h8M27 34h8" stroke="#d9c7ef" stroke-width="4" stroke-linecap="round"/>'),
  shop: svg('<path d="M8 20h32v22H8z" fill="#fff" stroke="#c22460" stroke-width="3"/><path d="M4 8h40l2 11a5 5 0 0 1-10 0 6 6 0 0 1-12 0 6 6 0 0 1-12 0 5 5 0 0 1-10 0z" fill="#ff7aa5" stroke="#c22460" stroke-width="3" stroke-linejoin="round"/><rect x="19" y="28" width="10" height="14" fill="#45dccb" stroke="#0b8175" stroke-width="2.500"/>'),
  modes: svg('<path d="M12 7h24v11a12 12 0 0 1-24 0z" fill="#ffc93c" stroke="#d98a06" stroke-width="3"/><path d="M12 11H5c0 8 3 11 9 11M36 11h7c0 8-3 11-9 11" fill="none" stroke="#d98a06" stroke-width="3"/><path d="M24 30v7M15 42h18" stroke="#d98a06" stroke-width="5" stroke-linecap="round"/>'),
  glass: svg('<path d="M9 7h30l-5 36H14z" fill="#d8f5ff" stroke="#1b8fb5" stroke-width="3" stroke-linejoin="round"/><path d="M12 20h24l-3.500 20h-17z" fill="#f0447c"/><rect x="17" y="15" width="10" height="10" rx="2.500" transform="rotate(14 22 20)" fill="#fff" opacity=".9"/><path d="M31 4l-4 16" stroke="#17b3a3" stroke-width="4" stroke-linecap="round"/>'),
  golden: svg('<rect x="9" y="9" width="30" height="30" rx="8" fill="#ffc93c" stroke="#d98a06" stroke-width="3"/><path d="M24 15l2.800 5.900 6.400.800-4.700 4.500 1.200 6.400L24 29.500l-5.700 3.100 1.200-6.400-4.700-4.500 6.400-.800z" fill="#fff"/>'),
  combo: svg('<rect x="4" y="22" width="17" height="17" rx="5" fill="#45dccb" stroke="#0b8175" stroke-width="3"/><rect x="27" y="22" width="17" height="17" rx="5" fill="#ff7aa5" stroke="#c22460" stroke-width="3"/><rect x="15.500" y="6" width="17" height="17" rx="5" fill="#ffe07a" stroke="#d98a06" stroke-width="3"/>'),
  tidy: svg('<path d="M4 38h40" stroke="#b4693a" stroke-width="6" stroke-linecap="round"/><path d="M12 9h24l-4 24H16z" fill="#d8f5ff" stroke="#1b8fb5" stroke-width="3"/><path d="M18 20l5 5 8-9" stroke="#17b3a3" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
  gear: svg('<path d="M20 4h8l1.500 6 5 2.500 5.500-2.500 4 7-4.500 4v6l4.500 4-4 7-5.500-2.500-5 2.500L28 44h-8l-1.500-6-5-2.500L8 38l-4-7 4.500-4v-6L4 17l4-7 5.500 2.500 5-2.500z" fill="#b193f2" stroke="#6a45b0" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="24" r="7" fill="#fff8ee" stroke="#6a45b0" stroke-width="3"/>'),
  sound: svg('<path d="M6 18h8L25 8v32L14 30H6z" fill="#45dccb" stroke="#0b8175" stroke-width="3" stroke-linejoin="round"/><path d="M31 17a10 10 0 0 1 0 14M36 11a18 18 0 0 1 0 26" fill="none" stroke="#f0447c" stroke-width="4" stroke-linecap="round"/>'),
  battery: svg('<rect x="4" y="13" width="35" height="22" rx="6" fill="#fff" stroke="#0b8175" stroke-width="3"/><path d="M43 20v8" stroke="#0b8175" stroke-width="4" stroke-linecap="round"/><rect x="9" y="18" width="25" height="12" rx="3" fill="#45dccb"/><path d="M24 14l-9 12h6l-2 9 10-13h-7z" fill="#ffc93c" stroke="#d98a06" stroke-width="2" stroke-linejoin="round"/>'),
  sun: svg('<path d="M24 4v5M24 39v5M4 24h5M39 24h5M10 10l3.500 3.500M34.500 34.500L38 38M10 38l3.500-3.500M34.500 13.500L38 10" stroke="#d98a06" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="24" r="10" fill="#ffc93c" stroke="#d98a06" stroke-width="3"/>'),
  sunset: svg('<path d="M24 7v5M7 16l4 3.500M41 16l-4 3.500" stroke="#d98a06" stroke-width="4" stroke-linecap="round"/><path d="M11 32a13 13 0 0 1 26 0z" fill="#ff8c42" stroke="#c2540f" stroke-width="3" stroke-linejoin="round"/><path d="M4 32h40M12 40h24" stroke="#f0447c" stroke-width="4" stroke-linecap="round"/>'),
  moon: svg('<path d="M40 29A18 18 0 1 1 20 7a14 14 0 0 0 20 22z" fill="#b193f2" stroke="#6a45b0" stroke-width="3" stroke-linejoin="round"/><path d="M35 7l1.500 4 4 1.500-4 1.500-1.500 4-1.500-4-4-1.500 4-1.500z" fill="#ffc93c"/>'),
  code: svg('<rect x="4" y="8" width="40" height="32" rx="9" fill="#3d0a4a"/><path d="M18 17l-7 7 7 7M30 17l7 7-7 7" fill="none" stroke="#ffc93c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M26.500 15l-5 18" stroke="#ff7aa5" stroke-width="3.500" stroke-linecap="round"/>'),
  lock: svg('<rect x="10" y="21" width="28" height="21" rx="6" fill="#a98aa0"/><path d="M16 21v-6a8 8 0 0 1 16 0v6" fill="none" stroke="#a98aa0" stroke-width="5"/>')
};

// src/meta/style.ts
var META_CSS = `
#mg{--ink:#4a2340;--pink:#f0447c;--pink2:#c22460;--gold:#ffc93c;--gold2:#d98a06;--teal:#17b3a3;--teal2:#0b8175;--cream:#fff8ee;--line:#f3dcc6;font-family:'Varela Round',system-ui,sans-serif;color:var(--ink);-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
#mg *{box-sizing:border-box}#mg [hidden]{display:none!important}
#mg h1,#mg h2,#mg .big{font-family:'Lilita One','Varela Round',sans-serif;font-weight:400;margin:0;line-height:1.05}
#mg button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;touch-action:manipulation}
#mg button:focus-visible{outline:3px solid #fff;outline-offset:2px}
#mg svg{display:block}
.mg-btn{font-family:'Lilita One','Varela Round',sans-serif!important;font-size:22px!important;color:#fff!important;border-radius:20px!important;min-height:58px;padding:0 24px!important;display:flex;align-items:center;justify-content:center;gap:10px;width:100%;background:linear-gradient(#ff7aa5,var(--pink) 55%)!important;box-shadow:inset 0 3px 0 #ffffff66,0 5px 0 var(--pink2),0 10px 18px #7a1f4540;text-shadow:0 2px 0 #00000026}
.mg-btn:active{transform:translateY(4px);box-shadow:inset 0 3px 0 #ffffff66,0 1px 0 var(--pink2)}
.mg-btn.teal{background:linear-gradient(#45dccb,var(--teal) 55%)!important;box-shadow:inset 0 3px 0 #ffffff66,0 5px 0 var(--teal2)}
.mg-btn.gold{background:linear-gradient(#ffe07a,var(--gold) 55%)!important;color:#6b3b00!important;text-shadow:none;box-shadow:inset 0 3px 0 #ffffff88,0 5px 0 var(--gold2)}
.mg-btn.small{min-height:44px;font-size:17px!important;border-radius:15px!important;padding:0 14px!important;width:auto}
.mg-btn:disabled{filter:grayscale(.8) opacity(.6);cursor:default}
.mg-link{min-height:44px;width:100%;color:#8a5d78!important;font-weight:700!important}
#mg-home{position:fixed;inset:0;z-index:18;background:#ffb98a;overflow:hidden}
#mg-map{position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding-top:90px}
.mg-ch{position:relative;overflow:hidden;contain:layout paint}
.mg-ch>svg{position:absolute;inset:0;width:100%;height:100%}
.mg-ch header{position:absolute;left:50%;transform:translateX(-50%);bottom:12px;background:#fffffff0;border-radius:18px;padding:8px 20px 9px;text-align:center;box-shadow:0 4px 0 #0000001f;white-space:nowrap;z-index:2}
.mg-ch header b{display:block;font:400 19px/1.1 'Lilita One',sans-serif}.mg-ch header span{font-size:13px;color:#8a5d78}
.mg-node{position:absolute!important;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%!important;font:400 21px/1 'Lilita One',sans-serif!important;color:#fff!important;display:grid;place-items:center;background:radial-gradient(circle at 34% 26%,#ffffffb0 0 9%,transparent 10%),linear-gradient(#5fe3d3,var(--teal))!important;box-shadow:0 5px 0 var(--teal2),0 9px 12px #0003;text-shadow:0 2px 0 #0003}
.mg-node.lock{background:linear-gradient(#ffffffd0,#ffffff90)!important;box-shadow:0 4px 0 #00000022;color:#7b5b72!important;text-shadow:none}
.mg-node.now{width:76px;height:76px;margin:-38px 0 0 -38px;font-size:28px!important;background:radial-gradient(circle at 34% 26%,#ffffffc0 0 9%,transparent 10%),linear-gradient(#ff8db1,var(--pink))!important;box-shadow:0 6px 0 var(--pink2),0 0 0 7px #ffffff85,0 12px 18px #0004;animation:mg-now 1.5s ease-in-out infinite}
@keyframes mg-now{50%{transform:translateY(-6px)}}
.mg-node i{position:absolute;top:calc(100% - 6px);left:50%;transform:translateX(-50%);display:flex;filter:drop-shadow(0 1px 0 #0004)}.mg-node i svg{width:19px;height:19px;margin:0 -1px}
#mg-bar{position:absolute;left:0;right:0;top:0;padding:max(12px,env(safe-area-inset-top)) 12px 8px;display:flex;gap:8px;align-items:center;z-index:3;pointer-events:none}#mg-bar>*{pointer-events:auto}
.mg-pill{display:flex!important;align-items:center;gap:6px;min-height:44px;background:var(--cream)!important;border-radius:22px!important;padding:0 12px 0 6px!important;font:400 19px 'Lilita One',sans-serif!important;box-shadow:0 4px 0 #00000026}.mg-pill svg{width:32px;height:32px}.mg-pill small{font:700 13px 'Varela Round',sans-serif;color:#8a5d78;min-width:36px;text-align:left}
#mg-side{position:absolute;left:10px;top:calc(max(12px,env(safe-area-inset-top)) + 64px);display:grid;gap:12px;z-index:3}
.mg-side{position:relative;width:62px;min-height:62px;border-radius:20px!important;background:var(--cream)!important;box-shadow:0 4px 0 #00000026;display:grid!important;place-items:center;font-size:13px!important;font-weight:700!important;padding:5px 2px 6px!important;line-height:1.1}.mg-side svg{width:36px;height:36px}
.mg-side.hot::after,.mg-tab.hot::after{content:'';position:absolute;top:-4px;right:-3px;width:17px;height:17px;border-radius:50%;background:var(--pink);border:3px solid #fff}
#mg-nav{position:absolute;left:0;right:0;bottom:0;background:var(--cream);border-radius:28px 28px 0 0;padding:10px 10px max(12px,env(safe-area-inset-bottom));display:grid;grid-template-columns:1fr 1fr minmax(124px,1.7fr) 1fr 1fr;gap:4px;align-items:end;z-index:3;box-shadow:0 -5px 0 #00000014}
.mg-tab{position:relative;display:grid!important;justify-items:center;gap:2px;font-size:13px!important;font-weight:700!important;min-height:54px;align-content:end}.mg-tab svg{width:34px;height:34px}
#mg-play{margin-top:-34px;min-height:76px;font-size:26px!important;border-radius:26px!important;flex-direction:column;gap:0;padding:0 6px!important}#mg-play small{font:700 14px 'Varela Round',sans-serif}
#mg-sheet{position:fixed;inset:0;z-index:36;background:#3a1230b0;display:grid;place-items:center;padding:20px 16px;overflow-y:auto}
.mg-card{width:min(390px,100%);background:var(--cream);border-radius:34px;padding:24px 20px 20px;text-align:center;position:relative;box-shadow:inset 0 0 0 5px #fff,0 9px 0 #00000033;animation:mg-in .32s cubic-bezier(.2,1.5,.45,1)}@keyframes mg-in{from{transform:scale(.8);opacity:0}}
.mg-card h2{font-size:31px;color:var(--pink2)}.mg-card p{margin:8px 0 14px;line-height:1.4;font-size:16px}
.mg-x{position:absolute!important;right:-4px;top:-8px;width:46px;height:46px;border-radius:50%!important;background:linear-gradient(#ff8db1,var(--pink))!important;color:#fff!important;box-shadow:0 4px 0 var(--pink2),0 0 0 4px #fff;font:400 24px 'Lilita One',sans-serif!important}
.mg-goal{display:flex;align-items:center;gap:14px;background:#fff;border-radius:22px;padding:12px 16px;text-align:left;margin:14px 0;box-shadow:inset 0 0 0 2px var(--line)}.mg-goal svg{width:52px;height:52px;flex:none}.mg-goal b{display:block;font:400 21px/1.1 'Lilita One',sans-serif}.mg-goal span{font-size:14px;color:#8a5d78;line-height:1.3;display:block;margin-top:3px}
.mg-stars{display:flex;justify-content:center;gap:4px;margin:4px 0 8px}.mg-stars svg{width:62px;height:62px}.mg-stars svg:nth-child(2){width:78px;height:78px;margin-top:-10px}.mg-stars.sm svg{width:32px!important;height:32px!important;margin:0}
.mg-stars.pop svg.on{animation:mg-star .5s cubic-bezier(.2,1.9,.4,1) backwards}.mg-stars.pop svg:nth-child(1){animation-delay:.25s!important}.mg-stars.pop svg:nth-child(2){animation-delay:.5s!important}.mg-stars.pop svg:nth-child(3){animation-delay:.75s!important}@keyframes mg-star{from{transform:scale(0) rotate(-90deg)}}
.mg-boosts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:0 0 16px}
.mg-b{position:relative;background:#fff!important;border-radius:20px!important;padding:10px 4px 9px!important;box-shadow:inset 0 0 0 2px var(--line);font-size:14px!important;font-weight:700!important;line-height:1.15;display:grid!important;justify-items:center;gap:4px;min-height:104px}.mg-b svg{width:46px;height:46px}.mg-b.sel{background:#dcfbf6!important;box-shadow:inset 0 0 0 4px var(--teal)}.mg-b em{position:absolute;right:-4px;top:-6px;min-width:28px;height:28px;border-radius:14px;background:var(--teal);color:#fff;font:400 16px/28px 'Lilita One',sans-serif;padding:0 7px}.mg-b em.buy{background:var(--gold);color:#6b3b00}.mg-b:disabled{opacity:.55}.mg-b{transition:background-color .18s,box-shadow .18s}.mg-b.mg-bump em{animation:mg-tick .4s cubic-bezier(.2,1.9,.4,1)}@keyframes mg-tick{from{transform:scale(0) rotate(-60deg)}}
.mg-row{display:flex;align-items:center;gap:12px;background:#fff;border-radius:20px;padding:10px 12px;margin-bottom:9px;text-align:left;box-shadow:inset 0 0 0 2px var(--line)}.mg-row>svg{width:46px;height:46px;flex:none}.mg-row>div{flex:1;min-width:0}.mg-row b{display:block;font-size:16px;line-height:1.2}.mg-row span{font-size:14px;color:#8a5d78;line-height:1.25;display:block}
.mg-prog{height:16px;border-radius:8px;background:#f3dcc6;overflow:hidden;margin-top:6px;position:relative}.mg-prog i{display:block;height:100%;background:linear-gradient(#ffe07a,var(--gold));border-radius:8px}.mg-prog u{position:absolute;inset:0;text-align:center;font:700 13px/16px 'Varela Round',sans-serif;text-decoration:none}
.mg-got{flex:none;color:var(--teal2)}.mg-row.done{background:#dcfbf6;transition:background-color .25s}.mg-got.mg-bump{animation:mg-got .4s cubic-bezier(.2,1.9,.4,1)}@keyframes mg-got{from{transform:scale(.3)}}#s-all{margin-top:14px}.mg-list{max-height:44vh;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;border-radius:20px}.mg-list .mg-row:last-child{margin-bottom:0}
.mg-days{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:14px 0}.mg-day{background:#fff;border-radius:18px;padding:7px 2px 8px;font-size:13px;font-weight:700;display:grid;justify-items:center;gap:3px;box-shadow:inset 0 0 0 2px var(--line)}.mg-day svg{width:38px;height:38px}.mg-day:last-child{grid-column:span 2;background:#fff2c4}.mg-day.got{opacity:.45}.mg-day.on{box-shadow:inset 0 0 0 4px var(--pink)}
.mg-loot{display:flex;justify-content:center;gap:18px;margin:14px 0 18px;flex-wrap:wrap}.mg-loot div{display:grid;justify-items:center;font:400 20px 'Lilita One',sans-serif}.mg-loot svg{width:64px;height:64px}
.mg-facts{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:0 0 14px}.mg-facts span{background:#fff;border-radius:14px;padding:6px 12px;font-weight:700;font-size:15px;box-shadow:inset 0 0 0 2px var(--line);display:flex;align-items:center;gap:5px}.mg-facts svg{width:20px;height:20px}
#mg-top{position:fixed;z-index:11;left:12px;right:72px;top:max(12px,env(safe-area-inset-top));display:flex;gap:8px;pointer-events:none}
#mg-top>div{background:var(--cream);border-radius:20px;box-shadow:0 4px 0 #00000026;height:56px;display:flex;align-items:center}
#mg-g{flex:0 1 auto;gap:9px;padding:0 16px 0 8px;min-width:0}#mg-g svg{width:38px;height:38px;flex:none}#mg-g b{font:400 22px/1 'Lilita One',sans-serif;white-space:nowrap}#mg-g small{display:block;font-size:13px;color:#8a5d78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}#mg-g div{min-width:0}#mg-g.ok{background:#d5f8ea}#mg-g.bad{background:#ffd9dc}
#mg-t{flex-direction:column;justify-content:center;width:68px;color:var(--pink2)}#mg-t b{font:400 27px/1 'Lilita One',sans-serif}#mg-t small{font-size:13px;color:#8a5d78}#mg-t.low{animation:mg-low .7s infinite alternate}@keyframes mg-low{to{background:#ffc7d6}}.mg-bump{animation:mg-bump .3s}@keyframes mg-bump{40%{transform:scale(1.13)}}
#mg-dock{position:fixed;z-index:11;right:12px;bottom:max(14px,env(safe-area-inset-bottom));display:flex;gap:9px}
body.mg-round #control-hint{display:none}body.mg-round .fizz-wrap,body.mg-round #toast-banner{position:relative;bottom:66px}
#mg-dock button{position:relative;width:52px;height:52px;border-radius:18px;background:var(--cream);box-shadow:0 4px 0 #00000033;display:grid;place-items:center}#mg-dock svg{width:38px;height:38px}#mg-dock em{position:absolute;right:-6px;top:-7px;min-width:26px;height:26px;border-radius:13px;background:var(--teal);color:#fff;font:400 15px/26px 'Lilita One',sans-serif;text-align:center;padding:0 5px}#mg-dock em.buy{background:var(--gold);color:#6b3b00}#mg-dock .used{background:#c9f7ef;box-shadow:inset 0 0 0 4px var(--teal)}
.mg-pop{position:fixed;z-index:12;pointer-events:none;font:400 34px 'Lilita One',sans-serif;color:#fff;-webkit-text-stroke:7px var(--pink2);paint-order:stroke fill;animation:mg-pop .85s ease-out forwards}@keyframes mg-pop{0%{transform:translate(-50%,0) scale(.4)}25%{transform:translate(-50%,-26px) scale(1.2)}100%{transform:translate(-50%,-84px) scale(1);opacity:0}}
.mg-boosts.n4{grid-template-columns:repeat(2,minmax(0,1fr))}.mg-boosts.n1{grid-template-columns:minmax(0,150px);justify-content:center}.mg-boosts.n2{grid-template-columns:repeat(2,minmax(0,130px));justify-content:center}
.mg-node.hard:not(.lock){background:radial-gradient(circle at 34% 26%,#ffffffb0 0 9%,transparent 10%),linear-gradient(#b58bff,#7a3fe0)!important;box-shadow:0 5px 0 #5423ad,0 9px 12px #0003}.mg-node.hard.now{box-shadow:0 6px 0 #5423ad,0 0 0 7px #ffffff85,0 12px 18px #0004}.mg-node.hard.lock{color:#7a3fe0!important}
.mg-hard{display:inline-block;background:#7a3fe0;color:#fff;border-radius:14px;padding:5px 14px;font:400 16px 'Lilita One',sans-serif;margin-bottom:8px}
#mg-coach{position:fixed;inset:0;z-index:34;background:#3a1230a8}#mg-coach.clear{background:none}
.mg-tip{position:absolute;left:20px;right:20px;top:36%;max-width:350px;margin:auto;background:var(--cream);border-radius:26px;padding:18px 20px;text-align:center;font-size:17px;line-height:1.4;box-shadow:inset 0 0 0 4px #fff,0 7px 0 #0003}.mg-tip>b{display:block;font:400 25px/1.1 'Lilita One',sans-serif;color:var(--pink2);margin-bottom:6px}.mg-tip p{margin:4px 0 14px;color:#8a5d78;font-size:15px}#mg-coach.clear .mg-tip{top:auto;bottom:calc(92px + env(safe-area-inset-bottom))}
.mg-hand{position:absolute;width:52px;animation:mg-hand .7s ease-in-out infinite alternate;transform:rotate(180deg)}.mg-hand svg{width:52px;height:52px}@keyframes mg-hand{from{transform:translateY(-14px) rotate(180deg)}to{transform:translateY(2px) rotate(180deg)}}
body.mg-coaching #mg-dock{z-index:35}body.mg-coaching #mg-dock button:not(.coached){visibility:hidden}#mg-dock .coached{box-shadow:0 0 0 5px var(--gold),0 0 26px 8px #ffe07a}
#mg .mg-flip{width:100%;padding:10px 14px 10px 12px;background:#fff}#mg .mg-flip svg{width:42px;height:42px;flex:none}.mg-flip>span:nth-child(2){flex:1;min-width:0}
.mg-flip>.mg-sw{flex:none;width:58px;height:34px;border-radius:17px;background:#d9c3cf;position:relative;transition:background-color .18s;box-shadow:inset 0 2px 0 #0000001a}.mg-sw::after{content:'';position:absolute;left:4px;top:4px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 2px 0 #00000026;transition:transform .18s}.mg-flip[aria-checked=true]>.mg-sw{background:var(--teal)}.mg-flip[aria-checked=true]>.mg-sw::after{transform:translateX(24px)}
.mg-light{background:#fff;border-radius:20px;padding:12px;margin-bottom:9px;text-align:left;box-shadow:inset 0 0 0 2px var(--line)}.mg-light>b{display:block;font-size:16px;margin:0 2px 9px}.mg-light .mg-boosts{margin:0}.mg-light .mg-b{min-height:88px}.mg-light p{font-size:14px;line-height:1.3;color:#8a5d78;margin:9px 2px 0}
.mg-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin-bottom:6px}.mg-two .mg-b{min-height:86px}#mg .mg-set button:focus-visible{outline-color:var(--teal2)}
#mg .mg-by{width:100%;padding:10px 14px;background:#fff;color:inherit;text-decoration:none;text-align:left}#mg .mg-by svg{width:42px;height:42px;flex:none}.mg-by>span{flex:1;min-width:0}.mg-by b,.mg-by span span{display:block}
#mg-fx{position:fixed;inset:0;z-index:40;pointer-events:none;width:100%;height:100%}
body.mg-on #overlay-title,body.mg-on .hud-stats,body.mg-result #overlay-summary{display:none!important}
body.mg-round .hud-stats{display:none!important}body.mg-round #hud-top{justify-content:flex-end}body.mg-round .hud-callout-row{margin-top:18px}
#overlay-shop,#overlay-summary,#overlay-pause{z-index:37}
body.mg-round #tutorial-overlay{justify-content:flex-end!important;padding-bottom:calc(64px + env(safe-area-inset-bottom))!important}
body.mg-on #hud-level-btn{pointer-events:none}body:not(.mg-round) .hud-stats{display:flex!important}
@media(prefers-reduced-motion:reduce){#mg *{animation:none!important}}
@media(max-height:620px){.mg-card{padding:18px 16px 14px}.mg-stars svg{width:48px;height:48px}}
`;

// src/meta/ui.ts
var GOAL_ICON = { catch: ICON.glass, golden: ICON.golden, combo: ICON.combo, tidy: ICON.tidy };
var GAP = 92;
var nodeX = (i) => 50 + Math.sin(i * 0.95) * 29;
function lootHtml(r) {
  const parts = [];
  if (r.coins) parts.push(`<div>${ICON.coins}+${r.coins}</div>`);
  for (const b of BOOSTERS) if (r[b.id]) parts.push(`<div>${ICON[b.id]}x${r[b.id]}</div>`);
  return `<div class="mg-loot">${parts.join("")}</div>`;
}
var lootLine = (r) => [r.coins ? `${r.coins} coins` : "", ...BOOSTERS.map((b) => r[b.id] ? `${b.name}${r[b.id] > 1 ? ` x${r[b.id]}` : ""}` : "")].filter(Boolean).join(" + ");
var MetaUi = class {
  constructor(host) {
    this.host = host;
    this.eco = new Economy((n) => host.addCoins(n));
    const css = document.createElement("style");
    css.textContent = META_CSS;
    document.head.append(css);
    this.root.id = "mg";
    this.root.innerHTML = `
      <div id="mg-home" hidden>
        <div id="mg-map"></div>
        <div id="mg-bar">
          <button class="mg-pill" id="mg-lives" aria-label="Lives">${ICON.heart}<b></b><small></small></button>
          <button class="mg-pill" id="mg-coins" aria-label="Coins, open store">${ICON.coin}<b></b></button>
          <button class="mg-pill" id="mg-set" aria-label="Settings" style="margin-left:auto;padding:0 6px!important">${ICON.gear}</button>
        </div>
        <div id="mg-side">
          <button class="mg-side" id="mg-gift">${ICON.gift}Gift</button>
          <button class="mg-side" id="mg-chest">${ICON.chest}<span></span></button>
        </div>
        <nav id="mg-nav">
          <button class="mg-tab" id="mg-shop">${ICON.shop}Store</button>
          <button class="mg-tab" id="mg-quest">${ICON.quest}Quests</button>
          <button class="mg-btn" id="mg-play">Play<small></small></button>
          <button class="mg-tab" id="mg-modes">${ICON.modes}Modes</button>
          <button class="mg-tab" id="mg-skins">${ICON.glass}Glasses</button>
        </nav>
      </div>
      <div id="mg-top" hidden><div id="mg-g" role="status"><span></span><div><b></b><small></small></div></div><div id="mg-t"><b></b><small>twists</small></div></div>
      <div id="mg-dock" hidden></div>
      <div id="mg-coach" role="dialog" aria-modal="true" hidden></div>
      <div id="mg-sheet" role="dialog" aria-modal="true" hidden></div>`;
    document.body.append(this.root);
    const on = (id, fn) => this.$(id).addEventListener("click", () => {
      host.sound("tap");
      fn();
    });
    on("mg-play", () => this.openLevel(Math.min(host.highestLevel(), LEVELS.length)));
    on("mg-lives", () => this.openLives());
    on("mg-coins", () => this.openStore());
    on("mg-shop", () => this.openStore());
    on("mg-quest", () => this.openQuests());
    on("mg-gift", () => this.openGift());
    on("mg-chest", () => this.openChest());
    on("mg-modes", () => this.openModes());
    on("mg-skins", () => host.openSkins());
    on("mg-set", () => this.openSettings());
    window.setInterval(() => {
      if (!document.hidden && this.homeOpen) this.syncBar();
    }, 1e3);
  }
  host;
  eco;
  boosts = /* @__PURE__ */ new Set();
  round = false;
  goal = null;
  twistLimit = Infinity;
  level = 1;
  offered = false;
  /** Power being taught this round, until its free try is used */
  coach = null;
  freeUsed = null;
  homeOpen = false;
  giftShown = false;
  lastFacts = "";
  dismiss = null;
  root = document.createElement("div");
  $(id) {
    return this.root.querySelector(`#${id}`);
  }
  get sheetOpen() {
    return !this.$("mg-sheet").hidden;
  }
  syncModal() {
    this.host.setModal(this.homeOpen || this.sheetOpen || !this.$("mg-coach").hidden);
  }
  // ---------- home ----------
  showHome() {
    this.closeSheet();
    this.endRound();
    this.homeOpen = true;
    document.body.classList.add("mg-on");
    this.$("mg-home").hidden = false;
    this.renderMap();
    this.syncBar();
    this.syncModal();
    if (!this.giftShown && this.host.highestLevel() > 3 && this.eco.giftReady()) {
      this.giftShown = true;
      this.openGift();
    }
  }
  hideHome() {
    this.homeOpen = false;
    document.body.classList.remove("mg-on");
    this.$("mg-home").hidden = true;
    this.closeSheet();
    this.syncModal();
  }
  syncBar() {
    const set = (el, t) => {
      if (el.textContent !== t) el.textContent = t;
    };
    const lives = this.eco.lives();
    set(this.$("mg-lives").querySelector("b"), String(lives));
    set(this.$("mg-lives").querySelector("small"), this.eco.lifeTimer() || "Full");
    set(this.$("mg-coins").querySelector("b"), String(this.host.coins()));
    set(this.$("mg-play").querySelector("small"), `Level ${Math.min(this.host.highestLevel(), LEVELS.length)}`);
    const chest = this.eco.chest(this.host.totalStars());
    set(this.$("mg-chest").querySelector("span"), chest.ready ? "Open!" : `${chest.have}/${chest.need}`);
    this.$("mg-chest").classList.toggle("hot", chest.ready);
    this.$("mg-gift").classList.toggle("hot", this.eco.giftReady());
    this.$("mg-quest").classList.toggle("hot", this.eco.quests().some((q) => q.done && !q.claimed));
  }
  renderMap() {
    const top = Math.min(this.host.highestLevel(), LEVELS.length);
    const map = this.$("mg-map");
    map.innerHTML = [...CHAPTERS].reverse().map((ch) => {
      const n = ch.endLevel - ch.startLevel + 1;
      const h = n * GAP + 110;
      const t = themeFor(ch.index);
      const y = (l) => h - 118 - (l - ch.startLevel) * GAP;
      const pts = Array.from({ length: n + 2 }, (_, i) => {
        const l = ch.startLevel - 1 + i;
        return [nodeX(l), y(l)];
      });
      const path = pts.reduce((d, [px, py], i) => {
        if (!i) return `M${px} ${py}`;
        const [qx, qy] = pts[i - 1];
        return `${d}C${qx} ${qy - GAP / 2} ${px} ${py + GAP / 2} ${px} ${py}`;
      }, "");
      const hills = Array.from({ length: Math.ceil(h / 190) }, (_, i) => {
        const hy = i * 190 + 60;
        const c = t.accents[i % t.accents.length];
        return `<path d="M0 ${hy + 60}Q25 ${hy - 20} 50 ${hy + 50}T100 ${hy + 40}V${hy + 190}Q50 ${hy + 130} 0 ${hy + 200}Z" fill="${c}" opacity=".2"/><ellipse cx="${i % 2 ? 9 : 91}" cy="${hy + 90}" rx="13" ry="44" fill="${c}" opacity=".5"/><ellipse cx="${i % 2 ? 97 : 4}" cy="${hy + 150}" rx="10" ry="32" fill="#fff" opacity=".3"/>`;
      }).join("");
      const nodes = Array.from({ length: n }, (_, i) => {
        const l = ch.startLevel + i;
        const cls = `${l > top ? "lock" : l === top ? "now" : ""} ${isHardLevel(l) ? "hard" : ""}`;
        const st = this.host.starsOf(l);
        const stars = l < top || st ? `<i>${[1, 2, 3].map((k) => star(k <= st)).join("")}</i>` : "";
        return `<button class="mg-node ${cls}" data-l="${l}" style="left:${nodeX(l)}%;top:${y(l)}px" aria-label="Level ${l}${l > top ? ", locked" : `, ${st} stars`}">${l}${stars}</button>`;
      }).join("");
      return `<section class="mg-ch" style="height:${h}px;background:linear-gradient(${t.map[1]},${t.map[0]})"><svg viewBox="0 0 100 ${h}" preserveAspectRatio="none">${hills}<path d="${path}" fill="none" stroke="#00000022" stroke-width="24" vector-effect="non-scaling-stroke"/><path d="${path}" fill="none" stroke="#fff6e4" stroke-width="16" vector-effect="non-scaling-stroke"/><path d="${path}" fill="none" stroke="#f2c79a" stroke-width="4" stroke-dasharray="2 13" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg><header><b>${ch.name}</b><span>Levels ${ch.startLevel} to ${ch.endLevel}</span></header>${nodes}</section>`;
    }).join("") + '<div style="height:104px;background:#ffd27a"></div>';
    map.onclick = (e) => {
      const b = e.target.closest(".mg-node");
      if (!b) return;
      const l = Number(b.dataset.l);
      if (l > top) return;
      this.host.sound("tap");
      this.openLevel(l);
    };
    const now = map.querySelector(".mg-node.now") ?? map.querySelector(".mg-node");
    if (now) map.scrollTop = now.parentElement.offsetTop + now.offsetTop - map.clientHeight * 0.52;
  }
  // ---------- sheets ----------
  sheet(html, onClose = () => void 0) {
    const el = this.$("mg-sheet");
    el.innerHTML = `<div class="mg-card">${onClose ? '<button class="mg-x" aria-label="Close">\xD7</button>' : ""}${html}</div>`;
    el.hidden = false;
    this.dismiss = onClose;
    const close = () => {
      this.host.sound("tap");
      this.closeSheet();
      onClose?.();
    };
    el.querySelector(".mg-x")?.addEventListener("click", close);
    el.onclick = (e) => {
      if (e.target === el && onClose) close();
    };
    this.syncModal();
    el.querySelector(".mg-btn")?.focus({ preventScroll: true });
    return el;
  }
  closeSheet() {
    this.$("mg-sheet").hidden = true;
    this.$("mg-sheet").innerHTML = "";
    this.dismiss = null;
    if (this.homeOpen) this.syncBar();
    this.syncModal();
  }
  /** Escape key: closes the sheet if it may be closed */
  back() {
    if (!this.sheetOpen) return this.homeOpen;
    const d = this.dismiss;
    if (d) {
      this.closeSheet();
      d();
    }
    return true;
  }
  bind(el, id, fn) {
    el.querySelector(`#${id}`)?.addEventListener("click", () => {
      this.host.sound("tap");
      fn();
    });
  }
  openLevel(l, afterFail = false) {
    if (this.eco.lives() <= 0) {
      this.openLives(true);
      return;
    }
    const lvl = LEVELS[l - 1];
    const g = getGoal(lvl);
    const intro = this.eco.nextIntro(l, !!lvl.glass.motion);
    const picked = /* @__PURE__ */ new Set();
    const tiles = BOOSTERS.filter((b) => this.eco.unlocked(b.id) && (b.id !== "still" || lvl.glass.motion));
    const go = () => {
      this.boosts.clear();
      for (const id of picked) {
        this.eco.add(id, -1);
        this.boosts.add(id);
      }
      this.coach = intro;
      this.hideHome();
      this.host.play(l);
    };
    const draw = () => {
      const el = this.sheet(
        `${isHardLevel(l) ? '<div class="mg-hard">Hard level</div>' : ""}<h2>Level ${l}</h2><div class="mg-stars sm">${[1, 2, 3].map((k) => star(k <= this.host.starsOf(l))).join("")}</div>
        <div class="mg-goal">${GOAL_ICON[g.kind]}<div><b>${g.title}</b><span>${g.twists} twists. ${g.hint}</span></div></div>
        ${debutShape(l) ? `<p>New ice shape: <b>${debutShape(l)}</b></p>` : ""}
        ${tiles.length ? `<div class="mg-boosts n${tiles.length}">${tiles.map((b) => this.boosterTile(b, picked.has(b.id))).join("")}</div>` : ""}
        <button class="mg-btn" id="s-play">Play</button>`,
        () => this.homeOpen ? void 0 : this.host.exitToHome()
      );
      el.querySelectorAll(".mg-b").forEach(
        (b) => b.addEventListener("click", () => {
          const id = b.dataset.b;
          if (!picked.has(id) && this.eco.count(id) === 0 && !this.buyBooster(id)) return;
          this.host.sound("tap");
          if (picked.has(id)) picked.delete(id);
          else picked.add(id);
          const sel = picked.has(id);
          const n = this.eco.count(id);
          const em = b.querySelector("em");
          b.classList.toggle("sel", sel);
          b.setAttribute("aria-pressed", String(sel));
          em.classList.toggle("buy", !sel && !n);
          em.textContent = sel ? "\u2713" : String(n || BOOSTERS.find((x) => x.id === id).cost);
          if (sel) this.bump(b);
          else b.classList.remove("mg-bump");
        })
      );
      this.bind(el, "s-play", () => intro ? this.showIntro(intro, go) : go());
    };
    draw();
  }
  boosterTile(b, sel) {
    const n = this.eco.count(b.id);
    return `<button class="mg-b ${sel ? "sel" : ""}" data-b="${b.id}" aria-pressed="${sel}">${ICON[b.id]}${b.name}<em class="${n || sel ? "" : "buy"}">${sel ? "\u2713" : n || b.cost}</em></button>`;
  }
  buyBooster(id) {
    const b = BOOSTERS.find((x) => x.id === id);
    if (this.host.coins() < b.cost) {
      this.toast(`You need ${b.cost - this.host.coins()} more coins`);
      return false;
    }
    this.host.addCoins(-b.cost);
    this.eco.add(id, 1);
    this.host.sound("buy");
    return true;
  }
  showIntro(b, start) {
    const el = this.sheet(
      `<h2>New power!</h2><div class="mg-loot"><div>${ICON[b.id]}${b.name}</div></div>
      <div class="mg-row"><div><b>What it does</b><span>${b.blurb}.</span></div></div><div class="mg-row"><div><b>When to use it</b><span>${b.when}</span></div></div>
      <p>Your first one is free.</p><button class="mg-btn" id="s-ok">Try it now</button>`,
      null
    );
    this.host.sound("chest");
    this.burst();
    this.bind(el, "s-ok", start);
  }
  /** Pauses the round and points at the new power until it is tapped */
  showCoach() {
    const b = this.coach;
    const el = this.$("mg-coach");
    document.body.classList.add("mg-coaching");
    el.innerHTML = `<div class="mg-tip"><b>${b.name}</b>${b.blurb}. Tap it now, this one is free.</div><div class="mg-hand">${ICON.hand}</div>`;
    el.hidden = false;
    this.renderDock();
    const btn = this.$("mg-dock").querySelector(`[data-b="${b.id}"]`);
    const box = btn.getBoundingClientRect();
    const hand = el.querySelector(".mg-hand");
    hand.style.left = `${box.left + box.width / 2 - 26}px`;
    hand.style.top = `${box.top - 62}px`;
    btn.focus({ preventScroll: true });
    this.syncModal();
  }
  useCoached() {
    const b = this.coach;
    this.coach = null;
    this.freeUsed = b.id;
    this.eco.finishIntro(b.id);
    this.boosts.add(b.id);
    this.host.applyBooster(b.id);
    this.host.sound("chest");
    this.renderDock();
    const el = this.$("mg-coach");
    el.innerHTML = `<div class="mg-tip"><b>${b.name} is on!</b>${b.after}<p>You also get one more to keep.</p><button class="mg-btn" id="s-got">Got it</button></div>`;
    el.classList.add("clear");
    document.body.classList.remove("mg-coaching");
    this.bind(el, "s-got", () => this.closeCoach());
  }
  closeCoach() {
    const el = this.$("mg-coach");
    el.hidden = true;
    el.classList.remove("clear");
    el.innerHTML = "";
    document.body.classList.remove("mg-coaching");
    this.syncModal();
  }
  openLives(blocked = false) {
    const n = this.eco.lives();
    const full = n >= TUNING.maxLives;
    const el = this.sheet(
      `<h2>${full ? "Lives are full" : n ? `${n} of ${TUNING.maxLives} lives` : "Out of lives"}</h2><div class="mg-loot"><div>${n ? ICON.heart : ICON.broken}</div></div>
      <p>${full ? "You only lose a life when you miss a goal or quit a level." : `Next life in <b id="s-timer">${this.eco.lifeTimer()}</b>. Endless, Daily and Perfect Glass never use lives.`}</p>
      ${full ? "" : `<button class="mg-btn gold" id="s-refill" ${this.host.coins() < TUNING.refillLivesCost ? "disabled" : ""}>Refill for ${TUNING.refillLivesCost} coins</button>`}
      ${blocked ? '<button class="mg-link" id="s-modes">Play a mode without lives</button>' : ""}`,
      () => this.homeOpen ? void 0 : this.host.exitToHome()
    );
    const tick = window.setInterval(() => {
      const t = el.querySelector("#s-timer");
      if (!t) {
        window.clearInterval(tick);
        return;
      }
      const v2 = this.eco.lifeTimer();
      if (v2) t.textContent = v2;
      else this.openLives();
    }, 1e3);
    this.bind(el, "s-refill", () => {
      this.host.addCoins(-TUNING.refillLivesCost);
      this.eco.refillLives();
      this.host.sound("buy");
      this.closeSheet();
      if (!this.homeOpen) this.host.exitToHome();
    });
    this.bind(el, "s-modes", () => this.openModes());
  }
  openStore() {
    const top = this.host.highestLevel();
    const c = this.host.coins();
    const own = BOOSTERS.filter((b) => this.eco.unlocked(b.id));
    const next = BOOSTERS.find((b) => !this.eco.unlocked(b.id));
    const el = this.sheet(
      `<h2>Store</h2><div class="mg-facts" style="margin-top:10px"><span>${ICON.coin}${c}</span></div>
      ${own.map((b) => `<div class="mg-row">${ICON[b.id]}<div><b>${b.name} <span style="display:inline">(${this.eco.count(b.id)})</span></b><span>${b.blurb}</span></div><button class="mg-btn gold small" data-buy="${b.id}" ${c < b.cost ? "disabled" : ""}>${b.cost}</button></div>`).join("")}
      ${next ? `<div class="mg-row">${ICON.lock}<div><b>New power</b><span>${top >= next.unlock ? "Coming up in your next levels" : `Arrives at level ${next.unlock}`}</span></div></div>` : ""}
      <div class="mg-row">${ICON.heart}<div><b>Full lives</b><span>${this.eco.lives()} of ${TUNING.maxLives} now</span></div><button class="mg-btn gold small" id="s-life" ${this.eco.lives() >= TUNING.maxLives || c < TUNING.refillLivesCost ? "disabled" : ""}>${TUNING.refillLivesCost}</button></div>
      <div class="mg-row">${ICON.glass}<div><b>Glasses and drinks</b><span>New looks for every level</span></div><button class="mg-btn small" id="s-skins">View</button></div>
      <p style="margin:12px 0 0;font-size:14px">Earn coins from levels, quests, gifts and star chests.</p>`
    );
    el.querySelectorAll("[data-buy]").forEach(
      (b) => b.addEventListener("click", () => {
        if (this.buyBooster(b.dataset.buy)) this.openStore();
      })
    );
    this.bind(el, "s-life", () => {
      this.host.addCoins(-TUNING.refillLivesCost);
      this.eco.refillLives();
      this.host.sound("buy");
      this.openStore();
    });
    this.bind(el, "s-skins", () => {
      this.closeSheet();
      this.host.openSkins();
    });
  }
  openQuests() {
    const list = this.eco.quests();
    const el = this.sheet(
      `<h2>Today's quests</h2><p>New quests every day.</p>${list.map(
        (q, i) => `<div class="mg-row ${q.claimed ? "done" : ""}"><div><b>${q.text}</b><span>Reward: ${lootLine(q.reward)}</span><div class="mg-prog"><i style="width:${q.have / q.goal * 100}%"></i><u>${q.have}/${q.goal}</u></div></div>${q.claimed ? '<b class="mg-got">\u2713 Claimed</b>' : `<button class="mg-btn teal small" data-q="${i}" ${q.done ? "" : "disabled"}>Claim</button>`}</div>`
      ).join("")}${list.every((q) => q.claimed) ? "" : '<button class="mg-btn" id="s-all">Claim all</button>'}`
    );
    this.claimList(el, (i) => this.eco.claimQuest(i), () => this.openQuests());
  }
  /** Claim and Claim all buttons shared by quests and star chests */
  claimList(el, take, reopen) {
    const all = el.querySelector("#s-all");
    const syncAll = () => {
      if (!all) return;
      all.disabled = !el.querySelector("[data-q]:not(:disabled)");
      all.hidden = !el.querySelector("[data-q]");
    };
    const claim = (b, delay) => {
      const r = take(Number(b.dataset.q));
      if (!r) return false;
      const tag = document.createElement("b");
      tag.className = "mg-got";
      tag.setAttribute("role", "status");
      tag.textContent = "\u2713 Claimed";
      b.closest(".mg-row").classList.add("done");
      b.replaceWith(tag);
      window.setTimeout(() => {
        if (!tag.isConnected) return;
        this.bump(tag);
        this.host.sound("star");
        const n = r.coins || BOOSTERS.reduce((sum2, x) => sum2 + (r[x.id] || 0), 0);
        const box = tag.getBoundingClientRect();
        const view = tag.closest(".mg-list")?.getBoundingClientRect();
        if (view && (box.bottom < view.top || box.top > view.bottom)) return;
        this.popText(`+${n}`, box.left + box.width / 2, box.top).style.zIndex = "38";
      }, delay);
      return true;
    };
    const after = () => {
      syncAll();
      if (this.homeOpen) this.syncBar();
      (el.querySelector("[data-q]:not(:disabled)") ?? el.querySelector(".mg-x"))?.focus({ preventScroll: true });
    };
    syncAll();
    all?.addEventListener("click", () => {
      const ready = [...el.querySelectorAll("[data-q]:not(:disabled)")];
      const got = ready.filter((b, i) => claim(b, i * Math.min(160, 1200 / ready.length))).length;
      if (got) after();
      else reopen();
    });
    el.querySelectorAll("[data-q]").forEach(
      (b) => b.addEventListener("click", () => {
        if (claim(b, 0)) after();
        else reopen();
      })
    );
  }
  openGift() {
    const ready = this.eco.giftReady();
    const day = this.eco.giftDay;
    const el = this.sheet(
      `<h2>Daily gift</h2><p>${ready ? "Your gift is ready. Miss a day? You keep your place." : "Come back tomorrow for the next one."}</p><div class="mg-days">${DAILY_GIFTS.map((raw, i) => {
        const g = this.eco.fit(raw);
        const id = BOOSTERS.find((b) => g[b.id])?.id;
        const got = i < day;
        return `<div class="mg-day ${got ? "got" : ""} ${i === day && ready ? "on" : ""}">Day ${i + 1}${i === 6 ? ICON.chest : g.coins ? ICON.coins : ICON[id]}${i === 6 ? "Big box" : g.coins ? `${g.coins}` : "x1"}</div>`;
      }).join("")}</div>${ready ? '<button class="mg-btn" id="s-claim">Claim</button>' : ""}`
    );
    this.bind(el, "s-claim", () => {
      const r = this.eco.claimGift();
      if (r) this.showLoot(`Day ${day + 1} gift`, r);
    });
  }
  openChest() {
    const stars = this.host.totalStars();
    const c = this.eco.chest(stars);
    if (c.ready) {
      const list = this.eco.waitingChests(stars);
      const next = stars % c.need;
      const el = this.sheet(
        `<h2>Star chests</h2><p>${list.length} chest${list.length === 1 ? " is" : "s are"} ready to claim.</p><div class="mg-list">${list.map(
          (n) => `<div class="mg-row">${ICON.chest}<div><b>Chest ${n + 1}</b><span>${lootLine(this.eco.chestReward(n))}</span></div><button class="mg-btn teal small" data-q="${n}" aria-label="Claim chest ${n + 1}">Claim</button></div>`
        ).join("")}</div><div class="mg-prog" style="margin:12px 0 0"><i style="width:${next / c.need * 100}%"></i><u>Next chest: ${next}/${c.need} stars</u></div><button class="mg-btn" id="s-all">Claim all</button>`
      );
      this.claimList(el, (n) => this.eco.openChest(stars, n), () => this.openChest());
      return;
    }
    this.sheet(
      `<h2>Star chest</h2><div class="mg-loot"><div>${ICON.chest}</div></div><div class="mg-prog" style="margin:0 0 12px"><i style="width:${c.have / c.need * 100}%"></i><u>${c.have}/${c.need} stars</u></div><p>Win ${c.need - c.have} more star${c.need - c.have === 1 ? "" : "s"} for coins and a booster. Replaying old levels for 3 stars counts.</p>`
    );
  }
  showLoot(title, r, next) {
    this.host.sound("chest");
    const el = this.sheet(`<h2>${title}</h2>${lootHtml(r)}<button class="mg-btn" id="s-ok">Collect</button>`, null);
    this.burst();
    this.bind(el, "s-ok", () => next ? next() : this.closeSheet());
  }
  openModes() {
    const row = (id, icon, name, text) => `<div class="mg-row">${icon}<div><b>${name}</b><span>${text}</span></div><button class="mg-btn teal small" id="s-${id}">Play</button></div>`;
    const el = this.sheet(
      `<h2>Game modes</h2><p>These never use lives.</p>${row("daily", ICON.gift, "Daily challenge", "One special rule, bonus coins")}${row("endless", ICON.combo, "Endless", "Three misses and it ends")}${row("perfect", ICON.tidy, "Perfect Glass", "Fill exactly to the line")}`
    );
    for (const id of ["daily", "endless", "perfect"])
      this.bind(el, `s-${id}`, () => {
        this.endRound();
        this.hideHome();
        this.host.mode(id);
      });
  }
  openSettings() {
    const flip = (id, icon, name, text) => `<button class="mg-row mg-flip" role="switch" aria-checked="false" data-s="${id}">${icon}<span><b>${name}</b><span>${text}</span></span><span class="mg-sw"></span></button>`;
    const light = (mode, icon, name) => `<button class="mg-b" aria-pressed="false" data-light="${mode}">${icon}${name}</button>`;
    const el = this.sheet(`<h2>Settings</h2><div class="mg-set" style="margin-top:16px">${flip("btn-title-mute", ICON.sound, "Sound", "Music, pops and splashes")}${flip("btn-pause-eco", ICON.battery, "Battery saver", "Keeps your phone cooler")}
      <div class="mg-light" role="group" aria-label="Room light"><b>Room light</b><div class="mg-boosts">${light("day", ICON.sun, "Daylight")}${light("golden", ICON.sunset, "Golden hour")}${light("night", ICON.moon, "Night")}</div><p>Glow levels and rainbow ice always turn the room dark.</p></div>
      <div class="mg-two"><button class="mg-b" data-s="btn-pause-showcase">${ICON.combo}Ice showcase</button><button class="mg-b" data-s="btn-title-tutorial">${ICON.hand}How to play</button></div>
      <a class="mg-row mg-by" href="https://github.com/Jenish-Dhanani" target="_blank" rel="noopener">${ICON.code}<span><span>Designed and developed by</span><b>Jenish Dhanani</b><span>github.com/Jenish-Dhanani</span></span></a>
      <button class="mg-link" id="s-reset">Start over from level 1</button></div>`);
    const pressed = (id) => document.getElementById(id)?.getAttribute("aria-pressed") === "true";
    const lightNow = () => pressed("btn-title-night") ? "night" : pressed("btn-title-lighting") ? "golden" : "day";
    const sync = () => {
      const soundOn = document.getElementById("title-icon-sound-off")?.style.display === "none";
      el.querySelector('[data-s="btn-title-mute"]')?.setAttribute("aria-checked", String(soundOn));
      el.querySelector('[data-s="btn-pause-eco"]')?.setAttribute("aria-checked", String(pressed("btn-pause-eco")));
      const now = lightNow();
      el.querySelectorAll("[data-light]").forEach((b) => {
        b.classList.toggle("sel", b.dataset.light === now);
        b.setAttribute("aria-pressed", String(b.dataset.light === now));
      });
    };
    sync();
    el.querySelector(".mg-x")?.focus({ preventScroll: true });
    el.querySelectorAll("[data-light]").forEach(
      (b) => b.addEventListener("click", () => {
        const now = lightNow();
        const want = b.dataset.light;
        if (want === now) return;
        this.host.legacyClick((want === "day" ? now : want) === "night" ? "btn-title-night" : "btn-title-lighting");
        sync();
      })
    );
    this.bind(el, "s-reset", () => {
      const ask = this.sheet('<h2>Start over?</h2><p>This clears your levels, stars, coins, powers and unlocked glasses on this device. It cannot be undone.</p><button class="mg-btn" id="s-no">Keep my progress</button><button class="mg-link" id="s-yes">Yes, start over</button>');
      this.bind(ask, "s-no", () => this.closeSheet());
      this.bind(ask, "s-yes", () => {
        this.host.resetProgress();
        this.eco.reset();
        this.showHome();
      });
    });
    el.querySelectorAll("[data-s]").forEach(
      (b) => b.addEventListener("click", () => {
        const id = b.dataset.s;
        if (id === "btn-title-tutorial" || id === "btn-pause-showcase") this.hideHome();
        this.host.legacyClick(id);
        sync();
      })
    );
  }
  // ---------- in a level ----------
  beginRound(level) {
    this.round = true;
    this.freeUsed = null;
    this.level = level;
    this.offered = false;
    this.goal = getGoal(LEVELS[level - 1]);
    this.twistLimit = this.goal.twists;
    this.lastFacts = "";
    document.body.classList.add("mg-round");
    document.body.classList.remove("mg-result");
    this.$("mg-top").hidden = false;
    this.$("mg-g").firstElementChild.innerHTML = GOAL_ICON[this.goal.kind];
    this.update({ caught: 0, missed: 0, golden: 0, combo: 0 }, 0);
    this.renderDock();
    if (this.coach) this.showCoach();
  }
  endRound() {
    this.coach = null;
    this.closeCoach();
    this.round = false;
    this.goal = null;
    this.twistLimit = Infinity;
    this.boosts.clear();
    document.body.classList.remove("mg-round", "mg-result");
    this.$("mg-top").hidden = true;
    this.$("mg-dock").hidden = true;
  }
  renderDock() {
    const list = BOOSTERS.filter(
      (b) => (this.eco.unlocked(b.id) || this.coach?.id === b.id) && (b.id !== "still" || LEVELS[this.level - 1].glass.motion)
    );
    const dock = this.$("mg-dock");
    dock.hidden = list.length === 0;
    dock.innerHTML = list.map((b) => {
      const used = this.boosts.has(b.id);
      const n = this.eco.count(b.id);
      const coached = this.coach?.id === b.id;
      return `<button data-b="${b.id}" class="${used ? "used" : ""} ${coached ? "coached" : ""}" aria-label="${b.name}: ${b.blurb}" ${used ? "disabled" : ""}>${ICON[b.id]}${used ? "" : `<em class="${n || coached ? "" : "buy"}">${coached ? "Free" : n || b.cost}</em>`}</button>`;
    }).join("");
    dock.querySelectorAll("button").forEach(
      (el) => el.addEventListener("click", () => {
        const id = el.dataset.b;
        if (this.coach) {
          if (this.coach.id === id) this.useCoached();
          return;
        }
        if (this.eco.count(id) === 0 && !this.buyBooster(id)) return;
        this.eco.add(id, -1);
        this.boosts.add(id);
        this.host.applyBooster(id);
        this.host.sound("buy");
        this.toast(`${BOOSTERS.find((b) => b.id === id).name} on!`);
        this.renderDock();
      })
    );
  }
  update(f, twists) {
    const g = this.goal;
    if (!g) return;
    const key = `${f.caught},${f.missed},${f.golden},${f.combo},${twists},${this.twistLimit}`;
    if (key === this.lastFacts) return;
    this.lastFacts = key;
    const have = goalProgress(g, f);
    const el = this.$("mg-g");
    const b = el.querySelector("b");
    const text = `${have}/${g.target}`;
    if (b.textContent !== text) {
      b.textContent = text;
      if (have) this.bump(el);
    }
    el.querySelector("small").textContent = goalBroken(g, f) ? "Too many misses" : g.kind === "tidy" ? `${g.maxMiss - f.missed} misses left` : { catch: "in the glass", golden: "golden pieces", combo: "from one twist", tidy: "" }[g.kind];
    el.classList.toggle("ok", goalMet(g, f));
    el.classList.toggle("bad", goalBroken(g, f));
    const left = Math.max(0, this.twistLimit - twists);
    const t = this.$("mg-t");
    t.querySelector("b").textContent = String(left);
    t.classList.toggle("low", left <= 1 && !goalMet(g, f));
  }
  bump(el) {
    el.classList.remove("mg-bump");
    void el.offsetWidth;
    el.classList.add("mg-bump");
  }
  popText(text, x, y) {
    const p = document.createElement("div");
    p.className = "mg-pop";
    p.textContent = text;
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    this.root.append(p);
    window.setTimeout(() => p.remove(), 900);
    return p;
  }
  /** Twists ran out with ice still in the tray. Offered once per try. */
  offerTwists(accept, decline) {
    if (this.offered) return false;
    this.offered = true;
    const can = this.host.coins() >= TUNING.extraTwistsCost;
    const el = this.sheet(
      `<h2>Out of twists!</h2><div class="mg-loot"><div>${ICON.twist}+${TUNING.extraTwists}</div></div><p>There is still ice in the tray. You have ${this.host.coins()} coins.</p><button class="mg-btn gold" id="s-more" ${can ? "" : "disabled"}>Keep going for ${TUNING.extraTwistsCost}</button><button class="mg-link" id="s-end">End level</button>`,
      null
    );
    this.bind(el, "s-more", () => {
      this.host.addCoins(-TUNING.extraTwistsCost);
      this.twistLimit += TUNING.extraTwists;
      this.host.sound("buy");
      this.closeSheet();
      accept();
    });
    this.bind(el, "s-end", () => {
      this.closeSheet();
      decline();
    });
    return true;
  }
  showResult(r) {
    const l = this.level;
    const g = this.goal;
    document.body.classList.add("mg-result");
    this.$("mg-top").hidden = true;
    this.$("mg-dock").hidden = true;
    if (!r.won) this.eco.loseLife();
    const bonus = this.eco.recordRound(r);
    if (!r.won) {
      this.host.sound("fail");
      const lives = this.eco.lives();
      const el2 = this.sheet(
        `<h2>So close!</h2><div class="mg-goal">${GOAL_ICON[g.kind]}<div><b>${goalProgress(g, r)} of ${g.target}</b><span>${goalBroken(g, r) ? "Too many pieces hit the table." : g.title}</span></div></div>
        <div class="mg-facts"><span>${ICON.broken}1 life lost, ${lives} left</span></div><p>${g.hint}</p><button class="mg-btn" id="s-again">Try again</button><button class="mg-link" id="s-map">Back to map</button>`,
        null
      );
      this.bind(el2, "s-again", () => this.openLevel(l, true));
      this.bind(el2, "s-map", () => this.host.exitToHome());
      return;
    }
    const last = l >= LEVELS.length;
    const chest = this.eco.chest(this.host.totalStars());
    const newBoost = last ? null : this.eco.nextIntro(l + 1, !!LEVELS[l].glass.motion);
    const el = this.sheet(
      `<div class="mg-stars pop">${[1, 2, 3].map((k) => star(k <= r.stars)).join("")}</div><h2>${r.stars === 3 ? "Perfect!" : r.stars === 2 ? "Delicious!" : "Nice pour!"}</h2>
      <p>${r.caught} pieces landed in ${r.twists} twist${r.twists === 1 ? "" : "s"}.</p>
      <div class="mg-facts"><span>${ICON.coin}+${r.coins}</span>${bonus ? `<span>${ICON.gift}${this.eco.streak} wins in a row +${bonus}</span>` : ""}</div>
      <div class="mg-row">${ICON.chest}<div><b>${chest.ready ? "Star chest ready!" : "Star chest"}</b><div class="mg-prog"><i style="width:${chest.have / chest.need * 100}%"></i><u>${chest.have}/${chest.need}</u></div></div></div>
      ${newBoost ? `<p><b>A new power</b> is waiting in the next level.</p>` : ""}
      <button class="mg-btn" id="s-next">${last ? "Back to map" : `Level ${l + 1}`}</button>
      <button class="mg-link" id="s-replay">${r.stars < 3 ? "Replay for 3 stars" : "Play again"}</button><button class="mg-link" id="s-map">Map</button>`,
      null
    );
    this.burst();
    for (let i = 0; i < r.stars; i++) window.setTimeout(() => this.host.sound("star"), 250 + i * 250);
    this.bind(el, "s-next", () => last ? this.host.exitToHome() : this.openLevel(l + 1));
    this.bind(el, "s-replay", () => this.openLevel(l));
    this.bind(el, "s-map", () => this.host.exitToHome());
  }
  /** Leaving a level after twisting costs a life, like missing the goal. */
  abandon(twists) {
    if (!this.round || document.body.classList.contains("mg-result")) return;
    if (twists > 0) {
      this.eco.loseLife();
      this.toast("Level left, 1 life lost");
    } else {
      for (const id of this.boosts) if (id !== this.freeUsed) this.eco.add(id, 1);
    }
  }
  toastEl = null;
  toast(text) {
    this.toastEl?.remove();
    const t = document.createElement("div");
    t.textContent = text;
    t.setAttribute("role", "status");
    t.style.cssText = "position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:41;background:#4a2340;color:#fff;border-radius:20px;padding:12px 20px;font-weight:700;white-space:nowrap;pointer-events:none";
    this.root.append(t);
    this.toastEl = t;
    window.setTimeout(() => t.remove(), 1700);
  }
  /** Short confetti burst on its own small canvas; removed when done */
  burst() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    this.root.querySelector("#mg-fx")?.remove();
    const c = document.createElement("canvas");
    c.id = "mg-fx";
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    this.root.append(c);
    const x = c.getContext("2d");
    const cols = ["#f0447c", "#ffc93c", "#17b3a3", "#8a5be0", "#ff8c42", "#ffffff"];
    const p = Array.from({ length: 90 }, (_, i) => ({
      x: c.width * (i % 2 ? 0.05 : 0.95),
      y: c.height * 0.62,
      vx: (i % 2 ? 1 : -1) * (80 + Math.random() * 330),
      vy: -380 - Math.random() * 480,
      r: Math.random() * 6,
      s: 5 + Math.random() * 7,
      c: cols[i % 6]
    }));
    let last = performance.now();
    const t0 = last;
    const step = (now) => {
      const dt = Math.min(0.04, (now - last) / 1e3);
      last = now;
      x.clearRect(0, 0, c.width, c.height);
      for (const q of p) {
        q.vy += 900 * dt;
        q.vx *= 1 - dt;
        q.x += q.vx * dt;
        q.y += q.vy * dt;
        q.r += dt * 7;
        x.save();
        x.translate(q.x, q.y);
        x.rotate(q.r);
        x.fillStyle = q.c;
        x.fillRect(-q.s / 2, -q.s / 4, q.s, q.s / 2 * Math.abs(Math.cos(q.r * 1.7)) + 1);
        x.restore();
      }
      if (now - t0 < 2200) requestAnimationFrame(step);
      else c.remove();
    };
    requestAnimationFrame(step);
  }
};

// src/replaySystem.ts
import * as THREE14 from "three";
var MAX_RING_FRAMES = 180;
var RECORD_INTERVAL_STEPS = 2;
var MIN_CLIP_DURATION = 1.15;
var MAX_CLIP_DURATION = 2.45;
var SLOW_MO_APEX_RATE = 0.48;
function smoothstep2(edge0, edge1, x) {
  const t = THREE14.MathUtils.clamp((x - edge0) / Math.max(1e-5, edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}
function cloneFrame(src) {
  return {
    time: src.time,
    twist: src.twist,
    bend: src.bend,
    tiltX: src.tiltX,
    tiltZ: src.tiltZ,
    glassX: src.glassX,
    glassZ: src.glassZ,
    liquidFill: src.liquidFill,
    cubes: src.cubes.map((c) => ({ ...c }))
  };
}
var ReplaySystem = class {
  ring = [];
  stepCounter = 0;
  locked = false;
  recentPopTimes = [];
  recentSplashTimes = [];
  pendingCapture = null;
  savedClip = null;
  playing = false;
  playbackTime = 0;
  // Scratch objects to avoid per-frame allocations during playback
  _qA = new THREE14.Quaternion();
  _qB = new THREE14.Quaternion();
  _qOut = new THREE14.Quaternion();
  _camPos = new THREE14.Vector3();
  _camLook = new THREE14.Vector3();
  _interpFrame = {
    time: 0,
    twist: 0,
    bend: 0,
    tiltX: 0,
    tiltZ: 0,
    glassX: 0,
    glassZ: 0,
    liquidFill: 0,
    cubes: []
  };
  // Optional MediaRecorder state for Save / Share Clip
  recorder = null;
  recordedChunks = [];
  recordingExport = false;
  onExportComplete = null;
  reset() {
    this.stopPlayback();
    this.ring.length = 0;
    this.recentPopTimes.length = 0;
    this.recentSplashTimes.length = 0;
    this.stepCounter = 0;
    this.locked = false;
    this.pendingCapture = null;
    this.savedClip = null;
  }
  hasClip() {
    return this.savedClip !== null && this.savedClip.frames.length >= 8;
  }
  getClipLabel() {
    return this.savedClip?.label ?? null;
  }
  isPlaying() {
    return this.playing;
  }
  isExporting() {
    return this.recordingExport;
  }
  recordPopEvent(elapsedSec) {
    if (this.playing || this.locked) return;
    this.recentPopTimes.push(elapsedSec);
    const cutoff = elapsedSec - 7;
    while (this.recentPopTimes.length > 0 && this.recentPopTimes[0] < cutoff) {
      this.recentPopTimes.shift();
    }
  }
  recordSplashEvent(elapsedSec) {
    if (this.playing || this.locked) return;
    this.recentSplashTimes.push(elapsedSec);
    const cutoff = elapsedSec - 7;
    while (this.recentSplashTimes.length > 0 && this.recentSplashTimes[0] < cutoff) {
      this.recentSplashTimes.shift();
    }
  }
  recordStep(dt, elapsedSec, deform, glassX, glassZ, liquidFill, cubeMeshes) {
    if (this.playing || this.locked) return;
    this.stepCounter++;
    if (this.stepCounter % RECORD_INTERVAL_STEPS === 0) {
      const frame = {
        time: elapsedSec,
        twist: deform.twist,
        bend: deform.bend,
        tiltX: deform.tiltX,
        tiltZ: deform.tiltZ,
        glassX,
        glassZ,
        liquidFill,
        cubes: cubeMeshes.map((m) => ({
          x: m.position.x,
          y: m.position.y,
          z: m.position.z,
          qx: m.quaternion.x,
          qy: m.quaternion.y,
          qz: m.quaternion.z,
          qw: m.quaternion.w,
          visible: m.visible
        }))
      };
      this.ring.push(frame);
      if (this.ring.length > MAX_RING_FRAMES) {
        this.ring.shift();
      }
    }
    if (this.pendingCapture) {
      this.pendingCapture.remainingDelay -= dt;
      if (this.pendingCapture.remainingDelay <= 0) {
        this.finalizeCapture();
      }
    }
  }
  /**
   * Queues a highlight capture when a qualifying pop/landing occurs.
   * Waits `followThroughSec` so the splash settles inside the clip before freezing it.
   */
  markHighlight(label, priority, focusPos, followThroughSec = 0.55, triggerTimeSec) {
    if (this.playing || this.locked) return;
    if (this.savedClip && priority < this.savedClip.priority) return;
    if (this.pendingCapture && priority < this.pendingCapture.priority) return;
    const fallbackTime = this.ring.length > 0 ? this.ring[this.ring.length - 1].time : 0;
    const triggerTime = triggerTimeSec ?? fallbackTime;
    this.pendingCapture = {
      label,
      priority,
      focusPos: focusPos.clone(),
      triggerTime,
      remainingDelay: Math.max(0.08, followThroughSec)
    };
  }
  /**
   * Upgrades the label/priority of the already-captured (or pending) popping clip
   * when a post-action milestone fires (e.g. Perfect One-Twist, Perfect Glass Pour,
   * Golden Streak Complete), WITHOUT overwriting the clip with idle waiting frames.
   */
  upgradeHighlightLabel(label, priority) {
    if (this.pendingCapture) {
      if (priority >= this.pendingCapture.priority) {
        this.pendingCapture.label = label;
        this.pendingCapture.priority = priority;
      }
      return;
    }
    if (this.savedClip) {
      if (priority >= this.savedClip.priority) {
        this.savedClip.label = label;
        this.savedClip.priority = priority;
      }
      return;
    }
    if (this.ring.length >= 8 && this.recentPopTimes.length > 0) {
      const lastPop = this.recentPopTimes[this.recentPopTimes.length - 1];
      const lastSplash = this.recentSplashTimes.length > 0 ? this.recentSplashTimes[this.recentSplashTimes.length - 1] : lastPop + 0.55;
      this.pendingCapture = {
        label,
        priority,
        focusPos: new THREE14.Vector3(0, 1.4, 0.5),
        triggerTime: Math.max(lastPop + 0.35, lastSplash),
        remainingDelay: 0
      };
      this.finalizeCapture();
    }
  }
  /** Immediately commits any pending capture (e.g. right when round finishes) */
  flushPendingCapture() {
    if (this.pendingCapture) {
      this.finalizeCapture();
    }
  }
  /**
   * Freezes the replay buffer at round settle / completion so waiting on the
   * summary screen (or before Serve Drink) never overwrites the highlight clip.
   */
  lockBuffer() {
    this.flushPendingCapture();
    this.locked = true;
  }
  hasMeaningfulAction(frames, startTime, endTime) {
    for (const pt of this.recentPopTimes) {
      if (pt >= startTime - 0.15 && pt <= endTime + 0.05) {
        return true;
      }
    }
    let maxFlex = 0;
    for (const f of frames) {
      const flex = Math.hypot(f.twist, f.bend);
      if (flex > maxFlex) maxFlex = flex;
    }
    if (maxFlex > 0.16) return true;
    if (frames.length >= 2) {
      const first = frames[0];
      const last = frames[frames.length - 1];
      const n = Math.min(first.cubes.length, last.cubes.length);
      for (let i = 0; i < n; i++) {
        const a = first.cubes[i];
        const b = last.cubes[i];
        const dist2 = Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
        if (dist2 > 0.38) return true;
      }
    }
    return false;
  }
  finalizeCapture() {
    const pending = this.pendingCapture;
    this.pendingCapture = null;
    if (!pending || this.ring.length < 8) return;
    const firstRingTime = this.ring[0].time;
    const lastRingTime = this.ring[this.ring.length - 1].time;
    const targetEnd = Math.min(lastRingTime, pending.triggerTime + 0.62);
    let burstStartPop = null;
    for (let i = this.recentPopTimes.length - 1; i >= 0; i--) {
      const pt = this.recentPopTimes[i];
      if (pt <= pending.triggerTime + 0.08 && pt >= pending.triggerTime - 2.1) {
        burstStartPop = pt;
      }
    }
    let targetStart;
    if (burstStartPop !== null) {
      targetStart = Math.max(firstRingTime, burstStartPop - 0.36);
      for (let i = this.ring.length - 1; i >= 0; i--) {
        const f = this.ring[i];
        if (f.time > burstStartPop) continue;
        if (f.time < burstStartPop - 0.62) break;
        if (Math.abs(f.twist) > 0.06 || Math.abs(f.bend) > 0.06) {
          targetStart = Math.min(targetStart, f.time);
        }
      }
    } else {
      targetStart = Math.max(firstRingTime, targetEnd - 1.9);
    }
    if (targetEnd - targetStart > MAX_CLIP_DURATION) {
      targetStart = Math.max(firstRingTime, targetEnd - MAX_CLIP_DURATION);
    } else if (targetEnd - targetStart < MIN_CLIP_DURATION) {
      targetStart = Math.max(firstRingTime, targetEnd - MIN_CLIP_DURATION);
    }
    let startIdx = 0;
    while (startIdx < this.ring.length - 8 && this.ring[startIdx].time < targetStart) {
      startIdx++;
    }
    let endIdx = this.ring.length - 1;
    while (endIdx > startIdx + 7 && this.ring[endIdx].time > targetEnd) {
      endIdx--;
    }
    const rawSlice = this.ring.slice(startIdx, endIdx + 1);
    if (rawSlice.length < 8) return;
    if (this.savedClip && !this.hasMeaningfulAction(rawSlice, targetStart, targetEnd)) {
      return;
    }
    const frames = rawSlice.map(cloneFrame);
    const t0 = frames[0].time;
    for (const f of frames) {
      f.time -= t0;
    }
    const duration = Math.max(0.5, frames[frames.length - 1].time);
    this.savedClip = {
      label: pending.label,
      priority: pending.priority,
      focusPos: pending.focusPos,
      frames,
      duration
    };
  }
  startPlayback() {
    this.flushPendingCapture();
    if (!this.savedClip || this.savedClip.frames.length < 4) return false;
    this.playing = true;
    this.playbackTime = 0;
    return true;
  }
  stopPlayback() {
    this.playing = false;
    this.playbackTime = 0;
    if (this.recorder && this.recorder.state === "recording") {
      try {
        this.recorder.stop();
      } catch {
      }
    }
  }
  stepPlayback(rawDt, aspect = 16 / 9) {
    if (!this.playing || !this.savedClip) return null;
    const clip = this.savedClip;
    const progressBefore = THREE14.MathUtils.clamp(this.playbackTime / clip.duration, 0, 1);
    const speedCurve = progressBefore < 0.24 ? THREE14.MathUtils.lerp(0.88, SLOW_MO_APEX_RATE, smoothstep2(0, 0.24, progressBefore)) : progressBefore > 0.74 ? THREE14.MathUtils.lerp(SLOW_MO_APEX_RATE, 0.8, smoothstep2(0.74, 1, progressBefore)) : SLOW_MO_APEX_RATE;
    this.playbackTime += rawDt * speedCurve;
    const finished = this.playbackTime >= clip.duration;
    const clampedT = Math.min(clip.duration, this.playbackTime);
    const progress = THREE14.MathUtils.clamp(clampedT / clip.duration, 0, 1);
    const frames = clip.frames;
    let idx = 0;
    while (idx < frames.length - 2 && frames[idx + 1].time < clampedT) {
      idx++;
    }
    const a = frames[idx];
    const b = frames[Math.min(frames.length - 1, idx + 1)];
    const span = Math.max(1e-5, b.time - a.time);
    const alpha = THREE14.MathUtils.clamp((clampedT - a.time) / span, 0, 1);
    this._interpFrame.time = clampedT;
    this._interpFrame.twist = THREE14.MathUtils.lerp(a.twist, b.twist, alpha);
    this._interpFrame.bend = THREE14.MathUtils.lerp(a.bend, b.bend, alpha);
    this._interpFrame.tiltX = THREE14.MathUtils.lerp(a.tiltX, b.tiltX, alpha);
    this._interpFrame.tiltZ = THREE14.MathUtils.lerp(a.tiltZ, b.tiltZ, alpha);
    this._interpFrame.glassX = THREE14.MathUtils.lerp(a.glassX, b.glassX, alpha);
    this._interpFrame.glassZ = THREE14.MathUtils.lerp(a.glassZ, b.glassZ, alpha);
    this._interpFrame.liquidFill = THREE14.MathUtils.lerp(a.liquidFill, b.liquidFill, alpha);
    const cubeCount = Math.min(a.cubes.length, b.cubes.length);
    if (this._interpFrame.cubes.length !== cubeCount) {
      this._interpFrame.cubes = new Array(cubeCount);
      for (let i = 0; i < cubeCount; i++) {
        this._interpFrame.cubes[i] = { x: 0, y: 0, z: 0, qx: 0, qy: 0, qz: 0, qw: 1, visible: true };
      }
    }
    for (let i = 0; i < cubeCount; i++) {
      const ca3 = a.cubes[i];
      const cb = b.cubes[i];
      const out = this._interpFrame.cubes[i];
      out.x = THREE14.MathUtils.lerp(ca3.x, cb.x, alpha);
      out.y = THREE14.MathUtils.lerp(ca3.y, cb.y, alpha);
      out.z = THREE14.MathUtils.lerp(ca3.z, cb.z, alpha);
      this._qA.set(ca3.qx, ca3.qy, ca3.qz, ca3.qw);
      this._qB.set(cb.qx, cb.qy, cb.qz, cb.qw);
      this._qOut.copy(this._qA).slerp(this._qB, alpha);
      out.qx = this._qOut.x;
      out.qy = this._qOut.y;
      out.qz = this._qOut.z;
      out.qw = this._qOut.w;
      out.visible = ca3.visible && cb.visible;
    }
    const ease = smoothstep2(0, 1, progress);
    const portraitPull = aspect < 0.85 ? THREE14.MathUtils.lerp(1.26, 1.4, THREE14.MathUtils.clamp((0.65 - aspect) / 0.22, 0, 1)) : aspect < 1.15 ? 1.12 : 1;
    const glassX = this._interpFrame.glassX;
    const glassZ = this._interpFrame.glassZ;
    const lookX = THREE14.MathUtils.lerp(glassX * 0.45, glassX, ease);
    const lookY = THREE14.MathUtils.lerp(2.05, 1.38, ease);
    const lookZ = THREE14.MathUtils.lerp(-0.12, glassZ * 0.82, ease);
    const sweepAngle = THREE14.MathUtils.lerp(-0.32, 0.26, ease);
    const radius = THREE14.MathUtils.lerp(5.55, 4.65, ease) * portraitPull;
    const camY = THREE14.MathUtils.lerp(4.35, 3.25, ease) * (aspect < 0.85 ? 1.1 : 1);
    this._camPos.set(
      lookX + Math.sin(sweepAngle) * radius,
      camY,
      lookZ + Math.cos(sweepAngle) * radius
    );
    this._camLook.set(lookX, lookY, lookZ);
    if (finished) {
      this.playing = false;
      if (this.recorder && this.recorder.state === "recording") {
        try {
          this.recorder.stop();
        } catch {
        }
      }
    }
    return {
      frame: this._interpFrame,
      progress,
      camPos: this._camPos,
      camLookAt: this._camLook,
      finished
    };
  }
  /**
   * Captures the slow-motion replay directly from the WebGL canvas into a WebM clip
   * (with Web Share API support on mobile and graceful PNG fallback if MediaRecorder is unavailable).
   */
  startExportClip(canvas, onDone) {
    if (!this.hasClip() || this.recordingExport) return false;
    this.onExportComplete = onDone;
    const captureStreamFn = canvas.captureStream;
    if (typeof MediaRecorder === "undefined" || typeof captureStreamFn !== "function") {
      this.downloadPngFallback(canvas, onDone);
      return false;
    }
    const mimeCandidates = [
      "video/webm;codecs=vp9",
      "video/webm;codecs=vp8",
      "video/webm"
    ];
    const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) ?? "";
    try {
      const stream = captureStreamFn.call(canvas, 30);
      this.recordedChunks = [];
      const rec = mimeType ? new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 25e5 }) : new MediaRecorder(stream);
      rec.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          this.recordedChunks.push(ev.data);
        }
      };
      rec.onstop = () => {
        this.recordingExport = false;
        this.recorder = null;
        stream.getTracks().forEach((t) => t.stop());
        const blob2 = new Blob(this.recordedChunks, { type: mimeType || "video/webm" });
        this.recordedChunks = [];
        this.deliverBlob(blob2, "perfect-drink-replay.webm", mimeType || "video/webm");
      };
      this.recorder = rec;
      this.recordingExport = true;
      this.startPlayback();
      rec.start(100);
      return true;
    } catch {
      this.recordingExport = false;
      this.downloadPngFallback(canvas, onDone);
      return false;
    }
  }
  async deliverBlob(blob2, filename, mimeType) {
    const cb = this.onExportComplete;
    this.onExportComplete = null;
    if (blob2.size === 0) {
      cb?.("Could not capture clip");
      return;
    }
    try {
      const file = new File([blob2], filename, { type: mimeType });
      const nav = navigator;
      if (typeof nav.share === "function" && (!nav.canShare || nav.canShare({ files: [file] }))) {
        await nav.share({
          title: "Make the Perfect Drink \u2014 Highlight Replay",
          text: this.savedClip ? `${this.savedClip.label} in Make the Perfect Drink!` : "Check out this pop!",
          files: [file]
        });
        cb?.("Replay clip shared!");
        return;
      }
    } catch {
    }
    try {
      const url = URL.createObjectURL(blob2);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 4e3);
      cb?.("Replay clip saved!");
    } catch {
      cb?.("Replay ready");
    }
  }
  downloadPngFallback(canvas, onDone) {
    try {
      const dataUrl = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = "perfect-drink-moment.png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      onDone("Snapshot saved!");
    } catch {
      onDone("Clip export unavailable");
    }
  }
};

// src/game.ts
var FIXED_DT = 1 / 60;
var GOLDEN_MODE_DURATION = 10;
var LIGHTING_MODE_STORAGE_KEY = "pop_the_tray_lighting_mode_v1";
var ECO_MODE_STORAGE_KEY = "pop_the_tray_eco_mode_v1";
var GARNISH_CYCLE = ["cherry", "citrus_wedge", "umbrella"];
var DAY_BG_COLOR = new THREE15.Color("#fff9f0");
var SUNSET_BG_COLOR = new THREE15.Color("#ffd59e");
var NIGHT_BG_COLOR = new THREE15.Color(395542);
var DAY_HEMI_SKY = new THREE15.Color("#dceeff");
var DAY_HEMI_GROUND = new THREE15.Color("#946339");
var SUNSET_HEMI_SKY = new THREE15.Color("#ffcca8");
var SUNSET_HEMI_GROUND = new THREE15.Color("#a65e3c");
var NIGHT_HEMI_SKY = new THREE15.Color(725030);
var NIGHT_HEMI_GROUND = new THREE15.Color(461076);
var DAY_KEY_COLOR = new THREE15.Color("#fff8e7");
var SUNSET_KEY_COLOR = new THREE15.Color("#ffd28a");
var NIGHT_KEY_COLOR = new THREE15.Color("#5a7cc4");
var DAY_KEY_POS = new THREE15.Vector3(3.6, 7.6, 3.2);
var SUNSET_KEY_POS = new THREE15.Vector3(6.8, 2.35, 2.6);
var NIGHT_KEY_POS = new THREE15.Vector3(-3.2, 7.2, 2.8);
var DAY_RIM_COLOR = new THREE15.Color("#fff4e0");
var SUNSET_RIM_COLOR = new THREE15.Color("#ffbe8a");
var NIGHT_RIM_COLOR = new THREE15.Color("#ffb732");
var DAY_RIM_POS = new THREE15.Vector3(-4.2, 4.2, -3.4);
var SUNSET_RIM_POS = new THREE15.Vector3(-5.2, 3, -2.6);
var NIGHT_RIM_POS = new THREE15.Vector3(-3.8, 3.2, -4.4);
function bootStep(progress) {
  window.__splash?.step(progress);
  return new Promise((done) => window.setTimeout(done, 24));
}
var PerfectDrinkGame = class {
  canvas;
  renderer;
  scene;
  camera;
  composer = null;
  bloomPass = null;
  timer = new THREE15.Timer();
  sound = new SoundEngine();
  hud;
  replay = new ReplaySystem();
  backdrop = new Backdrop();
  meta;
  world;
  eventQueue;
  envRig;
  tray = null;
  cubeSystem = null;
  iceShowcase = null;
  showcaseOpen = false;
  cubeMeshes = [];
  stackedSystems = [];
  envMapTex = null;
  nightEnvMapTex = null;
  // Lighting rig & Golden Hour / Night Mode state
  hemiLight = null;
  keyLight = null;
  rimLight = null;
  lightingMode = "daylight";
  goldenHourBlend = 0;
  goldenHourTarget = 0;
  nightBlend = 0;
  nightTarget = 0;
  // Performance & hardware acceleration telemetry
  isMobileDevice;
  webgpuSupported;
  hardwareAccelerated;
  rendererBackend;
  ecoMode = false;
  lastRenderMs = 0;
  /** Performance-clock time until which a paused scene keeps drawing (then it freezes) */
  redrawUntilMs = 0;
  frameClockMs = 0;
  lastBusySec = 0;
  wasModalOpen = false;
  shadowTick = 0;
  currentLevelIndex = 0;
  currentLevel = LEVELS[0];
  activeDaily = null;
  selectedGlassId = "tumbler";
  selectedDrinkId = "fizzy_cola";
  // Seeded RNG state (randomized per session & attempt; deterministic for Daily Challenge)
  customSeedOverride = null;
  currentSeed = 0;
  // Endless Mode state
  isEndless = false;
  endlessRunSeed = 1;
  endlessStartDrinkIdx = 0;
  endlessWaveSpec = null;
  endlessWave = 1;
  endlessWavesCleared = 0;
  endlessDrinksStacked = 0;
  endlessMisses = 0;
  endlessPiecesCaught = 0;
  endlessGoldenCaught = 0;
  endlessRunCoins = 0;
  endlessRunCoinsBanked = 0;
  endlessMaxCombo = 0;
  endlessRunStartBestWave = 0;
  endlessWaveTransitionTimer = 0;
  endlessWaveTransitionPending = false;
  endlessPendingDrinkServe = false;
  endlessRunOverTriggered = false;
  endlessRunOverDelay = 0;
  // Perfect Glass Challenge state
  isPerfectGlass = false;
  perfectGlassStageIndex = 0;
  activePerfectGlassStage = null;
  // Golden Pop Streak state
  goldenModeActive = false;
  goldenModeTimer = 0;
  goldenMultiplier = 1;
  goldenMaxMultiplier = 1;
  goldenStreakPops = 0;
  goldenStreakCompleted = false;
  goldenStreakBonusCoins = 0;
  goldenStreakBonusScore = 0;
  // Rainbow Ice state
  rainbowLiquidEnabled = true;
  rainbowCaughtCount = 0;
  /** The rainbow piece has touched the drink and coloured it */
  rainbowMixed = false;
  notesOwed = 0;
  /** What each caught piece does when it meets the drink. `wait` is for the rare piece that stays dry on top of the others */
  onTouch = [];
  rainbowBonusCoins = 0;
  rainbowBonusScore = 0;
  // Frozen Surprise state
  surpriseCaughtCount = 0;
  surpriseBonusCoins = 0;
  surpriseBonusScore = 0;
  surpriseLabels = [];
  // Fizz Explosion state
  fizzLevel = 0;
  fizzPeak = 0;
  fizzOverflows = 0;
  fizzOverflowCooldown = 0;
  lastSplashTimeSec = -10;
  // Satisfying Replay state
  replayReturnScreen = "playing";
  replayCamPos = new THREE15.Vector3();
  replayCamLook = new THREE15.Vector3();
  replayDeformScratch = {
    twist: 0,
    bend: 0,
    tiltX: 0,
    tiltZ: 0,
    effort: 0,
    snapSpeed: 0
  };
  screen = "title";
  paused = false;
  ready = false;
  rafId = 0;
  elapsedSec = 0;
  accumulator = 0;
  // Tray spring deformation state
  deform = {
    twist: 0,
    bend: 0,
    tiltX: 0,
    tiltZ: 0,
    effort: 0,
    snapSpeed: 0
  };
  twistVel = 0;
  bendVel = 0;
  tiltXVel = 0;
  tiltZVel = 0;
  targetTwist = 0;
  targetBend = 0;
  targetTiltX = 0;
  targetTiltZ = 0;
  // Input state
  pointers = /* @__PURE__ */ new Map();
  keysDown = /* @__PURE__ */ new Set();
  primaryGrabSide = 0;
  initialPinchDist = 0;
  grabPeakEffort = 0;
  grabPoppedCount = 0;
  grabCountedTwist = false;
  // Test pulse helper (for deterministic playtests)
  testPulseTimer = 0;
  testPulseTwist = 0;
  testPulseBend = 0;
  // Round stats & juice
  twists = 0;
  currentTwistId = 0;
  twistLandings = /* @__PURE__ */ new Map();
  maxCombo = 0;
  garnishTriggered = false;
  score = 0;
  lastStars = 0;
  perfectOneTwist = false;
  settleFinishDelay = 0;
  dailyFailed = false;
  dailyFailReason = null;
  dailyFailDelay = 0;
  announcedOneLeft = false;
  lastAggressiveToastAt = -10;
  cameraShake = 0;
  bombStep = 0;
  tuneEnded = false;
  /** Rainbow ice landed: the lights went down for the rest of this drink */
  rainbowDusk = false;
  titleCameraShift = 0;
  cameraBasePos = new THREE15.Vector3(0, 5.15, 5.25);
  cameraLookAt = new THREE15.Vector3(0, 1.36, 0.14);
  _camTarget = new THREE15.Vector3();
  _glassCenterTop = new THREE15.Vector3();
  state = {
    screen: "title",
    levelId: LEVELS[0].id,
    levelIndex: LEVELS[0].index,
    levelName: LEVELS[0].name,
    levelCount: LEVELS.length,
    highestUnlockedLevel: 1,
    totalStars: 0,
    pendingSessionCoins: 0,
    tutorialActive: false,
    tutorialStep: 0,
    trayShape: LEVELS[0].tray.shape ?? "rectangle",
    isDaily: false,
    dailyDateKey: null,
    dailyConstraintId: null,
    dailyConstraintName: null,
    dailyFailed: false,
    dailyFailReason: null,
    dailyStreak: 0,
    dailyCompletedToday: false,
    isEndless: false,
    endlessWave: 1,
    endlessWavesCleared: 0,
    endlessDrinksStacked: 0,
    endlessMisses: 0,
    endlessMaxMisses: ENDLESS_MAX_MISSES,
    endlessRunCoins: 0,
    endlessBestWave: 0,
    isPerfectGlass: false,
    perfectGlassStageIndex: 0,
    perfectGlassTargetPct: 65,
    perfectGlassFillPct: 0,
    score: 0,
    stars: 0,
    coins: 0,
    selectedGlassId: "tumbler",
    selectedDrinkId: "fizzy_cola",
    lives: 1,
    cubesInGlass: 0,
    cubesSeated: LEVELS[0].ice.count,
    cubesMissed: 0,
    totalCubes: LEVELS[0].ice.count,
    goldenCaught: 0,
    goldenTotal: 0,
    rainbowCaught: 0,
    rainbowTotal: 0,
    currentSeed: 0,
    shatteredCount: 0,
    condensationLevel: 0.08,
    hardwareAccelerated: true,
    webgpuSupported: false,
    rendererBackend: "webgl2",
    lightingMode: "daylight",
    ecoMode: false,
    rainbowLiquidEnabled: true,
    rainbowLiquidMix: 0,
    goldenModeActive: false,
    goldenModeTimeLeft: 0,
    goldenMultiplier: 1,
    goldenStreakPops: 0,
    goldenStreakCompleted: false,
    surpriseTotal: 0,
    surpriseRevealed: 0,
    fizzLevel: 0,
    fizzOverflows: 0,
    hasReplay: false,
    replayActive: false,
    replayLabel: null,
    showcaseOpen: false,
    maxCombo: 0,
    garnishVisible: false,
    twists: 0,
    parTwists: LEVELS[0].parTwists,
    effort: 0,
    perfectOneTwist: false,
    player: {
      twist: 0,
      bend: 0,
      grabbing: false
    }
  };
  constructor(canvas) {
    this.canvas = canvas;
    this.isMobileDevice = typeof window !== "undefined" && (window.matchMedia?.("(pointer: coarse)").matches ?? false) || typeof navigator !== "undefined" && ((navigator.maxTouchPoints ?? 0) > 0 || /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent ?? ""));
    this.webgpuSupported = typeof navigator !== "undefined" && "gpu" in navigator;
    this.renderer = new THREE15.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: this.isMobileDevice ? "default" : "high-performance",
      stencil: false,
      preserveDrawingBuffer: false,
      precision: "highp"
    });
    let isSoftwareGpu = false;
    try {
      const gl = this.renderer.getContext();
      const dbg = gl.getExtension("WEBGL_debug_renderer_info");
      const gpuName = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? "") : "";
      isSoftwareGpu = /swiftshader|llvmpipe|software|mesa offscreen/i.test(gpuName);
    } catch {
      isSoftwareGpu = false;
    }
    this.hardwareAccelerated = !isSoftwareGpu;
    this.rendererBackend = this.webgpuSupported ? "webgl2-gpu-ready" : "webgl2";
    this.ecoMode = this.readSavedEcoMode();
    this.applyRendererPixelRatio();
    this.renderer.transmissionResolutionScale = isSoftwareGpu || this.isMobileDevice || this.ecoMode ? 0.5 : 0.75;
    this.renderer.outputColorSpace = THREE15.SRGBColorSpace;
    this.renderer.toneMapping = THREE15.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE15.PCFShadowMap;
    this.scene = new THREE15.Scene();
    this.scene.background = DAY_BG_COLOR.clone();
    this.scene.fog = new THREE15.Fog(DAY_BG_COLOR.getHex(), 12, 26);
    this.camera = new THREE15.PerspectiveCamera(38, 16 / 9, 0.1, 60);
    this.lightingMode = this.readSavedLightingMode();
    this.goldenHourTarget = this.lightingMode === "golden_hour" ? 1 : 0;
    this.goldenHourBlend = this.goldenHourTarget;
    this.nightTarget = this.lightingMode === "night" ? 1 : 0;
    this.nightBlend = this.nightTarget;
    this.rainbowLiquidEnabled = true;
    this.hud = new HudController({
      onStart: () => this.startGame(),
      onStartTutorial: () => this.startTutorialFromMenu(),
      onStartDaily: () => this.startDailyChallenge(),
      onStartEndless: () => this.startEndlessMode(),
      onStartPerfectGlass: () => this.startPerfectGlass(),
      onServePerfectGlass: () => this.servePerfectGlass(),
      onPlayReplay: () => {
        this.playReplay();
      },
      onStopReplay: () => this.stopReplay(),
      onShareReplay: () => this.shareReplayClip(),
      onBackToMenu: () => this.backToMenu(),
      onReset: () => this.resetRound(),
      onNextLevel: () => this.nextLevel(),
      onSelectLevel: (idx) => this.selectLevel(idx, true, false),
      onSelectGlass: (glassId) => this.applyGlassAndDrink(glassId, this.selectedDrinkId),
      onSelectDrink: (drinkId) => this.applyGlassAndDrink(this.selectedGlassId, drinkId),
      onShopPurchase: () => {
        this.sound.unlockAndStartBgm();
        this.sound.playShopBuy();
      },
      onToggleMute: () => {
        const muted = this.sound.toggleMute();
        if (!muted) this.sound.playUiClick();
        return muted;
      },
      onToggleLightingMode: () => this.toggleLightingMode(),
      onToggleNightMode: () => this.toggleNightMode(),
      onToggleEcoMode: () => this.toggleEcoMode(),
      onOpenShowcase: () => this.openIceShowcase(),
      onCloseShowcase: () => this.closeIceShowcase(),
      onShowcasePage: () => this.flipShowcasePage(),
      onExportShowcase: () => {
        this.exportIceShowcasePng();
      },
      onUiClick: () => {
        this.sound.unlockAndStartBgm();
        this.sound.playUiClick();
      }
    });
    this.meta = new MetaUi({
      coins: () => this.hud.getCoins(),
      addCoins: (n) => this.hud.addCoins(n),
      starsOf: (level) => this.hud.getLevelRecord(LEVELS[level - 1].id).bestStars,
      totalStars: () => this.hud.getTotalStars().earned,
      highestLevel: () => this.hud.getHighestUnlockedLevel(),
      play: (level) => this.selectLevel(level - 1, true, false),
      exitToHome: () => this.backToMenu(),
      openSkins: () => this.hud.openShop(),
      mode: (id) => {
        if (id === "daily") this.startDailyChallenge();
        else if (id === "endless") this.startEndlessMode();
        else this.startPerfectGlass();
      },
      legacyClick: (id) => document.getElementById(id)?.click(),
      resetProgress: () => this.hud.resetProgress(),
      setModal: (open) => this.hud.setExternalModal(open),
      applyBooster: (id) => this.applyBooster(id),
      sound: (id) => {
        this.sound.unlockAndStartBgm();
        if (id === "tap") this.sound.playUiClick();
        else if (id === "buy") this.sound.playShopBuy();
        else if (id === "chest") this.sound.playSurpriseReveal();
        else if (id === "fail") this.sound.playConstraintFailed();
        else this.sound.playComboChime(4);
      }
    });
    const toMap = (id) => document.getElementById(id)?.addEventListener(
      "click",
      (e) => {
        e.stopImmediatePropagation();
        this.backToMenu();
      },
      true
    );
    ["btn-levels", "btn-summary-levels"].forEach(toMap);
    this.hud.setMutedIcon(this.sound.isMuted());
    this.hud.setLightingModeUi(this.lightingMode);
    this.hud.setEcoModeUi(this.ecoMode);
    this.handleResize();
    this.bindEvents();
  }
  boostGlass(level, id) {
    const g = level.glass;
    if (id === "still") return { ...level, glass: { ...g, motion: void 0 } };
    if (id === "wide") {
      const k = TUNING.wideGlassScale;
      return { ...level, glass: { ...g, topOuterR: g.topOuterR * k, bottomOuterR: g.bottomOuterR * k } };
    }
    return level;
  }
  applyBooster(id) {
    this.requestRedraw();
    if (!this.envRig || id !== "wide" && id !== "still") return;
    this.currentLevel = this.boostGlass(this.currentLevel, id);
    this.applyGlassAndDrink(this.selectedGlassId, this.selectedDrinkId);
    this.handleResize();
  }
  /** Ice Magnet: bends the path of flying pieces so they come down inside the rim */
  steerIce() {
    if (!this.cubeSystem) return;
    const g = this.envRig.getGlassBounds();
    const rimY = g.center.y + g.height;
    for (const cube of this.cubeSystem.cubes) {
      if (cube.status !== "airborne") continue;
      const p = cube.body.translation();
      const v2 = cube.body.linvel();
      if (p.y < rimY - 0.15) continue;
      const h = Math.max(0.02, p.y - rimY);
      const t = Math.max(0.12, (v2.y + Math.sqrt(v2.y * v2.y + 19.62 * h)) / 9.81);
      const k = 9e-3;
      cube.body.setLinvel(
        {
          x: v2.x + ((g.center.x - p.x) / t - v2.x) * k,
          y: v2.y,
          z: v2.z + ((g.center.z - p.z) / t - v2.z) * k
        },
        true
      );
    }
  }
  popAtGlass(at, text) {
    const p = this._camTarget.copy(at).project(this.camera);
    const spread = (Math.random() - 0.5) * 70;
    this.meta.popText(text, (p.x * 0.5 + 0.5) * window.innerWidth + spread, (0.5 - p.y * 0.5) * window.innerHeight);
  }
  piecesMoving() {
    for (const cube of this.cubeSystem?.cubes ?? []) {
      if (cube.status === "airborne") return true;
      if (cube.status === "in_glass" && cube.settledTime < 0.35 && cube.airTime < 4.5) return true;
    }
    return false;
  }
  roundFacts() {
    const c = this.cubeSystem.getCounts();
    return {
      caught: c.inGlass,
      missed: c.missed,
      golden: c.goldenCaught,
      combo: this.maxCombo
    };
  }
  applyChapterTheme() {
    const chapter = getChapterForLevelIndex(this.currentLevel.index).index;
    if (!this.backdrop.setChapter(chapter)) return;
    const t = themeFor(chapter);
    DAY_BG_COLOR.set(t.glow);
    this.envRig.setTheme(t.wall, t.glow, t.table);
    this.applyLightingBlend(this.goldenHourBlend, this.nightBlend);
  }
  isLiteMode() {
    return this.ecoMode;
  }
  getTargetShadowSize() {
    if (this.isMobileDevice || !this.hardwareAccelerated) return 512;
    return 1024;
  }
  applyRendererPixelRatio() {
    const maxDpr = this.ecoMode ? this.isMobileDevice || !this.hardwareAccelerated ? 1 : 1.25 : !this.hardwareAccelerated ? 1.25 : this.isMobileDevice ? 1.5 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    this.renderer.setPixelRatio(dpr);
    if (this.composer) {
      this.composer.setPixelRatio(dpr);
    }
  }
  async init() {
    await bootStep(0.3);
    await RAPIER4.init();
    this.world = new RAPIER4.World({ x: 0, y: -9.81, z: 0 });
    this.world.integrationParameters.numSolverIterations = 8;
    this.world.integrationParameters.contact_natural_frequency = 60;
    this.eventQueue = new RAPIER4.EventQueue(true);
    const hemiLight = new THREE15.HemisphereLight("#dceeff", "#946339", 0.48);
    this.hemiLight = hemiLight;
    this.scene.add(hemiLight);
    const keyLight = new THREE15.DirectionalLight("#fff8e7", 2.25);
    keyLight.position.copy(DAY_KEY_POS);
    keyLight.castShadow = true;
    const shadowSize = this.getTargetShadowSize();
    keyLight.shadow.mapSize.set(shadowSize, shadowSize);
    keyLight.shadow.radius = 2.4;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 16;
    const d = 4;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.camera.updateProjectionMatrix();
    keyLight.shadow.bias = -4e-4;
    keyLight.shadow.normalBias = 0.02;
    this.keyLight = keyLight;
    this.scene.add(keyLight);
    const rimLight = new THREE15.DirectionalLight("#fff4e0", 0.42);
    rimLight.position.copy(DAY_RIM_POS);
    this.rimLight = rimLight;
    this.scene.add(rimLight);
    const textureLoader = new THREE15.TextureLoader();
    const pmremGenerator = new THREE15.PMREMGenerator(this.renderer);
    const roomEnvironment = new RoomEnvironment();
    this.envMapTex = pmremGenerator.fromScene(roomEnvironment, 0.04).texture;
    const warmPanelColor = new THREE15.Color("#ffd9a8");
    roomEnvironment.traverse((obj) => {
      if (obj instanceof THREE15.PointLight) {
        obj.color.copy(warmPanelColor);
        obj.intensity *= 0.45;
      } else if (obj instanceof THREE15.Mesh) {
        const mat = obj.material;
        if (mat instanceof THREE15.MeshLambertMaterial) {
          mat.emissive.copy(warmPanelColor);
          mat.emissiveIntensity *= 0.45;
        } else if (mat instanceof THREE15.MeshStandardMaterial) {
          mat.color.set("#2c221b");
        }
      }
    });
    this.nightEnvMapTex = pmremGenerator.fromScene(roomEnvironment, 0.06).texture;
    this.scene.environment = this.nightBlend >= 0.5 ? this.nightEnvMapTex : this.envMapTex;
    this.scene.environmentIntensity = 0.85;
    roomEnvironment.dispose();
    pmremGenerator.dispose();
    await bootStep(0.5);
    const saved = await this.hud.loadProgress().catch(() => null);
    if (saved) {
      const idx = LEVELS.findIndex((l) => l.id === saved.lastLevelId);
      if (idx >= 0) {
        this.currentLevelIndex = idx;
        this.currentLevel = LEVELS[idx];
      }
      this.selectedGlassId = saved.selectedGlassId;
      this.selectedDrinkId = saved.selectedDrinkId;
    }
    this.envRig = createGlassAndTable(
      this.world,
      textureLoader,
      this.currentLevel.glass,
      getGlassShape(this.selectedGlassId),
      getDrinkTheme(this.selectedDrinkId),
      this.isLiteMode(),
      this.ecoMode
    );
    this.scene.add(this.envRig.group, this.backdrop.mesh);
    this.applyChapterTheme();
    this.applyLightingBlend(this.goldenHourBlend, this.nightBlend);
    this.buildLevelEntities(this.currentLevel);
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    const bloomScale = this.isMobileDevice || !this.hardwareAccelerated ? 0.5 : 1;
    const composer = new EffectComposer(this.renderer);
    composer.setPixelRatio(this.renderer.getPixelRatio());
    composer.setSize(width, height);
    composer.addPass(new RenderPass(this.scene, this.camera));
    const bloomPass = new UnrealBloomPass(
      new THREE15.Vector2(
        Math.max(1, Math.floor(width * bloomScale)),
        Math.max(1, Math.floor(height * bloomScale))
      ),
      0.44,
      0.4,
      1.25
    );
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());
    this.composer = composer;
    this.bloomPass = bloomPass;
    await bootStep(0.75);
    await Promise.all([
      this.sound.preload().catch(() => void 0),
      warmupShaders({
        renderer: this.renderer,
        scene: this.scene,
        camera: this.camera,
        composer: this.composer,
        textures: this.envRig.textures
      })
    ]);
    this.renderer.shadowMap.autoUpdate = false;
    this.ready = true;
    this.hud.setReady();
    this.hud.setCurrentLevel(this.currentLevel);
    this.hud.setScreen("title");
    await this.meta.eco.load();
    this.meta.showHome();
    this.syncPublicState();
    this.timer.reset();
    this.loop(performance.now());
    window.__splash?.ready({
      drink: this.selectedDrinkId,
      level: Math.min(this.hud.getHighestUnlockedLevel(), LEVELS.length),
      // This tap also lets the browser play sound, so the music is on when the map appears
      onPlay: () => {
        this.sound.playLiquidSplash(3.4);
        this.sound.playTuneEnd();
      }
    });
  }
  applyGlassAndDrink(glassId, drinkId) {
    try {
      window.localStorage?.setItem("mpd_drink_v1", drinkId);
    } catch {
    }
    this.requestRedraw();
    this.selectedGlassId = glassId;
    this.selectedDrinkId = drinkId;
    if (this.envRig) {
      const effectiveDrinkId = this.isEndless && this.endlessWaveSpec ? this.endlessWaveSpec.drinkId : this.activeDaily ? this.activeDaily.drinkId : this.selectedDrinkId;
      this.envRig.rebuildGlass(
        this.currentLevel.glass,
        getGlassShape(this.selectedGlassId),
        getDrinkTheme(effectiveDrinkId)
      );
      this.envRig.beginGlow(!!this.currentLevel.fx?.glow);
      if (this.cubeSystem) {
        const counts = this.cubeSystem.getCounts();
        if (this.isEndless && this.endlessWaveSpec) {
          const waveFrac = counts.inGlass / Math.max(1, this.currentLevel.ice.count);
          this.envRig.setLiquidFillRatio(
            (this.endlessWaveSpec.waveInDrink - 1 + waveFrac) / WAVES_PER_DRINK
          );
        } else {
          this.envRig.setLiquidFillRatio(counts.inGlass / Math.max(1, this.currentLevel.ice.count));
        }
      }
      if (this.rainbowLiquidEnabled && this.rainbowMixed) {
        this.envRig.setRainbowInfusion(true, true);
      }
      this.syncCubeDrinkColor(getDrinkTheme(effectiveDrinkId).liquidColor);
    }
    this.syncPublicState();
  }
  syncCubeDrinkColor(liquidColorHex) {
    this.cubeSystem?.setDrinkColor(liquidColorHex);
    for (const sys of this.stackedSystems) {
      sys.setDrinkColor(liquidColorHex);
    }
  }
  clearStackedSystems() {
    for (const sys of this.stackedSystems) {
      this.scene.remove(sys.group);
      sys.dispose();
    }
    this.stackedSystems.length = 0;
  }
  bankUnbankedEndlessCoins() {
    if (!this.isEndless) return;
    const unbanked = Math.max(0, this.endlessRunCoins - this.endlessRunCoinsBanked);
    if (unbanked > 0) {
      this.endlessRunCoinsBanked += unbanked;
      this.hud.addCoins(unbanked);
    }
  }
  resolveTraySeed(level, daily = null, endlessWave) {
    if (this.customSeedOverride !== null) {
      if (this.isEndless && endlessWave !== void 0) {
        return mixSeed(this.customSeedOverride, endlessWave * 2654435761);
      }
      return this.customSeedOverride;
    }
    if (daily) {
      return hashString(`perfect-drink-daily-tray-${daily.dateKey}`);
    }
    if (this.isEndless) {
      const wave = endlessWave ?? this.endlessWave;
      return mixSeed(this.endlessRunSeed, wave * 2654435761);
    }
    const base = hashString(`perfect-drink-level-${level.index}`);
    if (level.index % 6 !== 3 || level.ice.goldenIndices?.length) return base;
    for (let salt = 0; salt < 200; salt++) {
      const seed = mixSeed(base, salt * 2654435761);
      if (rollSpecialCubes(seed, level.ice.count).rainbowIndex >= 0) return seed;
    }
    return base;
  }
  buildLevelEntities(level, daily = null) {
    this.clearStackedSystems();
    if (this.tray) {
      this.scene.remove(this.tray.group);
      this.tray.dispose();
      this.tray = null;
    }
    if (this.cubeSystem) {
      this.scene.remove(this.cubeSystem.group);
      this.cubeSystem.dispose();
      this.cubeSystem = null;
    }
    const glassId = daily ? daily.glassId : this.selectedGlassId;
    const drinkId = daily ? daily.drinkId : this.selectedDrinkId;
    const theme = getDrinkTheme(drinkId);
    this.envRig.rebuildGlass(
      level.glass,
      getGlassShape(glassId),
      theme
    );
    this.bombStep = 0;
    this.envRig.setLiquidFillRatio(0);
    this.tray = new SiliconeTray(this.world, level.tray, level.ice);
    this.scene.add(this.tray.group);
    const traySeed = this.resolveTraySeed(level, daily);
    this.currentSeed = traySeed;
    this.cubeSystem = new IceCubeSystem(this.world, level, traySeed, this.isLiteMode());
    this.syncCubeDrinkColor(getDrinkTheme(drinkId).liquidColor);
    this.cubeMeshes = this.cubeSystem.cubes.map((c) => c.mesh);
    this.scene.add(this.cubeSystem.group);
    this.applyChapterTheme();
    this.handleResize();
    this.hud.setCurrentLevel(level, daily);
    this.resetRoundInternal();
  }
  loadEndlessWave(waveNumber, keepGlassAndStack) {
    const spec = generateEndlessWave(waveNumber, this.endlessRunSeed, this.endlessStartDrinkIdx);
    this.endlessWaveSpec = spec;
    this.endlessWave = waveNumber;
    this.currentLevel = spec.level;
    if (keepGlassAndStack && this.cubeSystem) {
      this.cubeSystem.freezeInGlassForStacking(this.envRig.getGlassBounds());
      this.stackedSystems.push(this.cubeSystem);
      this.cubeSystem = null;
    } else {
      this.clearStackedSystems();
      if (this.cubeSystem) {
        this.scene.remove(this.cubeSystem.group);
        this.cubeSystem.dispose();
        this.cubeSystem = null;
      }
      this.envRig.rebuildGlass(
        spec.level.glass,
        getGlassShape(this.selectedGlassId),
        getDrinkTheme(spec.drinkId)
      );
      this.envRig.setLiquidFillRatio(0);
      this.envRig.hideGarnish();
    }
    if (this.tray) {
      this.scene.remove(this.tray.group);
      this.tray.dispose();
      this.tray = null;
    }
    this.tray = new SiliconeTray(this.world, spec.level.tray, spec.level.ice);
    this.scene.add(this.tray.group);
    const waveSeed = this.resolveTraySeed(spec.level, null, waveNumber);
    this.currentSeed = waveSeed;
    this.cubeSystem = new IceCubeSystem(this.world, spec.level, waveSeed, this.isLiteMode());
    this.syncCubeDrinkColor(getDrinkTheme(spec.drinkId).liquidColor);
    this.cubeMeshes = this.cubeSystem.cubes.map((c) => c.mesh);
    this.scene.add(this.cubeSystem.group);
    this.hud.setEndlessWave(waveNumber, spec.drinkNumber, spec.level);
    this.resetRoundInternal(keepGlassAndStack);
    const bestWave = Math.max(this.hud.getEndlessProgress().bestWave, this.endlessWavesCleared);
    this.hud.updateEndlessHud(
      this.endlessDrinksStacked,
      this.endlessMisses,
      ENDLESS_MAX_MISSES,
      this.endlessRunCoins,
      bestWave,
      false
    );
  }
  readSavedLightingMode() {
    try {
      const saved = window.localStorage?.getItem(LIGHTING_MODE_STORAGE_KEY);
      if (saved === "golden_hour" || saved === "daylight" || saved === "night") {
        return saved;
      }
    } catch {
    }
    return "daylight";
  }
  persistLightingMode(mode) {
    try {
      window.localStorage?.setItem(LIGHTING_MODE_STORAGE_KEY, mode);
    } catch {
    }
  }
  setLightingMode(mode, immediate = false) {
    this.lightingMode = mode;
    this.goldenHourTarget = mode === "golden_hour" ? 1 : 0;
    this.nightTarget = mode === "night" ? 1 : 0;
    this.rainbowDusk = false;
    if (this.currentLevel.fx?.glow && this.screen === "playing") {
      this.goldenHourTarget = 0;
      this.nightTarget = 1;
    }
    this.persistLightingMode(mode);
    this.hud.setLightingModeUi(mode);
    if (immediate) {
      this.goldenHourBlend = this.goldenHourTarget;
      this.nightBlend = this.nightTarget;
      this.applyLightingBlend(this.goldenHourBlend, this.nightBlend);
    }
    this.syncPublicState();
  }
  toggleLightingMode() {
    const next = this.lightingMode === "golden_hour" ? "daylight" : "golden_hour";
    this.setLightingMode(next, false);
    if (this.screen === "playing") {
      this.hud.showToast(
        next === "golden_hour" ? "Golden Hour Sunset" : "Morning Daylight",
        1400
      );
    }
    return next;
  }
  toggleNightMode() {
    const next = this.lightingMode === "night" ? "daylight" : "night";
    this.setLightingMode(next, false);
    if (this.screen === "playing") {
      this.hud.showToast(
        next === "night" ? "Night Mode (Exp): On" : "Morning Daylight",
        1400
      );
    }
    return next;
  }
  readSavedEcoMode() {
    try {
      const saved = window.localStorage?.getItem(ECO_MODE_STORAGE_KEY);
      if (saved === "true") return true;
      if (saved === "false") return false;
    } catch {
    }
    return false;
  }
  persistEcoMode(enabled) {
    try {
      window.localStorage?.setItem(ECO_MODE_STORAGE_KEY, enabled ? "true" : "false");
    } catch {
    }
  }
  setEcoMode(enabled) {
    this.requestRedraw();
    this.ecoMode = enabled;
    this.persistEcoMode(enabled);
    this.hud.setEcoModeUi(enabled);
    this.applyRendererPixelRatio();
    this.renderer.transmissionResolutionScale = !this.hardwareAccelerated || this.isMobileDevice || this.ecoMode ? 0.5 : 0.75;
    if (this.keyLight) {
      const targetShadow = this.getTargetShadowSize();
      if (this.keyLight.shadow.mapSize.x !== targetShadow) {
        this.keyLight.shadow.mapSize.set(targetShadow, targetShadow);
        if (this.keyLight.shadow.map) {
          this.keyLight.shadow.map.dispose();
          this.keyLight.shadow.map = null;
        }
      }
    }
    const lite = this.isLiteMode();
    if (this.envRig) {
      this.envRig.setLiteMode(lite, this.ecoMode);
    }
    if (this.cubeSystem) {
      this.cubeSystem.setLiteMode(lite);
    }
    for (const stacked of this.stackedSystems) {
      stacked.setLiteMode(lite);
    }
    this.syncPublicState();
  }
  toggleEcoMode() {
    const next = !this.ecoMode;
    this.setEcoMode(next);
    if (this.screen === "playing") {
      this.hud.showToast(
        next ? "Battery Saver: On (30 fps \xB7 Cooler)" : "Battery Saver: Off",
        1600
      );
    }
    return next;
  }
  setRainbowLiquidEnabled(_enabled) {
    this.rainbowLiquidEnabled = true;
    if (this.envRig) {
      this.envRig.setRainbowInfusion(this.rainbowMixed, false);
    }
    this.syncPublicState();
  }
  toggleRainbowLiquid() {
    this.setRainbowLiquidEnabled(true);
    return true;
  }
  stepLightingTransition(dt) {
    const gDiff = this.goldenHourTarget - this.goldenHourBlend;
    const nDiff = this.nightTarget - this.nightBlend;
    if (Math.abs(gDiff) <= 5e-4 && Math.abs(nDiff) <= 5e-4) {
      if (this.goldenHourBlend !== this.goldenHourTarget || this.nightBlend !== this.nightTarget) {
        this.goldenHourBlend = this.goldenHourTarget;
        this.nightBlend = this.nightTarget;
        this.applyLightingBlend(this.goldenHourBlend, this.nightBlend);
      }
      return;
    }
    const step = Math.min(1, dt * (this.rainbowDusk ? 2.4 : 5.2));
    this.goldenHourBlend = THREE15.MathUtils.lerp(this.goldenHourBlend, this.goldenHourTarget, step);
    this.nightBlend = THREE15.MathUtils.lerp(this.nightBlend, this.nightTarget, step);
    if (Math.abs(this.goldenHourTarget - this.goldenHourBlend) <= 1e-3) {
      this.goldenHourBlend = this.goldenHourTarget;
    }
    if (Math.abs(this.nightTarget - this.nightBlend) <= 1e-3) {
      this.nightBlend = this.nightTarget;
    }
    this.applyLightingBlend(this.goldenHourBlend, this.nightBlend);
  }
  applyLightingBlend(golden, night) {
    const g = THREE15.MathUtils.clamp(golden, 0, 1);
    const n = THREE15.MathUtils.clamp(night, 0, 1);
    if (this.scene.background instanceof THREE15.Color) {
      this.scene.background.lerpColors(DAY_BG_COLOR, SUNSET_BG_COLOR, g).lerp(NIGHT_BG_COLOR, n);
    }
    if (this.scene.fog instanceof THREE15.Fog) {
      this.scene.fog.color.lerpColors(DAY_BG_COLOR, SUNSET_BG_COLOR, g).lerp(NIGHT_BG_COLOR, n);
      const daySunNear = THREE15.MathUtils.lerp(12, 10.5, g);
      const daySunFar = THREE15.MathUtils.lerp(26, 24.5, g);
      this.scene.fog.near = THREE15.MathUtils.lerp(daySunNear, 11.5, n);
      this.scene.fog.far = THREE15.MathUtils.lerp(daySunFar, 26.5, n);
    }
    if (this.hemiLight) {
      this.hemiLight.color.lerpColors(DAY_HEMI_SKY, SUNSET_HEMI_SKY, g).lerp(NIGHT_HEMI_SKY, n);
      this.hemiLight.groundColor.lerpColors(DAY_HEMI_GROUND, SUNSET_HEMI_GROUND, g).lerp(NIGHT_HEMI_GROUND, n);
      const baseHemi = THREE15.MathUtils.lerp(0.48, 0.62, g);
      this.hemiLight.intensity = THREE15.MathUtils.lerp(baseHemi, 0.12, n);
    }
    if (this.keyLight) {
      this.keyLight.color.lerpColors(DAY_KEY_COLOR, SUNSET_KEY_COLOR, g).lerp(NIGHT_KEY_COLOR, n);
      const baseKeyInt = THREE15.MathUtils.lerp(2.25, 3.1, g);
      this.keyLight.intensity = THREE15.MathUtils.lerp(baseKeyInt, 0.18, n);
      this.keyLight.position.lerpVectors(DAY_KEY_POS, SUNSET_KEY_POS, g).lerp(NIGHT_KEY_POS, n);
      const baseRadius = THREE15.MathUtils.lerp(2.4, 3.4, g);
      this.keyLight.shadow.radius = THREE15.MathUtils.lerp(baseRadius, 3.4, n);
      const baseD = THREE15.MathUtils.lerp(4, 4.5, g);
      const d = THREE15.MathUtils.lerp(baseD, 3.2, n);
      this.keyLight.shadow.camera.left = -d;
      this.keyLight.shadow.camera.right = d;
      this.keyLight.shadow.camera.top = d;
      this.keyLight.shadow.camera.bottom = -d;
      this.keyLight.shadow.camera.near = 2;
      const baseFar = THREE15.MathUtils.lerp(16, 17, g);
      this.keyLight.shadow.camera.far = THREE15.MathUtils.lerp(baseFar, 15, n);
      this.keyLight.shadow.camera.updateProjectionMatrix();
    }
    if (this.rimLight) {
      this.rimLight.color.lerpColors(DAY_RIM_COLOR, SUNSET_RIM_COLOR, g).lerp(NIGHT_RIM_COLOR, n);
      const baseRimInt = THREE15.MathUtils.lerp(0.42, 0.7, g);
      this.rimLight.intensity = THREE15.MathUtils.lerp(baseRimInt, 0.36, n);
      this.rimLight.position.lerpVectors(DAY_RIM_POS, SUNSET_RIM_POS, g).lerp(NIGHT_RIM_POS, n);
    }
    const targetEnvMap = n >= 0.5 && this.nightEnvMapTex ? this.nightEnvMapTex : this.envMapTex;
    if (targetEnvMap && this.scene.environment !== targetEnvMap) {
      this.scene.environment = targetEnvMap;
    }
    const baseEnvInt = THREE15.MathUtils.lerp(0.58, 0.72, g);
    this.scene.environmentIntensity = THREE15.MathUtils.lerp(baseEnvInt, 0.28, n);
    if (targetEnvMap !== this.nightEnvMapTex) this.scene.environmentIntensity *= THREE15.MathUtils.lerp(1, 0.185, Math.min(1, n * 2));
    const baseExp = THREE15.MathUtils.lerp(1.02, 1.05, g);
    this.renderer.toneMappingExposure = THREE15.MathUtils.lerp(baseExp, 1, n);
    this.backdrop.setMood(g, n);
    if (this.envRig) {
      this.envRig.setGoldenHourAmount(g);
      this.envRig.setNightModeAmount(n);
    }
    if (this.tray) {
      this.tray.setNightModeAmount(n);
    }
    if (this.cubeSystem) {
      this.cubeSystem.setNightModeAmount(n);
    }
    for (const stacked of this.stackedSystems) {
      stacked.setNightModeAmount(n);
    }
    if (this.iceShowcase) {
      this.iceShowcase.setNightModeAmount(n);
    }
  }
  getHandle() {
    return {
      state: this.state,
      sim: (seconds) => this.sim(seconds),
      pause: () => {
        this.paused = true;
      },
      resume: () => {
        this.paused = false;
        this.timer.reset();
      },
      start: () => this.startGame(),
      reset: () => this.resetRound(),
      selectLevel: (levelIndexOrId) => {
        if (typeof levelIndexOrId === "string") {
          const found = getLevelById(levelIndexOrId);
          if (found) this.selectLevel(found.index - 1, true, true);
        } else {
          this.selectLevel(levelIndexOrId, true, true);
        }
      },
      startDailyChallenge: () => this.startDailyChallenge(),
      startEndlessMode: () => this.startEndlessMode(),
      startPerfectGlass: (stageIndex) => this.startPerfectGlass(stageIndex),
      servePerfectGlass: () => this.servePerfectGlass(),
      playReplay: () => this.playReplay(),
      stopReplay: () => this.stopReplay(),
      openIceShowcase: () => this.openIceShowcase(),
      closeIceShowcase: () => this.closeIceShowcase(),
      exportIceShowcasePng: () => this.exportIceShowcasePng(),
      backToMenu: () => this.backToMenu(),
      nextLevel: () => this.nextLevel(),
      selectGlass: (glassId) => {
        this.hud.selectGlass(glassId);
        this.applyGlassAndDrink(glassId, this.selectedDrinkId);
      },
      selectDrink: (drinkId) => {
        this.hud.selectDrink(drinkId);
        this.applyGlassAndDrink(this.selectedGlassId, drinkId);
      },
      setLightingMode: (mode) => {
        this.setLightingMode(mode, true);
      },
      toggleLightingMode: () => this.toggleLightingMode(),
      setNightMode: (enabled) => {
        this.setLightingMode(enabled ? "night" : "daylight", true);
      },
      toggleNightMode: () => this.toggleNightMode(),
      setEcoMode: (enabled) => {
        this.setEcoMode(enabled);
      },
      toggleEcoMode: () => this.toggleEcoMode(),
      setRainbowLiquidEnabled: (enabled) => {
        this.setRainbowLiquidEnabled(enabled);
      },
      toggleRainbowLiquid: () => this.toggleRainbowLiquid(),
      setSeed: (seed) => {
        this.customSeedOverride = seed === null ? null : Math.floor(seed) >>> 0 || 1;
      },
      addTestCoins: (amount) => {
        this.hud.addCoins(amount);
        this.syncPublicState();
      },
      applyTestTwist: (twist, bend = 0, duration = 0.45) => {
        this.testPulseTwist = THREE15.MathUtils.clamp(twist, -0.95, 0.95);
        this.testPulseBend = THREE15.MathUtils.clamp(bend, -0.68, 0.68);
        this.testPulseTimer = Math.max(0.05, duration);
        this.grabCountedTwist = false;
        this.grabPeakEffort = 0;
        this.grabPoppedCount = 0;
      },
      getIcePositions: () => {
        if (!this.envRig) {
          return { liquidSurfaceY: 0, bowlBaseY: 0, cubes: [] };
        }
        const g = this.envRig.getGlassBounds();
        const cosT = Math.cos(g.tiltZ);
        const sinT = Math.sin(g.tiltZ);
        return {
          liquidSurfaceY: Math.round(g.liquidSurfaceY * 1e3) / 1e3,
          bowlBaseY: Math.round((g.center.y + g.bowlBaseY) * 1e3) / 1e3,
          cubes: (this.cubeSystem?.cubes ?? []).map((c) => {
            const p = c.body.translation();
            const dx = p.x - g.center.x;
            const dy = p.y - g.center.y;
            const dz = p.z - g.center.z;
            const localX = dx * cosT + dy * sinT;
            const localY = -dx * sinT + dy * cosT;
            const radialDist = Math.hypot(localX, dz);
            const innerR = g.getInnerRadiusAtY(localY);
            return {
              status: c.status,
              x: Math.round(p.x * 1e3) / 1e3,
              y: Math.round(p.y * 1e3) / 1e3,
              z: Math.round(p.z * 1e3) / 1e3,
              radialDist: Math.round(radialDist * 1e3) / 1e3,
              innerR: Math.round(innerR * 1e3) / 1e3,
              submergedFrac: Math.round(c.submergedFrac * 1e3) / 1e3
            };
          })
        };
      }
    };
  }
  startGame() {
    if (!this.ready) return;
    this.selectLevel(Math.min(this.hud.getHighestUnlockedLevel(), LEVELS.length) - 1);
  }
  startTutorialFromMenu() {
    if (!this.ready) return;
    this.selectLevel(0, true, false);
    this.hud.startTutorial(true);
    this.syncPublicState();
  }
  startDailyChallenge() {
    if (!this.ready) return;
    if (this.screen === "playing") this.meta.abandon(this.twists);
    this.meta.endRound();
    this.meta.hideHome();
    if (this.replay.isPlaying()) this.stopReplay();
    this.hud.commitPendingSessionCoins();
    this.bankUnbankedEndlessCoins();
    this.isEndless = false;
    this.endlessWaveSpec = null;
    this.isPerfectGlass = false;
    this.activePerfectGlassStage = null;
    this.envRig.setTargetFillLine(null);
    const daily = getDailyChallenge();
    this.activeDaily = daily;
    this.currentLevel = daily.level;
    this.sound.unlockAndStartBgm();
    this.sound.playUiClick();
    this.hud.closeAllModals();
    this.buildLevelEntities(daily.level, daily);
    this.screen = "playing";
    this.hud.setScreen("playing");
    this.hud.showToast(`Daily: ${daily.constraint.name} \u2014 ${daily.constraint.shortLabel}`, 2400);
    this.syncPublicState();
  }
  startEndlessMode() {
    if (!this.ready) return;
    if (this.screen === "playing") this.meta.abandon(this.twists);
    this.meta.endRound();
    this.meta.hideHome();
    if (this.replay.isPlaying()) this.stopReplay();
    this.hud.commitPendingSessionCoins();
    this.bankUnbankedEndlessCoins();
    this.activeDaily = null;
    this.isPerfectGlass = false;
    this.activePerfectGlassStage = null;
    this.envRig.setTargetFillLine(null);
    this.isEndless = true;
    this.endlessRunSeed = this.customSeedOverride ?? createRandomSeed();
    const equippedIdx = DRINK_THEMES.findIndex((d) => d.id === this.selectedDrinkId);
    this.endlessStartDrinkIdx = equippedIdx >= 0 ? equippedIdx : 0;
    this.endlessWave = 1;
    this.endlessWavesCleared = 0;
    this.endlessDrinksStacked = 0;
    this.endlessMisses = 0;
    this.endlessPiecesCaught = 0;
    this.endlessGoldenCaught = 0;
    this.endlessRunCoins = 0;
    this.endlessRunCoinsBanked = 0;
    this.endlessMaxCombo = 0;
    this.endlessRunStartBestWave = this.hud.getEndlessProgress().bestWave;
    this.endlessWaveTransitionTimer = 0;
    this.endlessWaveTransitionPending = false;
    this.endlessPendingDrinkServe = false;
    this.endlessRunOverTriggered = false;
    this.endlessRunOverDelay = 0;
    this.sound.unlockAndStartBgm();
    this.sound.playUiClick();
    this.hud.closeAllModals();
    this.loadEndlessWave(1, false);
    this.screen = "playing";
    this.hud.setScreen("playing");
    this.hud.showToast("Endless Mode: Wave 1 \u2014 Stack drinks, 3 misses max!", 2400);
    this.syncPublicState();
  }
  startPerfectGlass(stageIndex) {
    if (!this.ready) return;
    if (this.screen === "playing") this.meta.abandon(this.twists);
    this.meta.endRound();
    this.meta.hideHome();
    if (this.replay.isPlaying()) this.stopReplay();
    this.hud.commitPendingSessionCoins();
    this.bankUnbankedEndlessCoins();
    this.activeDaily = null;
    this.isEndless = false;
    this.endlessWaveSpec = null;
    this.isPerfectGlass = true;
    if (typeof stageIndex === "number") {
      this.perfectGlassStageIndex = (Math.floor(stageIndex) % PERFECT_GLASS_STAGES.length + PERFECT_GLASS_STAGES.length) % PERFECT_GLASS_STAGES.length;
    }
    const stage = getPerfectGlassStage(this.perfectGlassStageIndex);
    this.activePerfectGlassStage = stage;
    this.currentLevel = stage.level;
    this.sound.unlockAndStartBgm();
    this.sound.playUiClick();
    this.hud.closeAllModals();
    this.clearStackedSystems();
    if (this.tray) {
      this.scene.remove(this.tray.group);
      this.tray.dispose();
      this.tray = null;
    }
    if (this.cubeSystem) {
      this.scene.remove(this.cubeSystem.group);
      this.cubeSystem.dispose();
      this.cubeSystem = null;
    }
    this.envRig.rebuildGlass(
      stage.level.glass,
      getGlassShape(stage.glassId),
      getDrinkTheme(stage.drinkId)
    );
    this.envRig.setLiquidFillRatio(0);
    this.envRig.setTargetFillLine(stage.targetFillRatio, "below");
    this.tray = new SiliconeTray(this.world, stage.level.tray, stage.level.ice);
    this.scene.add(this.tray.group);
    const stageSeed = this.resolveTraySeed(stage.level, null);
    this.currentSeed = stageSeed;
    this.cubeSystem = new IceCubeSystem(this.world, stage.level, stageSeed);
    this.syncCubeDrinkColor(getDrinkTheme(stage.drinkId).liquidColor);
    this.cubeMeshes = this.cubeSystem.cubes.map((c) => c.mesh);
    this.scene.add(this.cubeSystem.group);
    this.hud.setPerfectGlassStage(stage, PERFECT_GLASS_STAGES.length);
    this.resetRoundInternal();
    const targetPct = Math.round(stage.targetFillRatio * 100);
    this.hud.updatePerfectGlassHud(0, targetPct, 0, "below", false);
    this.screen = "playing";
    this.hud.setScreen("playing");
    this.hud.showToast(`Perfect Glass: Fill to ${targetPct}% then tap Serve Drink!`, 2600);
    this.syncPublicState();
  }
  servePerfectGlass() {
    if (!this.ready || !this.isPerfectGlass || !this.activePerfectGlassStage) return;
    if (this.screen !== "playing" || !this.cubeSystem) return;
    const counts = this.cubeSystem.getCounts();
    if (counts.inGlass <= 0) return;
    this.sound.unlockAndStartBgm();
    this.finishPerfectGlassRound(counts.inGlass, counts.missed, counts.goldenCaught, counts.goldenTotal);
  }
  playReplay() {
    if (!this.ready || !this.tray || !this.cubeSystem) return false;
    if (!this.replay.hasClip()) {
      this.hud.showToast("Land a big pop or rim save to unlock Replay!", 1800);
      return false;
    }
    this.sound.unlockAndStartBgm();
    this.sound.playReplayWhoosh(true);
    if (!this.replay.isPlaying()) {
      this.replayReturnScreen = this.screen;
    }
    this.hud.closeAllModals();
    const ok = this.replay.startPlayback();
    if (!ok) return false;
    this.envRig.setGarnishHiddenForReplay(true);
    this.hud.setReplayOverlayVisible(true, this.replay.getClipLabel(), 0);
    document.getElementById("overlay-summary")?.classList.add("hidden");
    document.getElementById("hud-top")?.classList.remove("visible");
    document.getElementById("hud-bottom")?.classList.remove("visible");
    this.syncPublicState();
    return true;
  }
  stopReplay() {
    if (!this.replay.isPlaying() && !document.getElementById("replay-overlay")?.classList.contains("visible")) {
      return;
    }
    this.replay.stopPlayback();
    this.envRig.setGarnishHiddenForReplay(false);
    this.sound.playReplayWhoosh(false);
    this.hud.setReplayOverlayVisible(false, null, 0);
    this.hud.setReplayExporting(false);
    if (this.tray && this.cubeSystem) {
      this.tray.applyDeformation(this.deform, this.elapsedSec, false, 0, true);
      this.cubeSystem.restoreLivePoses();
    }
    this.hud.setScreen(this.replayReturnScreen);
    this.syncPublicState();
  }
  shareReplayClip() {
    if (!this.replay.hasClip()) return;
    this.sound.unlockAndStartBgm();
    this.hud.setReplayExporting(true);
    this.hud.showToast("Recording slow-mo highlight clip\u2026", 2e3);
    const started = this.replay.startExportClip(this.canvas, (msg) => {
      this.hud.setReplayExporting(false);
      this.hud.showToast(msg, 2200);
    });
    if (started) {
      this.hud.setReplayOverlayVisible(true, this.replay.getClipLabel(), 0);
    }
  }
  openIceShowcase() {
    if (!this.ready || this.showcaseOpen) return;
    if (this.replay.isPlaying()) this.stopReplay();
    this.clearActivePointers();
    this.keysDown.clear();
    if (!this.iceShowcase) {
      this.iceShowcase = new IceShowcase(this.hud.getShowcaseLabelContainer());
      this.scene.add(this.iceShowcase.group);
    }
    this.showcaseOpen = true;
    this.hud.closePauseMenu();
    this.hud.closeLevelSelect();
    this.hud.closeShop();
    if (this.tray) this.tray.group.visible = false;
    if (this.cubeSystem) this.cubeSystem.group.visible = false;
    for (const sys of this.stackedSystems) sys.group.visible = false;
    this.envRig.setShowcaseHidden(true);
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    this.iceShowcase.setNightModeAmount(this.nightBlend);
    this.iceShowcase.updateLayout(width / height);
    this.iceShowcase.group.visible = true;
    this.iceShowcase.applyCamera(this.camera);
    this.hud.setShowcaseVisible(true, this.lightingMode === "night");
    this.iceShowcase.updateHtmlLabels(this.camera, width, height);
    this.syncPublicState();
  }
  flipShowcasePage() {
    const show = this.iceShowcase;
    if (!show) return 0;
    show.page = 1 - show.page;
    show.updateLayout(Math.max(1, window.innerWidth) / Math.max(1, window.innerHeight));
    show.applyCamera(this.camera);
    show.updateHtmlLabels(this.camera, window.innerWidth, window.innerHeight);
    return show.page;
  }
  closeIceShowcase() {
    if (!this.showcaseOpen) return;
    this.showcaseOpen = false;
    if (this.iceShowcase) {
      this.iceShowcase.group.visible = false;
    }
    this.hud.setShowcaseVisible(false, this.lightingMode === "night");
    if (this.tray) this.tray.group.visible = true;
    if (this.cubeSystem) this.cubeSystem.group.visible = true;
    for (const sys of this.stackedSystems) sys.group.visible = true;
    this.envRig.setShowcaseHidden(false);
    this.handleResize();
    this.updateCamera(0);
    this.hud.setScreen(this.screen);
    this.timer.reset();
    this.accumulator = 0;
    this.syncPublicState();
    if (this.screen === "title") this.meta.showHome();
  }
  exportIceShowcasePng() {
    if (!this.showcaseOpen || !this.iceShowcase) return false;
    const ok = this.iceShowcase.exportPng(
      this.canvas,
      this.camera,
      () => this.renderScene(),
      this.lightingMode
    );
    if (ok) {
      this.hud.showToast("Saved ice-showcase.png!", 1800);
    } else {
      this.hud.showToast("Could not save screenshot.", 1800);
    }
    return ok;
  }
  backToMenu() {
    if (!this.ready) return;
    if (this.replay.isPlaying()) this.stopReplay();
    if (this.screen === "playing") this.meta.abandon(this.twists);
    this.hud.commitPendingSessionCoins();
    this.bankUnbankedEndlessCoins();
    this.sound.unlockAndStartBgm();
    this.sound.playUiClick();
    this.hud.closeAllModals();
    this.isEndless = false;
    this.endlessWaveSpec = null;
    this.activeDaily = null;
    this.isPerfectGlass = false;
    this.activePerfectGlassStage = null;
    this.envRig.setTargetFillLine(null);
    this.currentLevel = getLevelByIndex(this.currentLevelIndex);
    this.buildLevelEntities(this.currentLevel, null);
    this.screen = "title";
    this.hud.setScreen("title");
    this.meta.showHome();
    this.syncPublicState();
  }
  resetRound() {
    if (!this.ready) return;
    if (this.replay.isPlaying()) this.stopReplay();
    if (this.meta.round) {
      this.meta.abandon(this.twists);
      this.hud.closeAllModals();
      const level = this.currentLevelIndex + 1;
      this.backToMenu();
      this.meta.openLevel(level);
      return;
    }
    this.hud.discardPendingSessionCoins();
    if (this.isEndless) {
      this.startEndlessMode();
      return;
    }
    if (this.isPerfectGlass) {
      this.startPerfectGlass(this.perfectGlassStageIndex);
      return;
    }
    this.sound.unlockAndStartBgm();
    this.sound.playUiClick();
    this.hud.closeAllModals();
    if (!this.activeDaily) {
      const nextSeed = this.resolveTraySeed(this.currentLevel, null);
      if (nextSeed !== this.currentSeed || !this.cubeSystem) {
        if (this.cubeSystem) {
          this.scene.remove(this.cubeSystem.group);
          this.cubeSystem.dispose();
          this.cubeSystem = null;
        }
        this.currentSeed = nextSeed;
        this.cubeSystem = new IceCubeSystem(this.world, this.currentLevel, nextSeed);
        this.syncCubeDrinkColor(getDrinkTheme(this.selectedDrinkId).liquidColor);
        this.cubeMeshes = this.cubeSystem.cubes.map((c) => c.mesh);
        this.scene.add(this.cubeSystem.group);
      }
    }
    this.resetRoundInternal();
    this.screen = "playing";
    this.hud.setScreen("playing");
    this.syncPublicState();
  }
  selectLevel(zeroBasedIndex, startPlaying = true, bypassLock = false) {
    if (!this.ready) return;
    if (this.replay.isPlaying()) this.stopReplay();
    const clamped = Math.max(0, Math.min(LEVELS.length - 1, Math.floor(zeroBasedIndex)));
    if (!bypassLock) {
      const playability = this.hud.getLevelPlayability(clamped + 1);
      if (!playability.playable) {
        if (playability.reason === "star_gate") {
          this.hud.showToast(
            `Star Gate locked! Earn ${playability.starsNeeded} more \u2605 to open Chapter ${playability.chapter.index}.`,
            2500
          );
        } else {
          this.hud.showToast(
            `Complete Level ${clamped} with at least 1 \u2605 first.`,
            2200
          );
        }
        return;
      }
    }
    this.hud.commitPendingSessionCoins();
    this.bankUnbankedEndlessCoins();
    this.isEndless = false;
    this.endlessWaveSpec = null;
    this.activeDaily = null;
    this.isPerfectGlass = false;
    this.activePerfectGlassStage = null;
    this.envRig.setTargetFillLine(null);
    this.currentLevelIndex = clamped;
    this.currentLevel = getLevelByIndex(clamped);
    this.sound.unlockAndStartBgm();
    this.hud.closeAllModals();
    this.meta.hideHome();
    if (startPlaying) {
      for (const id of this.meta.boosts) this.currentLevel = this.boostGlass(this.currentLevel, id);
    }
    this.buildLevelEntities(this.currentLevel, null);
    if (startPlaying) this.meta.beginRound(this.currentLevel.index);
    if (startPlaying) {
      this.screen = "playing";
      this.hud.setScreen("playing");
      this.hud.showToast(`Level ${this.currentLevel.index}: ${this.currentLevel.name}`, 1800);
      this.hud.maybeStartFirstTimeTutorial(this.currentLevel.index);
    }
    this.syncPublicState();
  }
  nextLevel() {
    if (!this.ready) return;
    if (this.replay.isPlaying()) this.stopReplay();
    if (this.isEndless) {
      this.startEndlessMode();
      return;
    }
    if (this.isPerfectGlass) {
      this.startPerfectGlass((this.perfectGlassStageIndex + 1) % PERFECT_GLASS_STAGES.length);
      return;
    }
    if (this.activeDaily) {
      this.selectLevel(this.currentLevelIndex, true, false);
      return;
    }
    this.hud.commitPendingSessionCoins();
    if (this.currentLevelIndex + 1 < LEVELS.length) {
      const nextOneBased = this.currentLevelIndex + 2;
      const playability = this.hud.getLevelPlayability(nextOneBased);
      if (!playability.playable) {
        if (playability.reason === "star_gate") {
          this.hud.showToast(
            `Star Gate: Earn ${playability.starsNeeded} more \u2605 in earlier levels to unlock Chapter ${playability.chapter.index}!`,
            2600
          );
          this.hud.openLevelSelect();
        } else {
          this.hud.showToast("Earn at least 1 \u2605 to unlock the next level!", 2200);
        }
        return;
      }
      this.selectLevel(this.currentLevelIndex + 1, true, false);
    } else {
      this.resetRound();
    }
  }
  resetRoundInternal(preserveLiquidAndGarnish = false) {
    const glow = !!this.currentLevel.fx?.glow;
    this.nightTarget = glow || this.lightingMode === "night" ? 1 : 0;
    this.goldenHourTarget = !glow && this.lightingMode === "golden_hour" ? 1 : 0;
    this.rainbowDusk = false;
    if (!preserveLiquidAndGarnish && (this.nightBlend !== this.nightTarget || this.goldenHourBlend !== this.goldenHourTarget)) {
      this.nightBlend = this.nightTarget;
      this.goldenHourBlend = this.goldenHourTarget;
      this.applyLightingBlend(this.goldenHourBlend, this.nightBlend);
    }
    this.hud.setLightingModeUi(this.lightingMode);
    if (!preserveLiquidAndGarnish) this.envRig.beginGlow(glow);
    this.tuneEnded = false;
    this.sound.beginTune(this.currentLevel.voice ?? CHAPTERS.findIndex((c) => this.currentLevel.index <= c.endLevel));
    this.requestRedraw();
    this.lastBusySec = this.elapsedSec;
    this.pointers.clear();
    this.canvas.classList.remove("grabbing");
    this.primaryGrabSide = 0;
    this.grabPeakEffort = 0;
    this.grabPoppedCount = 0;
    this.grabCountedTwist = false;
    this.testPulseTimer = 0;
    this.twists = 0;
    this.currentTwistId = 0;
    this.twistLandings.clear();
    this.maxCombo = 0;
    this.garnishTriggered = false;
    this.score = 0;
    this.lastStars = 0;
    this.perfectOneTwist = false;
    this.settleFinishDelay = 0;
    this.dailyFailed = false;
    this.dailyFailReason = null;
    this.dailyFailDelay = 0;
    this.announcedOneLeft = false;
    this.cameraShake = 0;
    this.goldenModeActive = false;
    this.goldenModeTimer = 0;
    this.goldenMultiplier = 1;
    this.goldenMaxMultiplier = 1;
    this.goldenStreakPops = 0;
    this.goldenStreakCompleted = false;
    this.goldenStreakBonusCoins = 0;
    this.goldenStreakBonusScore = 0;
    this.rainbowCaughtCount = 0;
    this.rainbowMixed = false;
    this.onTouch.length = 0;
    this.notesOwed = 0;
    this.rainbowBonusCoins = 0;
    this.rainbowBonusScore = 0;
    this.surpriseCaughtCount = 0;
    this.surpriseBonusCoins = 0;
    this.surpriseBonusScore = 0;
    this.surpriseLabels = [];
    this.fizzLevel = 0;
    this.fizzPeak = 0;
    this.fizzOverflows = 0;
    this.fizzOverflowCooldown = 0;
    this.lastSplashTimeSec = -10;
    if (!preserveLiquidAndGarnish) {
      this.replay.reset();
    }
    this.deform.twist = 0;
    this.deform.bend = 0;
    this.deform.tiltX = 0;
    this.deform.tiltZ = 0;
    this.deform.effort = 0;
    this.deform.snapSpeed = 0;
    this.twistVel = 0;
    this.bendVel = 0;
    this.tiltXVel = 0;
    this.tiltZVel = 0;
    this.targetTwist = 0;
    this.targetBend = 0;
    this.targetTiltX = 0;
    this.targetTiltZ = 0;
    if (this.envRig) {
      this.envRig.setGoldenGlow(0);
      this.envRig.setRainbowInfusion(false, !preserveLiquidAndGarnish);
      this.envRig.setFizzLevel(0);
      if (!preserveLiquidAndGarnish) {
        this.envRig.setLiquidFillRatio(0);
        this.envRig.hideGarnish();
        this.envRig.resetCondensation();
        this.envRig.clearTableWetPatches();
      }
    }
    if (this.tray && this.cubeSystem) {
      this.tray.setNightModeAmount(this.nightBlend);
      this.tray.applyDeformation(this.deform, this.elapsedSec, false, 0, true);
      this.cubeSystem.resetAll(this.tray, this.deform);
      this.cubeSystem.setNightModeAmount(this.nightBlend);
    }
    this.hud.updateStats(0, this.currentLevel.ice.count, 0);
    this.hud.updateTension(0);
    this.hud.updateGoldenMode(false, 0, GOLDEN_MODE_DURATION, 1);
    this.hud.updateFizzGauge(0);
    this.updateDailyHudStatus(0, 0, this.currentLevel.ice.count, this.currentLevel.ice.count);
  }
  sim(seconds) {
    if (!this.ready) return;
    const steps = Math.max(1, Math.round(seconds / FIXED_DT));
    for (let i = 0; i < steps; i++) {
      this.fixedUpdate(FIXED_DT);
    }
    this.syncPublicState();
  }
  /** Draws a paused scene for a little longer, e.g. after a shop preview or lighting change */
  requestRedraw(ms = 350) {
    this.redrawUntilMs = Math.max(this.redrawUntilMs, this.frameClockMs + ms);
  }
  /** True while something moves fast enough to need full frame rate */
  isSceneBusy() {
    if (this.pointers.size > 0 || this.testPulseTimer > 0 || this.hasKeyFlex() || this.cameraShake > 0 || this.goldenModeActive || this.fizzLevel > 0.3 || this.endlessWaveTransitionPending || this.elapsedSec - this.lastSplashTimeSec < 1.8 || Math.abs(this.twistVel) + Math.abs(this.bendVel) + Math.abs(this.tiltXVel) > 0.02) {
      return true;
    }
    return this.piecesMoving();
  }
  renderScene() {
    const still = !this.currentLevel.glass.motion && this.screen === "playing" && !this.showcaseOpen && !this.replay.isPlaying() && this.elapsedSec - this.lastBusySec > 0.5 && this.goldenHourBlend === this.goldenHourTarget && this.nightBlend === this.nightTarget;
    if (!still || ++this.shadowTick % 4 === 0) this.renderer.shadowMap.needsUpdate = true;
    const useNightBloom = this.composer !== null && this.bloomPass !== null && this.nightBlend > 0.5 && !this.ecoMode;
    if (this.bloomPass) {
      this.bloomPass.enabled = useNightBloom;
    }
    if (useNightBloom && this.composer && this.bloomPass) {
      this.bloomPass.strength = 0.44 * this.nightBlend;
      const k = THREE15.MathUtils.smoothstep(this.nightBlend, 0.5, 0.94);
      if (k < 1) {
        this.renderer.render(this.scene, this.camera);
        this.keepFrame();
      }
      this.composer.render();
      if (k < 1) this.melt(1 - k);
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }
  meltTex = null;
  meltQuad = null;
  keepFrame() {
    const { x, y } = this.renderer.getDrawingBufferSize(this._meltSize);
    if (this.meltTex && (this.meltTex.image.width !== x || this.meltTex.image.height !== y)) {
      this.meltTex.dispose();
      this.meltTex = null;
    }
    this.meltTex ??= new THREE15.FramebufferTexture(x, y);
    this.renderer.setRenderTarget(null);
    this.renderer.copyFramebufferToTexture(this.meltTex);
  }
  melt(amount) {
    this.meltQuad ??= new FullScreenQuad(
      new THREE15.ShaderMaterial({
        transparent: true,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
        uniforms: { t: { value: null }, a: { value: 0 } },
        vertexShader: "varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
        fragmentShader: "varying vec2 v; uniform sampler2D t; uniform float a; void main() { gl_FragColor = vec4(texture2D(t, v).rgb, a); }"
      })
    );
    const u4 = this.meltQuad.material.uniforms;
    u4.t.value = this.meltTex;
    u4.a.value = amount;
    const clear = this.renderer.autoClear;
    this.renderer.autoClear = false;
    this.renderer.setRenderTarget(null);
    this.meltQuad.render(this.renderer);
    this.renderer.autoClear = clear;
  }
  _meltSize = new THREE15.Vector2();
  loop = (now) => {
    this.rafId = requestAnimationFrame(this.loop);
    if (document.hidden) return;
    this.frameClockMs = now;
    const modalOpen = this.hud.isModalOpen();
    const isReplay = this.replay.isPlaying();
    let minFrameMs = 0;
    if (modalOpen !== this.wasModalOpen) {
      this.wasModalOpen = modalOpen;
      this.requestRedraw();
    }
    if (this.screen === "playing" && !modalOpen && this.isSceneBusy()) {
      this.lastBusySec = this.elapsedSec;
    }
    const recentlyBusy = this.elapsedSec - this.lastBusySec < 0.5;
    if (modalOpen && !isReplay && !this.showcaseOpen) {
      const blending = this.goldenHourBlend !== this.goldenHourTarget || this.nightBlend !== this.nightTarget;
      if (!blending && now > this.redrawUntilMs) return;
      minFrameMs = 31;
    } else if (this.ecoMode) {
      minFrameMs = 31;
    } else if (this.screen === "playing" && !isReplay && !recentlyBusy) {
      minFrameMs = 31;
    } else if (this.isMobileDevice) {
      if (this.screen === "title" || this.screen === "gameover" || this.showcaseOpen) {
        minFrameMs = 31;
      } else {
        minFrameMs = 15.5;
      }
    }
    if (minFrameMs > 0 && this.lastRenderMs > 0 && now - this.lastRenderMs < minFrameMs) {
      return;
    }
    this.lastRenderMs = now;
    this.timer.update(now);
    const rawDt = Math.min(this.timer.getDelta(), 0.05);
    if (this.showcaseOpen && this.iceShowcase) {
      this.elapsedSec += rawDt;
      this.stepLightingTransition(rawDt);
      this.iceShowcase.step(rawDt, this.elapsedSec);
      this.iceShowcase.applyCamera(this.camera);
      this.renderScene();
      this.iceShowcase.updateHtmlLabels(
        this.camera,
        Math.max(1, window.innerWidth),
        Math.max(1, window.innerHeight)
      );
      return;
    }
    if (isReplay && this.tray && this.cubeSystem) {
      const sample = this.replay.stepPlayback(rawDt, this.camera.aspect);
      if (sample) {
        this.replayDeformScratch.twist = sample.frame.twist;
        this.replayDeformScratch.bend = sample.frame.bend;
        this.replayDeformScratch.tiltX = sample.frame.tiltX;
        this.replayDeformScratch.tiltZ = sample.frame.tiltZ;
        this.tray.applyDeformation(this.replayDeformScratch, sample.frame.time, false, 0, true);
        this.envRig.setReplayPose(sample.frame.glassX, sample.frame.glassZ, sample.frame.liquidFill);
        this.cubeSystem.applyReplayPoses(sample.frame.cubes);
        this.replayCamPos.copy(sample.camPos);
        this.replayCamLook.copy(sample.camLookAt);
        this.camera.position.copy(this.replayCamPos);
        this.camera.lookAt(this.replayCamLook);
        this.hud.updateReplayProgress(sample.progress);
      }
      this.renderScene();
      return;
    }
    if (!this.paused && this.ready && !modalOpen) {
      this.accumulator += rawDt;
      while (this.accumulator >= FIXED_DT) {
        this.fixedUpdate(FIXED_DT);
        this.accumulator -= FIXED_DT;
      }
    }
    this.stepLightingTransition(rawDt);
    this.updateCamera(rawDt);
    this.renderScene();
  };
  /** Being caught happens at the rim; the show belongs to the moment the piece meets the drink */
  whenTouching(cube, run) {
    if (cube.hasSplashed) run(this.pieceAt(cube));
    else this.onTouch.push({ cube, wait: 1.2, run });
  }
  pieceAt(cube) {
    const p = cube.body.translation();
    return new THREE15.Vector3(p.x, p.y, p.z);
  }
  pieceTouched(cube, at) {
    const due = this.onTouch.filter((d) => d.cube === cube);
    if (!due.length) return;
    this.onTouch = this.onTouch.filter((d) => d.cube !== cube);
    for (const d of due) d.run(at);
  }
  stepTouches(dt) {
    if (!this.onTouch.length) return;
    for (const d of this.onTouch) d.wait -= dt;
    const late = this.onTouch.find((d) => d.wait <= 0);
    if (late) this.pieceTouched(late.cube, this.pieceAt(late.cube));
  }
  playPieceNote(cube, force) {
    this.sound.playLandingNote(force, cube.body.translation().x * 0.5);
    this.notesOwed -= 1;
    const pieces = this.cubeSystem?.cubes ?? [];
    if (!this.tuneEnded && this.twists <= 1 && pieces.length > 0 && this.notesOwed <= 0 && pieces.every((c) => c.countedLanding)) {
      this.tuneEnded = true;
      this.sound.playTuneEnd();
    }
  }
  /** Colour, ripples, sound and the lights going down all start at the touch */
  mixRainbow(at, combo) {
    this.rainbowMixed = true;
    if (this.rainbowLiquidEnabled) this.envRig.setRainbowInfusion(true, false);
    this.cubeSystem?.spawnRainbowBurst(at, 28);
    this.sound.playRainbowSplash();
    if (!this.rainbowDusk && this.nightTarget < 1) {
      this.rainbowDusk = true;
      this.goldenHourTarget = 0;
      this.nightTarget = 1;
    }
    this.hud.showComboCallout(combo >= 3 ? `\u{1F308} RAINBOW ${combo}x POP! +15 Coins` : "\u{1F308} RAINBOW ICE! +15 Coins", "rainbow", 2200);
    this.replay.markHighlight("Rainbow Splash!", 2.7, at.clone(), 0.55, this.elapsedSec);
    if (typeof navigator !== "undefined" && navigator.vibrate) navigator.vibrate([12, 24, 18]);
  }
  fixedUpdate(dt) {
    this.elapsedSec += dt;
    this.stepLightingTransition(dt);
    if (!this.tray || !this.cubeSystem) return;
    this.stepTouches(dt);
    const modalOpen = this.hud.isModalOpen();
    if (this.screen === "title") {
      this.targetTwist = Math.sin(this.elapsedSec * 1.15) * 0.16;
      this.targetBend = Math.sin(this.elapsedSec * 0.8) * 0.08;
      this.targetTiltX = 0;
      this.targetTiltZ = Math.sin(this.elapsedSec * 0.6) * 0.03;
    } else if (this.screen === "playing" && !modalOpen) {
      this.updateActiveInputTargets(dt);
    } else {
      this.targetTwist = 0;
      this.targetBend = 0;
      this.targetTiltX = 0;
      this.targetTiltZ = 0;
    }
    const isActivelyFlexing = !modalOpen && (this.pointers.size > 0 || this.testPulseTimer > 0 || this.hasKeyFlex());
    const stiffMul = this.currentLevel.tray.stiffness;
    const stiffness = (isActivelyFlexing ? 115 : 185) * stiffMul;
    const damping = (isActivelyFlexing ? 16.5 : 11.2) * Math.sqrt(stiffMul);
    const prevTwist = this.deform.twist;
    const prevBend = this.deform.bend;
    this.twistVel += ((this.targetTwist - this.deform.twist) * stiffness - this.twistVel * damping) * dt;
    this.bendVel += ((this.targetBend - this.deform.bend) * stiffness - this.bendVel * damping) * dt;
    this.tiltXVel += ((this.targetTiltX - this.deform.tiltX) * 90 - this.tiltXVel * 14) * dt;
    this.tiltZVel += ((this.targetTiltZ - this.deform.tiltZ) * 90 - this.tiltZVel * 14) * dt;
    this.deform.twist = THREE15.MathUtils.clamp(this.deform.twist + this.twistVel * dt, -1.05, 1.05);
    this.deform.bend = THREE15.MathUtils.clamp(this.deform.bend + this.bendVel * dt, -0.78, 0.78);
    this.deform.tiltX = THREE15.MathUtils.clamp(this.deform.tiltX + this.tiltXVel * dt, -0.32, 0.32);
    this.deform.tiltZ = THREE15.MathUtils.clamp(this.deform.tiltZ + this.tiltZVel * dt, -0.25, 0.25);
    const twistRate = Math.abs(this.deform.twist - prevTwist) / dt;
    const bendRate = Math.abs(this.deform.bend - prevBend) / dt;
    this.deform.snapSpeed = Math.hypot(twistRate, bendRate);
    this.deform.effort = Math.min(
      1.5,
      Math.hypot(this.deform.twist / 0.72, this.deform.bend / 0.56)
    );
    if (this.meta.boosts.has("steady") && this.screen === "playing") {
      const cap = this.currentLevel.tray.sweetMax - 0.05;
      if (this.deform.effort > cap) {
        const k = cap / this.deform.effort;
        this.deform.twist *= k;
        this.deform.bend *= k;
        this.twistVel *= 0.6;
        this.bendVel *= 0.6;
        this.deform.effort = cap;
      }
      this.deform.snapSpeed = Math.min(this.deform.snapSpeed, 1.8);
    }
    if (this.screen === "playing" && isActivelyFlexing) {
      this.grabPeakEffort = Math.max(this.grabPeakEffort, this.deform.effort);
      this.hud.notifyTutorialTwist(this.deform.effort);
      if (this.deform.effort > 0.12 && this.deform.snapSpeed > 0.35) {
        this.sound.playRubberCreak(this.deform.effort, this.deform.snapSpeed);
      }
    }
    this.tray.applyDeformation(this.deform, this.elapsedSec, isActivelyFlexing, this.primaryGrabSide);
    this.envRig.step(dt, this.elapsedSec);
    const canPop = this.screen === "playing" && !modalOpen && !this.dailyFailed && !this.endlessRunOverTriggered && !this.endlessWaveTransitionPending;
    const glassBounds = this.envRig.getGlassBounds();
    for (const stacked of this.stackedSystems) {
      stacked.stepStackedVisuals(this.elapsedSec, glassBounds);
    }
    this.cubeSystem.step(
      dt,
      this.elapsedSec,
      this.tray,
      glassBounds,
      this.deform,
      canPop,
      (cube, aggressive) => {
        if (cube.wobble) this.sound.playJellyPop();
        else this.sound.playIcePop(aggressive);
        this.hud.notifyTutorialPop();
        this.replay.recordPopEvent(this.elapsedSec);
        this.cameraShake = Math.min(0.08, this.cameraShake + (aggressive ? 0.045 : 0.022));
        this.grabPoppedCount += 1;
        if (!this.grabCountedTwist) {
          this.grabCountedTwist = true;
          this.twists += 1;
          this.currentTwistId += 1;
        }
        cube.poppedTwistId = this.currentTwistId;
        if (aggressive && this.elapsedSec - this.lastAggressiveToastAt > 2.8) {
          this.lastAggressiveToastAt = this.elapsedSec;
          this.hud.showToast("Whoa, steady twist!", 1500);
        }
        if (typeof navigator !== "undefined" && navigator.vibrate) {
          navigator.vibrate(aggressive ? 24 : 12);
        }
      },
      () => {
        if (this.currentLevel.fx?.jelly) this.sound.playJellyStretch();
        else this.sound.playMicroStrain();
      },
      (splashPos, impactSpeed, cube) => {
        if (cube) {
          this.pieceTouched(cube, splashPos);
        }
        if (cube && this.currentLevel.fx?.dye) {
          this.envRig.addDye(splashPos, cube.baseColorHex);
          this.cubeSystem?.bleed(cube);
          this.sound.playColourBloom(this.bombStep++);
        }
        if (cube && this.currentLevel.fx?.glow) {
          this.envRig.addDye(splashPos, cube.baseColorHex);
          this.sound.playGlowSwell();
        }
        this.envRig.triggerLiquidSplash(splashPos, Math.min(1.2, impactSpeed / 3.8));
        this.sound.playLiquidSplash(impactSpeed);
        this.sound.playCarbonationFizz(impactSpeed);
        this.replay.recordSplashEvent(this.elapsedSec);
        if (this.screen === "playing") {
          const rapid = this.elapsedSec - this.lastSplashTimeSec < 1.35;
          this.lastSplashTimeSec = this.elapsedSec;
          const activeDrinkId = this.isPerfectGlass && this.activePerfectGlassStage ? this.activePerfectGlassStage.drinkId : this.isEndless && this.endlessWaveSpec ? this.endlessWaveSpec.drinkId : this.activeDaily ? this.activeDaily.drinkId : this.selectedDrinkId;
          const drinkFizz = getDrinkTheme(activeDrinkId).fizziness;
          const fizzGain = (0.115 + drinkFizz * 0.065) * (rapid ? 1.22 : 1);
          this.fizzLevel = Math.min(1.08, this.fizzLevel + fizzGain);
          this.fizzPeak = Math.max(this.fizzPeak, this.fizzLevel);
        }
      },
      (cube) => {
        if (this.screen !== "playing") return;
        this._glassCenterTop.set(
          glassBounds.center.x,
          glassBounds.center.y + glassBounds.height * 0.88,
          glassBounds.center.z
        );
        const glassCenterTop = this._glassCenterTop;
        if (this.meta.round) this.popAtGlass(glassCenterTop, cube.isGolden ? "+1 Gold" : "+1");
        this.envRig.addCondensation(0.16);
        const landVel = cube.body.linvel();
        const landSpeed = Math.max(0.85, Math.hypot(landVel.x, landVel.y, landVel.z));
        this.notesOwed += 1;
        this.whenTouching(cube, () => this.playPieceNote(cube, landSpeed / 5));
        this.replay.markHighlight("Crisp Pop!", 1, glassCenterTop, 0.55, this.elapsedSec);
        const tid = cube.poppedTwistId;
        let comboCount = 0;
        let prevCombo = 0;
        if (tid > 0) {
          prevCombo = this.twistLandings.get(tid) ?? 0;
          comboCount = prevCombo + 1;
          this.twistLandings.set(tid, comboCount);
          if (comboCount > this.maxCombo) {
            this.maxCombo = comboCount;
          }
          if (this.isEndless && comboCount > this.endlessMaxCombo) {
            this.endlessMaxCombo = comboCount;
          }
        }
        if (this.isEndless) {
          this.endlessPiecesCaught += 1;
          if (cube.isGolden) {
            this.endlessGoldenCaught += 1;
            this.endlessRunCoins += 10;
          }
          const comboCoinsDelta = Math.max(
            0,
            computeComboBonusCoins(comboCount) - computeComboBonusCoins(prevCombo)
          );
          if (comboCoinsDelta > 0) {
            this.endlessRunCoins += comboCoinsDelta;
          }
          this.refreshEndlessHud(false);
        }
        if (cube.isRainbow) {
          this.rainbowCaughtCount += 1;
          this.rainbowBonusCoins += 15;
          this.rainbowBonusScore += 250;
          if (this.isEndless) {
            this.endlessRunCoins += 15;
            this.refreshEndlessHud(false);
          }
          this.whenTouching(cube, (at) => this.mixRainbow(at, comboCount));
        }
        if (cube.isGolden) {
          this.whenTouching(cube, (at) => this.cubeSystem?.spawnGoldenBurst(at, 22));
          if (!this.goldenModeActive) {
            this.goldenModeActive = true;
            this.goldenModeTimer = GOLDEN_MODE_DURATION;
            this.goldenMultiplier = 2;
            this.goldenMaxMultiplier = Math.max(this.goldenMaxMultiplier, 2);
            this.goldenStreakPops = 1;
            this.whenTouching(cube, () => this.sound.playGoldenModeStart());
            this.hud.showComboCallout(
              comboCount >= 3 ? `\u2605 GOLDEN MODE! ${comboCount}x Pop \xB7 x2` : "\u2605 GOLDEN MODE! 10s \xB7 x2",
              "golden",
              2200
            );
          } else {
            this.goldenModeTimer = GOLDEN_MODE_DURATION;
            this.goldenMultiplier = Math.min(10, this.goldenMultiplier + 1);
            this.goldenMaxMultiplier = Math.max(this.goldenMaxMultiplier, this.goldenMultiplier);
            this.goldenStreakPops += 1;
            this.whenTouching(cube, () => this.sound.playGoldenStreakPop(this.goldenMultiplier));
            this.hud.showComboCallout(
              `\u2605 GOLDEN STREAK x${this.goldenMultiplier}! Timer Refreshed`,
              "golden",
              2e3
            );
          }
          this.replay.markHighlight("Golden Pop!", 2.5, glassCenterTop, 0.55, this.elapsedSec);
          if (typeof navigator !== "undefined" && navigator.vibrate) {
            navigator.vibrate([15, 30, 20]);
          }
        } else if (this.goldenModeActive) {
          this.goldenMultiplier = Math.min(10, this.goldenMultiplier + 1);
          this.goldenMaxMultiplier = Math.max(this.goldenMaxMultiplier, this.goldenMultiplier);
          this.goldenStreakPops += 1;
          const popBonusCoins = 2 * Math.min(5, this.goldenMultiplier - 1);
          this.goldenStreakBonusCoins += popBonusCoins;
          this.goldenStreakBonusScore += 50 * this.goldenMultiplier;
          if (this.isEndless) {
            this.endlessRunCoins += popBonusCoins;
            this.refreshEndlessHud(false);
          }
          this.whenTouching(cube, (at) => this.cubeSystem?.spawnGoldenBurst(at, 12));
          this.whenTouching(cube, () => this.sound.playGoldenStreakPop(this.goldenMultiplier));
          if (!cube.isRainbow) {
            if (comboCount >= 3) {
              this.hud.showComboCallout(
                `\u2605 ${comboCount}x Golden Pop! x${this.goldenMultiplier}`,
                "golden",
                1900
              );
            } else {
              this.hud.showComboCallout(
                `\u2605 Golden x${this.goldenMultiplier}! +${popBonusCoins}c`,
                "golden",
                1500
              );
            }
          }
        } else if (comboCount >= 3 && !cube.isRainbow) {
          this.sound.playComboChime(comboCount);
          const baseLabel = comboCount === 3 ? "3x Multi-Pop!" : comboCount === 4 ? "4x Super Pop!" : comboCount === 5 ? "5x Mega Pop!" : `${comboCount}x Ultra Pop!`;
          const extra = this.isEndless && computeComboBonusCoins(comboCount) > 0 ? ` +${computeComboBonusCoins(comboCount)} Coins` : "";
          this.hud.showComboCallout(`${baseLabel}${extra}`, "combo", 1750);
          this.replay.markHighlight(baseLabel, 3 + comboCount * 0.1, glassCenterTop, 0.55, this.elapsedSec);
        }
        if (cube.hitRim) {
          this.replay.markHighlight("Rim Save!", 2.2, glassCenterTop, 0.55, this.elapsedSec);
          if (comboCount < 3 && !cube.isGolden && !cube.isRainbow && !this.goldenModeActive) {
            this.hud.showToast("Nice Rim Save!", 1500);
          }
        }
        if (cube.surpriseKind && !cube.surpriseRevealed && this.cubeSystem?.revealSurprise(cube)) {
          this.surpriseCaughtCount += 1;
          const reward = cube.surpriseKind === "bonus_coin" ? { coins: 15, score: 200, label: "Bonus Coin", msg: "\u{1FA99} Frozen Coin Surprise! +15 Coins" } : cube.surpriseKind === "star" ? { coins: 12, score: 180, label: "Crystal Star", msg: "\u2726 Frozen Star Surprise! +12 Coins" } : { coins: 8, score: 120, label: "Hidden Fruit", msg: "\u{1F353} Frozen Fruit Surprise! +8 Coins" };
          this.surpriseBonusCoins += reward.coins;
          this.surpriseBonusScore += reward.score;
          this.surpriseLabels.push(reward.label);
          if (this.isEndless) {
            this.endlessRunCoins += reward.coins;
            this.refreshEndlessHud(false);
          }
          this.sound.playSurpriseReveal();
          this.hud.showComboCallout(reward.msg, "golden", 2100);
          this.replay.markHighlight("Frozen Surprise!", 2.4, glassCenterTop, 0.55, this.elapsedSec);
        }
      },
      () => {
        if (this.screen !== "playing") return;
        if (this.goldenModeActive) {
          this.breakGoldenStreak("Missed piece \u2014 Golden Streak ended!");
        }
        if (!this.isEndless || this.endlessRunOverTriggered) return;
        this.endlessMisses += 1;
        this.cameraShake = Math.min(0.11, this.cameraShake + 0.055);
        this.sound.playMissWarning(this.endlessMisses, ENDLESS_MAX_MISSES);
        this.refreshEndlessHud(true);
        if (typeof navigator !== "undefined" && navigator.vibrate) {
          navigator.vibrate([24, 24, 24]);
        }
        if (this.endlessMisses >= ENDLESS_MAX_MISSES) {
          this.endlessRunOverTriggered = true;
          this.endlessRunOverDelay = 0;
          this.endlessWaveTransitionPending = false;
          this.pointers.clear();
          this.canvas.classList.remove("grabbing");
          this.targetTwist = 0;
          this.targetBend = 0;
          this.hud.showToast("3 Misses \u2014 Endless Run Over!", 2200);
        } else {
          const remaining = ENDLESS_MAX_MISSES - this.endlessMisses;
          this.hud.showToast(
            remaining === 1 ? "Missed! Careful \u2014 1 miss left!" : `Missed! ${remaining} misses left`,
            1900
          );
        }
      },
      (wx, wz, radius) => {
        this.envRig.addTableWetPatch(wx, wz, radius, 0.46, 16);
      }
    );
    if (this.meta.boosts.has("magnet") && this.screen === "playing") this.steerIce();
    this.world.step(this.eventQueue);
    this.drainCollisions();
    if (this.screen === "playing" && !modalOpen) {
      if (this.goldenModeActive) {
        this.goldenModeTimer = Math.max(0, this.goldenModeTimer - dt);
        this.envRig.setGoldenGlow(1);
        this.hud.updateGoldenMode(
          true,
          this.goldenModeTimer,
          GOLDEN_MODE_DURATION,
          this.goldenMultiplier
        );
        if (this.goldenModeTimer <= 0) {
          this.completeGoldenStreak(glassBounds);
        }
      } else {
        this.envRig.setGoldenGlow(0);
        this.hud.updateGoldenMode(false, 0, GOLDEN_MODE_DURATION, 1);
      }
      if (this.fizzOverflowCooldown > 0) {
        this.fizzOverflowCooldown = Math.max(0, this.fizzOverflowCooldown - dt);
      }
      const settleRate = this.elapsedSec - this.lastSplashTimeSec > 0.65 ? 0.24 : 0.1;
      this.fizzLevel = Math.max(0, this.fizzLevel - settleRate * dt);
      this.envRig.setFizzLevel(this.fizzLevel);
      this.hud.updateFizzGauge(this.fizzLevel);
      if (this.fizzLevel > 0.15) {
        this.sound.playFizzHiss(this.fizzLevel);
      }
      if (this.fizzLevel >= 1 && this.fizzOverflowCooldown <= 0) {
        this.fizzOverflows += 1;
        this.fizzOverflowCooldown = 1.6;
        this.fizzLevel = 0.46;
        this.envRig.triggerFizzOverflow();
        this.sound.playFizzOverflow();
        this.cameraShake = Math.min(0.12, this.cameraShake + 0.06);
        this.hud.showComboCallout("Fizz Overflow! Let it settle!", "combo", 2e3);
        if (this.goldenModeActive) {
          this.breakGoldenStreak("Fizz Overflow \u2014 Golden Streak ended!");
        }
      }
      this.replay.recordStep(
        dt,
        this.elapsedSec,
        this.deform,
        glassBounds.center.x,
        glassBounds.center.z,
        this.envRig.getLiquidFillRatio(),
        this.cubeMeshes
      );
    }
    const counts = this.cubeSystem.getCounts();
    const total = this.currentLevel.ice.count;
    if (this.isPerfectGlass && this.activePerfectGlassStage) {
      const stage = this.activePerfectGlassStage;
      const fillRatio = counts.inGlass * stage.fillPerPiece;
      this.envRig.setLiquidFillRatio(fillRatio);
      const actualPct = Math.round(fillRatio * 100);
      const targetPct = Math.round(stage.targetFillRatio * 100);
      const errPct = Math.abs(actualPct - targetPct);
      const ringState = actualPct > targetPct + 6 ? "over" : errPct <= 6 ? "perfect" : "below";
      this.envRig.setTargetFillLine(stage.targetFillRatio, ringState);
      if (this.screen === "playing") {
        this.hud.updatePerfectGlassHud(
          actualPct,
          targetPct,
          counts.missed,
          ringState,
          counts.inGlass > 0
        );
      }
    } else if (this.isEndless && this.endlessWaveSpec) {
      const waveFrac = counts.inGlass / Math.max(1, total);
      const drinkFill = (this.endlessWaveSpec.waveInDrink - 1 + waveFrac) / WAVES_PER_DRINK;
      this.envRig.setLiquidFillRatio(drinkFill);
    } else {
      this.envRig.setLiquidFillRatio(counts.inGlass / Math.max(1, total));
    }
    if (this.screen === "playing") {
      this.hud.updateStats(counts.inGlass, total, this.twists);
      this.hud.updateTension(this.deform.effort);
      if (this.meta.round) this.meta.update(this.roundFacts(), this.twists);
      if (this.isPerfectGlass && this.activePerfectGlassStage) {
        if (counts.allSettled && counts.seated === 0) {
          this.settleFinishDelay += dt;
          if (this.settleFinishDelay >= 0.85) {
            this.finishPerfectGlassRound(
              counts.inGlass,
              counts.missed,
              counts.goldenCaught,
              counts.goldenTotal
            );
          }
        } else {
          this.settleFinishDelay = 0;
        }
        this.syncPublicState();
        return;
      }
      if (this.isEndless) {
        if (this.endlessRunOverTriggered) {
          this.endlessRunOverDelay += dt;
          if (this.endlessRunOverDelay >= 0.65) {
            this.finishEndlessRun();
          }
          this.syncPublicState();
          return;
        }
        if (this.endlessWaveTransitionPending) {
          this.endlessWaveTransitionTimer -= dt;
          if (this.endlessWaveTransitionTimer <= 0) {
            this.endlessWaveTransitionPending = false;
            const keepGlass = !this.endlessPendingDrinkServe;
            this.endlessPendingDrinkServe = false;
            this.loadEndlessWave(this.endlessWave + 1, keepGlass);
            const drinkName = getDrinkTheme(this.endlessWaveSpec?.drinkId).name;
            this.hud.showToast(
              keepGlass ? `Wave ${this.endlessWave}: ${this.currentLevel.name} \u2014 Keep stacking!` : `Wave ${this.endlessWave}: Fresh ${drinkName}!`,
              2100
            );
          }
          this.syncPublicState();
          return;
        }
        if (counts.seated === 1 && !this.announcedOneLeft && counts.airborne === 0) {
          this.announcedOneLeft = true;
          this.hud.showToast("Just one left \u2014 steady twist!", 2e3);
        }
        if (counts.allSettled && counts.seated === 0) {
          if (this.goldenModeActive) {
            this.completeGoldenStreak(glassBounds);
          }
          this.settleFinishDelay += dt;
          if (this.settleFinishDelay >= 0.55) {
            this.settleFinishDelay = 0;
            this.endlessWavesCleared += 1;
            const waveCoins = computeWaveClearCoins(this.endlessWave);
            this.endlessRunCoins += waveCoins;
            const waveInDrink = this.endlessWaveSpec?.waveInDrink ?? 1;
            if (waveInDrink >= WAVES_PER_DRINK) {
              this.endlessDrinksStacked += 1;
              const serveCoins = computeDrinkServedCoins(this.endlessDrinksStacked);
              this.endlessRunCoins += serveCoins;
              const garnishType = this.currentLevel.garnish ?? GARNISH_CYCLE[this.endlessDrinksStacked % GARNISH_CYCLE.length];
              this.envRig.showGarnish(garnishType);
              this.sound.playDrinkServed();
              this.hud.showComboCallout(
                `Drink #${this.endlessDrinksStacked} Served! +${waveCoins + serveCoins} Coins`,
                "golden",
                2200
              );
              this.endlessPendingDrinkServe = true;
              this.endlessWaveTransitionPending = true;
              this.endlessWaveTransitionTimer = 1.25;
            } else {
              this.sound.playComboChime(3);
              this.hud.showComboCallout(
                `Wave ${this.endlessWave} Clear! +${waveCoins} Coins`,
                "combo",
                1650
              );
              this.endlessPendingDrinkServe = false;
              this.endlessWaveTransitionPending = true;
              this.endlessWaveTransitionTimer = 0.78;
            }
            this.hud.recordEndlessBestMidRun(
              this.endlessWavesCleared,
              this.endlessDrinksStacked,
              this.endlessRunCoins
            );
            this.refreshEndlessHud(false);
          }
        } else {
          this.settleFinishDelay = 0;
        }
        this.syncPublicState();
        return;
      }
      if (this.activeDaily) {
        if (!this.dailyFailed) {
          this.evaluateDailyConstraintLive(
            counts.inGlass,
            counts.missed,
            counts.seated,
            total,
            isActivelyFlexing
          );
        }
        if (this.dailyFailed) {
          this.dailyFailDelay += dt;
          if (this.dailyFailDelay >= 0.55) {
            this.finishRound(counts.inGlass, counts.missed, counts.goldenCaught, counts.goldenTotal);
          }
          this.syncPublicState();
          return;
        }
      }
      if (counts.seated === 1 && !this.announcedOneLeft && counts.airborne === 0) {
        this.announcedOneLeft = true;
        this.hud.showToast("Just one left \u2014 one final twist!", 2200);
      }
      const outOfTwists = this.meta.round && !this.hud.isModalOpen() && counts.seated > 0 && this.twists >= this.meta.twistLimit && this.pointers.size === 0 && this.testPulseTimer <= 0 && !this.hasKeyFlex() && this.deform.effort < 0.2 && !this.piecesMoving();
      if (outOfTwists && !goalMet(this.meta.goal, this.roundFacts()) && this.settleFinishDelay > 0.35) {
        const offered = this.meta.offerTwists(
          () => {
            this.settleFinishDelay = 0;
          },
          () => void 0
        );
        if (offered) {
          this.settleFinishDelay = 0;
          this.syncPublicState();
          return;
        }
      }
      if (counts.allSettled && counts.seated === 0 || outOfTwists) {
        if (this.settleFinishDelay === 0) {
          this.replay.lockBuffer();
        }
        if (this.goldenModeActive) {
          this.completeGoldenStreak(glassBounds);
        }
        if (this.activeDaily && !this.dailyFailed) {
          const endFail = this.evaluateDailyEndCondition(counts.inGlass, counts.missed, total);
          if (endFail) {
            this.triggerDailyFailure(endFail);
            this.syncPublicState();
            return;
          }
        }
        if (!this.garnishTriggered && counts.inGlass > 0 && (!this.meta.round || goalMet(this.meta.goal, this.roundFacts()))) {
          this.garnishTriggered = true;
          const garnishType = this.currentLevel.garnish ?? GARNISH_CYCLE[this.currentLevelIndex % GARNISH_CYCLE.length];
          this.envRig.showGarnish(garnishType);
          this.sound.playGarnishPop();
        }
        this.settleFinishDelay += dt;
        if (this.settleFinishDelay >= 1.05) {
          this.finishRound(counts.inGlass, counts.missed, counts.goldenCaught, counts.goldenTotal);
        }
      } else {
        this.settleFinishDelay = 0;
      }
    }
    this.syncPublicState();
  }
  completeGoldenStreak(glassBounds) {
    if (!this.goldenModeActive) return;
    this.goldenModeActive = false;
    this.goldenModeTimer = 0;
    this.goldenStreakCompleted = true;
    const completionCoins = 15 + this.goldenStreakPops * 3;
    const completionScore = 150 * this.goldenMaxMultiplier;
    this.goldenStreakBonusCoins += completionCoins;
    this.goldenStreakBonusScore += completionScore;
    if (this.isEndless) {
      this.endlessRunCoins += completionCoins;
      this.refreshEndlessHud(false);
    }
    const burstOrigin = new THREE15.Vector3(
      glassBounds.center.x,
      glassBounds.center.y + glassBounds.height + 0.1,
      glassBounds.center.z
    );
    this.cubeSystem?.spawnGoldenBurst(burstOrigin, 32);
    this.sound.playGoldenStreakComplete();
    this.envRig.setGoldenGlow(0);
    this.hud.updateGoldenMode(false, 0, GOLDEN_MODE_DURATION, 1);
    this.hud.showComboCallout(
      `\u2605 Golden Streak Complete! x${this.goldenMaxMultiplier} \xB7 +${completionCoins} Coins`,
      "golden",
      2400
    );
    this.replay.upgradeHighlightLabel(`Golden Streak x${this.goldenMaxMultiplier}!`, 3.5);
  }
  breakGoldenStreak(message) {
    if (!this.goldenModeActive) return;
    this.goldenModeActive = false;
    this.goldenModeTimer = 0;
    this.goldenMultiplier = 1;
    this.envRig.setGoldenGlow(0);
    this.hud.updateGoldenMode(false, 0, GOLDEN_MODE_DURATION, 1);
    this.sound.playGoldenStreakBreak();
    this.hud.showToast(message, 1900);
  }
  finishPerfectGlassRound(caught, missed, goldenCaught = 0, goldenTotal = 0) {
    if (this.screen === "gameover" || !this.activePerfectGlassStage) return;
    const stage = this.activePerfectGlassStage;
    const glassBounds = this.envRig.getGlassBounds();
    if (this.goldenModeActive) {
      this.completeGoldenStreak(glassBounds);
    }
    this.screen = "gameover";
    this.replay.lockBuffer();
    const evalRes = evaluatePerfectGlass(stage, caught, missed, this.fizzOverflows);
    if (evalRes.isPerfect) {
      const garnishType = stage.level.garnish ?? "citrus_wedge";
      this.envRig.showGarnish(garnishType);
      this.sound.playGarnishPop();
      this.cubeSystem?.spawnGoldenBurst(
        new THREE15.Vector3(glassBounds.center.x, glassBounds.center.y + glassBounds.height + 0.1, glassBounds.center.z),
        34
      );
      this.replay.upgradeHighlightLabel("Perfect Glass Pour!", 4.2);
    }
    const goldenBonusCoins = goldenCaught * 10;
    const fizzPrecisionBonusCoins = this.fizzPeak >= 0.42 && this.fizzOverflows === 0 ? 10 : 0;
    const totalCoins = evalRes.coinsEarned + goldenBonusCoins + this.goldenStreakBonusCoins + this.rainbowBonusCoins + this.surpriseBonusCoins + fizzPrecisionBonusCoins;
    const totalScore = evalRes.score + this.goldenStreakBonusScore + this.rainbowBonusScore + this.surpriseBonusScore + (fizzPrecisionBonusCoins > 0 ? 150 : 0);
    this.score = totalScore;
    this.lastStars = evalRes.stars;
    this.perfectOneTwist = false;
    const countsSnap = this.cubeSystem?.getCounts();
    const summary = {
      levelId: stage.id,
      levelIndex: stage.index,
      levelName: stage.name,
      pieceName: stage.level.ice.pieceName,
      parTwists: stage.level.parTwists,
      caught,
      missed,
      total: stage.level.ice.count,
      twists: Math.max(1, this.twists),
      stars: evalRes.stars,
      perfectOneTwist: false,
      score: totalScore,
      coinsEarned: totalCoins,
      goldenCaught,
      goldenTotal,
      goldenBonusCoins,
      goldenStreakCompleted: this.goldenStreakCompleted,
      goldenStreakBonusCoins: this.goldenStreakBonusCoins,
      goldenMaxMultiplier: this.goldenMaxMultiplier,
      rainbowCaught: this.rainbowCaughtCount,
      rainbowTotal: countsSnap?.rainbowTotal ?? 0,
      rainbowBonusCoins: this.rainbowBonusCoins,
      surpriseCaught: this.surpriseCaughtCount,
      surpriseBonusCoins: this.surpriseBonusCoins,
      surpriseLabels: [...this.surpriseLabels],
      fizzOverflows: this.fizzOverflows,
      fizzPrecisionBonusCoins,
      hasReplay: this.replay.hasClip(),
      replayLabel: this.replay.getClipLabel(),
      maxCombo: this.maxCombo,
      isNewBest: false,
      hasNextLevel: true,
      isPerfectGlass: true,
      perfectGlassStageName: stage.name,
      perfectGlassTargetPct: evalRes.targetPct,
      perfectGlassActualPct: evalRes.actualPct,
      perfectGlassErrorPct: evalRes.errorPct,
      perfectGlassAccuracyPct: evalRes.accuracyPct,
      perfectGlassHasNextStage: this.perfectGlassStageIndex + 1 < PERFECT_GLASS_STAGES.length
    };
    this.sound.playRoundComplete(evalRes.isPerfect, evalRes.isPerfect, evalRes.stars);
    this.hud.recordAndShowSummary(summary).catch(() => void 0);
    this.syncPublicState();
  }
  refreshEndlessHud(missedJustNow) {
    const bestWave = Math.max(this.hud.getEndlessProgress().bestWave, this.endlessWavesCleared);
    this.hud.updateEndlessHud(
      this.endlessDrinksStacked,
      this.endlessMisses,
      ENDLESS_MAX_MISSES,
      this.endlessRunCoins,
      bestWave,
      missedJustNow
    );
  }
  finishEndlessRun() {
    if (this.screen === "gameover") return;
    this.screen = "gameover";
    this.replay.lockBuffer();
    const prevBest = this.endlessRunStartBestWave;
    const unbanked = Math.max(0, this.endlessRunCoins - this.endlessRunCoinsBanked);
    this.endlessRunCoinsBanked += unbanked;
    const summary = {
      wavesCleared: this.endlessWavesCleared,
      stoppedOnWave: this.endlessWave,
      drinksStacked: this.endlessDrinksStacked,
      piecesCaught: this.endlessPiecesCaught,
      misses: this.endlessMisses,
      maxMisses: ENDLESS_MAX_MISSES,
      coinsEarned: this.endlessRunCoins,
      goldenCaught: this.endlessGoldenCaught,
      maxCombo: this.endlessMaxCombo,
      bestWave: Math.max(prevBest, this.endlessWavesCleared),
      isNewBestWave: this.endlessWavesCleared > prevBest,
      hasReplay: this.replay.hasClip(),
      replayLabel: this.replay.getClipLabel()
    };
    this.hud.recordAndShowEndlessSummary(summary, unbanked).catch(() => void 0);
    this.syncPublicState();
  }
  triggerDailyFailure(reason) {
    if (this.dailyFailed) return;
    this.dailyFailed = true;
    this.dailyFailReason = reason;
    this.dailyFailDelay = 0;
    this.pointers.clear();
    this.canvas.classList.remove("grabbing");
    this.targetTwist = 0;
    this.targetBend = 0;
    this.sound.playConstraintFailed();
    this.hud.updateDailyStatus("Constraint Broken!", "broken");
    this.hud.showToast(reason, 2200);
  }
  evaluateDailyConstraintLive(inGlass, missed, seated, total, isActivelyFlexing) {
    const daily = this.activeDaily;
    if (!daily) return;
    const c = daily.constraint;
    if (c.id === "one_twist") {
      if (this.twists > 1) {
        this.triggerDailyFailure("Used more than 1 twist \u2014 One-Twist Wonder allows a single twist!");
        return;
      }
    } else if (c.id === "zero_waste") {
      if (missed > 0) {
        this.triggerDailyFailure("A piece missed the glass \u2014 Zero Waste allows 0 misses!");
        return;
      }
    } else if (c.id === "gentle_hands") {
      const limit = c.maxEffort ?? this.currentLevel.tray.sweetMax + 0.04;
      if (isActivelyFlexing && this.deform.effort > limit) {
        this.triggerDailyFailure("Flex crossed the red limit \u2014 keep gentle hands!");
        return;
      }
    }
    this.updateDailyHudStatus(inGlass, missed, seated, total);
  }
  evaluateDailyEndCondition(inGlass, missed, total) {
    const daily = this.activeDaily;
    if (!daily) return null;
    const c = daily.constraint;
    if (c.id === "one_twist") {
      const minNeeded = Math.ceil(total * 0.75);
      if (this.twists > 1) {
        return "Used more than 1 twist \u2014 One-Twist Wonder allows a single twist!";
      }
      if (inGlass < minNeeded) {
        return `Caught ${inGlass}/${total} \u2014 needed at least ${minNeeded} in the glass in 1 twist!`;
      }
    } else if (c.id === "zero_waste") {
      if (missed > 0 || inGlass < total) {
        return "Every single piece must land in the glass for Zero Waste!";
      }
    } else if (c.id === "gentle_hands") {
      const minNeeded = Math.ceil(total * 0.65);
      if (inGlass < minNeeded) {
        return `Caught ${inGlass}/${total} \u2014 land at least ${minNeeded} pieces gently in the glass!`;
      }
    } else if (c.id === "combo_master") {
      const target = c.minCombo ?? 4;
      const minNeeded = Math.ceil(total * 0.6);
      if (this.maxCombo < target) {
        return `Best combo was ${this.maxCombo}x \u2014 needed ${target}x+ pieces in one twist!`;
      }
      if (inGlass < minNeeded) {
        return `Caught ${inGlass}/${total} \u2014 land at least ${minNeeded} pieces in the glass!`;
      }
    }
    return null;
  }
  updateDailyHudStatus(inGlass, missed, seated, total) {
    const daily = this.activeDaily;
    if (!daily || this.dailyFailed) return;
    const c = daily.constraint;
    if (c.id === "one_twist") {
      const satisfied = seated === 0 && this.twists <= 1 && inGlass >= Math.ceil(total * 0.75);
      this.hud.updateDailyStatus(
        satisfied ? "\u2713 1 Twist Clear!" : `${this.twists} / 1 twist`,
        satisfied ? "satisfied" : "active"
      );
    } else if (c.id === "zero_waste") {
      const satisfied = seated === 0 && missed === 0 && inGlass === total;
      this.hud.updateDailyStatus(
        satisfied ? "\u2713 Zero Waste!" : "0 misses allowed",
        satisfied ? "satisfied" : "active"
      );
    } else if (c.id === "gentle_hands") {
      const limit = c.maxEffort ?? this.currentLevel.tray.sweetMax + 0.04;
      const pctNow = Math.round(this.deform.effort / 1.35 * 100);
      const pctMax = Math.round(limit / 1.35 * 100);
      const satisfied = seated === 0 && inGlass >= Math.ceil(total * 0.65);
      this.hud.updateDailyStatus(
        satisfied ? "\u2713 Gentle Clear!" : `Flex ${pctNow}% / ${pctMax}% max`,
        satisfied ? "satisfied" : "active"
      );
    } else if (c.id === "combo_master") {
      const target = c.minCombo ?? 4;
      const satisfied = this.maxCombo >= target;
      this.hud.updateDailyStatus(
        satisfied ? `\u2713 ${this.maxCombo}x Combo!` : `Best ${this.maxCombo} / ${target} combo`,
        satisfied ? "satisfied" : "active"
      );
    }
  }
  drainCollisions() {
    if (!this.cubeSystem || !this.tray) return;
    const glassBounds = this.envRig.getGlassBounds();
    const rimBandY = glassBounds.center.y + glassBounds.height - 0.28;
    const fillRatio = this.envRig.getLiquidFillRatio();
    this.eventQueue.drainCollisionEvents((handle1, handle2, started) => {
      if (!started) return;
      const cube1 = this.cubeSystem.colliderToCube.get(handle1);
      const cube2 = this.cubeSystem.colliderToCube.get(handle2);
      if (!cube1 && !cube2) return;
      if (cube1 && cube2) {
        const v1 = cube1.body.linvel();
        const v2 = cube2.body.linvel();
        const relSpeed = Math.hypot(v1.x - v2.x, v1.y - v2.y, v1.z - v2.z);
        if (relSpeed < 0.28) return;
        const p1 = cube1.body.translation();
        const inGlass = cube1.status === "in_glass" || cube2.status === "in_glass" || this.cubeSystem.isInsideGlass(p1.x, p1.y, p1.z, glassBounds);
        if (cube1.wobble) {
          cube1.wobble.bump(relSpeed);
          cube2.wobble?.bump(relSpeed);
          this.sound.playSquish(relSpeed);
        } else this.sound.playIceClink(relSpeed, inGlass);
        return;
      }
      const primaryCube = cube1 ?? cube2;
      const lv = primaryCube.body.linvel();
      const speed = Math.hypot(lv.x, lv.y, lv.z);
      if (speed < 0.3) return;
      const otherHandle = cube1 ? handle2 : handle1;
      if (this.envRig.glassColliderHandles.has(otherHandle)) {
        const pos = primaryCube.body.translation();
        const isRim = pos.y >= rimBandY;
        if (primaryCube.wobble) this.sound.playSquish(speed);
        else this.sound.playGlassClink(speed, isRim, fillRatio);
        if (primaryCube.status === "airborne" && isRim) {
          primaryCube.hitRim = true;
          const impact = this.cubeSystem.handleHardImpact(primaryCube, speed, "rim");
          if (impact === "crack") {
            this.sound.playIceCrack(speed, false);
          }
        }
      } else if (otherHandle === this.envRig.tableColliderHandle) {
        const pos = primaryCube.body.translation();
        const impact = this.cubeSystem.handleHardImpact(primaryCube, speed, "table");
        if (impact === "shatter") {
          this.sound.playIceCrack(speed, true);
          this.envRig.addTableWetPatch(pos.x, pos.z, 0.34, 0.54, 17);
          this.cameraShake = Math.min(0.08, this.cameraShake + 0.032);
        } else {
          if (primaryCube.wobble) this.sound.playSquish(speed);
          else this.sound.playWoodThud(speed);
          if (speed > 1.35) {
            this.envRig.addTableWetPatch(pos.x, pos.z, 0.17, 0.3, 11);
          }
        }
      } else if (this.tray.colliderHandles.has(otherHandle)) {
        this.sound.playSiliconeBounce(speed);
      }
    });
  }
  updateActiveInputTargets(dt) {
    if (this.testPulseTimer > 0) {
      this.testPulseTimer -= dt;
      this.targetTwist = this.testPulseTwist;
      this.targetBend = this.testPulseBend;
      this.targetTiltX = 0.06;
      this.targetTiltZ = 0;
      if (this.testPulseTimer <= 0) {
        this.commitGrabRelease();
      }
      return;
    }
    if (this.pointers.size > 0) {
      return;
    }
    let kbTwist = 0;
    let kbBend = 0;
    if (this.keysDown.has("KeyA") || this.keysDown.has("ArrowLeft")) kbTwist -= 1;
    if (this.keysDown.has("KeyD") || this.keysDown.has("ArrowRight")) kbTwist += 1;
    if (this.keysDown.has("KeyW") || this.keysDown.has("ArrowUp")) kbBend += 1;
    if (this.keysDown.has("KeyS") || this.keysDown.has("ArrowDown")) kbBend -= 1;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const pad of pads) {
      if (!pad) continue;
      const lx = Math.abs(pad.axes[0] ?? 0) > 0.14 ? pad.axes[0] : 0;
      const ly = Math.abs(pad.axes[1] ?? 0) > 0.14 ? pad.axes[1] : 0;
      const ry = Math.abs(pad.axes[3] ?? 0) > 0.14 ? pad.axes[3] : 0;
      if (lx !== 0 || ly !== 0 || ry !== 0) {
        kbTwist += (ly - ry) * 0.9 + lx * 0.6;
        kbBend += (ly + ry) * 0.5;
        break;
      }
    }
    if (kbTwist !== 0 || kbBend !== 0) {
      this.targetTwist = THREE15.MathUtils.clamp(this.targetTwist + kbTwist * 2.1 * dt, -0.95, 0.95);
      this.targetBend = THREE15.MathUtils.clamp(this.targetBend + kbBend * 1.6 * dt, -0.68, 0.68);
      this.targetTiltX = this.targetBend * 0.14;
      this.targetTiltZ = -this.targetTwist * 0.08;
    } else {
      this.targetTwist = 0;
      this.targetBend = 0;
      this.targetTiltX = 0;
      this.targetTiltZ = 0;
    }
  }
  hasKeyFlex() {
    return this.keysDown.has("KeyA") || this.keysDown.has("KeyD") || this.keysDown.has("KeyW") || this.keysDown.has("KeyS") || this.keysDown.has("ArrowLeft") || this.keysDown.has("ArrowRight") || this.keysDown.has("ArrowUp") || this.keysDown.has("ArrowDown");
  }
  commitGrabRelease() {
    const seatedRemaining = this.cubeSystem ? this.cubeSystem.getCounts().seated : 0;
    if (!this.grabCountedTwist && this.grabPeakEffort >= 0.24 && seatedRemaining > 0) {
      this.twists += 1;
      if (this.grabPoppedCount === 0) {
        if (this.goldenModeActive) {
          this.breakGoldenStreak("Missed pop \u2014 Golden Streak ended!");
        } else if (this.grabPeakEffort < this.currentLevel.tray.sweetMin) {
          this.hud.showToast("Too gentle \u2014 twist a little firmer!", 1700);
        }
      }
    }
    this.grabPeakEffort = 0;
    this.grabPoppedCount = 0;
    this.grabCountedTwist = false;
    this.primaryGrabSide = 0;
    this.targetTwist = 0;
    this.targetBend = 0;
    this.targetTiltX = 0;
    this.targetTiltZ = 0;
  }
  finishRound(caught, missed, goldenCaught = 0, goldenTotal = 0) {
    if (this.screen === "gameover") return;
    this.screen = "gameover";
    const lvl = this.currentLevel;
    const total = lvl.ice.count;
    const effectiveTwists = Math.max(1, this.twists);
    const allCaught = caught === total;
    const perfectOneTwist = allCaught && effectiveTwists === 1;
    const isDaily = this.activeDaily !== null;
    const dailyPassed = isDaily ? !this.dailyFailed : false;
    const campaign = this.meta.round && !isDaily;
    const facts = this.roundFacts();
    const won = campaign && goalMet(this.meta.goal, facts);
    const rawStars = computeStars(caught, total, effectiveTwists, lvl.parTwists);
    const stars = isDaily && !dailyPassed || campaign && !won ? 0 : campaign ? Math.max(1, rawStars) : rawStars;
    if (perfectOneTwist) {
      this.replay.upgradeHighlightLabel("Perfect One-Twist!", 5);
    }
    this.replay.lockBuffer();
    const efficiencyBonus = allCaught ? Math.max(0, (lvl.parTwists + 2 - effectiveTwists) * 75) : 0;
    const oneTwistBonus = perfectOneTwist ? 500 : 0;
    const goldenBonusCoins = goldenCaught * 10;
    const fizzPrecisionBonusCoins = caught >= Math.ceil(total * 0.75) && this.fizzPeak >= 0.42 && this.fizzOverflows === 0 ? 10 : 0;
    const fizzScoreDelta = (fizzPrecisionBonusCoins > 0 ? 150 : 0) - this.fizzOverflows * 100;
    const score = isDaily && !dailyPassed ? 0 : Math.max(
      0,
      caught * 100 + efficiencyBonus + oneTwistBonus + goldenCaught * 150 + this.goldenStreakBonusScore + this.rainbowBonusScore + this.surpriseBonusScore + fizzScoreDelta - missed * 20
    );
    const baseCoins = stars > 0 ? stars * 15 : Math.max(5, Math.floor(caught * 2));
    const coinsEarned = isDaily && !dailyPassed || campaign && !won ? 0 : baseCoins + (perfectOneTwist ? 25 : 0) + goldenBonusCoins + this.goldenStreakBonusCoins + this.rainbowBonusCoins + this.surpriseBonusCoins + fizzPrecisionBonusCoins;
    this.score = score;
    this.lastStars = stars;
    this.perfectOneTwist = perfectOneTwist;
    const prevRecord = this.hud.getLevelRecord(lvl.id);
    const countsSnap = this.cubeSystem?.getCounts();
    const summary = {
      levelId: lvl.id,
      levelIndex: lvl.index,
      levelName: lvl.name,
      pieceName: lvl.ice.pieceName,
      parTwists: lvl.parTwists,
      caught,
      missed,
      total,
      twists: effectiveTwists,
      stars,
      perfectOneTwist,
      score,
      coinsEarned,
      goldenCaught,
      goldenTotal,
      goldenBonusCoins,
      goldenStreakCompleted: this.goldenStreakCompleted,
      goldenStreakBonusCoins: this.goldenStreakBonusCoins,
      goldenMaxMultiplier: this.goldenMaxMultiplier,
      rainbowCaught: this.rainbowCaughtCount,
      rainbowTotal: countsSnap?.rainbowTotal ?? 0,
      rainbowBonusCoins: this.rainbowBonusCoins,
      surpriseCaught: this.surpriseCaughtCount,
      surpriseBonusCoins: this.surpriseBonusCoins,
      surpriseLabels: [...this.surpriseLabels],
      fizzOverflows: this.fizzOverflows,
      fizzPrecisionBonusCoins,
      hasReplay: this.replay.hasClip(),
      replayLabel: this.replay.getClipLabel(),
      maxCombo: this.maxCombo,
      isNewBest: !isDaily && score > prevRecord.bestScore,
      hasNextLevel: !isDaily && this.currentLevelIndex + 1 < LEVELS.length,
      isDaily,
      dailyDateKey: this.activeDaily?.dateKey,
      dailyDisplayDate: this.activeDaily?.displayDate,
      dailyConstraintName: this.activeDaily?.constraint.name,
      dailyPassed,
      dailyFailReason: this.dailyFailReason ?? void 0,
      dailyBonusCoins: this.activeDaily?.bonusCoins
    };
    if (campaign ? won : !isDaily || dailyPassed) {
      this.sound.playRoundComplete(perfectOneTwist, allCaught, stars);
    }
    this.hud.recordAndShowSummary(summary).catch(() => void 0);
    if (campaign) {
      let coins = this.hud.commitPendingSessionCoins();
      if (won && coins < TUNING.replayWinCoins) {
        this.hud.addCoins(TUNING.replayWinCoins - coins);
        coins = TUNING.replayWinCoins;
      }
      this.meta.showResult({ ...facts, won, stars, coins, twists: effectiveTwists });
    }
    this.syncPublicState();
  }
  updateCamera(dt) {
    if (this.cameraShake > 0) {
      this.cameraShake = Math.max(0, this.cameraShake - dt * 0.28);
    }
    const sx = (Math.random() - 0.5) * this.cameraShake;
    const sy = (Math.random() - 0.5) * this.cameraShake;
    const swayX = -this.deform.twist * 0.14;
    const swayY = -Math.abs(this.deform.bend) * 0.08;
    const isWide = this.camera.aspect >= 1.12;
    const targetShift = this.screen === "title" && isWide ? 1 : 0;
    this.titleCameraShift = THREE15.MathUtils.lerp(
      this.titleCameraShift,
      targetShift,
      Math.min(1, dt * 6.5)
    );
    const shiftX = -1.08 * this.titleCameraShift;
    const shiftZ = 0.28 * this.titleCameraShift;
    this.camera.position.set(
      this.cameraBasePos.x + swayX + sx + shiftX,
      this.cameraBasePos.y + swayY + sy,
      this.cameraBasePos.z + shiftZ
    );
    this._camTarget.set(
      this.cameraLookAt.x + shiftX,
      this.cameraLookAt.y,
      this.cameraLookAt.z
    );
    this.camera.lookAt(this._camTarget);
  }
  syncPublicState() {
    const total = this.currentLevel.ice.count;
    const counts = this.cubeSystem ? this.cubeSystem.getCounts() : {
      inGlass: 0,
      seated: total,
      airborne: 0,
      missed: 0,
      goldenCaught: 0,
      goldenTotal: 0,
      rainbowCaught: 0,
      rainbowTotal: 0,
      shatteredCount: 0,
      surpriseTotal: 0,
      surpriseRevealed: 0
    };
    const dailyProg = this.hud.getDailyProgress();
    const endlessProg = this.hud.getEndlessProgress();
    this.state.screen = this.screen;
    this.state.levelId = this.currentLevel.id;
    this.state.levelIndex = this.currentLevel.index;
    this.state.levelName = this.currentLevel.name;
    this.state.levelCount = LEVELS.length;
    this.state.highestUnlockedLevel = this.hud.getHighestUnlockedLevel();
    this.state.totalStars = this.hud.getTotalStars().earned;
    this.state.pendingSessionCoins = this.hud.getPendingSessionCoins();
    this.state.tutorialActive = this.hud.isTutorialActive();
    this.state.tutorialStep = this.hud.getTutorialStep();
    this.state.trayShape = this.currentLevel.tray.shape ?? "rectangle";
    this.state.isDaily = this.activeDaily !== null;
    this.state.dailyDateKey = this.activeDaily?.dateKey ?? null;
    this.state.dailyConstraintId = this.activeDaily?.constraint.id ?? null;
    this.state.dailyConstraintName = this.activeDaily?.constraint.name ?? null;
    this.state.dailyFailed = this.dailyFailed;
    this.state.dailyFailReason = this.dailyFailReason;
    this.state.dailyStreak = dailyProg.streak;
    this.state.dailyCompletedToday = this.hud.isDailyCompletedToday();
    this.state.isEndless = this.isEndless;
    this.state.endlessWave = this.endlessWave;
    this.state.endlessWavesCleared = this.endlessWavesCleared;
    this.state.endlessDrinksStacked = this.endlessDrinksStacked;
    this.state.endlessMisses = this.endlessMisses;
    this.state.endlessMaxMisses = ENDLESS_MAX_MISSES;
    this.state.endlessRunCoins = this.endlessRunCoins;
    this.state.endlessBestWave = Math.max(endlessProg.bestWave, this.endlessWavesCleared);
    this.state.isPerfectGlass = this.isPerfectGlass;
    this.state.perfectGlassStageIndex = this.perfectGlassStageIndex;
    this.state.perfectGlassTargetPct = this.activePerfectGlassStage ? Math.round(this.activePerfectGlassStage.targetFillRatio * 100) : 65;
    this.state.perfectGlassFillPct = this.activePerfectGlassStage ? Math.round(counts.inGlass * this.activePerfectGlassStage.fillPerPiece * 100) : 0;
    this.state.score = this.isEndless ? this.endlessWavesCleared : this.score;
    this.state.stars = this.lastStars;
    this.state.coins = this.hud.getCoins();
    this.state.selectedGlassId = this.isPerfectGlass && this.activePerfectGlassStage ? this.activePerfectGlassStage.glassId : this.activeDaily ? this.activeDaily.glassId : this.selectedGlassId;
    this.state.selectedDrinkId = this.isPerfectGlass && this.activePerfectGlassStage ? this.activePerfectGlassStage.drinkId : this.isEndless && this.endlessWaveSpec ? this.endlessWaveSpec.drinkId : this.activeDaily ? this.activeDaily.drinkId : this.selectedDrinkId;
    this.state.lives = this.isEndless ? Math.max(0, ENDLESS_MAX_MISSES - this.endlessMisses) : 1;
    this.state.cubesInGlass = counts.inGlass;
    this.state.cubesSeated = counts.seated;
    this.state.cubesMissed = counts.missed;
    this.state.totalCubes = total;
    this.state.goldenCaught = counts.goldenCaught;
    this.state.goldenTotal = counts.goldenTotal;
    this.state.rainbowCaught = counts.rainbowCaught;
    this.state.rainbowTotal = counts.rainbowTotal;
    this.state.currentSeed = this.currentSeed;
    this.state.shatteredCount = counts.shatteredCount;
    this.state.condensationLevel = this.envRig ? Math.round(this.envRig.getCondensationLevel() * 100) / 100 : 0;
    this.state.hardwareAccelerated = this.hardwareAccelerated;
    this.state.webgpuSupported = this.webgpuSupported;
    this.state.rendererBackend = this.rendererBackend;
    this.state.lightingMode = this.lightingMode;
    this.state.ecoMode = this.ecoMode;
    this.state.rainbowLiquidEnabled = this.rainbowLiquidEnabled;
    this.state.rainbowLiquidMix = this.envRig ? Math.round(this.envRig.getRainbowInfusion() * 100) / 100 : 0;
    this.state.goldenModeActive = this.goldenModeActive;
    this.state.goldenModeTimeLeft = Math.round(this.goldenModeTimer * 10) / 10;
    this.state.goldenMultiplier = this.goldenMultiplier;
    this.state.goldenStreakPops = this.goldenStreakPops;
    this.state.goldenStreakCompleted = this.goldenStreakCompleted;
    this.state.surpriseTotal = counts.surpriseTotal;
    this.state.surpriseRevealed = counts.surpriseRevealed;
    this.state.fizzLevel = Math.round(this.fizzLevel * 100) / 100;
    this.state.fizzOverflows = this.fizzOverflows;
    this.state.hasReplay = this.replay.hasClip();
    this.state.replayActive = this.replay.isPlaying();
    this.state.replayLabel = this.replay.getClipLabel();
    this.state.showcaseOpen = this.showcaseOpen;
    this.state.maxCombo = this.isEndless ? this.endlessMaxCombo : this.maxCombo;
    this.state.garnishVisible = this.envRig ? this.envRig.isGarnishVisible() : false;
    this.state.twists = this.twists;
    this.state.parTwists = this.currentLevel.parTwists;
    this.state.effort = Math.round(this.deform.effort * 100) / 100;
    this.state.perfectOneTwist = this.perfectOneTwist;
    this.state.player.twist = Math.round(this.deform.twist * 1e3) / 1e3;
    this.state.player.bend = Math.round(this.deform.bend * 1e3) / 1e3;
    this.state.player.grabbing = this.pointers.size > 0;
  }
  bindEvents() {
    window.addEventListener("resize", this.handleResize);
    window.addEventListener("blur", this.handleWindowBlur);
    document.addEventListener("visibilitychange", this.handleVisibilityChange);
    this.canvas.addEventListener("webglcontextlost", this.handleContextLost);
    this.canvas.addEventListener("touchstart", this.handleTouchPrevent, { passive: false });
    this.canvas.addEventListener("touchmove", this.handleTouchPrevent, { passive: false });
    this.canvas.addEventListener("pointerdown", this.handlePointerDown);
    window.addEventListener("pointermove", this.handlePointerMove);
    window.addEventListener("pointerup", this.handlePointerUp);
    window.addEventListener("pointercancel", this.handlePointerUp);
    window.addEventListener("keydown", this.handleKeyDown);
    window.addEventListener("keyup", this.handleKeyUp);
  }
  handleTouchPrevent = (e) => {
    if (this.screen === "playing" && !this.hud.isModalOpen()) {
      e.preventDefault();
    }
  };
  handleWindowBlur = () => {
    this.clearActivePointers();
  };
  handleVisibilityChange = () => {
    if (document.hidden) {
      this.clearActivePointers();
      this.sound.setPageHidden(true);
    } else {
      this.timer.reset();
      this.accumulator = 0;
      this.lastRenderMs = 0;
      this.requestRedraw();
      this.sound.setPageHidden(false);
    }
  };
  clearActivePointers() {
    if (this.pointers.size === 0) return;
    this.pointers.clear();
    this.canvas.classList.remove("grabbing");
    if (this.screen === "playing") {
      this.commitGrabRelease();
    }
  }
  /** Portrait: move in until the tray (or a moving glass) fills the width, leaving room to grab the edges */
  fitCameraToTray(aspect) {
    const { tray, glass } = this.currentLevel;
    const tan = Math.tan(THREE15.MathUtils.degToRad(this.camera.fov / 2)) * aspect;
    const dist2 = (y, z) => Math.hypot(this.cameraBasePos.y - y, this.cameraBasePos.z - z);
    const needTray = (tray.halfW + 0.2) / (tan * dist2(2.74, -0.78));
    const needGlass = (glass.topOuterR + 0.3 + Math.abs(glass.offsetX) + (glass.motion?.amplitude ?? 0)) / (tan * dist2(1.4, glass.offsetZ));
    const k = THREE15.MathUtils.clamp(Math.max(needTray, needGlass), 0.8, 1);
    this.cameraBasePos.sub(this.cameraLookAt).multiplyScalar(k).add(this.cameraLookAt);
  }
  handleResize = () => {
    this.requestRedraw();
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    const aspect = width / height;
    this.renderer.setSize(width, height, false);
    if (this.composer) {
      this.composer.setSize(width, height);
    }
    if (this.bloomPass) {
      const bloomScale = this.isMobileDevice || !this.hardwareAccelerated ? 0.5 : 1;
      this.bloomPass.setSize(
        Math.max(1, Math.floor(width * bloomScale)),
        Math.max(1, Math.floor(height * bloomScale))
      );
    }
    this.camera.aspect = aspect;
    if (aspect < 0.85) {
      const narrowFactor = THREE15.MathUtils.clamp((0.64 - aspect) / 0.22, 0, 1);
      this.camera.fov = 50 + narrowFactor * 5;
      this.cameraBasePos.set(0, 6.65 + narrowFactor * 0.45, 7.8 + narrowFactor * 0.72);
      this.cameraLookAt.set(0, 2.05 + narrowFactor * 0.75, 0.04);
      this.fitCameraToTray(aspect);
    } else if (aspect < 1.25) {
      this.camera.fov = 44;
      this.cameraBasePos.set(0, 6.2, 7.05);
      this.cameraLookAt.set(0, 1.72, 0.04);
    } else {
      this.camera.fov = 40;
      this.cameraBasePos.set(0, 5.9, 6.72);
      this.cameraLookAt.set(0, 1.58, 0.04);
    }
    this.camera.updateProjectionMatrix();
    if (this.iceShowcase) {
      this.iceShowcase.updateLayout(aspect);
      if (this.showcaseOpen) {
        this.iceShowcase.applyCamera(this.camera);
        this.iceShowcase.updateHtmlLabels(this.camera, width, height);
      }
    }
  };
  handleContextLost = (e) => {
    e.preventDefault();
    this.paused = true;
  };
  handlePointerDown = (e) => {
    if (this.screen !== "playing" || this.hud.isModalOpen()) return;
    if (this.meta.round && this.pointers.size === 0 && this.twists >= this.meta.twistLimit) return;
    if (e.pointerType === "touch") {
      this.hud.setTouchInputActive();
    }
    this.sound.unlockAndStartBgm();
    try {
      this.canvas.setPointerCapture(e.pointerId);
    } catch {
    }
    const rect = this.canvas.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / Math.max(1, rect.width);
    const side = normX < 0.5 ? -1 : 1;
    if (this.pointers.size === 0) {
      this.grabPeakEffort = 0;
      this.grabPoppedCount = 0;
      this.grabCountedTwist = false;
      this.primaryGrabSide = side;
    }
    this.pointers.set(e.pointerId, {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      x: e.clientX,
      y: e.clientY,
      side
    });
    if (this.pointers.size === 2) {
      const [p1, p2] = Array.from(this.pointers.values());
      this.initialPinchDist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      this.primaryGrabSide = 0;
    }
    this.canvas.classList.add("grabbing");
  };
  handlePointerMove = (e) => {
    if (this.screen !== "playing" || this.hud.isModalOpen()) return;
    const track = this.pointers.get(e.pointerId);
    if (!track) return;
    track.x = e.clientX;
    track.y = e.clientY;
    const minDim = Math.min(window.innerWidth, window.innerHeight);
    const stiffFeel = 1 / (0.78 + 0.22 * this.currentLevel.tray.stiffness);
    const isTouch = e.pointerType === "touch";
    const dragDenom = isTouch ? Math.max(105, minDim * 0.28) : Math.max(150, minDim * 0.34);
    const scale = stiffFeel / dragDenom;
    if (this.pointers.size === 1) {
      const dx = (track.x - track.startX) * scale;
      const dy = (track.y - track.startY) * scale;
      this.targetTwist = THREE15.MathUtils.clamp(track.side * -dy * 0.96, -0.98, 0.98);
      this.targetBend = THREE15.MathUtils.clamp(-track.side * dx * 0.76, -0.7, 0.7);
      this.targetTiltX = THREE15.MathUtils.clamp(dy * 0.14, -0.22, 0.22);
      this.targetTiltZ = THREE15.MathUtils.clamp(-dx * 0.1, -0.18, 0.18);
    } else if (this.pointers.size >= 2) {
      const sorted = Array.from(this.pointers.values()).sort((a, b) => a.x - b.x);
      const left = sorted[0];
      const right = sorted[sorted.length - 1];
      const leftDy = (left.y - left.startY) * scale;
      const rightDy = (right.y - right.startY) * scale;
      const pinchDist = Math.hypot(right.x - left.x, right.y - left.y);
      const pinchDelta = (this.initialPinchDist - pinchDist) * scale;
      this.targetTwist = THREE15.MathUtils.clamp((leftDy - rightDy) * 0.76, -0.98, 0.98);
      this.targetBend = THREE15.MathUtils.clamp(
        pinchDelta * 0.88 + (leftDy + rightDy) * 0.35,
        -0.7,
        0.7
      );
      this.targetTiltX = THREE15.MathUtils.clamp((leftDy + rightDy) * 0.12, -0.22, 0.22);
      this.targetTiltZ = THREE15.MathUtils.clamp((rightDy - leftDy) * 0.08, -0.18, 0.18);
    }
  };
  handlePointerUp = (e) => {
    if (!this.pointers.has(e.pointerId)) return;
    try {
      if (this.canvas.hasPointerCapture(e.pointerId)) {
        this.canvas.releasePointerCapture(e.pointerId);
      }
    } catch {
    }
    this.pointers.delete(e.pointerId);
    if (this.pointers.size === 0) {
      this.canvas.classList.remove("grabbing");
      if (this.screen === "playing") {
        this.commitGrabRelease();
      }
    }
  };
  handleKeyDown = (e) => {
    if (e.code === "Escape") {
      if (this.showcaseOpen) {
        this.closeIceShowcase();
        return;
      }
      if (this.hud.isShopOpen()) {
        this.hud.closeShop();
        return;
      }
      if (this.meta.back()) return;
      if (this.hud.isModalOpen()) {
        this.hud.closeAllModals();
        return;
      }
      if (this.screen === "playing") {
        this.hud.openPauseMenu();
        return;
      }
    }
    if (this.hud.isModalOpen()) return;
    if (e.code === "KeyR" && this.screen !== "title") {
      this.resetRound();
      return;
    }
    if ((e.code === "Space" || e.code === "Enter") && this.screen === "title" && this.ready) {
      this.startGame();
      return;
    }
    if ((e.code === "Space" || e.code === "Enter") && this.screen === "gameover" && !this.meta.round) {
      if (this.isEndless) {
        this.startEndlessMode();
      } else if (this.currentLevelIndex + 1 < LEVELS.length && this.hud.getLevelPlayability(this.currentLevelIndex + 2).playable) {
        this.nextLevel();
      } else {
        this.resetRound();
      }
      return;
    }
    if (this.screen === "playing") {
      this.sound.unlockAndStartBgm();
      this.keysDown.add(e.code);
    }
  };
  handleKeyUp = (e) => {
    const wasFlexing = this.hasKeyFlex();
    this.keysDown.delete(e.code);
    if (wasFlexing && !this.hasKeyFlex() && this.screen === "playing" && this.pointers.size === 0) {
      this.commitGrabRelease();
    }
  };
  dispose() {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener("resize", this.handleResize);
    window.removeEventListener("blur", this.handleWindowBlur);
    document.removeEventListener("visibilitychange", this.handleVisibilityChange);
    this.canvas.removeEventListener("webglcontextlost", this.handleContextLost);
    this.canvas.removeEventListener("touchstart", this.handleTouchPrevent);
    this.canvas.removeEventListener("touchmove", this.handleTouchPrevent);
    this.canvas.removeEventListener("pointerdown", this.handlePointerDown);
    window.removeEventListener("pointermove", this.handlePointerMove);
    window.removeEventListener("pointerup", this.handlePointerUp);
    window.removeEventListener("pointercancel", this.handlePointerUp);
    window.removeEventListener("keydown", this.handleKeyDown);
    window.removeEventListener("keyup", this.handleKeyUp);
    this.sound.dispose();
    this.clearStackedSystems();
    this.backdrop.dispose();
    this.tray?.dispose();
    this.cubeSystem?.dispose();
    this.iceShowcase?.dispose();
    this.envRig?.dispose();
    this.envMapTex?.dispose();
    this.nightEnvMapTex?.dispose();
    this.bloomPass?.dispose();
    this.composer?.dispose();
    this.meltTex?.dispose();
    this.meltQuad?.material.dispose();
    this.meltQuad?.dispose();
    this.renderer.dispose();
  }
};

// src/main.ts
async function bootstrap() {
  const canvas = document.getElementById("game-canvas");
  if (!canvas) {
    throw new Error("Missing #game-canvas element");
  }
  const game = new PerfectDrinkGame(canvas);
  window.game = game.getHandle();
  await game.init();
}
bootstrap().catch((err) => {
  console.error("Failed to initialise Make the Perfect Drink:", err);
  window.__splash?.fail();
});
