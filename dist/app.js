function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useEffect,
  useMemo,
  useState
} = React;
function IconBase({
  children,
  ...props
}) {
  return /*#__PURE__*/React.createElement("svg", _extends({
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, props), children);
}
function ArrowUp(props) {
  return /*#__PURE__*/React.createElement(IconBase, props, /*#__PURE__*/React.createElement("path", {
    d: "M12 19V5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m5 12 7-7 7 7"
  }));
}
function ArrowDown(props) {
  return /*#__PURE__*/React.createElement(IconBase, props, /*#__PURE__*/React.createElement("path", {
    d: "M12 5v14"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m19 12-7 7-7-7"
  }));
}
function ArrowLeft(props) {
  return /*#__PURE__*/React.createElement(IconBase, props, /*#__PURE__*/React.createElement("path", {
    d: "M19 12H5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m12 19-7-7 7-7"
  }));
}
function ArrowRight(props) {
  return /*#__PURE__*/React.createElement(IconBase, props, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m12 5 7 7-7 7"
  }));
}
function Bot(props) {
  return /*#__PURE__*/React.createElement(IconBase, props, /*#__PURE__*/React.createElement("rect", {
    x: "5",
    y: "8",
    width: "14",
    height: "10",
    rx: "3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8V4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 4h8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 13h.01"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M15 13h.01"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 18v2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M15 18v2"
  }));
}
function Brain(props) {
  return /*#__PURE__*/React.createElement(IconBase, props, /*#__PURE__*/React.createElement("path", {
    d: "M9 3a3 3 0 0 0-3 3v1a3 3 0 0 0-2 5.2A4 4 0 0 0 8 19h1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M15 3a3 3 0 0 1 3 3v1a3 3 0 0 1 2 5.2A4 4 0 0 1 16 19h-1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 4v16"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 9h3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M13 14h3"
  }));
}
function Flag(props) {
  return /*#__PURE__*/React.createElement(IconBase, props, /*#__PURE__*/React.createElement("path", {
    d: "M5 21V4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 4h12l-2 4 2 4H5"
  }));
}
function HelpCircle(props) {
  return /*#__PURE__*/React.createElement(IconBase, props, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9.5 9a2.6 2.6 0 0 1 5 1c0 2-2.5 2-2.5 4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 17h.01"
  }));
}
function RotateCcw(props) {
  return /*#__PURE__*/React.createElement(IconBase, props, /*#__PURE__*/React.createElement("path", {
    d: "M3 12a9 9 0 1 0 3-6.7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 4v6h6"
  }));
}
function Shuffle(props) {
  return /*#__PURE__*/React.createElement(IconBase, props, /*#__PURE__*/React.createElement("path", {
    d: "M16 3h5v5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 20 21 3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M21 16v5h-5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M15 15l6 6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 4l5 5"
  }));
}
function Sparkles(props) {
  return /*#__PURE__*/React.createElement(IconBase, props, /*#__PURE__*/React.createElement("path", {
    d: "m12 3 1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1-4.1-1.4 4.1-1.4Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m5 14 .8 2.2L8 17l-2.2.8L5 20l-.8-2.2L2 17l2.2-.8Z"
  }));
}
function Trophy(props) {
  return /*#__PURE__*/React.createElement(IconBase, props, /*#__PURE__*/React.createElement("path", {
    d: "M8 21h8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 17v4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 4h10v5a5 5 0 0 1-10 0Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 5H3v2a4 4 0 0 0 4 4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M19 5h2v2a4 4 0 0 1-4 4"
  }));
}
function Wand2(props) {
  return /*#__PURE__*/React.createElement(IconBase, props, /*#__PURE__*/React.createElement("path", {
    d: "M15 4V2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M15 10V8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 5h2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 5h2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m4 20 12-12"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m14 6 4 4"
  }));
}
const GRID_SIZE = 6;
const START = {
  row: 5,
  col: 0
};
const GOAL = {
  row: 0,
  col: 5
};
const TRAPS = [{
  row: 1,
  col: 1
}, {
  row: 2,
  col: 3
}, {
  row: 3,
  col: 2
}, {
  row: 4,
  col: 4
}];
const DIRECTIONS = {
  up: {
    label: "Up",
    icon: ArrowUp,
    row: -1,
    col: 0
  },
  down: {
    label: "Down",
    icon: ArrowDown,
    row: 1,
    col: 0
  },
  left: {
    label: "Left",
    icon: ArrowLeft,
    row: 0,
    col: -1
  },
  right: {
    label: "Right",
    icon: ArrowRight,
    row: 0,
    col: 1
  }
};
const defaultPolicy = ["right", "down", "up", "left"];
const MAX_GENERATION_STEPS = 18;
const defaultSettings = {
  childCount: 6,
  rewardGoal: 10,
  penaltyTrap: -5,
  penaltyWall: -3,
  stepCost: -1,
  solvedTarget: 6
};
const walkthroughSteps = [{
  title: "1. Random Movement",
  text: "The robot begins by trying moves. Some are useful, some are not. That trial and error is the important part.",
  tip: "Press Random Move for one move, or Run Generation for a whole population."
}, {
  title: "2. Rewards",
  text: "A reward is a positive score. Reaching the shrine gives +10, so the robot should learn to seek it.",
  tip: "Reward = feedback that says 'do more like this'."
}, {
  title: "3. Punishments",
  text: "A punishment is a negative score. Pits and walls lose points, so the robot should learn to avoid them.",
  tip: "Punishment = feedback that says 'avoid this next time'."
}, {
  title: "4. Generations and Mutation",
  text: "Each generation makes several children. Every child is visible in playback, and the best child becomes the parent strategy.",
  tip: "Mutation = a small random change to a child's strategy."
}];
function sameSquare(a, b) {
  return a.row === b.row && a.col === b.col;
}
function keyFor(square) {
  return `${square.row}-${square.col}`;
}
function isTrap(square) {
  return TRAPS.some(trap => sameSquare(trap, square));
}
function randomDirection() {
  const choices = Object.keys(DIRECTIONS);
  return choices[Math.floor(Math.random() * choices.length)];
}
function chooseGenerationDirection(strategy, step) {
  return Math.random() < 0.65 ? strategy[step % strategy.length] : randomDirection();
}
function clampNumber(value, min, max) {
  const number = Number(value);
  if (Number.isNaN(number)) return min;
  return Math.min(max, Math.max(min, number));
}
function mutateStrategy(strategy, forcedIndex = null) {
  const choices = Object.keys(DIRECTIONS);
  const index = forcedIndex === null ? Math.floor(Math.random() * strategy.length) : forcedIndex;
  const from = strategy[index];
  const options = choices.filter(choice => choice !== from);
  const to = options[Math.floor(Math.random() * options.length)];
  const next = strategy.map((direction, itemIndex) => itemIndex === index ? to : direction);
  return {
    next,
    description: `Mutation changed gene ${index + 1}: ${DIRECTIONS[from].label} -> ${DIRECTIONS[to].label}.`,
    index,
    from,
    to
  };
}
function simulateChild(strategy, settings, childNumber) {
  let robot = START;
  let score = 0;
  let moves = 0;
  let rewardCount = 0;
  let punishmentCount = 0;
  let ended = false;
  let message = "The robot explored randomly.";
  let learning = "Compare this generation with earlier generations. Higher scores mean better outcomes.";
  const path = [START];
  for (let step = 0; step < MAX_GENERATION_STEPS; step += 1) {
    const directionName = chooseGenerationDirection(strategy, step);
    const direction = DIRECTIONS[directionName];
    const next = {
      row: robot.row + direction.row,
      col: robot.col + direction.col
    };
    moves += 1;
    if (next.row < 0 || next.row >= GRID_SIZE || next.col < 0 || next.col >= GRID_SIZE) {
      score += settings.penaltyWall;
      punishmentCount += 1;
      path.push(robot);
      message = `Child ${childNumber} tried ${direction.label.toLowerCase()} into a wall. Punishment: ${settings.penaltyWall}.`;
      continue;
    }
    path.push(next);
    if (sameSquare(next, GOAL)) {
      score += settings.rewardGoal;
      rewardCount += 1;
      robot = next;
      ended = true;
      message = `Child ${childNumber} reached the shrine. Reward: +${settings.rewardGoal}.`;
      learning = "A child found a rewarding route. The best child becomes the parent for the next generation.";
      break;
    }
    if (isTrap(next)) {
      score += settings.penaltyTrap;
      punishmentCount += 1;
      path.push(START);
      robot = START;
      message = `Child ${childNumber} fell into a pit. Punishment: ${settings.penaltyTrap}, then back to start.`;
      continue;
    }
    score += settings.stepCost;
    robot = next;
    message = `Child ${childNumber} made a normal move. Step cost: ${settings.stepCost}.`;
  }
  if (!ended && score < -15) {
    learning = "This generation collected many punishments. A useful mutation might help future children avoid poor choices.";
  } else if (!ended) {
    learning = "This generation explored. Compare the children and keep the strongest strategy.";
  }
  return {
    robot,
    path,
    score,
    moves,
    ended,
    message,
    learning,
    rewardCount,
    punishmentCount
  };
}
function makeGeneration(parentPolicy, settings) {
  const children = Array.from({
    length: settings.childCount
  }, (_, index) => {
    const mutation = mutateStrategy(parentPolicy, index % parentPolicy.length);
    const result = simulateChild(mutation.next, settings, index + 1);
    return {
      id: index + 1,
      strategy: mutation.next,
      mutation: mutation.description,
      ...result
    };
  });
  const bestIndex = children.reduce((best, child, index) => {
    if (child.score > children[best].score) return index;
    if (child.score === children[best].score && child.moves < children[best].moves) return index;
    return best;
  }, 0);
  return {
    children,
    bestIndex,
    bestChild: children[bestIndex],
    maxSteps: Math.max(...children.map(child => child.path.length))
  };
}
function initialState() {
  return {
    robot: START,
    path: [START],
    score: 0,
    moves: 0,
    episode: 0,
    bestScore: null,
    history: [],
    children: [],
    bestChildId: null,
    playbackStep: 0,
    isPlaying: false,
    maxPlaybackStep: 0,
    message: "Ready. Start with random movement, then run generations and watch mutations.",
    learning: "The robot learns from score feedback: rewards increase the score, punishments lower it.",
    mutation: "No mutation yet. Run a generation to mutate one strategy gene.",
    solved: false,
    ended: false
  };
}
function App() {
  const [state, setState] = useState(initialState);
  const [policy, setPolicy] = useState(defaultPolicy);
  const [settings, setSettings] = useState(defaultSettings);
  const [showWalkthrough, setShowWalkthrough] = useState(true);
  const [walkthroughStep, setWalkthroughStep] = useState(0);
  const orderedCells = useMemo(() => {
    return Array.from({
      length: GRID_SIZE * GRID_SIZE
    }, (_, index) => ({
      row: Math.floor(index / GRID_SIZE),
      col: index % GRID_SIZE
    }));
  }, []);
  useEffect(() => {
    if (!state.isPlaying) return undefined;
    const timer = setInterval(() => {
      setState(current => {
        if (!current.isPlaying) return current;
        if (current.playbackStep >= current.maxPlaybackStep - 1) {
          return {
            ...current,
            isPlaying: false
          };
        }
        return {
          ...current,
          playbackStep: current.playbackStep + 1
        };
      });
    }, 650);
    return () => clearInterval(timer);
  }, [state.isPlaying]);
  function updateSetting(key, value) {
    const ranges = {
      childCount: [2, 12],
      rewardGoal: [1, 30],
      penaltyTrap: [-30, 0],
      penaltyWall: [-30, 0],
      stepCost: [-10, 0],
      solvedTarget: [-20, 30]
    };
    const [min, max] = ranges[key];
    setSettings(current => ({
      ...current,
      [key]: clampNumber(value, min, max)
    }));
  }
  function resetAll() {
    setState(initialState());
    setPolicy(defaultPolicy);
    setSettings(defaultSettings);
  }
  function runOneGeneration(current, activePolicy) {
    const generation = makeGeneration(activePolicy, settings);
    const result = generation.bestChild;
    const previousScore = current.history[0]?.score;
    const improved = previousScore === undefined ? "first" : result.score > previousScore ? "up" : result.score < previousScore ? "down" : "same";
    const solved = result.ended && result.score >= settings.solvedTarget;
    const entry = {
      id: current.history.length + 1,
      episode: current.episode + 1,
      score: result.score,
      moves: result.moves,
      children: settings.childCount,
      bestChildId: result.id,
      mutation: result.mutation,
      solved,
      improved
    };
    return {
      nextPolicy: result.strategy,
      nextState: {
        ...current,
        robot: result.robot,
        path: result.path,
        score: result.score,
        moves: result.moves,
        episode: current.episode + 1,
        bestScore: current.bestScore === null ? result.score : Math.max(current.bestScore, result.score),
        history: [entry, ...current.history].slice(0, 8),
        children: generation.children,
        bestChildId: result.id,
        playbackStep: 0,
        isPlaying: true,
        maxPlaybackStep: generation.maxSteps,
        message: `Generation ${current.episode + 1}: best child is #${result.id} with score ${result.score}.`,
        learning: solved ? `Solved: child #${result.id} reached the shrine and met the target score.` : result.learning,
        mutation: result.mutation,
        solved,
        ended: result.ended
      }
    };
  }
  function runGenerationBatch(count = 1) {
    let activePolicy = policy;
    let nextState = state;
    for (let index = 0; index < count; index += 1) {
      const generated = runOneGeneration(nextState, activePolicy);
      nextState = generated.nextState;
      activePolicy = generated.nextPolicy;
    }
    setState(nextState);
    setPolicy(activePolicy);
  }
  function applyMove(directionName, source = "manual") {
    let reachedGoal = false;
    setState(current => {
      const base = {
        ...current,
        robot: current.ended ? START : current.robot,
        path: current.ended ? [START] : current.path,
        score: current.ended ? 0 : current.score,
        moves: current.ended ? 0 : current.moves,
        children: [],
        bestChildId: null,
        playbackStep: 0,
        isPlaying: false,
        maxPlaybackStep: 0,
        ended: false
      };
      const direction = DIRECTIONS[directionName];
      const next = {
        row: base.robot.row + direction.row,
        col: base.robot.col + direction.col
      };
      if (next.row < 0 || next.row >= GRID_SIZE || next.col < 0 || next.col >= GRID_SIZE) {
        return {
          ...base,
          score: base.score + settings.penaltyWall,
          moves: base.moves + 1,
          message: `The robot tried to move ${direction.label.toLowerCase()} and leave the grid. Punishment: ${settings.penaltyWall}.`,
          learning: "The robot should learn that actions which hit the wall are poor choices from this state.",
          path: [...base.path, base.robot]
        };
      }
      const nextScore = base.score + (sameSquare(next, GOAL) ? settings.rewardGoal : isTrap(next) ? settings.penaltyTrap : settings.stepCost);
      const nextMoves = base.moves + 1;
      const nextPath = [...base.path, next];
      if (sameSquare(next, GOAL)) {
        reachedGoal = true;
        const afterGoal = {
          ...base,
          robot: next,
          path: nextPath,
          score: nextScore,
          moves: nextMoves,
          message: `The robot moved ${direction.label.toLowerCase()} and reached the shrine. Reward: +${settings.rewardGoal}.`,
          learning: "That action led to the best outcome. A useful strategy should prefer safe moves towards the reward.",
          ended: true
        };
        return afterGoal;
      }
      if (isTrap(next)) {
        return {
          ...base,
          robot: START,
          path: [...nextPath, START],
          score: nextScore,
          moves: nextMoves,
          message: `The robot moved ${direction.label.toLowerCase()} and hit a pit. Punishment: ${settings.penaltyTrap}. It returns to start.`,
          learning: "A trap gives negative feedback. Over time, useful mutations should help avoid trap states."
        };
      }
      return {
        ...base,
        robot: next,
        path: nextPath,
        score: nextScore,
        moves: nextMoves,
        message: `The robot moved ${direction.label.toLowerCase()}. Step cost: ${settings.stepCost}.`,
        learning: "Normal moves have a small cost, so shorter routes usually score better."
      };
    });
    return reachedGoal;
  }
  function randomMove() {
    const choices = Object.keys(DIRECTIONS);
    applyMove(choices[Math.floor(Math.random() * choices.length)], "random");
  }
  function changePlayback(delta) {
    setState(current => ({
      ...current,
      isPlaying: false,
      playbackStep: clampNumber(current.playbackStep + delta, 0, Math.max(0, current.maxPlaybackStep - 1))
    }));
  }
  function togglePlayback() {
    setState(current => ({
      ...current,
      isPlaying: current.children.length > 0 ? !current.isPlaying : false
    }));
  }
  const activePaths = state.children.length > 0 ? state.children.flatMap(child => child.path.slice(0, state.playbackStep + 1)) : state.path;
  const pathCounts = activePaths.reduce((counts, square) => {
    const key = keyFor(square);
    counts[key] = (counts[key] || 0) + 1;
    return counts;
  }, {});
  const childPositions = state.children.map(child => {
    const position = child.path[Math.min(state.playbackStep, child.path.length - 1)];
    return {
      ...child,
      position,
      isBest: child.id === state.bestChildId
    };
  });
  return /*#__PURE__*/React.createElement("main", {
    className: "app-shell"
  }, /*#__PURE__*/React.createElement("header", {
    className: "top-hud"
  }, /*#__PURE__*/React.createElement("div", {
    className: "title-lockup"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "lesson-tag"
  }, "Year 9 Computing"), /*#__PURE__*/React.createElement("h1", null, "Train the Robot: Reinforcement Learning")), /*#__PURE__*/React.createElement("button", {
    className: "guide-button",
    type: "button",
    onClick: () => {
      setWalkthroughStep(0);
      setShowWalkthrough(true);
    },
    title: "Open walkthrough"
  }, /*#__PURE__*/React.createElement(HelpCircle, {
    "aria-hidden": "true"
  }), "Guide")), /*#__PURE__*/React.createElement(ScorePanel, {
    state: state
  })), /*#__PURE__*/React.createElement("section", {
    className: "game-frame"
  }, /*#__PURE__*/React.createElement("aside", {
    className: "panel intel-panel"
  }, /*#__PURE__*/React.createElement("h2", null, "Learning Focus"), /*#__PURE__*/React.createElement("p", {
    className: "mission-copy"
  }, "Watch random movement turn into scored generations. Mutation changes the strategy between attempts."), /*#__PURE__*/React.createElement(SimpleConcepts, null), /*#__PURE__*/React.createElement(RewardPanel, {
    settings: settings
  }), /*#__PURE__*/React.createElement(MessageBox, {
    message: state.message,
    learning: state.learning
  })), /*#__PURE__*/React.createElement("section", {
    className: "arena-panel",
    "aria-label": "Robot training arena"
  }, /*#__PURE__*/React.createElement("div", {
    className: "arena-topline"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", null, "Training Meadow"), /*#__PURE__*/React.createElement("p", null, "Target solved: best child reaches shrine with score ", settings.solvedTarget, " or more.")), /*#__PURE__*/React.createElement("span", {
    className: `challenge-pill ${state.solved ? "solved" : ""}`
  }, state.solved ? "Solved" : `Target ${settings.solvedTarget}`)), /*#__PURE__*/React.createElement("div", {
    className: "grid-shell"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid",
    role: "grid",
    "aria-label": "6 by 6 robot training grid"
  }, orderedCells.map(cell => {
    const isStart = sameSquare(cell, START);
    const isGoal = sameSquare(cell, GOAL);
    const trap = isTrap(cell);
    const visits = pathCounts[keyFor(cell)] || 0;
    const childrenHere = childPositions.filter(child => sameSquare(child.position, cell));
    const robot = state.children.length === 0 && sameSquare(cell, state.robot);
    const cellClass = ["cell", isStart && "start", isGoal && "goal", trap && "trap", visits && "visited", (robot || childrenHere.length > 0) && "robot-cell"].filter(Boolean).join(" ");
    return /*#__PURE__*/React.createElement("div", {
      className: cellClass,
      role: "gridcell",
      key: keyFor(cell)
    }, visits > 0 && !robot && /*#__PURE__*/React.createElement("span", {
      className: "trail"
    }, visits), isStart && /*#__PURE__*/React.createElement("span", {
      className: "cell-label"
    }, "START"), isGoal && /*#__PURE__*/React.createElement("span", {
      className: "goal-icon"
    }, /*#__PURE__*/React.createElement(Flag, {
      "aria-hidden": "true"
    }), "SHRINE"), trap && /*#__PURE__*/React.createElement("span", {
      className: "trap-label"
    }, "PIT"), childrenHere.length > 0 && /*#__PURE__*/React.createElement("span", {
      className: "child-stack",
      "aria-label": `Children on this square: ${childrenHere.map(child => child.id).join(", ")}`
    }, childrenHere.map(child => /*#__PURE__*/React.createElement("span", {
      className: `child-token ${child.isBest ? "best" : ""}`,
      key: child.id
    }, child.id))), robot && childrenHere.length === 0 && /*#__PURE__*/React.createElement("span", {
      className: "robot",
      "aria-label": "Robot is here"
    }, /*#__PURE__*/React.createElement(Bot, {
      "aria-hidden": "true"
    })));
  })))), /*#__PURE__*/React.createElement("aside", {
    className: "panel command-panel"
  }, /*#__PURE__*/React.createElement("h2", null, "Controller"), /*#__PURE__*/React.createElement(Controls, {
    onRandomMove: randomMove,
    onRunGeneration: () => runGenerationBatch(1),
    onResetAll: resetAll,
    disabled: false
  }), /*#__PURE__*/React.createElement(SettingsPanel, {
    settings: settings,
    onSettingChange: updateSetting
  }), /*#__PURE__*/React.createElement(PlaybackPanel, {
    state: state,
    onBack: () => changePlayback(-1),
    onNext: () => changePlayback(1),
    onToggle: togglePlayback
  }), /*#__PURE__*/React.createElement(MutationPanel, {
    policy: policy,
    mutation: state.mutation
  }), /*#__PURE__*/React.createElement(HistoryTable, {
    history: state.history
  }))), showWalkthrough && /*#__PURE__*/React.createElement(WalkthroughWizard, {
    step: walkthroughStep,
    onBack: () => setWalkthroughStep(current => Math.max(0, current - 1)),
    onNext: () => setWalkthroughStep(current => Math.min(walkthroughSteps.length - 1, current + 1)),
    onSkip: () => setShowWalkthrough(false)
  }));
}
function ScorePanel({
  state
}) {
  const stats = [["Score", state.score], ["Moves", state.moves], ["Generation", state.episode], ["Best", state.bestScore ?? "-"]];
  return /*#__PURE__*/React.createElement("section", {
    className: "score-panel",
    "aria-label": "Score panel"
  }, stats.map(([label, value]) => /*#__PURE__*/React.createElement("div", {
    className: "score-card",
    key: label
  }, /*#__PURE__*/React.createElement("span", null, label), /*#__PURE__*/React.createElement("strong", null, value))));
}
function MessageBox({
  message,
  learning
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "message-card"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", null, "Quest Message"), /*#__PURE__*/React.createElement("p", null, message)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", null, /*#__PURE__*/React.createElement(Brain, {
    "aria-hidden": "true"
  }), "Learning Signal"), /*#__PURE__*/React.createElement("p", null, learning)));
}
function SimpleConcepts() {
  const terms = [["Agent", "robot"], ["Action", "random move"], ["Generation", "one attempt"], ["Mutation", "strategy change"]];
  return /*#__PURE__*/React.createElement("section", {
    className: "vocab-grid",
    "aria-label": "Key vocabulary"
  }, terms.map(([term, meaning]) => /*#__PURE__*/React.createElement("div", {
    className: "vocab-chip",
    key: term
  }, /*#__PURE__*/React.createElement("strong", null, term), /*#__PURE__*/React.createElement("span", null, meaning))));
}
function RewardPanel({
  settings
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "reward-panel",
    "aria-label": "Reward and punishment definitions"
  }, /*#__PURE__*/React.createElement("div", {
    className: "reward-card good"
  }, /*#__PURE__*/React.createElement("strong", null, "Reward"), /*#__PURE__*/React.createElement("span", null, "Positive score for a good outcome. Shrine = +", settings.rewardGoal, ".")), /*#__PURE__*/React.createElement("div", {
    className: "reward-card bad"
  }, /*#__PURE__*/React.createElement("strong", null, "Punishment"), /*#__PURE__*/React.createElement("span", null, "Negative score for a poor outcome. Pit = ", settings.penaltyTrap, ", wall = ", settings.penaltyWall, ".")));
}
function Controls({
  onRandomMove,
  onRunGeneration,
  onResetAll,
  disabled
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "controls",
    "aria-label": "Robot controls"
  }, /*#__PURE__*/React.createElement("div", {
    className: "training-actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onRandomMove,
    disabled: disabled,
    title: "Random Move"
  }, /*#__PURE__*/React.createElement(Shuffle, {
    "aria-hidden": "true"
  }), "Random Move"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onRunGeneration,
    title: "Run one generation"
  }, /*#__PURE__*/React.createElement(Wand2, {
    "aria-hidden": "true"
  }), "Run Generation"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onResetAll,
    title: "Reset All"
  }, /*#__PURE__*/React.createElement(Sparkles, {
    "aria-hidden": "true"
  }), "Reset All")));
}
function SettingsPanel({
  settings,
  onSettingChange
}) {
  const controls = [["Children", "childCount", 2, 12], ["Reward", "rewardGoal", 1, 30], ["Pit", "penaltyTrap", -30, 0], ["Wall", "penaltyWall", -30, 0], ["Step", "stepCost", -10, 0], ["Solved", "solvedTarget", -20, 30]];
  return /*#__PURE__*/React.createElement("section", {
    className: "mini-panel settings-panel"
  }, /*#__PURE__*/React.createElement("h2", null, "Generation Setup"), /*#__PURE__*/React.createElement("div", {
    className: "settings-grid"
  }, controls.map(([label, key, min, max]) => /*#__PURE__*/React.createElement("label", {
    key: key
  }, /*#__PURE__*/React.createElement("span", null, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    min: min,
    max: max,
    value: settings[key],
    onChange: event => onSettingChange(key, event.target.value)
  })))));
}
function PlaybackPanel({
  state,
  onBack,
  onNext,
  onToggle
}) {
  const hasChildren = state.children.length > 0;
  return /*#__PURE__*/React.createElement("section", {
    className: "mini-panel playback-panel"
  }, /*#__PURE__*/React.createElement("h2", null, "Playback"), /*#__PURE__*/React.createElement("p", null, hasChildren ? `Step ${state.playbackStep + 1} of ${state.maxPlaybackStep}. All children are visible; gold is best.` : "Run a generation to see every child move step by step."), /*#__PURE__*/React.createElement("div", {
    className: "playback-actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onBack,
    disabled: !hasChildren || state.playbackStep === 0
  }, "Back"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onToggle,
    disabled: !hasChildren
  }, state.isPlaying ? "Pause" : "Play"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onNext,
    disabled: !hasChildren || state.playbackStep >= state.maxPlaybackStep - 1
  }, "Next")));
}
function MutationPanel({
  policy,
  mutation
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "mini-panel mutation-panel"
  }, /*#__PURE__*/React.createElement("h2", null, "Mutation"), /*#__PURE__*/React.createElement("p", null, "Strategy genes bias random movement. One gene changes after each generation."), /*#__PURE__*/React.createElement("div", {
    className: "gene-row"
  }, policy.map((direction, index) => /*#__PURE__*/React.createElement("span", {
    className: "gene",
    key: `${direction}-${index}`
  }, index + 1, ": ", DIRECTIONS[direction].label))), /*#__PURE__*/React.createElement("strong", {
    className: "mutation-note"
  }, mutation));
}
function HistoryTable({
  history
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "mini-panel history-panel"
  }, /*#__PURE__*/React.createElement("h2", null, "Generations"), history.length === 0 ? /*#__PURE__*/React.createElement("p", null, "No generations yet. Run one to create the first score.") : /*#__PURE__*/React.createElement("table", null, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Gen"), /*#__PURE__*/React.createElement("th", null, "Score"), /*#__PURE__*/React.createElement("th", null, "Result"), /*#__PURE__*/React.createElement("th", null, "Mutation"))), /*#__PURE__*/React.createElement("tbody", null, history.map(entry => /*#__PURE__*/React.createElement("tr", {
    key: entry.id
  }, /*#__PURE__*/React.createElement("td", null, entry.episode), /*#__PURE__*/React.createElement("td", null, entry.score), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: `change ${entry.solved ? "up" : entry.improved}`
  }, entry.solved ? `Solved #${entry.bestChildId}` : entry.improved === "first" ? `Best #${entry.bestChildId}` : entry.improved === "up" ? `Up #${entry.bestChildId}` : entry.improved === "down" ? `Low #${entry.bestChildId}` : `Same #${entry.bestChildId}`)), /*#__PURE__*/React.createElement("td", {
    title: entry.mutation
  }, entry.mutation.replace("Mutation changed ", "")))))));
}
function WalkthroughWizard({
  step,
  onBack,
  onNext,
  onSkip
}) {
  const current = walkthroughSteps[step];
  const isLastStep = step === walkthroughSteps.length - 1;
  return /*#__PURE__*/React.createElement("section", {
    className: "walkthrough",
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "walkthrough-title"
  }, /*#__PURE__*/React.createElement("div", {
    className: "walkthrough-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wizard-pixel",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(Bot, null)), /*#__PURE__*/React.createElement("div", {
    className: "walkthrough-copy"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wizard-kicker"
  }, "Walkthrough ", step + 1, " / ", walkthroughSteps.length), /*#__PURE__*/React.createElement("h2", {
    id: "walkthrough-title"
  }, current.title), /*#__PURE__*/React.createElement("p", null, current.text), /*#__PURE__*/React.createElement("strong", null, current.tip)), /*#__PURE__*/React.createElement("div", {
    className: "wizard-dots",
    "aria-label": "Walkthrough progress"
  }, walkthroughSteps.map((item, index) => /*#__PURE__*/React.createElement("span", {
    className: index === step ? "active" : "",
    key: item.title
  }))), /*#__PURE__*/React.createElement("div", {
    className: "walkthrough-actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onSkip
  }, "Skip"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onBack,
    disabled: step === 0
  }, "Back"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: isLastStep ? onSkip : onNext
  }, isLastStep ? "Start Quest" : "Next"))));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(React.StrictMode, null, /*#__PURE__*/React.createElement(App, null)));