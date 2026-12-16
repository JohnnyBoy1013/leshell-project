// Frozen LeWM planners, from the paper table. Full figures in data/benchmarks.csv.
const planners = [{"method":"LeWM + CEM","latency25":343.7,"success":{"25":[[87.2,4.4],[86.4,5.5],[97.6,1.7],[64.0,4.0],[83.8,1.9]],"50":[[61.2,5.4],[48.0,6.3],[94.0,3.7],[60.8,2.3],[66.0,1.9]],"75":[[36.8,6.4],[24.0,4.9],[88.4,2.6],[64.8,5.4],[53.5,1.8]]}},
  {"method":"iCEM","latency25":340.3,"success":{"25":[[93.6,2.2],[51.6,5.5],[94.0,3.2],[63.6,3.0],[75.7,1.2]],"50":[[63.6,4.6],[27.6,9.7],[97.6,2.2],[57.6,7.5],[61.6,1.7]],"75":[[45.6,5.0],[16.8,6.7],[97.2,2.3],[64.8,7.3],[56.1,2.5]]}},
  {"method":"LePlanner","latency25":30.2,"success":{"25":[[97.2,3.3],[89.2,4.4],[98.8,1.8],[83.6,5.9],[92.2,2.4]],"50":[[94.0,3.2],[39.2,6.9],[94.0,3.2],[65.2,5.0],[73.1,2.0]],"75":[[80.0,3.2],[20.8,2.3],[90.4,3.6],[80.0,4.2],[67.8,2.0]]}},
  {"method":"LeFlow","latency25":22.8,"success":{"25":[[99.2,1.1],[94.0,5.5],[89.2,7.0],[100.0,0.0],[95.6,1.6]],"50":[[98.8,1.8],[58.0,3.2],[98.8,1.1],[80.8,6.4],[84.1,1.8]],"75":[[92.8,2.7],[33.6,9.0],[97.6,0.9],[78.4,2.2],[75.6,2.2]]}},
  {"method":"LeShell","latency25":7.0,"success":{"25":[[99.6,0.9],[94.4,4.6],[100.0,0.0],[99.6,0.9],[98.4,1.1]],"50":[[100.0,0.0],[79.2,3.9],[100.0,0.0],[97.2,1.1],[94.1,0.9]],"75":[[100.0,0.0],[69.6,6.5],[100.0,0.0],[97.6,1.7],[91.8,1.7]]}}];

// Each clip ends on its final paper frame. The following sprite cell holds the goal.
const examples = [
  {
    "id": "tworoom",
    "title": "TwoRoom",
    "seed": 45,
    "caseIndex": 16,
    "episode": 3580,
    "goalOffset": 75,
    "firstSuccess": 48,
    "endStep": 52,
    "paperFrames": [
      0,
      9,
      17,
      26,
      35,
      43,
      52
    ],
    "terminalL2": [
      false,
      true,
      true
    ]
  },
  {
    "id": "pusht",
    "title": "Push-T",
    "seed": 46,
    "caseIndex": 19,
    "episode": 7382,
    "goalOffset": 75,
    "firstSuccess": 59,
    "endStep": 62,
    "paperFrames": [
      0,
      10,
      21,
      31,
      41,
      52,
      62
    ],
    "terminalL2": [
      false,
      false,
      true
    ]
  },
  {
    "id": "reacher",
    "title": "Reacher",
    "seed": 42,
    "caseIndex": 14,
    "episode": 3537,
    "goalOffset": 75,
    "firstSuccess": 44,
    "endStep": 43,
    "paperFrames": [
      0,
      7,
      14,
      22,
      29,
      36,
      43
    ],
    "terminalL2": [
      false,
      true
    ],
    "terminalDistance": [
      18.7209415435791,
      1.1822401285171509
    ]
  },
  {
    "id": "cube",
    "title": "OGBench-Cube",
    "seed": 43,
    "caseIndex": 25,
    "episode": 4909,
    "goalOffset": 75,
    "firstSuccess": 50,
    "endStep": 74,
    "paperFrames": [
      0,
      12,
      25,
      37,
      49,
      62,
      74
    ],
    "terminalL2": [
      false,
      false,
      true
    ],
    "terminalDistance": [
      19.43328285217285,
      14.495894432067871,
      1.8460063934326172
    ]
  }
];
