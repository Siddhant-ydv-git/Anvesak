// All site content lives here. Edit text, numbers and image names in this one file.
// Images are in /public/img. Block types: h, p, list, facts, fig, figs
export const team = ['Hemkala Awasthi', 'Regal Ghimire', 'Rudip Shrestha', 'Siddhant Yadav']

export const journey = [
  ['The problem', 'Nepal has thousands of rivers, lakes and reservoirs, yet very few have reliable underwater maps. Search teams hunting for vehicles swept into the Trishuli rely on eyes and simple tools, and manual surveys in fast, muddy water put people at risk.'],
  ['Choosing a design', 'The team studied open designs such as Blue Robotics’ BlueBoat and wave-adaptive hulls, then asked what Nepal’s calm survey sections really need: stability at near-zero speed and a shallow draft.'],
  ['Finding the sensors', 'Several sonar makers were approached. After technical meetings with Blue Robotics engineers, the company donated a Ping R2 echosounder. A faculty advisor lent a Livox Mid-360 LiDAR.'],
  ['Calibrating in controlled water', 'The sonar was checked in the IIEC flow lab and then in a swimming pool with known depths. Adjusting the speed of sound took accuracy from as low as 63.7% to above 99%.'],
  ['First field trials', 'At Pimbahal Pokhari the sonar rode on a tourist boat. The first trip yielded three points; the second, a structured grid of about 40.'],
  ['Building the boat', 'Pontoons were laid up by hand from three layers of fiberglass, with a 3D-printed nose mould. A CPVC frame carried Pixhawk, batteries, sonar and LiDAR.'],
  ['Kulekhani Reservoir', 'Three days at Nepal’s largest storage reservoir, with permission from the Nepal Electricity Authority. The USV logged depths down to about 65 m and its profiles were compared with an official 2025 NEA survey.'],
  ['Taudaha Lake', 'The final validation: the whole lake covered over four runs and turned into 2D and 3D maps.'],
  ['Sharing the work', 'The team presented a poster at NAST Day and a paper at the University Scholar Conference, Kathmandu University.'],
  ['Testing with the APF', 'In May 2026 the Armed Police Force hosted a five-day campaign on the Trishuli, Narayani and Phewa Lake, ANVESAK’s first trials in fast, muddy rivers.'],
]

export const specs = [
  ['Hull', 'Twin fiberglass pontoons, 20 cm diameter'],
  ['Length', '1.5 m'],
  ['Draft', '7.23 cm'],
  ['Mass', '21.5 kg (design table)'],
  ['Propulsion', '2 brushless thrusters, 5 kgf each, differential steering'],
  ['Brain', 'Pixhawk 4 running ArduRover'],
  ['Depth sensing', 'Blue Robotics Ping R2 single-beam sonar'],
  ['Terrain sensing', 'Livox Mid-360 LiDAR, 360° view'],
  ['Cost', 'NPR 1,62,290 effective'],
]

