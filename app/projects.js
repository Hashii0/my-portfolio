export const projects = [
  { slug:'shrine-of-the-nine-tails', title:'Shrine of the Nine-Tails', category:'Environment', image:10, preview:'/portfolio/shrine-preview.mp4', video:{src:'/portfolio/shrine.mp4', poster:'/portfolio/shrine-poster.jpg', width:960, height:1680}, turnaroundSlides:[
    { src:'/portfolio/shrine-wireframe.webp', label:'Wireframe' },
    { src:'/portfolio/shrine-workbench.webp', label:'Workbench — Solid' },
    { src:'/portfolio/shrine-final.webp', label:'Final Render' },
  ], gallery:[], tools:'Blender', description:'I built an ancient shrine around a glowing Kitsune tapestry. Falling leaves and embers bring motion to the space, while the lighting draws the eye through the dark architecture toward the tapestry.' },
  { slug:'gates-of-frost', title:'Gates of Frost', category:'Environment', image:7, video:{src:'/portfolio/gates-of-frost.mp4', poster:'/portfolio/page-7.webp', width:1920, height:1080}, turnaroundSlides:[
    { src:'/portfolio/gates-wireframe.webp', label:'Wireframe' },
    { src:'/portfolio/gates-workbench.webp', label:'Workbench — Solid' },
    { src:'/portfolio/gates-textured-wire.webp', label:'Textured Wireframe' },
    { src:'/portfolio/gates-final.webp', label:'Final Render' },
  ], gallery:[], tools:'Blender', description:'An environment study in snow shaders and organic terrain. I used cool lighting to bring out the snow and framed the red torii gates against the white landscape.' },
  { slug:'taya', title:'Taya', category:'Character', image:30, turnaroundSlides:[
    { src:'/portfolio/taya-render-1.webp', label:'Final Render' },
    { src:'/portfolio/taya-render-2.webp', label:'Workbench — Solid' },
    { src:'/portfolio/taya-render-6.webp', label:'Workbench — Wireframe' },
  ], gallery:[29,...[7,8,10,11,12,21].map(number => '/portfolio/taya-render-' + number + '.webp')], tools:'ZBrush, Marvelous Designer, Substance Painter, Blender', description:'I developed Taya from outfit sketches through high-poly sculpting, cloth development and retopology. I textured her in Substance Painter and rendered the final scene in Blender.', overviewImage:'/portfolio/taya-overview-items.webp', overviewSteps:[
    { title:'Body', tools:'ZBrush', text:'Blocked out full-body proportions with ZSpheres against front and side references, then sculpted the anatomical silhouette and T-pose base mesh.' },
    { title:'Face', tools:'ZBrush', text:'Sculpted the head blockout, eye sockets, and stylized facial features from front and profile views, then placed and refined the eyes.' },
    { title:'Hair', tools:'ZBrush', text:'Built the hair cap base and layered sculpted bangs, side locks, and full back hair strands to frame the face and shoulders.' },
  ], processHeading:'Outfit, Retopology, Texturing & Rendering', processImage:'/portfolio/taya-process-items.webp', processSteps:[
    { title:'Cloth Creation', tools:'ZBrush · Marvelous Designer', text:'Clothing was designed using a combination of ZBrush for fine detailing and Marvelous Designer for realistic cloth simulation, particularly for the layered skirt and top.' },
    { title:'Retopology & Remeshing', tools:'ZBrush', text:'The high-poly model was retopologized in ZBrush to create an optimized mesh suitable for animation and rendering.' },
    { title:'Texturing', tools:'Substance Painter', text:'Both the character and clothing were textured in Substance Painter, utilizing PBR workflows to achieve realistic materials. The contrast between the glossy gloves and boots with the fabric elements adds depth to the design.' },
    { title:'Shading & Rendering', tools:'Blender · HDRI', text:"Final shading and material adjustments were performed in Blender. HDRI lighting was used for realistic reflections and ambient lighting, highlighting the character's unique attire and accessories." },
  ] },
  { slug:'golden-monolith', title:'Golden Monolith', category:'Environment', image:'/portfolio/golden-monolith-main.webp', video:{src:'/portfolio/golden-monolith.mp4', poster:'/portfolio/golden-monolith-main.webp', width:1920, height:1080}, turnaroundSlides:[
    { src:'/portfolio/monolith-viewport.webp', label:'Workbench — Clay' },
    { src:'/portfolio/monolith-final.webp', label:'Final Render' },
  ], gallery:[], tools:'Blender', description:'A rocky monolith rises from dark water. I used ships to establish scale and layered fog and lighting to give the scene a sense of distance.', sections:[
    { id:'viewport-vs-final', title:'Viewport vs Final Render', text:'I compared the raw clay viewport with the final render to see how much the lighting, fog, and water changed the whole mood.' },
  ] },
  { slug:'lollipop', title:'Lollipop', category:'Character', image:'/portfolio/lollipop-main.webp', video:{src:'/portfolio/lollipop-movie.mp4', poster:'/portfolio/lollipop-main.webp', width:1920, height:1080}, gallery:[], closingClip:{title:'Clock animation', src:'/portfolio/lollipop-clock.mp4', poster:'/portfolio/lollipop-clock.jpg', width:1920, height:1080}, tools:'Blender, Substance Painter', description:'This is a group project — I worked on the outdoor environments (Coconut Field, Forest Area, School Wall), textured all seven characters, created the breaking pot and water spray FX, and animated the classroom clock.', sections:[
    { id:'environment', title:'Environment', text:'I built and dressed the outdoor environments for the short film:', subsections:[
      { title:'Coconut Field', text:'Started from a simple ground and palm tree layout, then added grass scattering, bright daylight, and final camera shots.', image:'/portfolio/lollipop-coconut.webp' },
      { title:'Forest Area', text:'Developed from a rough path layout and reference photos into a stylized forest with trees, bushes, and sunlight in the final shots.', image:'/portfolio/lollipop-forest.webp' },
      { title:'School Wall', text:'Started with a basic wall blockout and turned it into a weathered brick-and-plaster school wall with grass and final lighting.', image:'/portfolio/lollipop-wall.webp' },
    ] },
    { id:'textures', title:'Textures', text:'I textured all seven characters using PBR color, roughness, and normal maps, including shader R&D for normal blending.', carouselSlides:[
      { src:'/portfolio/lollipop-char-01.webp', label:'Character 01' },
      { src:'/portfolio/page-39.webp', label:'Character 02' },
      { src:'/portfolio/page-43.webp', label:'Character 03' },
      { src:'/portfolio/page-46.webp', label:'Character 04' },
      { src:'/portfolio/page-48.webp', label:'Character 05' },
      { src:'/portfolio/page-52.webp', label:'Character 06' },
    ] },
    { id:'fx-animation', title:'FX & Clock Animation', text:'I created the breaking pot rigid-body fracture and water spray effects, and animated the classroom clock so the gears and hands move smoothly in sync.', images:['/portfolio/lollipop-fx-pots.webp'], link:{ href:'/work/fx-simulation', label:'View FX & Simulation' } },
  ] },
  { slug:'forest-road', title:'Forest Road', category:'Environment', image:15, preview:'/portfolio/forest-road-preview.mp4', video:{src:'/portfolio/forest-road.mp4', poster:'/portfolio/page-15.webp', width:1920, height:1080}, gallery:[], tools:'Blender', description:'An outdoor lighting study with soft morning mist, light filtering through the trees, and a deer on the path.', sections:[
    { id:'lighting-study', title:'Outdoor Lighting & Atmosphere', text:'I made this forest scene in Blender to practice outdoor lighting. I added soft morning mist, light coming through the trees, and a little deer on the path to make it feel alive.', image:'/portfolio/page-15.webp' },
  ] },
  { slug:'knox-cafe', title:'Knox Cafe', category:'Environment', image:18, turnaroundSlides:[
    { src:'/portfolio/knox-interior-1.webp', label:'Pastry Counter' },
    { src:'/portfolio/knox-interior-2.webp', label:'Espresso Bar & Seating' },
    { src:'/portfolio/knox-viewport.webp', label:'Interior Viewport' },
    { src:'/portfolio/knox-outdoor.webp', label:'Outdoor Seating' },
  ], gallery:[], tools:'Blender', description:'I modeled a cafe interior around the pastry counter and espresso machine, then used warm fixtures and sunlight to shape the space.', sections:[
    { id:'interior-design', title:'Cozy Cafe Interior', text:'I made this cozy cafe interior in Blender—modeling the pastry cases, adding little plants and framed artwork, and balancing warm interior fixtures with natural sunlight.' },
    { id:'multi-angle', title:'Multi-Angle Breakdown', text:'I rendered multiple camera angles and viewport shots focusing on the pastry counter, espresso machine, and outdoor seating area.' },
  ] },
  { slug:'arcane-hand', title:'Arcane Hand', category:'Art & FX', image:61, preview:'/portfolio/arcane-hand-preview.mp4', video:{src:'/portfolio/arcane-hand.mp4', poster:'/portfolio/page-61.webp', width:1080, height:1080}, gallery:[61], tools:'Blender', description:'A low-poly shading study built around a luminous orb. Blue light defines the edges of the hand, and the process board includes solid and wireframe views.' },
  { slug:'fx-simulation', title:'FX & Simulation', category:'Art & FX', image:'/portfolio/fx-simulation-main.webp', gallery:[], clips:[
    {src:'/portfolio/fx-simulation-1.mp4', poster:'/portfolio/fx-simulation-1.jpg', width:1920, height:1080, label:'FX simulation 1'},
    {src:'/portfolio/fx-simulation-2.mp4', poster:'/portfolio/fx-simulation-2.jpg', width:1920, height:1080, label:'FX simulation 2'},
  ], tools:'Blender', description:'Effects studies in rigid-body collisions, liquid spray, and ground impact. I tested timing, debris, and splash behavior through successive passes.', sections:[
    { id:'rigid-body', title:'Rigid Body & Liquid Spray', text:'Tested how solid objects fall and collide with a liquid splash, tweaking the speed and spray so the movement feels weighty and natural.', image:'/portfolio/fx-rigid-body.webp' },
    { id:'ground-impact', title:'Ground Impact & Progression', text:'Created the ground impact effect from scratch and tested it step by step, building up the cracks and debris from early tests to the final shot.', image:'/portfolio/fx-ground-impact.webp' },
  ] },
  { slug:'festive-mechanics', title:'Festive Mechanics', category:'Motion', image:69, video:{src:'/portfolio/festive-mechanics.mp4', poster:'/portfolio/page-69.webp', width:1920, height:1080}, turnaroundSlides:[
    { src:'/portfolio/festive-wireframe.webp', label:'Wireframe' },
    { src:'/portfolio/festive-final.webp', label:'Final Render' },
  ], gallery:[], tools:'Blender, Cycles', description:'A satisfying mechanical loop animation created in Blender, focusing on precision timing and synchronized motion with a hard-surface track and festive props.', processSteps:[
    { title:'Modeling', tools:'Blender', text:'Hard-surface modeling for the track system and festive props.' },
    { title:'Animation', tools:'Blender', text:'Constraint-based animation to ensure perfect looping and mechanical weight.' },
    { title:'Rendering', tools:'Cycles', text:'Rendered in Cycles, utilizing high-quality materials to achieve realistic reflections on the ornaments and terrazzo textures on the surfaces.' },
  ], frameSet: Array.from({length: 12}, (_, i) => '/portfolio/festive-frame-' + String(i + 1).padStart(2, '0') + '.webp') },
  { slug:'rose-gold-kinetics', title:'Rose Gold Kinetics', category:'Motion', image:71, preview:'/portfolio/rose-gold-kinetics-preview.mp4', video:{src:'/portfolio/rose-gold-kinetics.mp4', poster:'/portfolio/page-71.webp', width:1920, height:1080}, turnaroundSlides:[
    { src:'/portfolio/rosegold-wireframe.webp', label:'Wireframe' },
    { src:'/portfolio/rosegold-final.webp', label:'Final Render' },
  ], gallery:[], tools:'Blender', description:'A minimalist 3D loop exploring pastel pink and rose gold aesthetics, custom metallic shaders, and synchronized mechanical rhythm.', processSteps:[
    { title:'Aesthetic', tools:'Blender', text:'Focused on a strict pastel pink and rose gold color palette to create a calming, unified visual.' },
    { title:'Materials', tools:'Blender', text:'Created custom metallic shaders to achieve the rose gold sheen, balancing roughness and specularity to separate foreground elements from the background.' },
    { title:'Animation', tools:'Blender', text:'Utilized precision keyframing to synchronize the conveyor movement with the overhead mechanism for a seamless loop.' },
  ], frameSet: Array.from({length: 12}, (_, i) => '/portfolio/rosegold-frame-' + String(i + 1).padStart(2, '0') + '.webp') },
  { slug:'perpetual-ping-pong', title:'Perpetual Ping Pong', category:'Motion', image:73, video:{src:'/portfolio/perpetual-ping-pong.mp4', poster:'/portfolio/page-73.webp', width:1920, height:1080}, turnaroundSlides:[
    { src:'/portfolio/pingpong-wireframe.webp', label:'Wireframe' },
    { src:'/portfolio/pingpong-final.webp', label:'Final Render' },
  ], gallery:[], tools:'Blender', description:'A kinetic table tennis loop. Object constraints drive the paddle and a curve controls the ball trajectory for a seamless reset.', processSteps:[
    { title:'Rigging', tools:'Blender', text:'Utilized object constraints to attach the paddle to the rotating mechanism while maintaining realistic mechanical motion.' },
    { title:'Animation', tools:'Blender', text:'Animated the ball trajectory along a Curve path using path constraints rather than rigid-body physics for 100% control over arc, timing, and a seamless loop reset.' },
    { title:'Rendering', tools:'Blender', text:'Rendered in Blender with a minimalist studio setup, contrasting the wood and rubber textures against a clean matte backdrop.' },
  ], frameSet: Array.from({length: 12}, (_, i) => '/portfolio/pingpong-frame-' + String(i + 1).padStart(2, '0') + '.webp') },
];

export const artwork = image => typeof image === 'number' ? '/portfolio/page-' + image + '.webp' : image;
