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
  }
];
