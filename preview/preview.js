const {cell, columns, rows, scenes, mapBase} = window.innCollection;
const select = document.querySelector('#scene');
const map = document.querySelector('#map');
const status = document.querySelector('#status');
const token = document.querySelector('#token');
const doorLayer = document.querySelector('#doors');
const doorControls = document.querySelector('#door-controls');
const grid = document.querySelector('#grid');
const moves = {ArrowUp:[0,-1], ArrowDown:[0,1], ArrowLeft:[-1,0], ArrowRight:[1,0]};
let scene, position, doorStates;

const doorLabel = id => id.split('_').map((word,index) =>
  index===0 ? word[0].toUpperCase()+word.slice(1) : word).join(' ') +
  (id.includes('gate') || id.endsWith('door') ? '' : ' door');

function draw() {
  token.setAttribute('transform', 'translate(' + position.map(n => (n+.5)*cell).join(' ') + ')');
  doorLayer.replaceChildren();
  for (const [x1,y1,x2,y2,id] of scene.walls) {
    if (!id) continue;
    document.getElementById(id).setAttribute('aria-pressed', String(Boolean(doorStates[id])));
    const line = document.createElementNS('http://www.w3.org/2000/svg','line');
    const openX = x1 + (y1===y2 ? 0 : .72);
    const openY = y1 + (x1===x2 ? 0 : -.72);
    const coords = [x1,y1,doorStates[id] ? openX : x2,doorStates[id] ? openY : y2];
    ['x1','y1','x2','y2'].forEach((key,i) => line.setAttribute(key,coords[i]*cell));
    line.setAttribute('stroke', doorStates[id] ? '#aed3a1' : '#efab68');
    line.setAttribute('stroke-width','11');
    line.setAttribute('stroke-linecap','round');
    doorLayer.append(line);
  }
}

function setGrid(enabled) {
  grid.setAttribute('aria-pressed', String(enabled));
  map.src = mapBase + scene.maps[enabled ? 'grid' : 'gridless'];
}

function reset() {
  position = [...scene.spawn];
  doorStates = {};
  setGrid(true);
  status.textContent = scene.id === 'inn_hall' ? 'You are outside the front door.' : 'Token moved to the starting square.';
  draw();
}

function changeScene() {
  scene = scenes.find(item=>item.id===select.value);
  document.querySelector('#description').textContent = scene.description;
  map.alt = scene.title + ' battle map';
  doorControls.replaceChildren();
  for (const id of scene.walls.map(wall=>wall[4]).filter(Boolean)) {
    const button = document.createElement('button');
    button.id = id;
    button.textContent = doorLabel(id);
    button.addEventListener('click',()=>{
      doorStates[id] = !doorStates[id];
      status.textContent = doorLabel(id) + (doorStates[id] ? ' opened.' : ' closed.');
      draw();
    });
    doorControls.append(button);
  }
  reset();
}

function move(key) {
  const [dx,dy] = moves[key];
  const [x,y] = position;
  const nx = x+dx, ny = y+dy;
  if (nx<0 || ny<0 || nx>=columns || ny>=rows) {
    status.textContent = 'You reached the edge of the map.';
    return;
  }
  const barrier = scene.walls.find(([x1,y1,x2,y2,id]) => {
    if (id && doorStates[id]) return false;
    return dx ? x1===x2 && x1===Math.max(x,nx) && y>=y1 && y<y2
              : y1===y2 && y1===Math.max(y,ny) && x>=x1 && x<x2;
  });
  if (barrier) {
    status.textContent = barrier[4] ? doorLabel(barrier[4]) + ' is closed.' : 'A wall blocks the way.';
    return;
  }
  position = [nx,ny];
  status.textContent = 'Column ' + (nx+1) + ', row ' + (ny+1) + '.';
  draw();
}

grid.addEventListener('click', () => setGrid(grid.getAttribute('aria-pressed') !== 'true'));
document.querySelector('#reset').addEventListener('click', reset);
document.querySelectorAll('[data-key]').forEach(button =>
  button.addEventListener('click', () => move(button.dataset.key)));
document.addEventListener('keydown', event => {
  if (event.target === select || !Object.hasOwn(moves,event.key) ||
      event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  move(event.key);
});
select.append(...scenes.map(({id,title})=>new Option(title,id)));
select.addEventListener('change', changeScene);
changeScene();

const thumbs = document.querySelectorAll('[data-map]');
function markMap() { thumbs.forEach(b => b.setAttribute('aria-current', String(b.dataset.map === select.value))); }
thumbs.forEach(b => b.addEventListener('click', () => {
  select.value = b.dataset.map; changeScene(); markMap(); select.focus(); map.scrollIntoView({block:'center'});
}));
select.addEventListener('change', markMap); markMap();
