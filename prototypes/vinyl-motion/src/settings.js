export const format = {width:1920, height:1080, fps:30, durationInFrames:150};
export const paper = {light:'#ece9e1', dark:'#d4d0c5', ink:'#171817', rule:'#77756e'};
export const camera = [
  {frame:0, x:0, y:0, zoom:1},
  {frame:52, x:-35, y:18, zoom:1.15},
  {frame:115, x:0, y:0, zoom:1},
];
export const cameraEase = [0.45, 0, 0.3, 1];

// Path is [origin, first handle, second handle, destination] in scene pixels.
// Spin lists start and end in degrees. Depth is the SVG paint order.
export const records = [
  {id:'01', name:'PHASE', depth:1, radius:217, from:0, to:100,
   path:[[-235,330],[400,90],[184,700],[460,473]], ease:[.29,.01,.25,1],
   spin:[-225,-12], spinEase:[.21,.02,.31,1], scale:[.78,1], label:'#dad6cc', ink:'#171817', mark:0, light:-24},
  {id:'02', name:'FIELD', depth:3, radius:224, from:4, to:108,
   path:[[580,-300],[1010,240],[497,430],[709,580]], ease:[.27,.01,.23,1],
   spin:[238,8], spinEase:[.32,0,.26,1], scale:[1.16,1], label:'#a6aaa5', ink:'#161816', mark:1, light:36},
  {id:'03', name:'MONO', depth:5, radius:242, from:1, to:116,
   path:[[1140,1410],[530,900],[1130,710],[960,452]], ease:[.34,0,.24,1],
   spin:[-322,0], spinEase:[.28,0,.22,1], scale:[.78,1], label:'#efede4', ink:'#191a18', mark:2, light:-12},
  {id:'04', name:'LOOP', depth:4, radius:224, from:8, to:107,
   path:[[2190,865],[1664,260],[1460,778],[1211,580]], ease:[.26,0,.29,1],
   spin:[290,-10], spinEase:[.26,0,.3,1], scale:[1.18,1], label:'#d3d1c6', ink:'#161816', mark:3, light:65},
  {id:'05', name:'ECHO', depth:2, radius:217, from:12, to:104,
   path:[[1780,-300],[1890,396],[1620,265],[1460,473]], ease:[.24,0,.27,1],
   spin:[-175,13], spinEase:[.3,0,.33,1], scale:[.80,1], label:'#aaa9a1', ink:'#171817', mark:4, light:-63},
];
