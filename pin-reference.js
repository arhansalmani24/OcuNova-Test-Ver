// Static, board-aware educational pin references for Circuit Forge.
// These are documentation profiles, not a circuit simulator or safety checker.
const profiles = [
  {
    id: 'uno',
    title: 'Arduino UNO R3 · Pin overview',
    subtitle: 'Quick orientation for the classic 5 V UNO R3 layout.',
    rows: [
      { label: 'Digital I/O', detail: 'D0–D13 · D0/D1 are commonly used for serial communication.' },
      { label: 'PWM pins', detail: 'D3, D5, D6, D9, D10 and D11 provide PWM-style output.' },
      { label: 'Analog inputs', detail: 'A0–A5 · these are analog input pins, not analog-output pins.' },
      { label: 'Power labels', detail: '5V, 3.3V, GND and Vin · check the exact board and power limits.' }
    ],
    notes: [
      'PWM is not a true adjustable DC voltage output.',
      'UNO pin behaviour and limits should be checked against the exact board documentation.'
    ]
  },
  {
    id: 'ultrasonic',
    title: 'HC-SR04 · UNO R3 reference',
    subtitle: 'A common example mapping for a standard HC-SR04 module and a 5 V-tolerant UNO.',
    rows: [
      { label: 'VCC', detail: 'UNO 5V' },
      { label: 'GND', detail: 'UNO GND' },
      { label: 'TRIG', detail: 'UNO D3 (example signal pin)' },
      { label: 'ECHO', detail: 'UNO D2 (example signal pin)' }
    ],
    notes: [
      'This example is for a standard HC-SR04 with a 5 V-tolerant UNO. Module variants and other controllers may differ.',
      'The ECHO signal is commonly near 5 V; verify input tolerance before using a different controller.'
    ]
  },
  {
    id: 'servo',
    title: 'Micro servo · UNO R3 reference',
    subtitle: 'A signal-pin example; power requirements depend on the specific servo.',
    rows: [
      { label: 'Signal', detail: 'UNO D9 (example control pin)' },
      { label: 'Power', detail: 'Use a supply appropriate to the servo specifications.' },
      { label: 'Ground', detail: 'A shared ground reference is commonly required between control and servo supplies.' }
    ],
    notes: [
      'Do not assume the UNO 5V output can supply the servo current. Check the servo and board limits before choosing a supply.',
      'This page does not model current draw, stall behaviour or power quality.'
    ]
  },
  {
    id: 'led',
    title: 'LED · UNO R3 reference',
    subtitle: 'An external LED example using a digital output.',
    rows: [
      { label: 'Anode (+)', detail: 'Example output: UNO D13, with a suitable series current-limiting resistor' },
      { label: 'Cathode (−)', detail: 'GND' }
    ],
    notes: [
      'Many UNO boards already have a built-in LED on D13, so an external LED is not needed for the basic Blink lesson.',
      'The resistor value and LED polarity must be checked for the actual parts; this reference does not calculate current.'
    ]
  },
  {
    id: 'breadboard',
    title: 'Breadboard · continuity basics',
    subtitle: 'Understand common layouts before relying on a visual wire.',
    rows: [
      { label: 'Terminal strips', detail: 'Many boards connect groups of holes across a row; the exact group layout varies.' },
      { label: 'Power rails', detail: 'Rails may be split into separate sections and may not be connected end-to-end.' },
      { label: 'Centre gap', detail: 'On common boards, the centre gap separates the two terminal-strip sides.' }
    ],
    notes: [
      'Check the exact breadboard layout or continuity with appropriate equipment; Circuit Forge does not model internal connections.',
      'The visual canvas cannot determine whether a component lead is physically inserted into the correct row.'
    ]
  }
];

export const PIN_REFERENCE_ITEMS = Object.freeze(profiles.map(profile => Object.freeze({
  ...profile,
  rows: Object.freeze(profile.rows.map(row => Object.freeze({ ...row }))),
  notes: Object.freeze([...profile.notes])
})));

export function getPinReference(id) {
  return PIN_REFERENCE_ITEMS.find(profile => profile.id === String(id)) || null;
}