export const engineering = [
  { id: 'hull', title: 'Hull and structure', blurb: 'Why a pontoon, how it was laid up in fiberglass, and the numbers behind it.', water: true, cover: 'cad',
    blocks: [
      { p: 'The design began from the deep-V catamaran of Blue Robotics’ open BlueBoat. But the mission that fitted Nepal’s inland water was slow, calm-water surveying, where a deep-V hull’s wave-piercing advantage is wasted. What matters instead is stability at almost zero speed, shallow draft and minimal roll and pitch. That led to a pontoon catamaran.' },
      { fig: ['cad', 'Final CAD model of the pontoon platform'] },
      { facts: [['Length', '1.5 m'], ['Hull diameter', '0.2 m'], ['Draft', '7.23 cm'], ['Total mass', '21.5 kg'], ['Estimated drag', '≈ 12–13 N'], ['Thrust', '2 × 5 kgf (≈ 49 N each)'], ['Factor of safety', '4 on the pontoon shell'], ['Froude number', '0.26 – 0.39 at 1–1.5 m/s'], ['Weber number', '2.1×10⁴ – 4.7×10⁴']] },
      { p: 'A Froude number below 0.4 confirms low-speed displacement operation, so wave-making resistance is small. A Weber number far above one means surface tension can be ignored. With thrust many times the drag, the boat keeps authority over its heading.' },
      { h: 'Making the pontoons' },
      { list: ['A PVC pipe die was too costly and a rolled GI sheet too flexible, so the mould was made from fiberglass itself.', 'Three layers: 350 GSM, 400 GSM, then 350 GSM mat, cured between coats.', 'The streamlined nose was cast over a 3D-printed mould, which proved impossible to remove and stayed inside, so the pontoons were lengthened to 4 ft plus a 485 mm nose to rebalance weight and buoyancy (9.92 kg and 8.46 kg).', 'Sanded, primed and painted red and yellow, so the vehicle is easy to spot in a rescue setting.', 'Frame in CPVC with elbow and T-joints, fastened with M5 bolts and reinforced with resin and fiberglass at critical joints.'] },
      { figs: [['fab', 'Pontoon fabrication'], ['assembly', 'Pontoons and frame coming together'], ['hulldims', 'Hull drawing']] },
      { h: 'Three design pivots' },
      { list: ['Whole-platform gimbal to LiDAR-only gimbal: Simulink analysis and experiments showed only the sensors needed stabilising, which cut weight, complexity and power.', 'Spring-damper mount to rigid mount: the scope moved to calm water, so vibration isolation was no longer worth its complexity. In the Simulink model the stiffness needed to flatten the response fell to 0.005 N/m, impractical in reality.', 'Deep-V to pontoon: the central decision described above.'] },
      { figs: [['simulink', 'Simulink spring-mass model used for the vibration study'], ['stability', 'Early wave-tank stability test with PET-bottle pontoons']] },
    ] },
  { id: 'sensing', title: 'Sensing: sonar and LiDAR', blurb: 'How the vehicle sees beneath and above the surface, and how the sonar was tuned.', water: true, cover: 'ping',
    blocks: [
      { p: 'ANVESAK pairs a sonar looking down with a LiDAR looking out, so one platform can draw the lake bed and the shoreline together.' },
      { facts: [['Sonar', 'Blue Robotics Ping R2; rated 0.5–30 m, up to 100 m'], ['LiDAR', 'Livox Mid-360; 360° × 59°, ~40 m at 10% reflectivity, 200,000 points/s'], ['GPS', 'NEO-6M, with Holybro GNSS also considered'], ['Motion', 'MPU-6050 IMU']] },
      { figs: [['ping', 'The Ping R2 echosounder, donated by Blue Robotics'], ['tony', 'Technical call with a Blue Robotics application engineer']] },
      { h: 'Tuning the speed of sound' },
      { p: 'Sonar measures time, not distance, so it needs the speed of sound in the water. The factory code assumes sea water at about 1500 m/s. Nepal’s fresh water is different, so the team used the empirical relation V = 1449 + 4.6T − 0.055T² + 1.39(S − 35) + 0.017D (temperature T, salinity S, depth D). In the flow lab, at 20 °C and 0.5 ppt, it gave 1471 m/s and 96.74% accuracy. A second calibration in a swimming pool then settled on 1450 m/s.' },
      { p: 'Only readings the sonar itself rated at 100% confidence were kept, then averaged or spatially filtered before mapping.' },
      { h: 'When GPS would not lock' },
      { p: 'Persistent GPS lock problems in trials led the team to add an IMU as a backup: Kalman-filtered acceleration, integrated twice, to estimate short-range displacement. It was proved first on a scooter around campus and on a table top before going on the boat.' },
    ] },
  { id: 'control', title: 'Control and autonomy', blurb: 'Pixhawk, ArduRover, differential thrust and the waypoint missions.', water: false, cover: 'control',
    blocks: [
      { p: 'A Pixhawk 4 is the central controller, running ArduRover firmware set up through Mission Planner and QGroundControl. GPS and compass feed it position and heading; a 6S battery through a power distribution board feeds everything.' },
      { fig: ['control', 'Control system architecture'] },
      { list: ['Remote-controlled mode for launch, recovery and difficult water.', 'Autonomous waypoint missions drawn on a map, with failsafes.', 'Two brushless motors with ESCs steer by differential thrust, so no rudder is needed.', 'Every run is stored as a Pixhawk log, later converted to CSV and cleaned for mapping.'] },
      { p: 'Autonomy was the hardest part. On the first Kulekhani day the vehicle was driven manually after autonomous mode misbehaved; ESCs with mismatched current ratings had left the thrusters unevenly calibrated. By the second day the logged path followed the planned waypoints closely.' },
      { fig: ['waypoints', 'Waypoints given from Mission Planner (white dotted) against the path travelled (yellow), Kulekhani'] },
    ] },
  { id: 'pipeline', title: 'From echoes to maps', blurb: 'The data pipeline that turns raw logs into contours and 3D surfaces.', water: true, cover: 'pipeline',
    blocks: [
      { fig: ['pipeline', 'Data processing pipeline'] },
      { list: ['Download the .bin log from the Pixhawk with Mission Planner.', 'Open it in UAV Log Viewer and export CSV.', 'Clean and structure the sheet in Excel, matching sonar depth to GPS time.', 'Filter low-confidence readings and thin the data with a 1 m spatial filter.', 'Interpolate and plot in MATLAB and QGIS as contour maps and 3D surfaces.', 'For above-water features, convert LiDAR .lvx files to point clouds (.pcd) and align them over the bathymetry.'] },
    ] },
]

