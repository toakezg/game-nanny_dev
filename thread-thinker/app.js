(function () {
  "use strict";

  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");
  const crossingCountEl = document.getElementById("crossingCount");
  const statusTextEl = document.getElementById("statusText");
  const resetButton = document.getElementById("resetButton");
  const nextButton = document.getElementById("nextButton");

  const NODE_RADIUS = 24;
  const BOARD_PADDING = 34;
  const puzzles = window.THREAD_THINKER_PUZZLES || [];
  const state = {
    puzzleIndex: 0,
    nodes: [],
    edges: [],
    crossings: [],
    selectedNodeId: null,
    hoverNodeId: null,
    dragOffsetX: 0,
    dragOffsetY: 0,
    solved: false
  };

  function cloneNodes(nodes) {
    return nodes.map((node) => ({
      id: node.id,
      label: node.label,
      x: node.x,
      y: node.y,
      startX: node.startX,
      startY: node.startY,
      solutionX: node.solutionX,
      solutionY: node.solutionY
    }));
  }

  function loadPuzzle(index) {
    const puzzle = puzzles[index];
    if (!puzzle) {
      return false;
    }
    state.puzzleIndex = index;
    state.nodes = cloneNodes(puzzle.nodes);
    state.edges = puzzle.edges.map((edge) => edge.slice());
    state.selectedNodeId = null;
    state.hoverNodeId = null;
    updateCrossings();
    render();
    return true;
  }

  function resetPuzzle() {
    for (const node of state.nodes) {
      node.x = node.startX;
      node.y = node.startY;
    }
    state.selectedNodeId = null;
    state.hoverNodeId = null;
    updateCrossings();
    render();
  }

  function currentPuzzle() {
    return puzzles[state.puzzleIndex];
  }

  function isLastPuzzle() {
    return state.puzzleIndex >= puzzles.length - 1;
  }

  function nextPuzzle() {
    if (!state.solved || isLastPuzzle()) {
      return false;
    }
    return loadPuzzle(state.puzzleIndex + 1);
  }

  function nodeById(id) {
    return state.nodes.find((node) => node.id === id);
  }

  function getPointerPosition(event) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY
    };
  }

  function findNodeAt(x, y) {
    for (let i = state.nodes.length - 1; i >= 0; i -= 1) {
      const node = state.nodes[i];
      const dx = x - node.x;
      const dy = y - node.y;
      if (Math.hypot(dx, dy) <= NODE_RADIUS + 4) {
        return node;
      }
    }
    return null;
  }

  function clampNodePosition(node, x, y) {
    node.x = Math.max(BOARD_PADDING, Math.min(canvas.width - BOARD_PADDING, x));
    node.y = Math.max(BOARD_PADDING, Math.min(canvas.height - BOARD_PADDING, y));
  }

  function orientation(a, b, c) {
    const value = (b.y - a.y) * (c.x - b.x) - (b.x - a.x) * (c.y - b.y);
    if (Math.abs(value) < 0.000001) {
      return 0;
    }
    return value > 0 ? 1 : 2;
  }

  function onSegment(a, b, c) {
    return (
      b.x <= Math.max(a.x, c.x) + 0.000001 &&
      b.x + 0.000001 >= Math.min(a.x, c.x) &&
      b.y <= Math.max(a.y, c.y) + 0.000001 &&
      b.y + 0.000001 >= Math.min(a.y, c.y)
    );
  }

  function segmentsIntersect(a, b, c, d) {
    const o1 = orientation(a, b, c);
    const o2 = orientation(a, b, d);
    const o3 = orientation(c, d, a);
    const o4 = orientation(c, d, b);

    if (o1 !== o2 && o3 !== o4) {
      return true;
    }
    if (o1 === 0 && onSegment(a, c, b)) return true;
    if (o2 === 0 && onSegment(a, d, b)) return true;
    if (o3 === 0 && onSegment(c, a, d)) return true;
    if (o4 === 0 && onSegment(c, b, d)) return true;
    return false;
  }

  function edgesShareEndpoint(edgeA, edgeB) {
    return edgeA[0] === edgeB[0] || edgeA[0] === edgeB[1] || edgeA[1] === edgeB[0] || edgeA[1] === edgeB[1];
  }

  function countCrossings(edges, getNode) {
    const crossings = [];
    for (let i = 0; i < edges.length; i += 1) {
      for (let j = i + 1; j < edges.length; j += 1) {
        const edgeA = edges[i];
        const edgeB = edges[j];
        if (edgesShareEndpoint(edgeA, edgeB)) {
          continue;
        }
        const a = getNode(edgeA[0]);
        const b = getNode(edgeA[1]);
        const c = getNode(edgeB[0]);
        const d = getNode(edgeB[1]);
        if (a && b && c && d && segmentsIntersect(a, b, c, d)) {
          crossings.push([edgeA, edgeB]);
        }
      }
    }
    return crossings;
  }

  function updateCrossings() {
    state.crossings = countCrossings(state.edges, nodeById);
    state.solved = state.crossings.length === 0;
    const puzzle = currentPuzzle();
    const prefix = `Puzzle ${state.puzzleIndex + 1}/${puzzles.length}: ${puzzle.title}.`;
    crossingCountEl.textContent = String(state.crossings.length);
    statusTextEl.textContent = state.solved
      ? `${prefix} Solved. The thread web has no crossings.`
      : `${prefix} Drag nodes until no thread crossings remain.`;
    nextButton.disabled = !state.solved || isLastPuzzle();
    nextButton.textContent = isLastPuzzle() ? "Done" : "Next";
  }

  function drawBackground() {
    ctx.fillStyle = "#fffdf7";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#ece4ce";
    ctx.lineWidth = 1;
    for (let x = 60; x < canvas.width; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 60; y < canvas.height; y += 60) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
  }

  function crossingEdgeKeys() {
    const keys = new Set();
    for (const [edgeA, edgeB] of state.crossings) {
      keys.add(edgeA.join("-"));
      keys.add(edgeB.join("-"));
    }
    return keys;
  }

  function drawEdges() {
    const crossed = crossingEdgeKeys();
    for (const edge of state.edges) {
      const a = nodeById(edge[0]);
      const b = nodeById(edge[1]);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = crossed.has(edge.join("-")) ? "#c7504f" : "#5f7e8c";
      ctx.lineWidth = crossed.has(edge.join("-")) ? 4 : 3;
      ctx.lineCap = "round";
      ctx.stroke();
    }
  }

  function drawNodes() {
    for (const node of state.nodes) {
      const active = state.selectedNodeId === node.id || state.hoverNodeId === node.id;
      ctx.beginPath();
      ctx.arc(node.x, node.y, NODE_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = active ? "#f2c96d" : "#fff6c7";
      ctx.fill();
      ctx.strokeStyle = "#2f5d62";
      ctx.lineWidth = active ? 4 : 3;
      ctx.stroke();

      ctx.fillStyle = "#24312f";
      ctx.font = "700 16px Segoe UI, Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(node.label, node.x, node.y);
    }
  }

  function drawSolvedBanner() {
    if (!state.solved) {
      return;
    }
    ctx.save();
    ctx.fillStyle = "rgba(255, 253, 247, 0.86)";
    ctx.fillRect(288, 22, 324, 54);
    ctx.strokeStyle = "#32746d";
    ctx.lineWidth = 2;
    ctx.strokeRect(288, 22, 324, 54);
    ctx.fillStyle = "#245650";
    ctx.font = "700 22px Segoe UI, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("No crossings remain", 450, 50);
    ctx.restore();
  }

  function render() {
    drawBackground();
    drawEdges();
    drawNodes();
    drawSolvedBanner();
  }

  function handlePointerDown(event) {
    const pos = getPointerPosition(event);
    const node = findNodeAt(pos.x, pos.y);
    if (!node) {
      return;
    }
    state.selectedNodeId = node.id;
    state.dragOffsetX = node.x - pos.x;
    state.dragOffsetY = node.y - pos.y;
    canvas.setPointerCapture(event.pointerId);
    render();
  }

  function handlePointerMove(event) {
    const pos = getPointerPosition(event);
    if (state.selectedNodeId) {
      const node = nodeById(state.selectedNodeId);
      clampNodePosition(node, pos.x + state.dragOffsetX, pos.y + state.dragOffsetY);
      updateCrossings();
      render();
      return;
    }

    const hoverNode = findNodeAt(pos.x, pos.y);
    const nextHover = hoverNode ? hoverNode.id : null;
    if (state.hoverNodeId !== nextHover) {
      state.hoverNodeId = nextHover;
      canvas.style.cursor = hoverNode ? "grab" : "default";
      render();
    }
  }

  function handlePointerUp(event) {
    if (state.selectedNodeId) {
      state.selectedNodeId = null;
      canvas.releasePointerCapture(event.pointerId);
      updateCrossings();
      render();
    }
  }

  function setNodePosition(id, x, y) {
    const node = nodeById(id);
    if (!node) {
      return false;
    }
    clampNodePosition(node, x, y);
    updateCrossings();
    render();
    return true;
  }

  function moveToSolution() {
    for (const node of state.nodes) {
      clampNodePosition(node, node.solutionX, node.solutionY);
    }
    updateCrossings();
    render();
  }

  function renderGameToText() {
    return JSON.stringify({
      coordinate_system: "canvas pixels, origin top-left, x right, y down",
      puzzle_id: currentPuzzle().id,
      puzzle_title: currentPuzzle().title,
      puzzle_index: state.puzzleIndex,
      puzzle_total: puzzles.length,
      crossings: state.crossings.length,
      solved: state.solved,
      next_enabled: !nextButton.disabled,
      selected_node: state.selectedNodeId,
      nodes: state.nodes.map((node) => ({
        id: node.id,
        x: Math.round(node.x),
        y: Math.round(node.y)
      })),
      edges: state.edges.map((edge) => edge.join("-"))
    });
  }

  canvas.addEventListener("pointerdown", handlePointerDown);
  canvas.addEventListener("pointermove", handlePointerMove);
  canvas.addEventListener("pointerup", handlePointerUp);
  canvas.addEventListener("pointercancel", handlePointerUp);
  resetButton.addEventListener("click", resetPuzzle);
  nextButton.addEventListener("click", nextPuzzle);

  window.render_game_to_text = renderGameToText;
  window.advanceTime = function () {
    render();
  };
  window.ThreadThinker = {
    countCrossings,
    edgesShareEndpoint,
    loadPuzzle,
    moveToSolution,
    nextPuzzle,
    resetPuzzle,
    segmentsIntersect,
    setNodePosition,
    getState: () => JSON.parse(renderGameToText())
  };

  if (puzzles.length > 0) {
    loadPuzzle(0);
  }
})();
