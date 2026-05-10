window.THREAD_THINKER_PUZZLES = [
  {
    id: "first-tangle",
    title: "First Tangle",
    nodes: [
      { id: "A", label: "A", x: 180, y: 170, startX: 180, startY: 170, solutionX: 250, solutionY: 170 },
      { id: "B", label: "B", x: 710, y: 430, startX: 710, startY: 430, solutionX: 650, solutionY: 170 },
      { id: "C", label: "C", x: 700, y: 170, startX: 700, startY: 170, solutionX: 650, solutionY: 430 },
      { id: "D", label: "D", x: 190, y: 430, startX: 190, startY: 430, solutionX: 250, solutionY: 430 },
      { id: "E", label: "E", x: 450, y: 300, startX: 450, startY: 300, solutionX: 450, solutionY: 300 }
    ],
    edges: [
      ["A", "B"],
      ["B", "C"],
      ["C", "D"],
      ["D", "A"],
      ["A", "E"],
      ["B", "E"],
      ["C", "E"],
      ["D", "E"]
    ]
  },
  {
    id: "split-focus",
    title: "Split Focus",
    nodes: [
      { id: "A", label: "A", x: 665, y: 455, startX: 665, startY: 455, solutionX: 450, solutionY: 105 },
      { id: "B", label: "B", x: 240, y: 160, startX: 240, startY: 160, solutionX: 660, solutionY: 210 },
      { id: "C", label: "C", x: 450, y: 500, startX: 450, startY: 500, solutionX: 660, solutionY: 430 },
      { id: "D", label: "D", x: 660, y: 165, startX: 660, startY: 165, solutionX: 450, solutionY: 525 },
      { id: "E", label: "E", x: 240, y: 455, startX: 240, startY: 455, solutionX: 240, solutionY: 430 },
      { id: "F", label: "F", x: 450, y: 120, startX: 450, startY: 120, solutionX: 240, solutionY: 210 },
      { id: "G", label: "G", x: 450, y: 300, startX: 450, startY: 300, solutionX: 450, solutionY: 315 }
    ],
    edges: [
      ["A", "B"],
      ["B", "C"],
      ["C", "D"],
      ["D", "E"],
      ["E", "F"],
      ["F", "A"],
      ["A", "G"],
      ["C", "G"],
      ["E", "G"]
    ]
  },
  {
    id: "branch-knot",
    title: "Branch Knot",
    nodes: [
      { id: "A", label: "A", x: 450, y: 100, startX: 450, startY: 100, solutionX: 170, solutionY: 300 },
      { id: "B", label: "B", x: 150, y: 120, startX: 150, startY: 120, solutionX: 330, solutionY: 170 },
      { id: "C", label: "C", x: 450, y: 520, startX: 450, startY: 520, solutionX: 330, solutionY: 430 },
      { id: "D", label: "D", x: 750, y: 500, startX: 750, startY: 500, solutionX: 540, solutionY: 140 },
      { id: "E", label: "E", x: 150, y: 500, startX: 150, startY: 500, solutionX: 540, solutionY: 300 },
      { id: "F", label: "F", x: 750, y: 120, startX: 750, startY: 120, solutionX: 540, solutionY: 460 },
      { id: "G", label: "G", x: 450, y: 300, startX: 450, startY: 300, solutionX: 730, solutionY: 300 }
    ],
    edges: [
      ["A", "B"],
      ["A", "C"],
      ["B", "D"],
      ["B", "E"],
      ["C", "E"],
      ["C", "F"],
      ["E", "G"]
    ]
  },
  {
    id: "five-point-thought",
    title: "Five Point Thought",
    nodes: [
      { id: "A", label: "A", x: 720, y: 130, startX: 720, startY: 130, solutionX: 450, solutionY: 95 },
      { id: "B", label: "B", x: 180, y: 500, startX: 180, startY: 500, solutionX: 670, solutionY: 210 },
      { id: "C", label: "C", x: 690, y: 500, startX: 690, startY: 500, solutionX: 615, solutionY: 470 },
      { id: "D", label: "D", x: 450, y: 120, startX: 450, startY: 120, solutionX: 285, solutionY: 470 },
      { id: "E", label: "E", x: 180, y: 130, startX: 180, startY: 130, solutionX: 230, solutionY: 210 },
      { id: "F", label: "F", x: 450, y: 300, startX: 450, startY: 300, solutionX: 450, solutionY: 315 }
    ],
    edges: [
      ["A", "B"],
      ["B", "C"],
      ["C", "D"],
      ["D", "E"],
      ["E", "A"],
      ["A", "F"],
      ["B", "F"],
      ["C", "F"],
      ["D", "F"],
      ["E", "F"]
    ]
  }
];
