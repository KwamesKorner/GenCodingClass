const levels = [
  {
    "id": 1,
    "title": "Will Flurb make it?",
    "world": "Code Detective",
    "mode": "Predict",
    "prompt": "Will Flurb get the fruit?",
    "hint": "Trace each arrow.",
    "choices": [
      "Yes",
      "Stops short",
      "Hits lava"
    ],
    "cases": [
      {
        "gridWidth": 5,
        "gridHeight": 5,
        "flurbCellX": 0,
        "flurbCellY": 3,
        "flurbPosition": {
          "x": 0,
          "y": 3
        },
        "fruitCellX": 3,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            2,
            "|"
          ],
          [
            0,
            4,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ]
        ],
        "input": 0,
        "route": "RRUR"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_R\"><next><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_R\" /></next></block></next></block></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_R\"><next><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_R\" /></next></block></next></block></next></block></xml>"
  },
  {
    "id": 2,
    "title": "Where will Flurb stop?",
    "world": "Code Detective",
    "mode": "Predict",
    "prompt": "Where does Flurb stop? Count from zero at the top left.",
    "hint": "Right changes x.",
    "choices": [
      "2,2",
      "3,2",
      "2,3"
    ],
    "cases": [
      {
        "gridWidth": 5,
        "gridHeight": 5,
        "flurbCellX": 0,
        "flurbCellY": 3,
        "flurbPosition": {
          "x": 0,
          "y": 3
        },
        "fruitCellX": 3,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            2,
            "|"
          ],
          [
            0,
            4,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ]
        ],
        "input": 0,
        "route": "RRUR"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_R\"><next><block type=\"fw_R\"><next><block type=\"fw_U\" /></next></block></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_R\"><next><block type=\"fw_R\"><next><block type=\"fw_U\" /></next></block></next></block></xml>"
  },
  {
    "id": 3,
    "title": "Missing instruction",
    "world": "Code Detective",
    "mode": "Complete",
    "prompt": "Insert one move before the last arrow.",
    "hint": "Look above the turn.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 5,
        "gridHeight": 5,
        "flurbCellX": 0,
        "flurbCellY": 3,
        "flurbPosition": {
          "x": 0,
          "y": 3
        },
        "fruitCellX": 3,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            2,
            "|"
          ],
          [
            0,
            4,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ]
        ],
        "input": 0,
        "route": "RRUR"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_R\"><next><block type=\"fw_R\"><next><block type=\"fw_R\" /></next></block></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_R\"><next><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_R\" /></next></block></next></block></next></block></xml>"
  },
  {
    "id": 4,
    "title": "Broken program",
    "world": "Code Detective",
    "mode": "Debug",
    "prompt": "Replace one wrong arrow.",
    "hint": "Check move three.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 5,
        "gridHeight": 5,
        "flurbCellX": 0,
        "flurbCellY": 3,
        "flurbPosition": {
          "x": 0,
          "y": 3
        },
        "fruitCellX": 3,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            2,
            "|"
          ],
          [
            0,
            4,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ]
        ],
        "input": 0,
        "route": "RRUR"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_R\"><next><block type=\"fw_R\"><next><block type=\"fw_D\"><next><block type=\"fw_R\" /></next></block></next></block></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_R\"><next><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_R\" /></next></block></next></block></next></block></xml>"
  },
  {
    "id": 5,
    "title": "Become the teacher",
    "world": "Code Detective",
    "mode": "Predict",
    "prompt": "Why does this program fail?",
    "hint": "Compare the third move with the fruit.",
    "choices": [
      "Wrong direction",
      "Too many moves",
      "Needs a loop"
    ],
    "cases": [
      {
        "gridWidth": 5,
        "gridHeight": 5,
        "flurbCellX": 0,
        "flurbCellY": 3,
        "flurbPosition": {
          "x": 0,
          "y": 3
        },
        "fruitCellX": 3,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            2,
            "|"
          ],
          [
            0,
            4,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ]
        ],
        "input": 0,
        "route": "RRUR"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_R\"><next><block type=\"fw_R\"><next><block type=\"fw_D\"><next><block type=\"fw_R\" /></next></block></next></block></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_R\"><next><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_R\" /></next></block></next></block></next></block></xml>"
  },
  {
    "id": 6,
    "title": "Staircase",
    "world": "Efficiency Lab",
    "mode": "Build",
    "prompt": "Climb the stairs with arrows.",
    "hint": "Look for pairs.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 5,
        "gridHeight": 5,
        "flurbCellX": 0,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 0,
          "y": 4
        },
        "fruitCellX": 3,
        "fruitCellY": 1,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            0,
            1,
            "|"
          ],
          [
            0,
            2,
            "|"
          ],
          [
            0,
            3,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            3,
            3,
            "|"
          ],
          [
            3,
            4,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            1,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ]
        ],
        "input": 0,
        "route": "RURURU"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\" />",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_R\"><next><block type=\"fw_U\" /></next></block></next></block></next></block></next></block></next></block></xml>"
  },
  {
    "id": 7,
    "title": "Do more with less",
    "world": "Efficiency Lab",
    "mode": "Optimize",
    "prompt": "Use at most three blocks.",
    "hint": "Repeat a pair.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 5,
        "gridHeight": 5,
        "flurbCellX": 0,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 0,
          "y": 4
        },
        "fruitCellX": 3,
        "fruitCellY": 1,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            0,
            1,
            "|"
          ],
          [
            0,
            2,
            "|"
          ],
          [
            0,
            3,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            3,
            3,
            "|"
          ],
          [
            3,
            4,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            1,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ]
        ],
        "input": 0,
        "route": "RURURU"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_R\"><next><block type=\"fw_U\" /></next></block></next></block></next></block></next></block></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_repeat\"><field name=\"A\">3</field><statement name=\"B0\"><block type=\"fw_R\"><next><block type=\"fw_U\" /></next></block></statement></block></xml>"
  },
  {
    "id": 8,
    "title": "How many times?",
    "world": "Efficiency Lab",
    "mode": "Complete",
    "prompt": "Fix the repeat count.",
    "hint": "Count the steps.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 5,
        "gridHeight": 5,
        "flurbCellX": 0,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 0,
          "y": 4
        },
        "fruitCellX": 3,
        "fruitCellY": 1,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            0,
            1,
            "|"
          ],
          [
            0,
            2,
            "|"
          ],
          [
            0,
            3,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            3,
            3,
            "|"
          ],
          [
            3,
            4,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            1,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ]
        ],
        "input": 0,
        "route": "RURURU"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_repeat\"><field name=\"A\">1</field><statement name=\"B0\"><block type=\"fw_R\"><next><block type=\"fw_U\" /></next></block></statement></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_repeat\"><field name=\"A\">3</field><statement name=\"B0\"><block type=\"fw_R\"><next><block type=\"fw_U\" /></next></block></statement></block></xml>"
  },
  {
    "id": 9,
    "title": "Broken staircase",
    "world": "Efficiency Lab",
    "mode": "Debug",
    "prompt": "Repair the order inside the loop.",
    "hint": "Which move is safe first?",
    "choices": [],
    "cases": [
      {
        "gridWidth": 5,
        "gridHeight": 5,
        "flurbCellX": 0,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 0,
          "y": 4
        },
        "fruitCellX": 3,
        "fruitCellY": 1,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            0,
            1,
            "|"
          ],
          [
            0,
            2,
            "|"
          ],
          [
            0,
            3,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            3,
            3,
            "|"
          ],
          [
            3,
            4,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            1,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ]
        ],
        "input": 0,
        "route": "RURURU"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_repeat\"><field name=\"A\">3</field><statement name=\"B0\"><block type=\"fw_U\"><next><block type=\"fw_R\" /></next></block></statement></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_repeat\"><field name=\"A\">3</field><statement name=\"B0\"><block type=\"fw_R\"><next><block type=\"fw_U\" /></next></block></statement></block></xml>"
  },
  {
    "id": 10,
    "title": "Which program is better?",
    "world": "Efficiency Lab",
    "mode": "Predict",
    "prompt": "Compare this loop with six separate arrows. Which uses fewer blocks and how many moves does it make?",
    "hint": "Count blocks and moves separately.",
    "choices": [
      "Loop, six moves",
      "Loop, three moves",
      "Arrows, six moves"
    ],
    "cases": [
      {
        "gridWidth": 5,
        "gridHeight": 5,
        "flurbCellX": 0,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 0,
          "y": 4
        },
        "fruitCellX": 3,
        "fruitCellY": 1,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            0,
            1,
            "|"
          ],
          [
            0,
            2,
            "|"
          ],
          [
            0,
            3,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            3,
            3,
            "|"
          ],
          [
            3,
            4,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            1,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ]
        ],
        "input": 0,
        "route": "RURURU"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_repeat\"><field name=\"A\">3</field><statement name=\"B0\"><block type=\"fw_R\"><next><block type=\"fw_U\" /></next></block></statement></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_repeat\"><field name=\"A\">3</field><statement name=\"B0\"><block type=\"fw_R\"><next><block type=\"fw_U\" /></next></block></statement></block></xml>"
  },
  {
    "id": 11,
    "title": "Left or right?",
    "world": "Forked Forest",
    "mode": "Predict",
    "prompt": "With a red card, which side wins?",
    "hint": "Follow the first branch.",
    "choices": [
      "Left",
      "Right"
    ],
    "cases": [
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 3,
          "y": 4
        },
        "fruitCellX": 1,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            3,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            5,
            "|"
          ]
        ],
        "input": "red",
        "route": "UULL"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 3,
          "y": 4
        },
        "fruitCellX": 5,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            5,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            3,
            "|"
          ]
        ],
        "input": "black",
        "route": "UURR"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_U\"><next><block type=\"fw_U\"><next><block type=\"fw_branch\"><field name=\"A\">red</field><statement name=\"B0\"><block type=\"fw_L\"><next><block type=\"fw_L\" /></next></block></statement><statement name=\"B1\"><block type=\"fw_R\"><next><block type=\"fw_R\" /></next></block></statement></block></next></block></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_U\"><next><block type=\"fw_U\"><next><block type=\"fw_branch\"><field name=\"A\">red</field><statement name=\"B0\"><block type=\"fw_L\"><next><block type=\"fw_L\" /></next></block></statement><statement name=\"B1\"><block type=\"fw_R\"><next><block type=\"fw_R\" /></next></block></statement></block></next></block></next></block></xml>"
  },
  {
    "id": 12,
    "title": "Fix the fork",
    "world": "Forked Forest",
    "mode": "Debug",
    "prompt": "Repair both card paths.",
    "hint": "Check which color turns left.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 3,
          "y": 4
        },
        "fruitCellX": 1,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            3,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            5,
            "|"
          ]
        ],
        "input": "red",
        "route": "UULL"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 3,
          "y": 4
        },
        "fruitCellX": 5,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            5,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            3,
            "|"
          ]
        ],
        "input": "black",
        "route": "UURR"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_U\"><next><block type=\"fw_U\"><next><block type=\"fw_branch\"><field name=\"A\">red</field><statement name=\"B0\"><block type=\"fw_R\"><next><block type=\"fw_R\" /></next></block></statement><statement name=\"B1\"><block type=\"fw_L\"><next><block type=\"fw_L\" /></next></block></statement></block></next></block></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_U\"><next><block type=\"fw_U\"><next><block type=\"fw_branch\"><field name=\"A\">red</field><statement name=\"B0\"><block type=\"fw_L\"><next><block type=\"fw_L\" /></next></block></statement><statement name=\"B1\"><block type=\"fw_R\"><next><block type=\"fw_R\" /></next></block></statement></block></next></block></next></block></xml>"
  },
  {
    "id": 13,
    "title": "Prepare for anything",
    "world": "Forked Forest",
    "mode": "Build",
    "prompt": "Solve both colors with one program.",
    "hint": "Move up twice before deciding.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 3,
          "y": 4
        },
        "fruitCellX": 1,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            3,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            5,
            "|"
          ]
        ],
        "input": "red",
        "route": "UULL"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 3,
          "y": 4
        },
        "fruitCellX": 5,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            5,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            3,
            "|"
          ]
        ],
        "input": "black",
        "route": "UURR"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\" />",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_U\"><next><block type=\"fw_U\"><next><block type=\"fw_branch\"><field name=\"A\">red</field><statement name=\"B0\"><block type=\"fw_L\"><next><block type=\"fw_L\" /></next></block></statement><statement name=\"B1\"><block type=\"fw_R\"><next><block type=\"fw_R\" /></next></block></statement></block></next></block></next></block></xml>"
  },
  {
    "id": 14,
    "title": "Secret rule",
    "world": "Forked Forest",
    "mode": "Predict",
    "prompt": "Predict the turns for 3, 5 and 8 in order.",
    "hint": "Does 5 count as five or less?",
    "choices": [
      "Left, left, right",
      "Left, right, right",
      "Right, left, left"
    ],
    "cases": [
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 3,
          "y": 4
        },
        "fruitCellX": 1,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            3,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            5,
            "|"
          ]
        ],
        "input": 1,
        "route": "UULL"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 3,
          "y": 4
        },
        "fruitCellX": 1,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            3,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            5,
            "|"
          ]
        ],
        "input": 2,
        "route": "UULL"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 3,
          "y": 4
        },
        "fruitCellX": 1,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            3,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            5,
            "|"
          ]
        ],
        "input": 3,
        "route": "UULL"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 3,
          "y": 4
        },
        "fruitCellX": 1,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            3,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            5,
            "|"
          ]
        ],
        "input": 4,
        "route": "UULL"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 3,
          "y": 4
        },
        "fruitCellX": 1,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            3,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            5,
            "|"
          ]
        ],
        "input": 5,
        "route": "UULL"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 3,
          "y": 4
        },
        "fruitCellX": 5,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            5,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            3,
            "|"
          ]
        ],
        "input": 6,
        "route": "UURR"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 3,
          "y": 4
        },
        "fruitCellX": 5,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            5,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            3,
            "|"
          ]
        ],
        "input": 7,
        "route": "UURR"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 3,
          "y": 4
        },
        "fruitCellX": 5,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            5,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            3,
            "|"
          ]
        ],
        "input": 8,
        "route": "UURR"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 3,
          "y": 4
        },
        "fruitCellX": 5,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            5,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            3,
            "|"
          ]
        ],
        "input": 9,
        "route": "UURR"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 4,
        "flurbPosition": {
          "x": 3,
          "y": 4
        },
        "fruitCellX": 5,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            5,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            3,
            "|"
          ]
        ],
        "input": 10,
        "route": "UURR"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_U\"><next><block type=\"fw_U\"><next><block type=\"fw_branch\"><field name=\"A\">small</field><statement name=\"B0\"><block type=\"fw_L\"><next><block type=\"fw_L\" /></next></block></statement><statement name=\"B1\"><block type=\"fw_R\"><next><block type=\"fw_R\" /></next></block></statement></block></next></block></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_U\"><next><block type=\"fw_U\"><next><block type=\"fw_branch\"><field name=\"A\">small</field><statement name=\"B0\"><block type=\"fw_L\"><next><block type=\"fw_L\" /></next></block></statement><statement name=\"B1\"><block type=\"fw_R\"><next><block type=\"fw_R\" /></next></block></statement></block></next></block></next></block></xml>"
  },
  {
    "id": 15,
    "title": "Three-way fork",
    "world": "Forked Forest",
    "mode": "Build",
    "prompt": "Cards 1\u20133 go left, 4\u20136 straight, 7\u201310 right. Pass all ten.",
    "hint": "Nest another decision inside else.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 5,
        "flurbPosition": {
          "x": 3,
          "y": 5
        },
        "fruitCellX": 1,
        "fruitCellY": 3,
        "lavaPos": [
          [
            0,
            2,
            "|"
          ],
          [
            0,
            3,
            "|"
          ],
          [
            0,
            4,
            "|"
          ],
          [
            0,
            5,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            2,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            5,
            "|"
          ]
        ],
        "input": 1,
        "route": "UULL"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 5,
        "flurbPosition": {
          "x": 3,
          "y": 5
        },
        "fruitCellX": 1,
        "fruitCellY": 3,
        "lavaPos": [
          [
            0,
            2,
            "|"
          ],
          [
            0,
            3,
            "|"
          ],
          [
            0,
            4,
            "|"
          ],
          [
            0,
            5,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            2,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            5,
            "|"
          ]
        ],
        "input": 2,
        "route": "UULL"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 5,
        "flurbPosition": {
          "x": 3,
          "y": 5
        },
        "fruitCellX": 1,
        "fruitCellY": 3,
        "lavaPos": [
          [
            0,
            2,
            "|"
          ],
          [
            0,
            3,
            "|"
          ],
          [
            0,
            4,
            "|"
          ],
          [
            0,
            5,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            2,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            5,
            "|"
          ]
        ],
        "input": 3,
        "route": "UULL"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 5,
        "flurbPosition": {
          "x": 3,
          "y": 5
        },
        "fruitCellX": 3,
        "fruitCellY": 1,
        "lavaPos": [
          [
            0,
            1,
            "|"
          ],
          [
            0,
            5,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            1,
            5,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            1,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            3,
            "|"
          ]
        ],
        "input": 4,
        "route": "UUUU"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 5,
        "flurbPosition": {
          "x": 3,
          "y": 5
        },
        "fruitCellX": 3,
        "fruitCellY": 1,
        "lavaPos": [
          [
            0,
            1,
            "|"
          ],
          [
            0,
            5,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            1,
            5,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            1,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            3,
            "|"
          ]
        ],
        "input": 5,
        "route": "UUUU"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 5,
        "flurbPosition": {
          "x": 3,
          "y": 5
        },
        "fruitCellX": 3,
        "fruitCellY": 1,
        "lavaPos": [
          [
            0,
            1,
            "|"
          ],
          [
            0,
            5,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            1,
            5,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            1,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            3,
            "|"
          ]
        ],
        "input": 6,
        "route": "UUUU"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 5,
        "flurbPosition": {
          "x": 3,
          "y": 5
        },
        "fruitCellX": 5,
        "fruitCellY": 3,
        "lavaPos": [
          [
            0,
            3,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            2,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            2,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            2,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            5,
            "|"
          ]
        ],
        "input": 7,
        "route": "UURR"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 5,
        "flurbPosition": {
          "x": 3,
          "y": 5
        },
        "fruitCellX": 5,
        "fruitCellY": 3,
        "lavaPos": [
          [
            0,
            3,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            2,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            2,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            2,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            5,
            "|"
          ]
        ],
        "input": 8,
        "route": "UURR"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 5,
        "flurbPosition": {
          "x": 3,
          "y": 5
        },
        "fruitCellX": 5,
        "fruitCellY": 3,
        "lavaPos": [
          [
            0,
            3,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            2,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            2,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            2,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            5,
            "|"
          ]
        ],
        "input": 9,
        "route": "UURR"
      },
      {
        "gridWidth": 6,
        "gridHeight": 6,
        "flurbCellX": 3,
        "flurbCellY": 5,
        "flurbPosition": {
          "x": 3,
          "y": 5
        },
        "fruitCellX": 5,
        "fruitCellY": 3,
        "lavaPos": [
          [
            0,
            3,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            2,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            2,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            2,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            5,
            "|"
          ]
        ],
        "input": 10,
        "route": "UURR"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\" />",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_U\"><next><block type=\"fw_U\"><next><block type=\"fw_branch\"><field name=\"A\">low</field><statement name=\"B0\"><block type=\"fw_L\"><next><block type=\"fw_L\" /></next></block></statement><statement name=\"B1\"><block type=\"fw_branch\"><field name=\"A\">mid</field><statement name=\"B0\"><block type=\"fw_U\"><next><block type=\"fw_U\" /></next></block></statement><statement name=\"B1\"><block type=\"fw_R\"><next><block type=\"fw_R\" /></next></block></statement></block></statement></block></next></block></next></block></xml>"
  },
  {
    "id": 16,
    "title": "Mystery number",
    "world": "Number Factory",
    "mode": "Predict",
    "prompt": "What is c, and will Flurb succeed?",
    "hint": "Add the two values.",
    "choices": [
      "5, yes",
      "6, no",
      "5, no"
    ],
    "cases": [
      {
        "gridWidth": 8,
        "gridHeight": 8,
        "flurbCellX": 1,
        "flurbCellY": 5,
        "flurbPosition": {
          "x": 1,
          "y": 5
        },
        "fruitCellX": 6,
        "fruitCellY": 3,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            0,
            1,
            "|"
          ],
          [
            0,
            3,
            "|"
          ],
          [
            0,
            5,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            1,
            6,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            6,
            "|"
          ],
          [
            3,
            3,
            "|"
          ],
          [
            3,
            4,
            "|"
          ],
          [
            3,
            6,
            "|"
          ],
          [
            3,
            7,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            1,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            6,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            6,
            "|"
          ],
          [
            6,
            1,
            "|"
          ],
          [
            6,
            2,
            "|"
          ],
          [
            6,
            6,
            "|"
          ],
          [
            6,
            7,
            "|"
          ],
          [
            7,
            3,
            "|"
          ],
          [
            7,
            4,
            "|"
          ],
          [
            7,
            5,
            "|"
          ]
        ],
        "input": 0,
        "route": "RRRRRUU"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_a\"><field name=\"A\">2</field><next><block type=\"fw_b\"><field name=\"A\">3</field><next><block type=\"fw_sum\"><next><block type=\"fw_repeat\"><field name=\"A\">c</field><statement name=\"B0\"><block type=\"fw_R\" /></statement><next><block type=\"fw_U\"><next><block type=\"fw_U\" /></next></block></next></block></next></block></next></block></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_a\"><field name=\"A\">2</field><next><block type=\"fw_b\"><field name=\"A\">3</field><next><block type=\"fw_sum\"><next><block type=\"fw_repeat\"><field name=\"A\">c</field><statement name=\"B0\"><block type=\"fw_R\" /></statement><next><block type=\"fw_U\"><next><block type=\"fw_U\" /></next></block></next></block></next></block></next></block></next></block></xml>"
  },
  {
    "id": 17,
    "title": "Change the number",
    "world": "Number Factory",
    "mode": "Complete",
    "prompt": "Change b to reach the turn.",
    "hint": "Count the spaces before going up.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 8,
        "gridHeight": 8,
        "flurbCellX": 1,
        "flurbCellY": 5,
        "flurbPosition": {
          "x": 1,
          "y": 5
        },
        "fruitCellX": 6,
        "fruitCellY": 3,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            0,
            1,
            "|"
          ],
          [
            0,
            3,
            "|"
          ],
          [
            0,
            5,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            1,
            6,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            6,
            "|"
          ],
          [
            3,
            3,
            "|"
          ],
          [
            3,
            4,
            "|"
          ],
          [
            3,
            6,
            "|"
          ],
          [
            3,
            7,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            1,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            6,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            6,
            "|"
          ],
          [
            6,
            1,
            "|"
          ],
          [
            6,
            2,
            "|"
          ],
          [
            6,
            6,
            "|"
          ],
          [
            6,
            7,
            "|"
          ],
          [
            7,
            3,
            "|"
          ],
          [
            7,
            4,
            "|"
          ],
          [
            7,
            5,
            "|"
          ]
        ],
        "input": 0,
        "route": "RRRRRUU"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_a\"><field name=\"A\">2</field><next><block type=\"fw_b\"><field name=\"A\">1</field><next><block type=\"fw_sum\"><next><block type=\"fw_repeat\"><field name=\"A\">c</field><statement name=\"B0\"><block type=\"fw_R\" /></statement><next><block type=\"fw_U\"><next><block type=\"fw_U\" /></next></block></next></block></next></block></next></block></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_a\"><field name=\"A\">2</field><next><block type=\"fw_b\"><field name=\"A\">3</field><next><block type=\"fw_sum\"><next><block type=\"fw_repeat\"><field name=\"A\">c</field><statement name=\"B0\"><block type=\"fw_R\" /></statement><next><block type=\"fw_U\"><next><block type=\"fw_U\" /></next></block></next></block></next></block></next></block></next></block></xml>"
  },
  {
    "id": 18,
    "title": "Broken calculator",
    "world": "Number Factory",
    "mode": "Debug",
    "prompt": "Replace the calculation. Keep a and b.",
    "hint": "Compare addition and multiplication.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 8,
        "gridHeight": 8,
        "flurbCellX": 1,
        "flurbCellY": 5,
        "flurbPosition": {
          "x": 1,
          "y": 5
        },
        "fruitCellX": 6,
        "fruitCellY": 3,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            0,
            1,
            "|"
          ],
          [
            0,
            3,
            "|"
          ],
          [
            0,
            5,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            1,
            6,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            6,
            "|"
          ],
          [
            3,
            3,
            "|"
          ],
          [
            3,
            4,
            "|"
          ],
          [
            3,
            6,
            "|"
          ],
          [
            3,
            7,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            1,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            6,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            6,
            "|"
          ],
          [
            6,
            1,
            "|"
          ],
          [
            6,
            2,
            "|"
          ],
          [
            6,
            6,
            "|"
          ],
          [
            6,
            7,
            "|"
          ],
          [
            7,
            3,
            "|"
          ],
          [
            7,
            4,
            "|"
          ],
          [
            7,
            5,
            "|"
          ]
        ],
        "input": 0,
        "route": "RRRRRUU"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_a\"><field name=\"A\">2</field><next><block type=\"fw_b\"><field name=\"A\">3</field><next><block type=\"fw_product\"><next><block type=\"fw_repeat\"><field name=\"A\">c</field><statement name=\"B0\"><block type=\"fw_R\" /></statement><next><block type=\"fw_U\"><next><block type=\"fw_U\" /></next></block></next></block></next></block></next></block></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_a\"><field name=\"A\">2</field><next><block type=\"fw_b\"><field name=\"A\">3</field><next><block type=\"fw_sum\"><next><block type=\"fw_repeat\"><field name=\"A\">c</field><statement name=\"B0\"><block type=\"fw_R\" /></statement><next><block type=\"fw_U\"><next><block type=\"fw_U\" /></next></block></next></block></next></block></next></block></next></block></xml>"
  },
  {
    "id": 19,
    "title": "Growing staircase",
    "world": "Number Factory",
    "mode": "Complete",
    "prompt": "Make each step one space wider.",
    "hint": "Change width after moving up.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 8,
        "gridHeight": 8,
        "flurbCellX": 0,
        "flurbCellY": 6,
        "flurbPosition": {
          "x": 0,
          "y": 6
        },
        "fruitCellX": 6,
        "fruitCellY": 3,
        "lavaPos": [
          [
            0,
            2,
            "|"
          ],
          [
            0,
            5,
            "|"
          ],
          [
            0,
            7,
            "|"
          ],
          [
            1,
            0,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            6,
            "|"
          ],
          [
            2,
            7,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            3,
            "|"
          ],
          [
            3,
            6,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            1,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            4,
            6,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            3,
            "|"
          ],
          [
            5,
            5,
            "|"
          ],
          [
            5,
            6,
            "|"
          ],
          [
            5,
            7,
            "|"
          ],
          [
            6,
            2,
            "|"
          ],
          [
            6,
            5,
            "|"
          ],
          [
            7,
            0,
            "|"
          ],
          [
            7,
            3,
            "|"
          ],
          [
            7,
            4,
            "|"
          ],
          [
            7,
            5,
            "|"
          ]
        ],
        "input": 0,
        "route": "RURRURRRU"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_width\"><field name=\"A\">1</field><next><block type=\"fw_repeat\"><field name=\"A\">3</field><statement name=\"B0\"><block type=\"fw_repeat\"><field name=\"A\">width</field><statement name=\"B0\"><block type=\"fw_R\" /></statement><next><block type=\"fw_U\"><next><block type=\"fw_change\"><field name=\"A\">0</field></block></next></block></next></block></statement></block></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_width\"><field name=\"A\">1</field><next><block type=\"fw_repeat\"><field name=\"A\">3</field><statement name=\"B0\"><block type=\"fw_repeat\"><field name=\"A\">width</field><statement name=\"B0\"><block type=\"fw_R\" /></statement><next><block type=\"fw_U\"><next><block type=\"fw_change\"><field name=\"A\">1</field></block></next></block></next></block></statement></block></next></block></xml>"
  },
  {
    "id": 20,
    "title": "Shrinking staircase",
    "world": "Number Factory",
    "mode": "Build",
    "prompt": "Start three spaces wide. Shrink each step by one.",
    "hint": "Try a negative change.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 8,
        "gridHeight": 8,
        "flurbCellX": 0,
        "flurbCellY": 6,
        "flurbPosition": {
          "x": 0,
          "y": 6
        },
        "fruitCellX": 6,
        "fruitCellY": 3,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            0,
            5,
            "|"
          ],
          [
            0,
            7,
            "|"
          ],
          [
            1,
            3,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            1,
            5,
            "|"
          ],
          [
            1,
            7,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            2,
            7,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            3,
            "|"
          ],
          [
            3,
            4,
            "|"
          ],
          [
            3,
            7,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            6,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            3,
            "|"
          ],
          [
            5,
            6,
            "|"
          ],
          [
            5,
            7,
            "|"
          ],
          [
            6,
            0,
            "|"
          ],
          [
            6,
            1,
            "|"
          ],
          [
            6,
            2,
            "|"
          ],
          [
            6,
            5,
            "|"
          ],
          [
            6,
            7,
            "|"
          ],
          [
            7,
            2,
            "|"
          ],
          [
            7,
            4,
            "|"
          ]
        ],
        "input": 0,
        "route": "RRRURRURU"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\" />",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_width\"><field name=\"A\">3</field><next><block type=\"fw_repeat\"><field name=\"A\">3</field><statement name=\"B0\"><block type=\"fw_repeat\"><field name=\"A\">width</field><statement name=\"B0\"><block type=\"fw_R\" /></statement><next><block type=\"fw_U\"><next><block type=\"fw_change\"><field name=\"A\">-1</field></block></next></block></next></block></statement></block></next></block></xml>"
  },
  {
    "id": 21,
    "title": "Spot the pattern",
    "world": "Pattern Workshop",
    "mode": "Predict",
    "prompt": "Which three-move pattern occurs three times?",
    "hint": "Look at the beginning and end.",
    "choices": [
      "RUR",
      "UUR",
      "RRR"
    ],
    "cases": [
      {
        "gridWidth": 8,
        "gridHeight": 8,
        "flurbCellX": 0,
        "flurbCellY": 6,
        "flurbPosition": {
          "x": 0,
          "y": 6
        },
        "fruitCellX": 7,
        "fruitCellY": 1,
        "lavaPos": [
          [
            0,
            3,
            "|"
          ],
          [
            0,
            4,
            "|"
          ],
          [
            0,
            5,
            "|"
          ],
          [
            1,
            0,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            1,
            3,
            "|"
          ],
          [
            1,
            7,
            "|"
          ],
          [
            2,
            2,
            "|"
          ],
          [
            2,
            6,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            4,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            3,
            6,
            "|"
          ],
          [
            3,
            7,
            "|"
          ],
          [
            4,
            1,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            4,
            7,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            1,
            "|"
          ],
          [
            5,
            3,
            "|"
          ],
          [
            5,
            5,
            "|"
          ],
          [
            6,
            0,
            "|"
          ],
          [
            6,
            3,
            "|"
          ],
          [
            6,
            5,
            "|"
          ],
          [
            6,
            6,
            "|"
          ],
          [
            7,
            0,
            "|"
          ],
          [
            7,
            2,
            "|"
          ],
          [
            7,
            4,
            "|"
          ],
          [
            7,
            7,
            "|"
          ]
        ],
        "input": 0,
        "route": "RURUURURRRUR"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_U\"><next><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_R\"><next><block type=\"fw_R\"><next><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_R\" /></next></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_U\"><next><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_R\"><next><block type=\"fw_R\"><next><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_R\" /></next></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block></xml>"
  },
  {
    "id": 22,
    "title": "Invent a block",
    "world": "Pattern Workshop",
    "mode": "Complete",
    "prompt": "Fill in Climb so all three calls work.",
    "hint": "Use the repeated group.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 8,
        "gridHeight": 8,
        "flurbCellX": 0,
        "flurbCellY": 6,
        "flurbPosition": {
          "x": 0,
          "y": 6
        },
        "fruitCellX": 7,
        "fruitCellY": 1,
        "lavaPos": [
          [
            0,
            3,
            "|"
          ],
          [
            0,
            4,
            "|"
          ],
          [
            0,
            5,
            "|"
          ],
          [
            1,
            0,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            1,
            3,
            "|"
          ],
          [
            1,
            7,
            "|"
          ],
          [
            2,
            2,
            "|"
          ],
          [
            2,
            6,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            4,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            3,
            6,
            "|"
          ],
          [
            3,
            7,
            "|"
          ],
          [
            4,
            1,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            4,
            7,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            1,
            "|"
          ],
          [
            5,
            3,
            "|"
          ],
          [
            5,
            5,
            "|"
          ],
          [
            6,
            0,
            "|"
          ],
          [
            6,
            3,
            "|"
          ],
          [
            6,
            5,
            "|"
          ],
          [
            6,
            6,
            "|"
          ],
          [
            7,
            0,
            "|"
          ],
          [
            7,
            2,
            "|"
          ],
          [
            7,
            4,
            "|"
          ],
          [
            7,
            7,
            "|"
          ]
        ],
        "input": 0,
        "route": "RURUURURRRUR"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_define\"><next><block type=\"fw_call\"><next><block type=\"fw_U\"><next><block type=\"fw_U\"><next><block type=\"fw_call\"><next><block type=\"fw_R\"><next><block type=\"fw_call\" /></next></block></next></block></next></block></next></block></next></block></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_define\"><statement name=\"B0\"><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_R\" /></next></block></next></block></statement><next><block type=\"fw_call\"><next><block type=\"fw_U\"><next><block type=\"fw_U\"><next><block type=\"fw_call\"><next><block type=\"fw_R\"><next><block type=\"fw_call\" /></next></block></next></block></next></block></next></block></next></block></next></block></xml>"
  },
  {
    "id": 23,
    "title": "Fix it once",
    "world": "Pattern Workshop",
    "mode": "Debug",
    "prompt": "Fix all three calls with one edit.",
    "hint": "Look inside Climb.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 8,
        "gridHeight": 8,
        "flurbCellX": 0,
        "flurbCellY": 6,
        "flurbPosition": {
          "x": 0,
          "y": 6
        },
        "fruitCellX": 7,
        "fruitCellY": 1,
        "lavaPos": [
          [
            0,
            3,
            "|"
          ],
          [
            0,
            4,
            "|"
          ],
          [
            0,
            5,
            "|"
          ],
          [
            1,
            0,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            1,
            3,
            "|"
          ],
          [
            1,
            7,
            "|"
          ],
          [
            2,
            2,
            "|"
          ],
          [
            2,
            6,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            4,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            3,
            6,
            "|"
          ],
          [
            3,
            7,
            "|"
          ],
          [
            4,
            1,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            4,
            7,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            1,
            "|"
          ],
          [
            5,
            3,
            "|"
          ],
          [
            5,
            5,
            "|"
          ],
          [
            6,
            0,
            "|"
          ],
          [
            6,
            3,
            "|"
          ],
          [
            6,
            5,
            "|"
          ],
          [
            6,
            6,
            "|"
          ],
          [
            7,
            0,
            "|"
          ],
          [
            7,
            2,
            "|"
          ],
          [
            7,
            4,
            "|"
          ],
          [
            7,
            7,
            "|"
          ]
        ],
        "input": 0,
        "route": "RURUURURRRUR"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_define\"><statement name=\"B0\"><block type=\"fw_R\"><next><block type=\"fw_D\"><next><block type=\"fw_R\" /></next></block></next></block></statement><next><block type=\"fw_call\"><next><block type=\"fw_U\"><next><block type=\"fw_U\"><next><block type=\"fw_call\"><next><block type=\"fw_R\"><next><block type=\"fw_call\" /></next></block></next></block></next></block></next></block></next></block></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_define\"><statement name=\"B0\"><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_R\" /></next></block></next></block></statement><next><block type=\"fw_call\"><next><block type=\"fw_U\"><next><block type=\"fw_U\"><next><block type=\"fw_call\"><next><block type=\"fw_R\"><next><block type=\"fw_call\" /></next></block></next></block></next></block></next></block></next></block></next></block></xml>"
  },
  {
    "id": 24,
    "title": "One block, many sizes",
    "world": "Pattern Workshop",
    "mode": "Complete",
    "prompt": "Find the middle distance.",
    "hint": "Count spaces between upward turns.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 8,
        "gridHeight": 8,
        "flurbCellX": 0,
        "flurbCellY": 6,
        "flurbPosition": {
          "x": 0,
          "y": 6
        },
        "fruitCellX": 6,
        "fruitCellY": 3,
        "lavaPos": [
          [
            0,
            4,
            "|"
          ],
          [
            0,
            5,
            "|"
          ],
          [
            0,
            7,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            1,
            3,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            1,
            7,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            2,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            6,
            "|"
          ],
          [
            3,
            0,
            "|"
          ],
          [
            3,
            3,
            "|"
          ],
          [
            3,
            4,
            "|"
          ],
          [
            3,
            6,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            7,
            "|"
          ],
          [
            5,
            2,
            "|"
          ],
          [
            6,
            2,
            "|"
          ],
          [
            6,
            5,
            "|"
          ],
          [
            7,
            1,
            "|"
          ],
          [
            7,
            3,
            "|"
          ],
          [
            7,
            4,
            "|"
          ],
          [
            7,
            6,
            "|"
          ]
        ],
        "input": 0,
        "route": "RURRRURRU"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_define\"><statement name=\"B0\"><block type=\"fw_repeat\"><field name=\"A\">distance</field><statement name=\"B0\"><block type=\"fw_R\" /></statement><next><block type=\"fw_U\" /></next></block></statement><next><block type=\"fw_step\"><field name=\"A\">1</field><next><block type=\"fw_step\"><field name=\"A\">1</field><next><block type=\"fw_step\"><field name=\"A\">2</field></block></next></block></next></block></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_define\"><statement name=\"B0\"><block type=\"fw_repeat\"><field name=\"A\">distance</field><statement name=\"B0\"><block type=\"fw_R\" /></statement><next><block type=\"fw_U\" /></next></block></statement><next><block type=\"fw_step\"><field name=\"A\">1</field><next><block type=\"fw_step\"><field name=\"A\">3</field><next><block type=\"fw_step\"><field name=\"A\">2</field></block></next></block></next></block></next></block></xml>"
  },
  {
    "id": 25,
    "title": "Build a toolkit",
    "world": "Pattern Workshop",
    "mode": "Build",
    "prompt": "Define Climb and call it twice.",
    "hint": "Find a repeated left turn.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 8,
        "gridHeight": 8,
        "flurbCellX": 6,
        "flurbCellY": 6,
        "flurbPosition": {
          "x": 6,
          "y": 6
        },
        "fruitCellX": 1,
        "fruitCellY": 1,
        "lavaPos": [
          [
            0,
            1,
            "|"
          ],
          [
            1,
            0,
            "|"
          ],
          [
            1,
            3,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            1,
            6,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            4,
            "|"
          ],
          [
            3,
            6,
            "|"
          ],
          [
            3,
            7,
            "|"
          ],
          [
            4,
            2,
            "|"
          ],
          [
            4,
            6,
            "|"
          ],
          [
            5,
            1,
            "|"
          ],
          [
            5,
            3,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            5,
            7,
            "|"
          ],
          [
            6,
            0,
            "|"
          ],
          [
            6,
            2,
            "|"
          ],
          [
            6,
            4,
            "|"
          ],
          [
            6,
            7,
            "|"
          ],
          [
            7,
            6,
            "|"
          ]
        ],
        "input": 0,
        "route": "LULUULULLU"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\" />",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_define\"><statement name=\"B0\"><block type=\"fw_L\"><next><block type=\"fw_U\"><next><block type=\"fw_L\" /></next></block></next></block></statement><next><block type=\"fw_call\"><next><block type=\"fw_U\"><next><block type=\"fw_U\"><next><block type=\"fw_call\"><next><block type=\"fw_L\"><next><block type=\"fw_U\" /></next></block></next></block></next></block></next></block></next></block></next></block></xml>"
  },
  {
    "id": 26,
    "title": "Shopping list",
    "world": "Fruit Expedition",
    "mode": "Build",
    "prompt": "Collect apple, banana, then strawberry.",
    "hint": "Follow the numbered fruit.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 8,
        "gridHeight": 8,
        "flurbCellX": 1,
        "flurbCellY": 6,
        "flurbPosition": {
          "x": 1,
          "y": 6
        },
        "fruitCellX": 2,
        "fruitCellY": 3,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            0,
            1,
            "|"
          ],
          [
            0,
            4,
            "|"
          ],
          [
            0,
            6,
            "|"
          ],
          [
            1,
            3,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            1,
            5,
            "|"
          ],
          [
            1,
            7,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            2,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            2,
            7,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            4,
            6,
            "|"
          ],
          [
            4,
            7,
            "|"
          ],
          [
            6,
            0,
            "|"
          ],
          [
            6,
            3,
            "|"
          ],
          [
            6,
            5,
            "|"
          ],
          [
            7,
            0,
            "|"
          ],
          [
            7,
            1,
            "|"
          ],
          [
            7,
            3,
            "|"
          ]
        ],
        "input": 0,
        "route": "RRUULU"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\" />",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_R\"><next><block type=\"fw_R\"><next><block type=\"fw_U\"><next><block type=\"fw_U\"><next><block type=\"fw_L\"><next><block type=\"fw_U\" /></next></block></next></block></next></block></next></block></next></block></xml>"
  },
  {
    "id": 27,
    "title": "Backpack",
    "world": "Fruit Expedition",
    "mode": "Predict",
    "prompt": "Backpack = apple, banana, strawberry, orange. Positions start at 1. Which way?",
    "hint": "Count to item three.",
    "choices": [
      "Right",
      "Left"
    ],
    "cases": [
      {
        "gridWidth": 5,
        "gridHeight": 5,
        "flurbCellX": 2,
        "flurbCellY": 2,
        "flurbPosition": {
          "x": 2,
          "y": 2
        },
        "fruitCellX": 3,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            3,
            "|"
          ],
          [
            0,
            4,
            "|"
          ],
          [
            1,
            0,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            3,
            "|"
          ],
          [
            3,
            4,
            "|"
          ],
          [
            4,
            1,
            "|"
          ],
          [
            4,
            2,
            "|"
          ]
        ],
        "input": 0,
        "route": "R"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_branch\"><field name=\"A\">fruit</field><statement name=\"B0\"><block type=\"fw_R\" /></statement><statement name=\"B1\"><block type=\"fw_L\" /></statement></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_branch\"><field name=\"A\">fruit</field><statement name=\"B0\"><block type=\"fw_R\" /></statement><statement name=\"B1\"><block type=\"fw_L\" /></statement></block></xml>"
  },
  {
    "id": 28,
    "title": "Instruction backpack",
    "world": "Fruit Expedition",
    "mode": "Debug",
    "prompt": "Insert the missing letter. Use R, L, U, D in the direction list.",
    "hint": "Trace one letter at a time.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 8,
        "gridHeight": 8,
        "flurbCellX": 5,
        "flurbCellY": 5,
        "flurbPosition": {
          "x": 5,
          "y": 5
        },
        "fruitCellX": 4,
        "fruitCellY": 2,
        "lavaPos": [
          [
            0,
            7,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            1,
            7,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            2,
            "|"
          ],
          [
            2,
            3,
            "|"
          ],
          [
            2,
            4,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            2,
            7,
            "|"
          ],
          [
            3,
            2,
            "|"
          ],
          [
            3,
            3,
            "|"
          ],
          [
            3,
            6,
            "|"
          ],
          [
            3,
            7,
            "|"
          ],
          [
            4,
            1,
            "|"
          ],
          [
            4,
            6,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            2,
            "|"
          ],
          [
            5,
            3,
            "|"
          ],
          [
            5,
            4,
            "|"
          ],
          [
            6,
            1,
            "|"
          ],
          [
            6,
            3,
            "|"
          ],
          [
            6,
            5,
            "|"
          ],
          [
            6,
            7,
            "|"
          ],
          [
            7,
            0,
            "|"
          ],
          [
            7,
            1,
            "|"
          ],
          [
            7,
            2,
            "|"
          ]
        ],
        "input": 0,
        "route": "LLURUU"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_list\"><field name=\"A\">LLRUU</field><next><block type=\"fw_follow\" /></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_list\"><field name=\"A\">LLURUU</field><next><block type=\"fw_follow\" /></next></block></xml>"
  },
  {
    "id": 29,
    "title": "Corrupted map",
    "world": "Fruit Expedition",
    "mode": "Debug",
    "prompt": "Repair one wrong letter. Use R, L, U, D in the direction list.",
    "hint": "Trace one letter at a time.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 8,
        "gridHeight": 8,
        "flurbCellX": 2,
        "flurbCellY": 2,
        "flurbPosition": {
          "x": 2,
          "y": 2
        },
        "fruitCellX": 3,
        "fruitCellY": 5,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            0,
            4,
            "|"
          ],
          [
            0,
            5,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            1,
            3,
            "|"
          ],
          [
            1,
            6,
            "|"
          ],
          [
            2,
            1,
            "|"
          ],
          [
            2,
            6,
            "|"
          ],
          [
            2,
            7,
            "|"
          ],
          [
            3,
            2,
            "|"
          ],
          [
            3,
            3,
            "|"
          ],
          [
            3,
            4,
            "|"
          ],
          [
            3,
            6,
            "|"
          ],
          [
            3,
            7,
            "|"
          ],
          [
            4,
            0,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            4,
            6,
            "|"
          ],
          [
            5,
            0,
            "|"
          ],
          [
            5,
            1,
            "|"
          ],
          [
            5,
            6,
            "|"
          ],
          [
            7,
            1,
            "|"
          ],
          [
            7,
            5,
            "|"
          ]
        ],
        "input": 0,
        "route": "DDLDRR"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_list\"><field name=\"A\">DDLURR</field><next><block type=\"fw_follow\" /></next></block></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_list\"><field name=\"A\">DDLDRR</field><next><block type=\"fw_follow\" /></next></block></xml>"
  },
  {
    "id": 30,
    "title": "Journey home",
    "world": "Fruit Expedition",
    "mode": "Build",
    "prompt": "Collect the numbered fruit, then use the recorded trail to retrace every step home on both maps. The outward list changes automatically.",
    "hint": "Reverse the trail, then walk the opposite of each arrow.",
    "choices": [],
    "cases": [
      {
        "gridWidth": 8,
        "gridHeight": 8,
        "flurbCellX": 1,
        "flurbCellY": 6,
        "flurbPosition": {
          "x": 1,
          "y": 6
        },
        "fruitCellX": 2,
        "fruitCellY": 3,
        "lavaPos": [
          [
            0,
            0,
            "|"
          ],
          [
            0,
            1,
            "|"
          ],
          [
            0,
            4,
            "|"
          ],
          [
            0,
            6,
            "|"
          ],
          [
            1,
            3,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            1,
            5,
            "|"
          ],
          [
            1,
            7,
            "|"
          ],
          [
            2,
            0,
            "|"
          ],
          [
            2,
            2,
            "|"
          ],
          [
            2,
            5,
            "|"
          ],
          [
            2,
            7,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            4,
            5,
            "|"
          ],
          [
            4,
            6,
            "|"
          ],
          [
            4,
            7,
            "|"
          ],
          [
            6,
            0,
            "|"
          ],
          [
            6,
            3,
            "|"
          ],
          [
            6,
            5,
            "|"
          ],
          [
            7,
            0,
            "|"
          ],
          [
            7,
            1,
            "|"
          ],
          [
            7,
            3,
            "|"
          ]
        ],
        "input": 0,
        "route": "RRUULU"
      },
      {
        "gridWidth": 8,
        "gridHeight": 8,
        "flurbCellX": 1,
        "flurbCellY": 6,
        "flurbPosition": {
          "x": 1,
          "y": 6
        },
        "fruitCellX": 2,
        "fruitCellY": 3,
        "lavaPos": [
          [
            0,
            5,
            "|"
          ],
          [
            0,
            6,
            "|"
          ],
          [
            0,
            7,
            "|"
          ],
          [
            1,
            1,
            "|"
          ],
          [
            1,
            2,
            "|"
          ],
          [
            1,
            3,
            "|"
          ],
          [
            1,
            4,
            "|"
          ],
          [
            1,
            5,
            "|"
          ],
          [
            1,
            7,
            "|"
          ],
          [
            2,
            2,
            "|"
          ],
          [
            2,
            7,
            "|"
          ],
          [
            3,
            1,
            "|"
          ],
          [
            3,
            2,
            "|"
          ],
          [
            3,
            5,
            "|"
          ],
          [
            3,
            6,
            "|"
          ],
          [
            4,
            1,
            "|"
          ],
          [
            4,
            3,
            "|"
          ],
          [
            4,
            4,
            "|"
          ],
          [
            5,
            2,
            "|"
          ],
          [
            6,
            0,
            "|"
          ],
          [
            6,
            4,
            "|"
          ],
          [
            6,
            5,
            "|"
          ],
          [
            7,
            4,
            "|"
          ]
        ],
        "input": 0,
        "route": "RUURUL"
      }
    ],
    "starter": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_follow\" /></xml>",
    "solution": "<xml xmlns=\"https://developers.google.com/blockly/xml\"><block type=\"fw_follow\"><next><block type=\"fw_reverse\"><next><block type=\"fw_opposite\" /></next></block></next></block></xml>"
  }
];