export const tests = [
  { id: 'flow-lab', tag: 'Lab', title: 'Sonar in the flow lab', blurb: 'First calibration, IIEC Flow Visualization Lab.', water: true, cover: 'flowlab',
    blocks: [
      { p: 'The Ping sonar was driven from an Arduino in a tank of known depth, 460 mm by tape. With the default 1500 m/s it read 445–450 mm. Recomputing the speed of sound as 1471 m/s for the water’s temperature and salinity brought it to about 97% accuracy.' },
      { fig: ['flowlab', 'Sonar calibration in the IIEC flow lab'] },
      { facts: [['Reference depth', '460 mm'], ['Corrected sound speed', '1471.05 m/s'], ['Accuracy', '≈ 97%']] },
    ] },
  { id: 'pool-calibration', tag: 'Lab', title: 'Swimming-pool calibration', blurb: 'Five known depths, two sound speeds, one clear winner.', water: true, cover: 'poolcal',
    blocks: [
      { p: 'At Hardik Fitness Club, depth was measured by tape at five spots, then by sonar with the speed of sound set to 1482 m/s and again to 1450 m/s.' },
      { table: [['Actual (mm)', 'Sonar @1482 m/s', 'Accuracy', 'Sonar @1450 m/s', 'Accuracy'], ['1060', '1445', '63.7%', '1060', '100.0%'], ['1400', '1255', '89.6%', '1401', '99.9%'], ['1209', '1121', '92.7%', '1207', '99.8%'], ['1080', '1111', '97.1%', '1081', '99.9%'], ['1065', '1109', '95.9%', '1069', '99.6%']] },
      { p: 'At 1450 m/s the largest deviation was within ±4 mm and every point exceeded 99%. That setting was locked in for field work.' },
      { fig: ['poolcal', 'Calibrating in the pool'] },
    ] },
  { id: 'pool-map', tag: 'Lab', title: 'Mapping the pool in 3D', blurb: 'The benchmark: a known bed profile, sonar below, LiDAR above.', water: true, cover: 'pool3d',
    blocks: [
      { p: 'Because the pool’s dimensions and depths were known, mapping it was a test of the whole pipeline. The sonar travelled three parallel lines at 1, 3 and 4 ft from the edge: 6,478 readings, of which 5,848 passed the confidence filter. Positions came from the CAD model of the pool.' },
      { p: 'A LiDAR placed at the same origin then recorded about 3.7 million points in 10–12 seconds. Overlaid on the bathymetry, they produced the project’s first complete above-and-below-water map.' },
      { figs: [['pool3d', 'Pool bed and walls in 3D'], ['lidar', 'LiDAR points aligned with the bathymetry'], ['poolheat', 'Depth heat map of the pool']] },
      { p: 'This was the most accurate map of the project and the evidence that sonar, filtering and mapping could be trusted outdoors.' },
    ] },
  { id: 'pimbahal', tag: 'Field', title: 'Pimbahal Pokhari', blurb: 'The first outdoor trials, from a tourist boat.', water: true, cover: 'pimbahal1',
    blocks: [
      { p: 'The sonar went onto a hand-paddled tourist boat in a pond in Lalitpur, with two teammates on the bank measuring distances from the shore to give each point a position.' },
      { facts: [['Trial 1', '958 raw readings at 3 points, 50–60 valid per point'], ['Trial 2', '≈ 8,000 readings, 3,000–4,000 valid, ≈ 40 points'], ['Area', '≈ 27 m × 7 m'], ['Method', 'Rope line 7 m from the bank, ~2 m spacing']] },
      { figs: [['pimbahal1', 'First test at Pimbahal Pokhari'], ['stability', 'Floating-platform tests that followed'], ['ducted', 'Testing a ducted propeller']] },
      { p: 'Trial 1 proved the sonar worked outdoors. Trial 2 showed that a planned grid and a guide rope turn a handful of numbers into a usable depth surface.' },
    ] },
  { id: 'kulekhani', tag: 'Field', title: 'Kulekhani Reservoir', blurb: 'Deep water, three days, and a comparison against an official survey.', water: true, cover: 'kuletest',
    blocks: [
      { p: 'With Nepal Electricity Authority permission, the platform was transported in pieces to the reservoir and assembled on the shore. Autonomous mode misbehaved on day one, so the team drove manually; on day two the logged path followed the waypoints.' },
      { facts: [['Site 1: Markhu area', 'Max depth ≈ 25 m, vehicle at 2 m/s'], ['Site 2: Dam and intake', 'Max depth ≈ 65 m'], ['Duration', '3 days (30 Falgun – 2 Chaitra)']] },
      { figs: [['kuletest', 'ANVESAK on Kulekhani Reservoir'], ['kule3d', 'Isometric 3D surface, Site A'], ['kulecontour', 'Depth contours, Site A']] },
      { h: 'Checked against the professionals' },
      { p: 'A half cross-section from the USV’s data (west bank to east bank) was compared with the NEA Kulekhani Bathymetry Survey 2025 at benchmarks BM 22 and 23. A second comparison was made at the dam and intake zone. The report records close agreement between the two.' },
      { figs: [['nea', 'NEA 2025 cross-section, BM 22–23'], ['usvsection', 'Cross-section from USV data']] },
    ] },
  { id: 'taudaha', tag: 'Field', title: 'Taudaha Lake', blurb: 'Whole-lake coverage, from a pond people only guessed about.', water: true, cover: 'taudahatest',
    blocks: [
      { p: 'Calm and clearly bounded, Taudaha was the final validation. Four runs covered the edges and the centre. After a 1 m spatial filter, 3,321 readings remained, enough to draw the lake’s depth for the first time.' },
      { figs: [['taudahatest', 'ANVESAK on Taudaha'], ['taudaha', 'Depth contours of Taudaha Lake'], ['taudaha3d', '3D isometric view']] },
    ] },
  { id: 'apf', tag: 'Field', title: 'APF campaign: rivers and Phewa', blurb: 'May 2026: Trishuli, Narayani and Phewa Lake with the Armed Police Force.', water: true, cover: 'apf-trishuli',
    blocks: [
      { p: 'From 15 to 19 May 2026, the Armed Police Force hosted ANVESAK on its first trials in strong currents and a crowded tourist lake, providing transport, lodging, food, boats and operational guidance. Rafts followed the vehicle for recovery, telemetry and radio range.' },
      { figs: [['apf-trishuli', 'Trishuli River, Kurintar'], ['apf-narayani-1', 'Narayani River, Chitwan'], ['apf-phewa', 'Phewa Lake, Pokhara']] },
      { table: [['', 'Trishuli (Darechok)', 'Narayani (Devghat)', 'Phewa (Tal Barahi)'], ['Date', '16 May 2026', '17 May 2026', '18 May 2026'], ['Depth range', '0.41 – 13.81 m', '0.39 – 8.3 m', '1.19 – 18.61 m'], ['Track length', '805 m', '1,561 m', '2,165 m'], ['Depth points', '12,330', '32,322', '35,615'], ['Valid points used', '6,145', '9,927', '17,739'], ['Grid', '0.5 m', '1 m', '0.5 m']] },
      { p: 'On the Narayani the vehicle took minor structural damage and the survey was cut short of the bridge. Even so, a large dataset was recovered. These runs also made the limits clear: single-beam sonar sees only what lies beneath the keel, so it cannot find a sunken car.' },
    ] },
]

