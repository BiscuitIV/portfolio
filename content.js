// Recent updates: the feed the home panel shows when idle, newest first (see CLAUDE.md).
// Project content: one entry per index row and project page, in drawing order.
// Both values are strict JSON after their "=" so editor.html can read and rewrite them:
// no comments, trailing commas or expressions below this line.
const updates = [
    {
        "date": "2026-11-27",
        "title": "Electronic speed controller V1 Layout Finished",
        "text": "<strong>The LWS X ESC V1 layout is finished.</strong>",
        "image": {
            "src": "lws-x/Screenshot%202026-12-02%20104330.png",
            "alt": "LWS X ESC V1 layout design finished in KiCad"
        },
        "link": "plane"
    },
    {
        "date": "2026-11-17",
        "title": "Electronic speed controller V1 is in the layout design process",
        "text": "<strong>The LWS X electronic speed controller is in the design stage.</strong>",
        "image": {
            "src": "web/Screenshot%202026-11-22%20194214.png",
            "width": 3508,
            "height": 2481,
            "alt": "LWS X ESC V1 initial layout design process in KiCad"
        },
        "link": "plane"
    }
];
const projects = {
    "plane": {
        "title": "Sub-250 g Endurance Plane",
        "subtitle": "LWS X, the tenth generation of my Light-Weight System",
        "outcome": "<strong>18% lighter</strong> airframe, and a wing airfoil with <strong>2.2×</strong> the lift-to-drag ratio, picked from 1,052 I simulated",
        "thumb": "lws-x/front-pathlines.png",
        "tags": [],
        "date": "2024–2026",
        "problem": "Fit a wing about one meter across, a battery and a 40 g payload under 250 g, and cruise at 7 m/s for 30 minutes",
        "role": "Personal project · design, build, flight test",
        "tools": "Onshape · KiCad · XFoil · OpenFOAM · 3D printing",
        "results": [
            [
                "−18%",
                "Lighter airframe",
                "263 g (Gen 1) → 216 g (Gen 9)"
            ],
            [
                "2.2×",
                "Higher wing lift-to-drag",
                "19.8 → 43.7, E205 → I.S.A. 960 airfoil"
            ],
            [
                "7.45 m/s",
                "Level-flight speed",
                "Gen X, down from 10.1 m/s (target 7)"
            ],
            [
                "1,052",
                "Airfoils simulated and ranked",
                "Batch XFoil 6.99 run at Re 60,000"
            ],
            [
                "15 A",
                "Custom motor controller",
                "Sensorless ESC, STM32G0, KiCad"
            ]
        ],
        "video": "",
        "image": {
            "src": "lws-x/Velocity Picture 3.png",
            "alt": "Velocity magnitude contour of the Generation X airframe",
            "caption": "CFD velocity magnitude around the Generation X airframe in level flight, OpenFOAM via PIFOAMUI"
        },
        "specs": {
            "title": "Generation X",
            "groups": [
                {
                    "group": "Airframe",
                    "rows": [
                        [
                            "Target mass",
                            "210 g (limit 250 g)"
                        ],
                        [
                            "Wingspan",
                            "972 mm (2 × 486 mm)"
                        ],
                        [
                            "Chord",
                            "110 mm"
                        ],
                        [
                            "Incidence",
                            "4.5°"
                        ],
                        [
                            "Materials",
                            "PLA, balsa"
                        ]
                    ]
                },
                {
                    "group": "Aerodynamics",
                    "rows": [
                        [
                            "Airfoil",
                            "I.S.A. 960"
                        ],
                        [
                            "Section Cl @ 4.5°",
                            "0.977"
                        ],
                        [
                            "Section Cd @ 4.5°",
                            "0.0223"
                        ],
                        [
                            "Section Cl/Cd",
                            "≈ 43.7"
                        ],
                        [
                            "Re @ 7.45 m/s",
                            "≈ 56,100"
                        ],
                        [
                            "Design Re",
                            "60,000"
                        ]
                    ]
                },
                {
                    "group": "Propulsion",
                    "rows": [
                        [
                            "Motor",
                            "2003.5"
                        ],
                        [
                            "Propeller",
                            "7×4.5 bi-blade"
                        ],
                        [
                            "ESC",
                            "2S, 15 A"
                        ]
                    ]
                },
                {
                    "group": "Power",
                    "rows": [
                        [
                            "Battery",
                            "Custom 2S 1200 mAh"
                        ],
                        [
                            "Voltage",
                            "7.4 V nominal"
                        ],
                        [
                            "Energy",
                            "8.9 Wh"
                        ],
                        [
                            "Mass",
                            "56 g"
                        ]
                    ]
                },
                {
                    "group": "Mission",
                    "rows": [
                        [
                            "Cruise target",
                            "7 m/s"
                        ],
                        [
                            "Level flight",
                            "7.45 m/s (current)"
                        ],
                        [
                            "Payload",
                            "≥ 40 g, ≥ 5 W"
                        ],
                        [
                            "Endurance",
                            "≥ 30 min @ 15 °C"
                        ],
                        [
                            "Altitude",
                            "0–150 m"
                        ]
                    ]
                }
            ]
        },
        "text": [
            {
                "media": [
                    {
                        "src": "lws-x/LWS%20X%20Drawing.png",
                        "width": 3508,
                        "height": 2480,
                        "alt": ""
                    }
                ],
                "caption": "A drawing of the current design"
            },
            "<strong>LWS X</strong> is an ELRS-controlled plane with a wingspan of about one meter that weighs under 250 grams, battery and payload included. It is the current generation of the Light-Weight System (LWS), which I have designed, built and flown since 2024.",
            "Nine generations took the plane from a 263 g tube glider that flew for three seconds to the 216 g Predecessor. For Generation X, I simulated 1,052 airfoils in XFoil to choose the wing section, ran OpenFOAM CFD to streamline the body, and designed my own electronics, as well as optimizing manufactured components for weight and strength.",
            {
                "heading": "Build Requirements"
            },
            "Generation X must meet the first four requirements.",
            {
                "list": [
                    "<strong>Mass</strong> under 250 g including battery and payload, 210 g target",
                    "<strong>Payload</strong> at least 40 g of electronics (camera, video transmitter, flight controller, GPS) in a protected bay, powered with at least 5 W",
                    "<strong>Endurance</strong> 30 minutes at 15°C with full payload",
                    "<strong>Flight</strong> steady cruise at about 7 m/s, launched by hand by one person",
                    "<strong>Field use</strong> battery swaps without tools in under a minute, fits in a backpack, ready to fly within five minutes, operates from 0 to 150 meters",
                    "<strong>Cost</strong> under $250 for airframe and propulsion, excluding electronics"
                ]
            },
            "Regulatory and safety requirements are also being put into consideration: FPV frequency selection, lighting for night flying, and privacy and local laws.",
            {
                "heading": "Airfoil Selection"
            },
            "<strong>Design Re: 60,000.</strong> Early simulations tested close to 8 m/s for level flight, about Re 60,000 on the 110 mm chord, so the airfoils were ranked there. Flight simulations now put Generation X at 7.45 m/s, closer to the 7 m/s cruise target: Re about 56,100 at sea level in the standard atmosphere, so the design Re is slightly conservative.",
            {
                "figure": "reynolds"
            },
            "<strong>Choice: I.S.A. 960.</strong> Its best lift-to-drag ratio is 43.7, at 4.75°. That ranks it fourth of the 930 airfoils that converged in the cruise window and meet the 8 mm thickness minimum, within 3% of the top result of 45.0.",
            "Other airfoils ranked higher, although thickness was a priority for manufacturability. The I.S.A. 960 is 10.4 mm thick with 5.7% camber, and in particular maintains a high lift-to-drag ratio through a wide range of angles of attack.",
            {
                "figure": "sweep"
            },
            {
                "fold": "How the 1,052 airfoils were simulated and ranked",
                "text": [
                    "<strong>Sweep.</strong> 1,052 airfoils were run through XFoil 6.99, the panel-method solver airfoiltools.com also uses, with these settings:",
                    {
                        "list": [
                            "<strong>Sources</strong> coordinates from airfoiltools, the UIUC Airfoil Coordinates Database or the AeroSandbox database",
                            "<strong>Geometry</strong> every file converted to Selig format, and 103 blunt trailing edges closed",
                            "<strong>Solver</strong> Re 60,000, Ncrit 9, 160 panels",
                            "<strong>Sweep</strong> α −5° to 15° in 0.25° steps, 77,438 converged points",
                            "<strong>Output</strong> polars and cruise-window metrics, ranked in an interactive tool to sort, filter and compare polars"
                        ]
                    },
                    "<strong>Metric and filters.</strong> They were ranked by best lift-to-drag ratio (Cl/Cd) between 0° and 5°, the angles the wing sees in cruise with its 4.5° incidence. Candidates had to fall within a range of cambers and be more than 8 mm thick at the 110 mm chord, so the wing can be built from balsa and PLA with room for a spar. 1,050 converged in the cruise window, and 930 of those meet the thickness minimum.",
                    "The selection followed five steps, from operating conditions to a buildable airfoil:",
                    {
                        "list": [
                            "<strong>Reynolds number</strong> about 60,000, from early flight tests near 8 m/s on the 110 mm chord between 0 and 150 meters",
                            "<strong>Goal metric</strong> best Cl/Cd between 0° and 5°, the cruise window",
                            "<strong>Camber and thickness</strong> a range of cambers and a maximum thickness above 8 mm, which 930 of the converged airfoils meet",
                            "<strong>Polars at optimal angle</strong> Cl, Cl/Cd and the drag polar at each airfoil's best angle, with 1,050 ranked",
                            "<strong>Fabrication and metrics</strong> the I.S.A. 960: 10.4 mm thick, 5.7% camber, Cl/Cd 43.7 from 4.5° (the incidence) to 4.75° (its best)"
                        ]
                    }
                ]
            },
            "<strong>Versus the E205</strong> used up to Generation Nine, the E205 at its best point in the cruise window and the I.S.A. 960 at the 4.5° incidence, both at Re 60,000:",
            {
                "list": [
                    "<strong>Drag</strong> Cd 0.0329 → 0.0223, about 32% lower",
                    "<strong>Lift</strong> Cl 0.651 → 0.977, about 50% higher",
                    "<strong>Lift-to-drag</strong> Cl/Cd 19.8 → 43.7, about 2.2 times higher"
                ]
            },
            {
                "figure": "airfoils"
            },
            {
                "figure": "polars"
            },
            {
                "heading": "OpenFOAM CFD Simulation"
            },
            "PIFOAMUI is a browser interface I built with Claude Code for OpenFOAM 13, the open-source CFD toolkit. With it I no longer write OpenFOAM case files by hand, so I can test an aerodynamic change between builds.",
            "I used PIFOAMUI to run CFD on Generations Nine and X to analyze and refine the modern aero design.",
            {
                "media": [
                    {
                        "src": "lws-x/front-pathlines.png",
                        "width": 1600,
                        "height": 772,
                        "alt": "Front view of the Generation X wing as a black bar, with pathlines colored by velocity from 7 to 10 m/s: air speeds up over the top of the wing and slows below it"
                    }
                ],
                "caption": "Pathlines around the Generation X wing from the front, colored by velocity magnitude: air speeds up over the wing and slows beneath it"
            },
            "PIFOAMUI is open source on GitHub under GPL-3.0: <a class=\"link\" href=\"https://github.com/BiscuitIV/PIFOAMUI\" target=\"_blank\" rel=\"noopener\">github.com/BiscuitIV/PIFOAMUI</a>",
            {
                "heading": "Custom PCB Boards"
            },
            "The ESC was designed in KiCad to drive the 2003.5 motor on 2S at up to 15 A.",
            "As the motor spins, each phase generates a voltage (back-EMF), and the ESC compares it with a virtual neutral point to decide when to switch phases.",
            {
                "media": [
                    {
                        "src": "lws-x/web/esc-v1-schematic.png",
                        "width": 3508,
                        "height": 2480,
                        "alt": "LWS X ESC V1 schematic: BEMF sensing, current sense, gate driver, LDO, MCU, power input, voltage sense, three half-bridges, connections and test points"
                    }
                ],
                "caption": "ESC V1 schematic in KiCad: sensing, gate driver, MCU and three half-bridges on one board · <a class=\"link\" href=\"lws-x/ESC%20V1.pdf\" target=\"_blank\" rel=\"noopener\">PDF</a>"
            },
            "The flight controller uses an STM32F405, paired with an ICM-42688-P IMU, a BMP280 barometer, an MMC5983MA magnetometer, and a SAM-M10Q GPS. Three buck converters supply 3.3 V, 5 V and the servo rail from the battery, with isolated LDOs for the IMU and GPS.",
            {
                "media": [
                    {
                        "src": "lws-x/web/fc-v1-schematic.png",
                        "width": 3508,
                        "height": 2481,
                        "alt": "LWS X FC V1 schematic: STM32F405 MCU, IMU, barometer, magnetometer, GPS, microSD, three buck converters, 3.3 V LDOs, USB-C, ELRS pads, servo and ESC ports, power LEDs and test pads"
                    }
                ],
                "caption": "FC V1 schematic in KiCad: MCU, sensors, GPS, logging and power on one board · <a class=\"link\" href=\"lws-x/FC%20V1.pdf\" target=\"_blank\" rel=\"noopener\">PDF</a>"
            },
            {
                "heading": "Ten Generations of Airframe"
            },
            "<strong>Airframe.</strong> Generation X splits the airframe into a front body and a rear body, joined by frame plates, to separate the tail from the main body region. It is built from PLA and balsa, and I'm considering carbon fiber.",
            {
                "media": [
                    {
                        "src": "lws-x/lws-x-cad.png",
                        "width": 1413,
                        "height": 544,
                        "alt": "CAD wireframe of LWS X: long straight wing with winglets, a split fuselage and a tail boom carrying the tail surfaces"
                    }
                ],
                "caption": "LWS X in CAD: one-metre wing and split airframe"
            },
            "<strong>Wing.</strong> The chord is 110 mm at 4.5° incidence, up from 100 mm at 0° in the first generation. Each half of the wing is 486 mm wide.",
            "<strong>Propulsion.</strong> A 2003.5 motor on a 2S 15 A ESC drives a 7-inch 7x4.5 bi-blade propeller, up from the 6-inch propeller of the first three generations.",
            "<strong>Power.</strong> The custom 2S 1200 mAh battery weighs 56 g and stores about 8.9 Wh. Compared with the earlier 2S 720 mAh pack, it holds roughly 67% more energy and weighs 53% more. Custom PCBs replace off-the-shelf boards to save weight.",
            {
                "media": [
                    {
                        "src": "lws-x/Airfoil.png",
                        "width": 1447,
                        "height": 675,
                        "alt": "CAD render of a wing rib with lightening cutouts"
                    }
                ],
                "caption": "Wing rib in CAD, with lightening cutouts to save weight"
            },
            "<strong>Nine generations, from 263 g to 216 g.</strong> I had never flown an RC plane when the project began, so the early generations taught me to fly as much as they tested the aircraft, and every revision got crash-tested. As a result, rigidity and quality of fabrication have become larger priorities in design considerations.",
            {
                "figure": "timeline"
            },
            "<strong>Gen 1 · Tube glider.</strong> At 263 g, the first prototype was already over the target. It used carbon fiber tubes for the wing and fuselage, so I could move components along them to balance it. I built it in under a month, and it crashed three times on a rough asphalt runway: the tube fuselage was too flexible (resulting in a torsional deformity) to fly well.",
            {
                "media": [
                    {
                        "src": "lws-x/IMG20240903231440.jpg",
                        "width": 755,
                        "height": 1007,
                        "alt": "First-generation tube glider assembled on the floor, with 3D-printed ribs on carbon tubes, motor and landing gear"
                    },
                    {
                        "src": "lws-x/web/gen1-v1-overview.mp4",
                        "width": 720,
                        "height": 1280,
                        "alt": "Walk-around of the first-generation glider: motor, landing gear, ribs, servos and tail"
                    },
                    {
                        "src": "lws-x/web/gen1-v1-test.mp4",
                        "width": 720,
                        "height": 1280,
                        "alt": "Overhead ground test of the first-generation glider with its covered wing"
                    }
                ],
                "caption": "Generation 1, the 263 g tube glider: assembled airframe, walk-around and ground test"
            },
            "<strong>Gens 4–8 · Two-piece frame.</strong> Generations Four to Eight used a two-piece frame, one piece per side with the components inside, which I tried in cardboard, balsa and carbon fiber.",
            "Over those revisions a flap linkage replaced the string-and-pulley servo system and the wing mount became adjustable. A 2207 motor and 5 g servos replaced the originals, and I stripped down the ESC and receiver.",
            {
                "media": [
                    {
                        "src": "lws-x/IMG20250119132358.jpg",
                        "width": 755,
                        "height": 1007,
                        "alt": "Blue 3D-printed tail surface with an integrated servo mount, held in hand"
                    }
                ],
                "caption": "3D-printed tail surface with integrated servo mount, two-piece frame era, January 2025"
            },
            "<strong>Gen 9 · The Predecessor.</strong> At 216 g, it brought the plane under 250 g. Its balsa frame gave a balance of stiffness and weight.",
            {
                "media": [
                    {
                        "src": "lws-x/IMG20260624213924.jpg",
                        "width": 713,
                        "height": 951,
                        "alt": "The Predecessor mid-build on a table: red-covered wing, balsa frame, printed tail parts and transmitter"
                    },
                    {
                        "src": "lws-x/IMG20260806213745.jpg",
                        "width": 713,
                        "height": 951,
                        "alt": "The Predecessor held in one hand, ready for a hand launch"
                    }
                ],
                "caption": "The Predecessor: wing and balsa frame mid-build, and ready for hand launch"
            },
            {
                "media": [
                    {
                        "src": "lws-x/web/gen9-flight.mp4",
                        "width": 1280,
                        "height": 720,
                        "alt": "Flight test of the Predecessor over a park field at dusk"
                    }
                ],
                "caption": "The Predecessor in flight"
            },
            {
                "media": [
                    {
                        "src": "lws-x/parts.jpg",
                        "width": 1600,
                        "height": 1067,
                        "alt": "Flat lay of 3D-printed parts from successive LWS generations, including frame plates, mounts and wheels"
                    }
                ],
                "caption": "3D-printed parts from successive LWS generations"
            },
            {
                "heading": "Next Up"
            },
            {
                "list": [
                    "<strong>Cruise at 7 m/s</strong> further aerodynamic revision to bring level flight from 7.45 m/s down to the target",
                    "<strong>ESC and flight controller</strong> PCBs in design for more features and lower weight",
                    "<strong>Lighter structure</strong> carbon fiber under consideration for the airframe",
                    "<strong>Payload and endurance</strong> fly the 40 g payload of camera, video transmitter, flight controller and GPS, and test the 30-minute endurance target"
                ]
            }
        ]
    },
    "printer": {
        "title": "DIY 3D Printer",
        "subtitle": "A cartesian printer with an aluminum frame I milled by hand",
        "outcome": "Designed in Onshape and <strong>assembled in four months</strong>, with a custom accelerometer board that helps it print fast without ringing",
        "thumb": "across-the-years/printer-complete.jpg",
        "image": {
            "src": "across-the-years/printer-complete.jpg",
            "alt": "3D printer assembled with green printed corner brackets and feet, Raspberry Pi and control board",
            "caption": "The printer assembled with its green printed brackets and feet, March 2026; the build is paused while I am at college"
        },
        "tags": [
            "CAD",
            "Electronics",
            "Fabrication"
        ],
        "date": "2025–Now",
        "problem": "Design and build a cartesian 3D printer, and tune it to print fast without ringing",
        "role": "Personal project · design, sourcing, build",
        "tools": "Onshape · KiCad · Raspberry Pi",
        "results": [
            [
                "180 × 180 × 220",
                "Build volume, mm",
                "X × Y × Z"
            ],
            [
                "4 months",
                "Parts to assembled machine",
                "November 2025 → March 2026"
            ],
            [
                "1",
                "Custom accelerometer board",
                "Vibration Tracker V1.0, KiCad"
            ]
        ],
        "specs": {
            "title": "Hardware",
            "groups": [
                {
                    "group": "Frame",
                    "rows": [
                        [
                            "Extrusion",
                            "2020 aluminum"
                        ],
                        [
                            "Build volume",
                            "180 × 180 × 220 mm"
                        ],
                        [
                            "Build plate",
                            "Aluminum"
                        ]
                    ]
                },
                {
                    "group": "Motion",
                    "rows": [
                        [
                            "Gantry",
                            "Linear rails"
                        ],
                        [
                            "Vertical",
                            "Smooth rods, twin 8 mm lead screws"
                        ],
                        [
                            "Build plate",
                            "Smooth rods"
                        ],
                        [
                            "Belt",
                            "10 mm wide"
                        ]
                    ]
                },
                {
                    "group": "Motors",
                    "rows": [
                        [
                            "Gantry and build plate",
                            "2 × NEMA 17, 48 mm"
                        ],
                        [
                            "Vertical",
                            "2 × NEMA 17, 42 mm"
                        ]
                    ]
                },
                {
                    "group": "Toolhead",
                    "rows": [
                        [
                            "Extruder",
                            "HGX-LITE"
                        ],
                        [
                            "Hotend cooling",
                            "3010 axial fan"
                        ],
                        [
                            "Print cooling",
                            "2 × 4010 radial fans"
                        ]
                    ]
                }
            ]
        },
        "text": [
            "<strong>This 3D printer</strong> is a cartesian machine of my own design, modeled in Onshape. I sourced the parts in November 2025 and had it assembled with its printed parts by March 2026. The build paused when I started college and is still in progress.",
            {
                "heading": "An aluminum frame I milled by hand, with twin lead screws and a belt-driven gantry"
            },
            "The frame is 2020 aluminum extrusion that I milled by hand on a manual mill. Twin 8 mm lead screws lift the gantry on smooth rods, and the gantry itself runs on linear rails with a 10 mm belt. The aluminum build plate also moves on smooth rods, over a 180 × 180 × 220 mm build volume.",
            "Four NEMA 17 motors drive it: two 42 mm motors for the vertical axis, and two 48 mm motors for the gantry and build plate. The toolhead uses an HGX-LITE extruder; a 3010 axial fan cools the hotend and two 4010 radial fans cool the print. Printed brackets and feet tie the frame together, and a Raspberry Pi sits beside the main control board.",
            {
                "media": [
                    {
                        "src": "across-the-years/printer-cad.png",
                        "width": 883,
                        "height": 837,
                        "alt": "CAD line render of the 3D printer: aluminum extrusion frame, gantry, toolhead and lead screws"
                    }
                ],
                "caption": "CAD line render of the printer's aluminum extrusion frame, gantry and lead screws"
            },
            {
                "media": [
                    {
                        "src": "across-the-years/printer-parts.jpg",
                        "width": 713,
                        "height": 951,
                        "alt": "3D printer parts laid out on a desk: black extrusions, steel rods, lead screws, four stepper motors, pulleys and hardware"
                    },
                    {
                        "src": "across-the-years/printer-first-assembly.jpg",
                        "width": 713,
                        "height": 951,
                        "alt": "First assembly of the 3D printer frame with gantry, toolhead and control boards wired on a desk"
                    }
                ],
                "caption": "From parts to first assembly: the November 2025 parts, and the frame wired up in December"
            },
            {
                "heading": "Vibration Tracker V1.0, an accelerometer board I designed to reduce ringing"
            },
            "To tune the printer's input shaping, I designed an accelerometer board in KiCad. Input shaping measures the frame's resonant frequencies and filters them out of the motion, so the printer can run faster without ringing in the prints.",
            "The board carries an SPI accelerometer and a 1.8 V regulator, and connects through six pads: 3.3 V, ground and the four SPI lines.",
            {
                "media": [
                    {
                        "src": "across-the-years/vibration-tracker-3d.jpg",
                        "width": 713,
                        "height": 951,
                        "alt": "3D view of the green Vibration Tracker V1.0 board with two mounting holes and logo"
                    },
                    {
                        "src": "across-the-years/vibration-tracker-layout.jpg",
                        "width": 1343,
                        "height": 1007,
                        "alt": "KiCad layout of the Vibration Tracker: accelerometer U1, regulator U2 and GND, CS, SCLK, MOSI, MISO and 3V3 pads"
                    }
                ],
                "caption": "Vibration Tracker V1.0, the 3D printer's accelerometer board for input-shaping resonance tuning: an SPI accelerometer and 1.8 V regulator, December 2025"
            }
        ]
    },
    "drones": {
        "title": "Competition and FPV Drones",
        "subtitle": "A tennis-ball payload for my club's S500, the FPV quads I learned on, and the first frame I designed",
        "outcome": "Our S500, carrying the tennis-ball mechanism I designed, placed <strong>3rd of 12</strong> at the 2023 STEM-ED Aero Robotics Competition. I also built two FPV quads from parts and designed my own <strong>56 g</strong> carbon fiber frame",
        "thumb": "web/aviation-club-bench.jpg",
        "image": {
            "src": "web/aviation-club-bench.jpg",
            "alt": "S500 quadcopter on a workshop bench beside a Flysky transmitter, with the payload servo wired to the rear arm",
            "caption": "The S500 on the bench, with the payload servo wired to the rear arm"
        },
        "tags": [
            "Aero",
            "CAD",
            "Electronics",
            "Fabrication"
        ],
        "date": "2023–2024",
        "problem": "Pick up and release multiple tennis balls at a time from an S500 quadcopter for competition; build, fly and debug FPV quads across three sizes; and design a lighter carbon fiber frame for one of them",
        "role": "Head of Mechanical, d.Aviation · personal FPV builds and frame design",
        "tools": "Onshape · Betaflight",
        "results": [
            [
                "3rd of 12",
                "Aero Robotics placing",
                "2023 STEM-ED competition, d.Aviation"
            ],
            [
                "2",
                "FPV quads built by hand from parts",
                "3.5-inch and 5-inch, set up and tuned in Betaflight"
            ],
            [
                "56 g",
                "Carbon fiber frame of my own design",
                "Four versions, V1 → V4"
            ]
        ],
        "text": [
            "<strong>These drones</strong> are my high school club's competition entry, a tennis-ball payload carried on an S500 quadcopter, the three FPV quads that were my first builds, and the carbon fiber frame I designed for one of them.",
            {
                "heading": "Aviation Club"
            },
            "As Head of Mechanical at d.Aviation, I designed a mechanism, moved by a servo, that picks up and releases multiple tennis balls at a time. We placed 3rd of 12 teams at the 2023 STEM-ED Aero Robotics Competition.",
            {
                "media": [
                    {
                        "src": "web/Aviation%20Club%20Me%20Shot.jpeg",
                        "width": 1500,
                        "height": 2000,
                        "alt": "Holding the S500 with the payload mechanism fitted underneath, on a sunny competition field"
                    }
                ],
                "caption": "Carrying the S500 onto the field at the 2023 STEM-ED Aero Robotics Competition, payload fitted underneath"
            },
            {
                "media": [
                    {
                        "src": "Miscellaneous/Screenshot%202026-11-21%20213215.png",
                        "width": 1209,
                        "height": 633,
                        "alt": "CAD line render of the tennis-ball payload mechanism: a tray with perforated side walls, slots and curved stops"
                    }
                ],
                "caption": "The tennis-ball payload mechanism in CAD: a tray with perforated walls and curved stops"
            },
            {
                "media": [
                    {
                        "src": "across-the-years/web/drone-s500-hover.mp4",
                        "width": 1280,
                        "height": 576,
                        "alt": "The d.Aviation S500 quadcopter climbing and descending over a field with a load hanging on a line"
                    }
                ],
                "caption": "The d.Aviation S500 climbing and descending over a field, with a load slung on a line below"
            },
            {
                "heading": "FPV Drones"
            },
            "FPV quads, flown through a live camera feed, were my first builds. I fly a tiny whoop, a 3.5-inch and a 5-inch.",
            "For the 3.5-inch and the 5-inch I ordered every part and assembled each quad by hand. I then configured the firmware in Betaflight and tuned the PID loops myself, and I still use Betaflight to debug them.",
            {
                "media": [
                    {
                        "src": "across-the-years/drone-quad.jpg",
                        "width": 1427,
                        "height": 951,
                        "alt": "3.5-inch carbon-frame FPV quadcopter with a strapped battery on a wooden floor"
                    }
                ],
                "caption": "The 3.5-inch quad: a carbon frame with the battery strapped on top"
            },
            {
                "media": [
                    {
                        "src": "across-the-years/web/drone-micro-2023.mp4",
                        "width": 800,
                        "height": 360,
                        "alt": "Tiny whoop, a micro ducted quadcopter, lifting off a hallway floor"
                    }
                ],
                "caption": "The tiny whoop lifting off a hallway floor, March 2023"
            },
            {
                "media": [
                    {
                        "src": "web/WhatsApp%20Image%202026-10-30%20at%2011.57.25%20AM.jpeg",
                        "width": 1200,
                        "height": 1600,
                        "alt": "5-inch FPV Drone"
                    }
                ],
                "caption": "5-inch FPV Drone"
            },
            {
                "media": [
                    {
                        "src": "across-the-years/web/drone-quad-2023-12.mp4",
                        "width": 720,
                        "height": 1280,
                        "alt": "FPV quadcopter flight clip filmed in portrait, December 2023"
                    }
                ],
                "caption": "An FPV quad flight, December 2023"
            },
            {
                "heading": "FPV Drone Frame"
            },
            "I modeled the frame in Onshape, built it and flew it. It replaced the old frame on my 3-inch FPV quad.",
            "I designed it to be light and strong. Stacked plates on standoffs hold the electronics, and cutouts in the plates and arms remove material the frame doesn't need for strength. Over four versions, V1 to V4, I refined the weight and the overall structure.",
            {
                "media": [
                    {
                        "src": "across-the-years/drone-frame-render-v4.jpg",
                        "width": 3840,
                        "height": 2160,
                        "alt": "Rendered blue quadcopter frame with stacked plates on dark standoffs and triangular cutouts"
                    }
                ],
                "caption": "Frame Render V4: stacked plates on standoffs, with lightening cutouts in the plates and arms"
            },
            {
                "media": [
                    {
                        "src": "across-the-years/drone-frame-cad.png",
                        "width": 1305,
                        "height": 756,
                        "alt": "CAD line render of a quadcopter frame with stacked plates and four arms"
                    }
                ],
                "caption": "The frame in CAD: four arms under a two-plate stack"
            },
            {
                "media": [
                    {
                        "src": "across-the-years/web/drone-frame-turntable.mp4",
                        "width": 1280,
                        "height": 720,
                        "alt": "Exploded-assembly animation of the blue quadcopter frame"
                    }
                ],
                "caption": "Exploded-assembly animation of the drone frame: plates, standoffs and fasteners"
            }
        ]
    },
    "radio-dock": {
        "hidden": true,
        "title": "Radio Dock",
        "subtitle": "Paid commission to hold six Motorola T600 radios",
        "outcome": "A <strong>six-radio</strong> dock for a paying client, modeled around the radio's body from the manufacturer's photo and printed as two halves",
        "thumb": "across-the-years/radio-dock-printed.jpg",
        "image": {
            "src": "across-the-years/radio-dock-cad.png",
            "alt": "CAD line render of a radio dock for six radios, split into two halves of three pockets each",
            "caption": "CAD line render of the dock for six radios, split into two halves of three pockets each"
        },
        "tags": [
            "CAD",
            "Fabrication"
        ],
        "date": "2026",
        "problem": "Hold six Motorola T600 radios upright in one dock",
        "role": "Paid commission · design and print",
        "tools": "Onshape · 3D printing",
        "results": [
            [
                "6",
                "Radios held upright",
                "Motorola T600"
            ],
            [
                "2 × 3",
                "Pockets, printed as two halves",
                "Three radios per half"
            ]
        ],
        "text": [
            "<strong>The radio dock</strong> was a paid commission: a client asked me to design and print a dock that holds six Motorola T600 radios upright.",
            "Each pocket is modeled around the radio's body, using the manufacturer's photo as the reference for its shape. The dock is split into two halves that hold three radios each.",
            {
                "media": [
                    {
                        "src": "across-the-years/radio-dock-printed.jpg",
                        "width": 713,
                        "height": 951,
                        "alt": "Blue printed dock for six radios on a wooden table holding a green Motorola radio"
                    },
                    {
                        "src": "across-the-years/motorola-t600.webp",
                        "width": 723,
                        "height": 1280,
                        "alt": "Manufacturer product photo of the green Motorola T600 radio, side view"
                    }
                ],
                "caption": "The printed radio dock in use, April 2026, beside the manufacturer's photo of the Motorola T600 it was designed around"
            }
        ]
    },
    "misc": {
        "title": "Other Projects",
        "subtitle": "Projects that aren't in the spotlight, or remain unfinished",
        "outcome": "<strong>Nine</strong> smaller builds, from a fume extractor and a reusable filament spool to a six-radio dock",
        "thumb": "Miscellaneous/Screenshot%202026-11-21%20212207.png",
        "tags": [
            "CAD"
        ],
        "date": "Various",
        "text": [
            "<strong>Not every part is a project.</strong> Most of these projects, although unfinished have incrementally taught me engineering principles.",
            {
                "heading": "Fume extractor"
            },
            {
                "media": [
                    {
                        "src": "Miscellaneous/Screenshot%202026-11-21%20212207.png",
                        "width": 859,
                        "height": 721,
                        "alt": "CAD line render of the fume extractor: a fan behind a hexagonal grille, with a side cover held by four screws"
                    }
                ],
                "caption": "The fume extractor, designed to be battery powered"
            },
            {
                "heading": "Beeper"
            },
            {
                "media": [
                    {
                        "src": "Miscellaneous/Screenshot%202026-11-21%20192541.png",
                        "width": 1008,
                        "height": 781,
                        "alt": "CAD line render of the beeper: a rounded housing with a USB-C port on the front and a mechanical key switch on top"
                    }
                ],
                "caption": "A simple electronics project, designed to beep"
            },
            {
                "heading": "Wallet"
            },
            {
                "media": [
                    {
                        "src": "Miscellaneous/Screenshot%202026-11-21%20193316.png",
                        "width": 1062,
                        "height": 652,
                        "alt": "CAD line render of the wallet: a flat plate with four counterbored screw holes and a curved cutout in one side"
                    }
                ],
                "caption": "A thin, cheap, 3D printed wallet"
            },
            {
                "heading": "Radio dock"
            },
            {
                "media": [
                    {
                        "src": "Miscellaneous/Screenshot%202026-11-21%20212002.png",
                        "width": 1203,
                        "height": 670,
                        "alt": "CAD line render of the radio dock: six radio pockets split into two halves of three"
                    }
                ],
                "caption": "The radio dock for six T600 radios, printed as two halves of three pockets"
            },
            {
                "heading": "Filament-optimized reusable spool"
            },
            {
                "media": [
                    {
                        "src": "Miscellaneous/Screenshot%202026-11-21%20192822.png",
                        "width": 898,
                        "height": 747,
                        "alt": "CAD line render of the reusable spool hub: six arms around a keyed bore"
                    }
                ],
                "caption": "A filament-optimized reusable spool"
            },
            {
                "heading": "Ejection pot"
            },
            {
                "media": [
                    {
                        "src": "Miscellaneous/Screenshot%202026-11-21%20193140.png",
                        "width": 993,
                        "height": 754,
                        "alt": "CAD line render of the ejection pot: a tapered cylinder with a stepped bore"
                    }
                ],
                "caption": "A 3D printed pot with a button at the bottom for plant ejection"
            },
            {
                "heading": "Rotating screwdriver"
            },
            {
                "media": [
                    {
                        "src": "Miscellaneous/Screenshot%202026-11-21%20212731.png",
                        "width": 1006,
                        "height": 621,
                        "alt": "CAD line render of the rotating screwdriver: a cylindrical body with a socket-head bolt in one end and an arm along its side"
                    }
                ],
                "caption": "A rotating screwdriver, a cylindrical body which can be rotated for higher torque applications"
            },
            {
                "heading": "Soil sensor"
            },
            {
                "media": [
                    {
                        "src": "Miscellaneous/Screenshot%202026-11-21%20212925.png",
                        "width": 736,
                        "height": 655,
                        "alt": "CAD line render of the soil sensor: a rounded head on a slotted two-prong probe"
                    }
                ],
                "caption": "A soil sensor meant to communicate via wifi, showing moisture, humidity, temperature, and lumens of UV &amp; light"
            },
            {
                "heading": "Trainer butterfly knife"
            },
            {
                "media": [
                    {
                        "src": "Miscellaneous/Screenshot%202026-11-21%20192957.png",
                        "width": 1195,
                        "height": 646,
                        "alt": "CAD line render of the trainer butterfly knife with its two drilled handles open beside the blade"
                    }
                ],
                "caption": "A 3D printed butteryfly knife trainer"
            }
        ]
    },
    "battery": {
        "title": "How Lithium-Ion Batteries Work",
        "subtitle": "A research write-up on the chemistry, care and safety of Li-ion cells",
        "outcome": "A lithium-ion explainer built around <strong>two interactive 3D models</strong>: a cut-away 18650 cell and the ion shuttle inside it",
        "tags": [
            "Research",
            "Electrochemistry"
        ],
        "date": "2026",
        "problem": "Explain how a lithium-ion cell stores and releases energy, why it wears out, and how to treat one safely",
        "role": "Personal research · writing and 3D figures",
        "tools": "Literature review · Three.js",
        "results": [
            [
                "$9,000 → <$100",
                "Cost per kWh",
                "1991 to today"
            ],
            [
                "5×",
                "Energy density",
                "Since 1991"
            ],
            [
                "≈ 5%",
                "Of Li-ion batteries recycled",
                "Most end up in landfill"
            ]
        ],
        "text": [
            {
                "figure": "cell"
            },
            "<strong>This article investigates and clarifies the existing understanding of how lithium-ion batteries work.</strong> The goal is to define the physics and chemistry mechanisms and logic that explain the batteries, also going over topics such as appropriate battery treatment and safety concerns.",
            {
                "heading": "Introduction"
            },
            "The first rechargeable lithium battery was reportedly created in 1976, and later, in 1991, the lithium-ion battery was used commercially for the first time. The battery, used by the Sony Group Corporation, had an LCO cathode and a petroleum coke anode. The concept was progressed by research from Stanley Whittingham, John B. Goodenough and Akira Yoshino.",
            "<b>Whittingham's first rechargeable lithium battery used a titanium disulfide cathode and a lithium metal anode, and it produced just over 2 volts. In 1980, Goodenough showed that a cobalt oxide cathode could produce about 4 volts. In 1985, Yoshino replaced the reactive lithium metal anode with petroleum coke, a carbon material that lithium ions can enter, and made the first commercially viable lithium-ion battery. The three shared the 2019 Nobel Prize in Chemistry for this work.</b>",
            "Chemical energy storage is a phenomenon that is apparent in every aspect of modern living: fuel, batteries, food, etc. Together they power our ecosystem of modern living. While batteries have existed for many decades, it has only been in recent decades that industries have shifted to reusable energy storage. Fuels such as gasoline and diesel have up to 100 times the energy density of batteries but cause rapid damage to the environment; it is for this reason that battery technology is in a race to expand battery capabilities to fill the gap in energy density and power density.",
            "Battery innovations are primarily propelled by materials science and manufacturing methods; these include finding substances and manufacturing practices that increase capacity, decrease degradation and scale up manufacturing, along with further improvements to battery capabilities. Lithium-ion batteries have become the most popular modern energy storage system, and they are credited with the rise of many modern technologies in everyday life. Even with this impact, many people still misunderstand the science behind how the batteries work.",
            "As of now, many different battery types have been developed, each using different chemical processes; what makes lithium-ion batteries notable is their energy density and power density. Their widespread use has critically reduced their cost, while research has improved their energy density. Since 1991, batteries have gone from costs of over $9,000 per kWh to under $100 per kWh, and concurrently, energy density has increased to 5 times the initial density of 1991. In these ways, this type of battery has witnessed large increases in demand and growth into new industries, from consumer electronics, grid storage and electric vehicles to planes, ships and trains. <b>Over the past 30 years, battery sales have doubled every two to three years, and costs have fallen by about 19% with each doubling of deployment.</b>",
            {
                "heading": "Basic Chemistry"
            },
            "Before understanding how this type of battery functions, it is important to understand the scientific context of certain theories. In chemistry, matter is made up of elements, and elements are atoms. Atoms are made up of a nucleus region with protons and neutrons, orbited by electrons. Elements are dictated by the quantity of protons within the atom's nucleus, while the quantity of neutrons is noted as the isotope of any specific atom. Each element has different chemical properties based on its specific composition of the three principal particles.",
            "Combinations of atoms are known as molecules. Each type of molecule has different intermolecular (between molecules) and intramolecular (within the molecule) forces. The forces within a molecule dictate its chemical properties, molecular structure and stability, while the forces between molecules are based on the bonds, charges, electronegativity and repulsive forces of each molecule.",
            "The electrons orbiting an atom can be simplified into a band. Electrons that are closest to the nucleus have the least energy but take the most energy to remove, while electrons that are far from the nucleus have the most energy but take the least energy to remove from the atom. Do note that electrons must be removed starting with the furthest-out electron, and that no two electrons in an atom can occupy the same state. The energy to remove the furthest electron is the ionization energy, and there is an especially large jump in ionization energy once a whole electron shell has been removed.",
            "<b>When an atom loses or gains electrons, its numbers of protons and electrons no longer match, and it becomes an ion. An atom that loses electrons becomes a positive ion, called a cation, and one that gains electrons becomes a negative ion, called an anion. Forming ions this way is called ionization.</b>",
            "<b>Lithium is the lightest metal. It has three protons and three electrons, two in its inner shell and one in its outer shell. That outer electron is far from the nucleus and shielded by the inner shell, so it takes very little energy to remove, about 520 kJ/mol (5.4 eV). Losing it leaves lithium as the Li⁺ cation, with a stable, filled shell. Removing a second electron would mean breaking into that filled shell, which takes about 7,300 kJ/mol, around 14 times as much, so lithium appears in its compounds as Li⁺ and never as Li²⁺.</b>",
            "<b>Lithium also has the most negative standard electrode potential of any element, about −3.04 V, so it gives up its electron more readily than any other element. Together with its light weight, this lets lithium-ion batteries reach high voltages and high energy densities.</b>",
            "<b>Chemists track electrons with oxidation numbers (also called oxidation states), the charge an atom would have if all of its bonds were fully ionic. An atom in a pure element has an oxidation number of 0, so lithium metal is 0 and a lithium cation is +1. Oxidation raises an atom's oxidation number and reduction lowers it. In the cathode material LiCoO₂, lithium is +1, each oxygen is −2 and cobalt is +3. When lithium leaves during charging, cobalt is oxidized to +4, which keeps the material neutral.</b>",
            "Insulators have a large gap between their valence band and their conduction band. Semiconductors have a smaller band gap between their valence and conduction bands. Lastly, conductors have no band gap between their valence and conduction bands. <b>For this reason, the separator and electrolyte are insulators, and the electrodes and their foils are conductors. Electrons can travel through the electrodes and the external circuit but can't cross the middle of the battery.</b>",
            {
                "heading": "Elementary Components and Mechanisms"
            },
            "<strong>Lithium-ion batteries (LIBs) are composed of four main components:</strong> the anode, cathode, electrolyte and separator. The anode and cathode are each a type of electrode; this means they serve as electric conductors that facilitate a transfer of electricity. <b>Each electrode is a thin coating of active material on a metal foil called a current collector, which carries electrons to and from the external circuit. The anode's foil is copper and the cathode's is aluminum.</b>",
            "The anode has an affinity to lose electrons, known as low electron affinity. The action of losing electrons is known in the chemistry world as oxidation, which is commonly depicted in the copper oxidation process. The cathode, meanwhile, has an affinity to gain electrons, known as high electron affinity; gaining an electron is called reduction. It is important to note that there is no chemical reaction in which reduction or oxidation takes place independently: when one material loses electrons, another material gains those electrons. It is for that reason that these chemical reactions are called oxidation-reduction reactions, or redox reactions. <b>By definition, the anode is the electrode where oxidation happens and the cathode is where reduction happens, so the names swap when the battery charges. To avoid confusion, the electrodes are often called the negative electrode (the graphite side) and the positive electrode (the metal oxide side), names that stay the same in both directions. This article uses anode and cathode for the discharge direction, which is the usual convention for batteries.</b>",
            "Using these two ideas, there is a mechanism where electrons flow out of the anode and into the cathode. If electrons were to flow directly from the anode to the cathode with a low enough resistance, this would create a short circuit, subsequently causing rapid heating within the system. Short circuits occur as a result of low resistance, but they can be categorized into lower-resistance (hard) shorts and higher-resistance (soft) shorts. <b>A short circuit is an unintended low-resistance path that lets current skip its normal route, which is why the two electrodes must never touch.</b>",
            "The heating can possibly turn into a reaction called thermal runaway, in which a battery enters an uncontrollable state of heat production. Thermal runaway is an exothermic chain reaction: the reaction rate increases with temperature, and the temperature increases with the reaction rate. In thermal runaway conditions, components decompose into flammable substances, which are ignited by the heat. The rarely seen battery explosions stem from this phenomenon.",
            "Separators are microporous membranes that keep electrons from passing from one electrode to the other, meant to prevent short circuits within the battery. To allow lithium ions to move through the separator, an electrolyte mixture is used that goes within the separator membrane. The electrolyte is conductive to lithium ions yet still insulating of electrons. <b>In the electrolyte, a shell of solvent molecules surrounds each lithium cation and keeps it stable in the liquid. This is called solvation. Before the cation can enter an electrode, it has to shed the shell, a step called desolvation that takes energy and slows down at low temperatures.</b>",
            "What gives lithium-ion batteries the ability to be reusable is a phenomenon called lithiation. Lithiation in lithium-ion batteries is the reversible chemical reaction in which a guest atom or molecule is inserted into a chemical structure within the lattices of the anode and cathode. Different anode and cathode materials can have different structures, including layered, spinel or olivine structures; it is important to understand that the term intercalation, similar to lithiation, is specific to layered structures only. <b>In graphite, for example, lithium ions slide into the gaps between the stacked carbon sheets, called galleries, and push the sheets slightly apart. At most one lithium fits for every six carbon atoms (LiC₆). The galleries fill in stages, every other gallery first (stage 2, LiC₁₂) and then the rest (stage 1, LiC₆), and the graphite expands by about 10%. Lithium moves back and forth between the two electrodes without changing their structures, so lithium-ion batteries are sometimes called rocking-chair batteries.</b>",
            "When discharging, electrons enter the external circuit while lithium atoms delithiate from the anode and lithiate into the cathode due to the imbalance. Because the lithium atoms each lose an electron, they each lose a negative charge, becoming positively charged (+1). The positively charged lithium atoms, also called lithium cations, move to the cathode to even out the electrons going from the anode to the cathode. This happens because when each electron reaches the cathode, there is an uneven distribution of charge, which attracts the lithium cations.",
            "<b>Inside the electrodes, the lithium is already mostly ionized. In LiC₆, each lithium atom gives its outer electron to the surrounding carbon sheets, which become negatively charged, and the lithium sits between them as Li⁺. During discharge, the graphite releases these electrons into the external circuit (oxidation) while the Li⁺ ions leave its edges, so the lithium crosses the electrolyte as a cation and its electron never travels with it. At the cathode, the arriving electrons reduce the transition metal (Co⁴⁺ to Co³⁺ in LiCoO₂) as the Li⁺ ions re-enter its layers, which keeps both electrodes electrically neutral. The overall discharge reactions are LiC₆ → C₆ + Li⁺ + e⁻ at the anode and CoO₂ + Li⁺ + e⁻ → LiCoO₂ at the cathode.</b>",
            "To charge a battery, the roles of the electrodes switch. The anode experiences reduction while the cathode experiences oxidation; this means that electrons transferred back from the cathode to the anode create an imbalance, causing the lithium to lithiate back from the cathode into the anode as well. In the same process, the lithium cations regain an electron, becoming neutral. <b>Charging doesn't happen on its own. The charger has to push electrons against the battery's voltage, and that stores the energy the battery releases when it discharges.</b>",
            {
                "figure": "ions"
            },
            {
                "heading": "Modern Materials"
            },
            "In modern lithium-ion batteries, anodes are composed of materials such as graphite, silicon, lithium metal and conversion anodes. Graphite is the most common anode; it has decent capacity but is used because of a combination of important characteristics, such as its cost, abundance, density, efficiency and cycle life. <b>Graphite stores one lithium for every six carbon atoms, which gives it a theoretical capacity of 372 mAh/g. Natural graphite is cheaper and has more capacity but expands more during cycling. Synthetic graphite is heat-treated above 2,500 °C for a more stable structure.</b>",
            "While pure silicon has a strong capacity, it experiences significant volume expansion, which results in poor cycle life and electronic conductivity. Silicon composites are used instead, combining silicon with other elements for richer overall performance. Lithium metal anodes also have strong performance in density, capacity, efficiency, high energy potential, etc., but they haven't seen much commercial use due to issues with dendrite formation and a lack of SEI stability, which will be explained later. Conversion anodes also show promising yields but have similar complications. <b>Each silicon atom can hold up to 4.4 lithium ions, which gives silicon about 10 times the capacity of graphite by mass. Fully lithiated, though, it swells to more than three times its original volume. The swelling cracks the silicon particles, thickens the SEI and lowers coulombic efficiency, and in cylindrical cells it has been observed to deform the winding and crack the can. Lithium metal has the highest capacity, about 3,860 mAh/g, because the lithium plates directly onto the anode instead of entering a host structure.</b>",
            "While each option is greater than the last, they each suffer drawbacks like expansion, safety, electric conductivity and losses. Modern research is still pioneering better solutions to each of those pitfalls.",
            "Meanwhile, there is a larger variety of cathode materials, such as LFP, LCO, NMC, NCA and LMO. Each uses a different molecular formula combining elements such as lithium, cobalt, nickel, manganese, aluminum and iron. Different compositions are used in different industries depending on power density, energy density, safety, cycle life and generated temperatures. <b>NMC and NCA are the most common cathodes in electric vehicles because of their energy density. More nickel raises their energy but lowers their stability. LFP, an olivine structure, trades some energy density for better safety, thermal stability and cycle life. LMO, a spinel, is cheap and thermally stable but loses capacity faster.</b>",
            "Electrolytes are usually made from lithium salts and other organic materials in a liquid solution. Electrolytes include carbonate electrolytes, ether electrolytes, gel polymer electrolytes and solid electrolytes. Nearly all electrolytes create side reactions that quickly cause degradation when exposed to electrons, and electrolyte decomposition develops electrolyte interphases on the surfaces of the anode and cathode.",
            "There are conceptual solid-state batteries that use solid electrolytes, replacing the separator, which are allegedly a major improvement, with better safety, energy density and longer cycle life. The drawback of solid electrolytes is that they have worse ionic conductivity for lithium ions.",
            {
                "heading": "Cell Formats and Manufacturing"
            },
            "Cylindrical batteries are filled with rolled electrodes and a separator, with a liquid electrolyte poured in. Everything is tightly wound up and encased in a metal cylinder. Battery manufacturing is highly automated, allowing for further reliability and fewer defective units.",
            "The manufacturing process for cylindrical lithium-ion batteries is complicated and requires many different processes. In slurry preparation, active materials are mixed with solvent and binder to create a slurry, which is then coated onto metal foil and dried in a controlled environment where the solvent is removed. In calendering, two cylindrical rolls compress the electrodes with pressure to reduce their thicknesses and porosities, leading to increased density and adhesion. Next, the electrodes are shaped and dimensioned, and then electrolytes are introduced and carefully filled into the battery, a step that takes weeks to complete.",
            "Prismatic cells improve space utilization and can have more flexible designs.",
            "Pouch cells don't have a strong enclosure and use a sealed flexible foil. The electrode and separator layers are stacked rather than rolled together. These can swell, causing expansion, which is often seen in consumer electronics such as laptops and phones.",
            {
                "heading": "Battery Properties"
            },
            "When talking about batteries, it is important to understand the basic theories of electricity. Coulombs, voltage, current, resistance and wattage are among the most common measurements used in electricity. Coulombs are a unit of charge. Current is the amount of charge per second (C/s), and voltage is the potential difference (J/C) between the potential energy at the power terminal and ground (0 volts).",
            "As batteries charge, they store more energy, increasing their voltage; when discharging, the voltage decreases. Because of this, voltage can be used to estimate the state of charge as well. Resistance relates voltage and current (V = IR), and wattage is a metric of power (energy over time, J/s), also equal to voltage × current. It is important to differentiate how power density is relative to units like watts per kilogram (how much energy per second relative to mass), while energy density is relative to units like watt-hours per kilogram (how much energy relative to mass). <b>A typical lithium-ion cell has a nominal voltage of about 3.6–3.7 V (3.2 V for LFP) and charges up to about 4.2 V. The voltage is the difference in potential between the two electrodes, which depends on how strongly each material holds lithium.</b>",
            "Battery capacity is defined as the amount of current that a battery can discharge over a certain amount of time, usually noted in Ah (amp-hours). It is used to measure how much charge can be stored in a battery. Relative capacity is the amount of charge a battery can hold relative to its original capacity. State of health (SoH) is a multifaceted measurement of how various attributes of a battery have degraded from the original battery, such as resistance, capacity and power. Cycle life is the number of charge-discharge cycles a battery can complete before losing a certain amount of performance.",
            "State of charge (SoC) is used to measure how charged a battery is as a percentage. C, a unit used for charge and discharge rate, is the current being used relative to the capacity: if a 1,000 mAh battery is being charged at 1C, it is being charged at 1 A and will take about an hour to finish.",
            {
                "heading": "Series and Parallel"
            },
            "There are two ways of connecting batteries together: in parallel and in series.",
            "In series, each battery's anode connects to the next battery's cathode. When this is done, the capacity of the system stays the same while the voltage multiplies by the number of batteries in series. In series, each battery must have a very similar capacity (be balanced); otherwise the lowest-capacity battery is overcharged or over-discharged before the rest, creating heat and possibly a short circuit.",
            "Parallel is when the batteries are connected with all the anodes connected together and, separately, all the cathodes connected together. In a parallel system, the voltage stays the same and the capacity is the sum of all the battery capacities combined.",
            "Parallel and series can be combined, but each battery in the system must be connected with the same number of batteries in parallel, meaning that each series group must have the same voltage. Otherwise, like a mismatched parallel system, the disparity in voltage drives current between the groups and can cause a short circuit.",
            {
                "heading": "Degradation"
            },
            "The main threat to battery quality, safety and capacity is degradation. There are many different types of degradation that have harsh effects on battery performance, and these can create additional issues. Degradation mechanisms and their severities depend on the components a battery uses: the anode, cathode, electrolyte and separator each have their own means of degradation. The mechanisms of each component can be generalized to certain causes, as shown below. The main causes of degradation are loss of active material (LAM), loss of active lithium inventory (LLI), stoichiometric drift and impedance.",
            "The main principle of degradation is that coulombic efficiency can never be 100%. This means that however much charge the battery was given, the amount discharged cannot be the same, because there are always side reactions, resistance and other effects. If a battery could ever achieve a coulombic efficiency of 100%, it would be considered a perfect battery.",
            "<strong>Loss of active material</strong> is the process in which battery materials no longer participate in the main reactions. It results from many different mechanisms, including but not limited to anisotropic lithiation (when lithium unevenly enters the anode, causing expansion, stress and cracking), manufacturing defects and mechanical stress. It is more common in the anode than in the cathode due to the anode's structure and the types of degradation it develops.",
            "<strong>Loss of active lithium inventory</strong> is caused by the isolation of lithium atoms from the system. This can be caused by cracks in the anode or cathode that prevent lithium from participating in reactions. Lithium plating is when clumps of lithium develop on the surface of the anode instead of entering it, which can progressively take lithium atoms out of the system as well. Lithium plating can be accelerated by faster charging rates, low temperatures, high SoC, low SoC or defects. Lithium dendrites are when lithium plating leads to sharp structures that can pierce the separator; these sharp structures can also accelerate degradation.",
            "<strong>The solid electrolyte interphase (SEI)</strong> is a protective film layer between the anode and the electrolyte. It is initially developed during the battery's first charge, using a specific process called formation cycling, which aims to improve battery performance by providing chemical stability. The SEI and CEI form with exposure to electrons at their respective electrodes. The first charging cycle has the greatest effect on capacity loss from electrolyte interphase formation. Some manufacturers carry out formation cycling by charging batteries very slowly, and others by charging them fast. <b>The SEI is about 10–50 nanometers thick, and any layer over about 1 nanometer already stops electrons from tunneling through it. It forms on the graphite at low potential, when solvent molecules reach the surface and are reduced into a mix of inorganic compounds, such as LiF, Li₂O and Li₂CO₃, and organic ones.</b>",
            "When cycling, the electrolyte at the anode experiences decomposition at low potentials (reduction), while at the cathode it experiences decomposition at high potentials (oxidation). The SEI specifically aims at “preventing irreversible consumption of electrolyte and lithium ion.” The SEI layer is an electronic insulator, meaning that after its initial development it serves as an important layer of protection, blocking electrons while still letting lithium ions through. The electrolyte's chemical breakdown is reduced by the SEI layer. However, lithium is irreversibly absorbed by the SEI layer, a process that becomes more frequent as the layer grows. <b>Excessive SEI growth also thickens the electrodes, which has been shown to make cells expand and eventually fail.</b>",
            "There is also a cathode electrolyte interphase (CEI) that forms from oxidative breakdown of the electrolyte. Its effect on the battery is less critical than the SEI's in degradation and calendar life.",
            "<strong>Stoichiometric drift</strong> is how the quantities of components within the battery's chemical reactions drift into an imbalance, where certain variables inhibit the reaction efficiency of the battery. This misalignment often becomes worse and worse as battery use continues. <b>One form of this is electrode slippage, where lithium lost to side reactions pulls the anode and cathode out of alignment. As the graphite ends each charge less lithiated, its potential rises. That pushes the cathode to higher potentials for the same cell voltage and speeds up its degradation, especially in nickel-rich cathodes. Metals dissolved from the cathode can also travel to the anode and thicken its SEI, an effect called cross-talk.</b>",
            "The last type of battery degradation is <strong>impedance</strong>, the internal resistance of the battery. Impedance is an echoing effect: other types of degradation cause impedance, and impedance creates additional heat and less power. Heat critically increases the rate at which impedance grows. Impedance is a telltale sign of battery degradation, in which higher impedance always means a battery has experienced more degradation (relative to its initial impedance). The resistance also changes with the frequency it is measured at, meaning that it is never a single fixed value.",
            {
                "heading": "Battery Charging"
            },
            "Batteries don't charge at a linear rate; instead, they have a process. The charging process can generally be split into two basic phases: the constant current phase and the constant voltage phase. As the names suggest, one has a constant current and the other a constant voltage. In the first phase, the current is constant while the voltage gradually increases. In the second phase, the voltage is constant and the current gradually decreases. <b>For most lithium-ion cells, the constant voltage phase holds the cell at about 4.2 V while the current tapers off. Charging past this voltage causes heat, swelling and faster degradation, and in extreme cases, fire.</b>",
            "Batteries charge with more current near 0%, where there is lots of space for lithium in the anode. As batteries reach 100%, they are charged with less current, because degradation is most potent when there is little space left in the anode for lithium.",
            "To prolong battery life as long as possible, manufacturers recommend reducing the charge range to between 20% and 80%. This is because as batteries reach the extremes of 0% and 100%, they experience more stress, causing more degradation. The range can also be noted as depth of discharge (DoD): the larger the DoD, the more degradation. Higher rates of degradation also mean fewer cycles and a faster loss in capacity.",
            "The same can be said about charge and discharge rates, meaning that purposefully charging a device slowly can be a positive in the long term. Do note, though, that shifting to a lower DoD has a larger effect on battery health than charging and discharging rates. The last thing to watch out for is using batteries in extreme temperatures; many manufacturers recommend keeping batteries between 0 °C and 35 °C (32 °F to 95 °F), as this can further reduce strain on the battery.",
            "Multistage constant current (MCC), pulse charging, boost charging and variable current profiles (VCP) are fast-charging methods that attempt to reduce charging time while somewhat minimizing degradation.",
            {
                "heading": "Storage and Self-Discharge"
            },
            "Even if not used at all, batteries degrade, which is known as calendar aging. This means that it is still important to replace batteries on a regular basis. Batteries with a state of charge around 50% are optimal for long-term storage and calendar life. Temperature should also be taken into account when storing a device, as it can have major effects on calendar aging, with the ideal temperature being 25 °C.",
            "Over time, batteries experience self-discharge, a natural, slow and spontaneous loss of charge. It is caused by chemical reactions that happen even when the battery is not in use, which depend completely on the composition of a battery's components. Increased temperature leads to higher self-discharge rates by accelerating chemical reactions within the battery. The self-discharge rate slows down as the battery charge decreases; this means that if a specific battery is stored starting at 100%, it may drop 5% in a day and only 2% over the next month.",
            {
                "heading": "Temperature Effects"
            },
            "High temperatures accelerate side reactions within the battery and cause the electrolyte to decompose, creating solids and gases, while the SEI layer turns porous and breaks down. Decomposition consumes lithium and electrolyte, causing irreversible capacity loss.",
            "At extremely low temperatures, there is also poor performance, with poor kinetics in the battery overall, increased SEI resistance and a reduced diffusion coefficient for lithium cations. There is decreased ionic conductivity in the electrolyte and increased lithium plating, which poses a risk. <b>Cold also slows desolvation, when lithium ions shed their solvent shell, and that is one reason lithium plating is more likely when charging in the cold.</b>",
            {
                "heading": "Safety and Battery Management"
            },
            "Degradation is directly related to the dangers of short-circuiting, and therefore of battery explosions. A short circuit can happen:",
            {
                "list": [
                    "if there is a misaligned separation between electrodes",
                    "if there is material damage or separator damage",
                    "if there is overcharging or over-discharging",
                    "if the layers are penetrated",
                    "if there are impurities that bridge the gap between electrodes",
                    "if lithium dendrites or the SEI penetrate the separator",
                    "if there is an external short circuit",
                    "if the electrolyte degrades too much"
                ]
            },
            "Serving as an additional safeguard, battery management systems (BMS) prevent damage from chemical effects by controlling and tracking various attributes of batteries. There are limits on current for charge and discharge at continuous and peak power levels; these protect against overstress and heat within LIBs. The batteries also have functioning temperature management, and some even have heating and cooling features.",
            {
                "heading": "Recycling"
            },
            "Lithium-ion batteries have very low recycling rates, which leads to many batteries being left in landfills. This has created an environmental gap that is yet to be filled, with only 5% of all lithium-ion batteries being recycled. Lithium batteries also have a high environmental impact in manufacturing compared to other types of batteries.",
            "Pyrometallurgy offers scalability but is hindered by high energy consumption and excessive greenhouse gas emissions. Hydrometallurgy achieves higher metal recovery rates with better environmental performance but requires complex chemical and wastewater management. Emerging methods such as direct recycling and regeneration techniques demonstrate potential for high-purity material recovery and circular manufacturing. <b>Some recyclers now report recovering up to 95% of the lithium from battery materials.</b>",
            {
                "heading": "References"
            },
            {
                "list": [
                    "Finkelstein, S. H., Ricci, M., Bötticher, T., & Schmidt-Rohr, K. (2024). How lithium-ion batteries work conceptually: thermodynamics of Li bonding in idealized electrodes. <em>Physical Chemistry Chemical Physics</em>, 26(36), 24157–24171. <a class=\"link\" href=\"https://doi.org/10.1039/d4cp00818a\" target=\"_blank\" rel=\"noopener\">doi.org/10.1039/d4cp00818a</a>",
                    "Preger, Y., Torres-Castro, L. (Sandia National Laboratories), & McDowall, J. (Saft America Inc.) (2019). Lithium-ion batteries. <a class=\"link\" href=\"https://www.sandia.gov/app/uploads/sites/163/2021/09/ESHB-Ch3_Lithium-Batteries_Preger.pdf\" target=\"_blank\" rel=\"noopener\">sandia.gov</a>",
                    "Abruña, H. D., Kiya, Y., & Henderson, J. C. (2008). Batteries and electrochemical capacitors. <em>Physics Today</em>, 61(12), 43–47. <a class=\"link\" href=\"https://doi.org/10.1063/1.3047681\" target=\"_blank\" rel=\"noopener\">doi.org/10.1063/1.3047681</a>",
                    "Edge, J. S., O’Kane, S., Prosser, R., et al. (2021). Lithium ion battery degradation: what you need to know. <em>Physical Chemistry Chemical Physics</em>, 23(14), 8200–8221. <a class=\"link\" href=\"https://doi.org/10.1039/d1cp00359c\" target=\"_blank\" rel=\"noopener\">doi.org/10.1039/d1cp00359c</a>",
                    "Veritasium. (2025, August 7). The perfect battery material is dangerous [Video]. <a class=\"link\" href=\"https://www.youtube.com/watch?v=AGglJehON5g\" target=\"_blank\" rel=\"noopener\">YouTube</a>",
                    "Ossila. (n.d.). An introduction to the solid electrolyte interphase (SEI) layer. <a class=\"link\" href=\"https://www.ossila.com/pages/solid-electrolyte-interphase\" target=\"_blank\" rel=\"noopener\">ossila.com</a>",
                    "Fang, H. (2021). Challenges with the ultimate energy density with Li-ion batteries. <em>IOP Conference Series: Earth and Environmental Science</em>, 781(4), 042023. <a class=\"link\" href=\"https://doi.org/10.1088/1755-1315/781/4/042023\" target=\"_blank\" rel=\"noopener\">doi.org/10.1088/1755-1315/781/4/042023</a>",
                    "Rawat, S. K., Marinescu, M., Offer, G. J., O’Kane, S. E. J., & Li, R. (Imperial College London) (2025). How to design a zero-degradation battery: compensating for loss of lithium inventory in LFP cells with LFO additives. <a class=\"link\" href=\"https://doi.org/10.31224/4357\" target=\"_blank\" rel=\"noopener\">doi.org/10.31224/4357</a>",
                    "Salehi, R., Jiang, S., Du, X., Koch, B., Gao, J., & Taha, R. (2026). Insights into anode loss of active material mechanisms and detection algorithms. <em>Journal of Power Sources</em>, 667. <a class=\"link\" href=\"https://www.sciencedirect.com/science/article/abs/pii/S0378775325030022\" target=\"_blank\" rel=\"noopener\">sciencedirect.com</a>",
                    "Yang, Z., Tanim, T. R., Liu, H., Bloom, I., Dufek, E. J., Key, B., & Ingram, B. J. (2023). Quantitative analysis of origin of lithium inventory loss and interface evolution over extended fast charge aging in Li ion batteries. <em>ACS Applied Materials & Interfaces</em>, 15(31), 37410–37421. <a class=\"link\" href=\"https://doi.org/10.1021/acsami.3c06084\" target=\"_blank\" rel=\"noopener\">doi.org/10.1021/acsami.3c06084</a>",
                    "Du, X., Meng, F., Amirat, Y., Gao, F., & Benbouzid, M. (2024). Exploring impedance spectrum for lithium-ion batteries diagnosis and prognosis: a comprehensive review. <em>Journal of Energy Chemistry</em>, 95, 464–483. <a class=\"link\" href=\"https://www.sciencedirect.com/science/article/pii/S209549562400278X\" target=\"_blank\" rel=\"noopener\">sciencedirect.com</a>",
                    "<b>The Royal Swedish Academy of Sciences. (2019). They developed the world's most powerful battery [Popular science background]. <a class=\"link\" href=\"https://www.nobelprize.org/uploads/2019/10/popular-chemistryprize2019.pdf\" target=\"_blank\" rel=\"noopener\">nobelprize.org</a></b>",
                    "<b>Walter, D., Butler-Sloss, S., & Bond, K. (2024). The rise of batteries in six charts and not too many numbers. RMI. <a class=\"link\" href=\"https://rmi.org/the-rise-of-batteries-in-six-charts-and-not-too-many-numbers/\" target=\"_blank\" rel=\"noopener\">rmi.org</a></b>",
                    "<b>IntriPlex Technologies. (n.d.). The anatomy & mechanics of a lithium-ion battery. <a class=\"link\" href=\"https://www.intriplex.com/the-anatomy-mechanics-of-a-lithium-ion-battery/\" target=\"_blank\" rel=\"noopener\">intriplex.com</a></b>",
                    "<b>The Editors of Encyclopaedia Britannica. (n.d.). Oxidation. <em>Encyclopaedia Britannica</em>. <a class=\"link\" href=\"https://www.britannica.com/science/oxidation\" target=\"_blank\" rel=\"noopener\">britannica.com</a></b>",
                    "<b>Khan Academy. (n.d.). Oxidation number. <a class=\"link\" href=\"https://www.khanacademy.org/science/ap-chemistry-beta/x2eef969c74e0d802:chemical-reactions/x2eef969c74e0d802:oxidation-reduction-redox-reactions/a/oxidation-number\" target=\"_blank\" rel=\"noopener\">khanacademy.org</a></b>",
                    "<b>BioLogic. (2024). Anode vs cathode: what's the difference? <a class=\"link\" href=\"https://www.biologic.net/topics/anode-cathode-positive-and-negative-battery-basics/\" target=\"_blank\" rel=\"noopener\">biologic.net</a></b>",
                    "<b>Chemistry LibreTexts. (2021). 8.5: Layered structures and intercalation reactions. In <em>Introduction to Inorganic Chemistry</em> (Wikibook). <a class=\"link\" href=\"https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Introduction_to_Inorganic_Chemistry_(Wikibook)/08%3A_Ionic_and_Covalent_Solids_-_Structures/8.05%3A_Layered_Structures_and_Intercalation_Reactions\" target=\"_blank\" rel=\"noopener\">libretexts.org</a></b>",
                    "<b>Texas A&M University. (2017). Lithium ion batteries [Student poster, CHEM 362]. <a class=\"link\" href=\"https://www.chem.tamu.edu/rgroup/marcetta/chem362/HW/2017%20Student%20Posters/Lithium%20Ion%20Batteries.pdf\" target=\"_blank\" rel=\"noopener\">chem.tamu.edu</a></b>",
                    "<b>Peerless Electronics. (n.d.). What is a short circuit? <a class=\"link\" href=\"https://peerlesselectronics.com/blog/what-is-a-short-circuit.html\" target=\"_blank\" rel=\"noopener\">peerlesselectronics.com</a></b>",
                    "<b>Redwood Materials. (2024). Understanding the components of lithium-ion batteries: cathode and anode. <a class=\"link\" href=\"https://www.redwoodmaterials.com/resources/cathode-and-anode/\" target=\"_blank\" rel=\"noopener\">redwoodmaterials.com</a></b>",
                    "<b>LG Energy Solution. (2025). (Infographics #18) Types of anode materials. <em>Battery Inside</em>. <a class=\"link\" href=\"https://inside.lgensol.com/en/2025/05/infographics-18-types-of-anode-materials/\" target=\"_blank\" rel=\"noopener\">inside.lgensol.com</a></b>",
                    "<b>Nzereogu, P. U., Omah, A. D., Ezema, F. I., Iwuoha, E. I., & Nwanya, A. C. (2022). Anode materials for lithium-ion batteries: a review. <em>Applied Surface Science Advances</em>, 9, 100233. <a class=\"link\" href=\"https://doi.org/10.1016/j.apsadv.2022.100233\" target=\"_blank\" rel=\"noopener\">doi.org/10.1016/j.apsadv.2022.100233</a></b>",
                    "<b>Zhang, H., Yang, Y., Ren, D., Wang, L., & He, X. (2021). Graphite as anode materials: fundamental mechanism, recent progress and advances. <em>Energy Storage Materials</em>, 36, 147–170. <a class=\"link\" href=\"https://doi.org/10.1016/j.ensm.2020.12.027\" target=\"_blank\" rel=\"noopener\">doi.org/10.1016/j.ensm.2020.12.027</a></b>",
                    "<b>Li, Y., Li, Q., Chai, J., et al. (2023). Si-based anode lithium-ion batteries: a comprehensive review of recent progress. <em>ACS Materials Letters</em>, 5(11), 2948–2970. <a class=\"link\" href=\"https://doi.org/10.1021/acsmaterialslett.3c00253\" target=\"_blank\" rel=\"noopener\">doi.org/10.1021/acsmaterialslett.3c00253</a></b>",
                    "<b>Beers, K., & Bogart, T. (2024). Silicon-anode batteries: more energy, more risk? Exponent. <a class=\"link\" href=\"https://www.exponent.com/article/silicon-anode-batteries-more-energy-more-risk\" target=\"_blank\" rel=\"noopener\">exponent.com</a></b>",
                    "<b>Koech, A. K., Mwandila, G., Mulolani, F., & Mwaanga, P. (2024). Lithium-ion battery fundamentals and exploration of cathode materials: a review. <em>South African Journal of Chemical Engineering</em>, 50, 321–339. <a class=\"link\" href=\"https://doi.org/10.1016/j.sajce.2024.09.008\" target=\"_blank\" rel=\"noopener\">doi.org/10.1016/j.sajce.2024.09.008</a></b>",
                    "<b>Qiao, D., Wei, X., Zhu, J., et al. (2025). Mechanism of battery expansion failure due to excess solid electrolyte interphase growth in lithium-ion batteries. <em>eTransportation</em>, 25, 100450. <a class=\"link\" href=\"https://doi.org/10.1016/j.etran.2025.100450\" target=\"_blank\" rel=\"noopener\">doi.org/10.1016/j.etran.2025.100450</a></b>",
                    "<b>Dose, W. M., Xu, C., Grey, C. P., & De Volder, M. F. L. (2020). Effect of anode slippage on cathode cutoff potential and degradation mechanisms in Ni-rich Li-ion batteries. <em>Cell Reports Physical Science</em>, 1(11), 100253. <a class=\"link\" href=\"https://doi.org/10.1016/j.xcrp.2020.100253\" target=\"_blank\" rel=\"noopener\">doi.org/10.1016/j.xcrp.2020.100253</a></b>",
                    "<b>Suk, S., Yoo, N., Lee, Y., et al. (2025). Understanding cross-talk-induced anode slippage in high-voltage mid-Ni NCM/graphite full cells. <em>Science and Technology of Advanced Materials</em>, 26(1), 2502324. <a class=\"link\" href=\"https://doi.org/10.1080/14686996.2025.2502324\" target=\"_blank\" rel=\"noopener\">doi.org/10.1080/14686996.2025.2502324</a></b>",
                    "<b>TYCORUN. (2023). An ultimate guide to battery charging voltage. <a class=\"link\" href=\"https://www.tycorun.com/blogs/news/battery-charging-voltage\" target=\"_blank\" rel=\"noopener\">tycorun.com</a></b>"
                ]
            }
        ],
        "hidden": true
    }
};