export const maps = [
  ['pool3d', 'Pool, 3D', 'Controlled benchmark'],
  ['kule3d', 'Kulekhani, Site A', 'Reservoir, ≈ 25 m deep'],
  ['taudaha', 'Taudaha Lake', 'Full-lake coverage'],
  ['apf-trishuli-map', 'Trishuli River', 'Up to 13.81 m'],
  ['apf-narayani-map', 'Narayani River', 'Up to 8.3 m'],
  ['apf-phewa-map', 'Phewa Lake', 'Up to 18.61 m'],
]

export const impact = [
  ['Disaster risk management', 'Underwater shape improves flood prediction and planning.'],
  ['Post-disaster assessment', 'Quick surveys show how floods and landslides changed a channel.'],
  ['Sedimentation and erosion', 'Repeat surveys reveal where beds are filling or scouring.'],
  ['Hydraulic structures', 'Maps for bridges, canals and pipelines.'],
  ['Environmental monitoring', 'Submerged habitats and bed features.'],
  ['Floating solar', 'Depth and layout for siting water-based solar farms.'],
  ['Teaching and research', 'An open platform for students working on boats and mapping.'],
]
export const limits = [
  'Single-beam sonar sees only straight down, so it cannot detect submerged objects or map uneven, stepped beds fully.',
  'LiDAR loses accuracy in strong daytime light.',
  'Battery endurance limits survey length.',
  'The sealed transparent enclosure heats up in afternoon sun.',
  'GPS locking and autonomous tracking were not reliable in every condition.',
  'River debris, shallows and current threaten the structure.',
]
export const future = [
  'Bigger batteries or a hybrid power system',
  'Thermal management: heat sinks, small fans, reflective covers',
  'Marine-grade enclosures with proper cable glands and O-rings',
  'Better tuning, IMU, compass and obstacle sensing for autonomy',
  'Real-time maps on the ground-station screen',
  'Reinforced structure and stronger propulsion for rivers',
  'Side-scan, multibeam or imaging sonar for search and rescue',
]
export const budget = [['Sonar (donated by Blue Robotics)', 0], ['LiDAR (borrowed from faculty)', 0], ['GPS modules ×2', 2200], ['IMU ×3', 1350], ['Raspberry Pi or ESP32', 1700], ['Li-ion batteries ×2', 30000], ['SD cards and module', 700], ['Pixhawk 4 (from department)', 27000], ['Brushless motors ×2', 20000], ['Fabrication', 30000], ['Field visits', 30000], ['Miscellaneous', 20000]]
export const thanks = ['Supervisors Dr. Shree Raj Shakya and Kamal Darlami', 'Head of Department Dr. Sudip Bhattrai', 'Biman Rimal, for the LiDAR', 'Blue Robotics Inc., for the sonar', 'IIEC, Pulchowk Campus, for workspace', 'Nepal Electricity Authority, for access to Kulekhani', 'Armed Police Force, Nepal', 'NAST-NCCKMC and KVDA, under the Kathmandu Urban EbA Project (GEF-LDCF, UNEP)']
