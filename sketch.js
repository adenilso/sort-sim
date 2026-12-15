let canvasW;
let canvasH;
let arrayH;

let history = [];
let maxHistory = 50;

let states;
let snaps = [];
let nSl;
let aSl;
let bSl;
let cSl;
let dSl;
let restartBt;
let method;
let gen;
let txtInfo;
let accInfo;
let time;
let stable;
let showValues;
let showIndex;
let showColor;
let compareCmp;
let compareCopies;
let compareMem;
let noStep;
let fr;
let eachStep;
let eachStepTxt;
let numMethods = 1;
const maxMethods = 7;
let selectedCanvas = 0;
let adjustBt;
let adjustBtMap;
let salt = "AllDayAllDay";

let paramsTxt;
let getUrlTxt;

let playing = false;

let canvases = []
let logEl;

var showLames = {steps: true, cmps: true, copies: true, mem: true};

let colors = [
	('#77FF00'), 
	('#FF0077'), 
	('#FF7700'),
	('#FF0088'), 
	('#00FF77'), 
	('#FF7700'), 
	('#FAF7A0'), 
]; 

let addMethodBt;
let removeMethodBt;

function setup() {
	noLoop();
	canvasW = windowWidth;
	arrayH = 135;
	canvasH = (arrayH) + 100;
	
	frameRate(5);
	canvas = createCanvas(canvasW, computeHeight(canvasH, showLames, 1));
	canvas.mousePressed(mousePressedOnCanvas);
	canvas.parent('sketch-holder');

	customButton("restart", () => {restartAll();}, 'btn-warning', "run-btn");
	if(isMobile.any()) createElement('br').parent('run-btn');
	eachStep = 1;
	let steps = [1, 10, 100, 1000, 10000];
	steps.forEach((s) => customButton("step +" + s, () => {eachStep = s; step();}, 'btn-warning', 'run-btn'));
	if(isMobile.any()) createElement('br').parent('run-btn');
	steps.forEach((s) => customButton("play +" + s, () => {eachStep = s; play();}, 'btn-warning', 'run-btn'));
	customButton('rollback', () => {rollback();}, 'btn-warning', 'run-btn');
	customButton('until step#:', () => {runUntilStep(stepNum.value() || 0);}, 'btn-warning', 'run-btn');
	stepNum = createInput('0');
	stepNum.parent('run-btn');
	if(isMobile.any()) createElement('br').parent('run-btn');
	customButton("snapshot (C-B)", () => {takeSnapshot();}, 'btn-warning', 'run-btn');
	if (!isMobile.any()) {
	//	customButton("to clipboard (C-C)", () => {copyToClipboard();}, 'btn-warning', 'run-btn');
	//	customButton("from clipboard (C-V)", () => {pasteFromClipboard();}, 'btn-warning', 'run-btn');
	}
	if(isMobile.any()) createElement('br').parent('run-btn');
	customButton("stop", () => {stop();}, 'btn-warning', 'run-btn');
	getUrlTxt = createElement('a');
	getUrlTxt.attribute('target', '_blank');
	getUrlTxt.parent('run-btn');

	customButton(">", () => {frameRate(1); }, 'btn-info', 'fr-btn');
	customButton(">>", () => {frameRate(5); }, 'btn-info', 'fr-btn');
	customButton(">>>", () => {frameRate(10);}, 'btn-info', 'fr-btn');
	customButton(">>>>", () => {frameRate(20);}, 'btn-info', 'fr-btn');
	customButton(">>>>>", () => {frameRate(30);}, 'btn-info', 'fr-btn');

	customButton('+ Array', addCanvas, 'btn-success', 'array-btn'); 
	customButton('- Array', removeCanvas, 'btn-danger', 'array-btn'); 
	//let methods = ['Bubble', 'Insertion', 'Selection', 'Heap', 'Merge', 'Shell', 'Quick', 'Counting', 'Radix'];
	// let methods = ['Bubble', 'Insertion', 'Selection', 'Heap', 'Merge', 'Shell', 'Quick', 'Quick3'];
	// let methods = ['Bubble', 'Insertion', 'Selection', 'Merge', 'Heap', 'Shell', 'Quick', 'Counting', 'Radix'];
	// let methods = ['Bubble', 'Insertion', 'Selection', 'MergeNR', 'Merge', 'Heap', 'Shell', 'Quick', 'Counting', 'Radix'];
	let methods = ['Bubble', 'Insertion', 'Selection', 'MergeNR', 'Merge', 'Heap', 'Shell', 'Quick', 'Quick3', 'Counting', 'Radix'];
	method = createRadio();
	methods.forEach((m) => {
		customButton(m, () => {method.value(m); changeMethod(m);}, 'btn-warning', 'sort-btn');
		method.option(m);
	});
	method.option('Selection').checked = true;
	method.hide();
	
	//let vectorTypes = ['Random', 'Sorted', 'Inversely Sorted', 'Nearly Sorted', 'Few Values', 'Partially Sorted', 'Worst Case'];
	let vectorTypes = ['Random', 'Sorted', 'Inversely Sorted', 'Nearly Sorted', 'Few Values', 'Partially Sorted', 'Best Case', 'Worst Case'];
	createElement('br');
	gen = createRadio();
	vectorTypes.forEach((type) => {
		customButton(type, () => {gen.value(type); genChanged();}, 'btn-info', 'vector-btn');
		gen.option(type);
	});
	gen.option('Random').checked = true;
	gen.hide();
/////////
	nSl = createInput('50');
	nSl.id('num-elems');
	nSl.input(() => {generate({all: true});});
	nSl.parent('vector-btn');
	customButton('+ Element', () => { generate({n: '+'}); }, 'btn-success', 'vector-btn');
	customButton('- Element', () => { generate({n: '-'}); }, 'btn-danger', 'vector-btn');
	createElement('br').parent('vector-btn');
	adjustBt = [];
	// customButton('+ Random',() => { generate({random: "+"}); }, 'btn-success', 'vector-btn');
	// customButton('- Random',() => { generate({random: "-"}); }, 'btn-danger', 'vector-btn');
	// customButton('+ Value',() => { generate({values: "+"}); }, 'btn-success', 'vector-btn');
	// customButton('- Value',() => { generate({values: "-"}); }, 'btn-danger', 'vector-btn');
	// customButton('+ Extra',() => { generate({extra: "+"}); }, 'btn-success', 'vector-btn');
	// customButton('- Extra',() => { generate({extra: "-"}); }, 'btn-danger', 'vector-btn');
/////////


	aSl = createInput('0');
	aSl.hide();
	bSl = createInput('0',);
	bSl.hide();
	cSl = createInput('100');
	cSl.hide();
	dSl = createInput('0');
	dSl.hide();
	createElement('span', 'seed (0 for time based):').parent('vector-btn');
	sSl = createInput('1');
	sSl.id('seed');
	sSl.parent('vector-btn');
	sSl.input(() => {generate({seed: true})});
	
	
	stable = createCheckbox('Stable?', true).changed(function () {drawWithouStep();});
	stable.parent('options');
	stable.hide();
	compareCmp = createCheckbox('Compare Cmp?').changed(function () {showLames.cmps = compareCmp.checked(); windowResized();});
	compareCmp.checked(showLames.cmps);
	compareCmp.class('btn btn-success');
	compareCmp.parent('options');
	compareCopies = createCheckbox('Compare Copies?').changed(function () {showLames.copies = compareCopies.checked(); windowResized();});
	compareCopies.checked(showLames.copies);
	compareCopies.class('btn btn-success');
	compareCopies.parent('options');
	compareMem = createCheckbox('Compare Mem?').changed(function () {showLames.mem = compareMem.checked(); windowResized();});
	compareMem.checked(showLames.mem);
	compareMem.class('btn btn-success');
	compareMem.parent('options');
	showValues = createCheckbox('Show Values?').changed(function () {drawWithouStep();});
	showValues.class('btn btn-success');
	showValues.parent('options');
	showIndex = createCheckbox('Show Index?').changed(function () {drawWithouStep();});
	showIndex.class('btn btn-success');
	showIndex.parent('options');
	showColor = createCheckbox('Show Color?').changed(function () {drawWithouStep();});
	showColor.class('btn btn-success');
	showColor.parent('options');
	showColor.checked(true);
	logEl = createElement('p', 'teste');
	logEl.parent('log-txt');

	states = [];
	params = getURLParams();
	console.log(params);
	if (params && params.q) {
		createMethodCanvasesFromParams(base642state(params.q), canvasW, canvasH);
	} else {
		createMethodCanvases(numMethods, canvasW, canvasH);
	}
	noStep = true;
	document.body.addEventListener("keydown", (e) => keydownOnCanvas(e),false);
}

function restartAll() {
	noStep = true;
	stop();
	var sels = canvases.map(c => c.selected);
	canvases.forEach(c => c.selected = true);
	//generate({params: true});
	generate({});
	canvases.forEach(c => c.selected = false);
	for(let i = 0; i < canvases.length; i++) {
		canvases[i].selected = sels[i];
	}
	drawWithouStep();
}

function computeHeight(canvasH, showLames, n) {
	let h = canvasH + 10;
	if (showLames.steps) {
		h += 50;
	}
	if (showLames.cmps) {
		h += (1 + n) * 10;
	}
	if (showLames.copies) {
		h += (1 + n) * 10;
	}
	if (showLames.mem) {
		h += (1 + n) * 10;
	}
	return h;
}

function addCanvas() {
	if (numMethods < maxMethods) {
		numMethods += 1; 
		createMethodCanvases(numMethods, canvasW, canvasH); 
		noStep = true;
		resizeCanvas(canvasW, computeHeight(canvasH, showLames, states.length));
		restartAll();
	} 
} 

function removeCanvas() {
	if (numMethods > 1) { 
		numMethods -= 1; 
		createMethodCanvases(numMethods, canvasW, canvasH);
		noStep = true;
		resizeCanvas(canvasW, computeHeight(canvasH, showLames, states.length));
		restartAll();
	}
} 

function play() {
	playing = true;
	loop();
}

function stop() {
	playing = false;
	noLoop();
}

function togglePlay() {
	if (playing) {
		stop();
	} else {
		play();
	}
}

function step() {
	draw();
}

function selectCanvas(n) {
	if (n < canvases.length) {
		for(let i = 0; i < canvases.length; i++) {
			canvases[i].selected = false;
		}
		canvases[n].selected = true; 
		selectedCanvas = n;
	}
	drawWithouStep();
}

var isMobile = {
    Android: function() {
        return navigator.userAgent.match(/Android/i);
    },
    BlackBerry: function() {
        return navigator.userAgent.match(/BlackBerry/i);
    },
    iOS: function() {
        return navigator.userAgent.match(/iPhone|iPad|iPod/i);
    },
    Opera: function() {
        return navigator.userAgent.match(/Opera Mini/i);
    },
    Windows: function() {
        return navigator.userAgent.match(/IEMobile/i);
    },
    any: function() {
        return (isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows());
    }
};

function keydownOnCanvas(e) {
	e = e || window.event;
	var key = e.key; // keyCode detection
	var ctrl = e.ctrlKey ? e.ctrlKey : ((key === 17) ? true : false); // ctrl detection
	const mapCtrl = [
		{key: "v", func: pasteFromClipboard}, 
		{key: "c", func: copyToClipboard}, 
		{key: "s", func: takeSnapshot},
		{key: ">", func: togglePlay},
		{key: ".", func: step},
		{key: "+", func: addCanvas},
		{key: "=", func: addCanvas},
		{key: "-", func: removeCanvas},
		{key: "1", func: () => {selectCanvas(0);}},
		{key: "2", func: () => {selectCanvas(1);}},
		{key: "3", func: () => {selectCanvas(2);}},
		{key: "4", func: () => {selectCanvas(3);}},
		{key: "5", func: () => {selectCanvas(4);}},
		{key: "6", func: () => {selectCanvas(5);}},
		{key: "7", func: () => {selectCanvas(6);}},
	];
	const mapSimple = [
		{key: "+", func: () => {generate({n: "+"})}},
		{key: "=", func: () => {generate({n: "+"})}},
		{key: "-", func: () => {generate({n: "-"})}},
		{key: "b", func: () => {m = "Bubble"; method.value(m); changeMethod(m);}},
		{key: "i", func: () => {m = "Insertion"; method.value(m); changeMethod(m);}},
		{key: "s", func: () => {m = "Selection"; method.value(m); changeMethod(m);}},
		{key: "h", func: () => {m = "Heap"; method.value(m); changeMethod(m);}},
		{key: "m", func: () => {m = "Merge"; method.value(m); changeMethod(m);}},
		{key: "e", func: () => {m = "Shell"; method.value(m); changeMethod(m);}},
		{key: "q", func: () => {m = "Quick"; method.value(m); changeMethod(m);}},
		{key: "c", func: () => {m = "Counting"; method.value(m); changeMethod(m);}},
		{key: "r", func: () => {m = "Radix"; method.value(m); changeMethod(m);}},
	];
	var m = mapCtrl.filter(e => (e.key == key));
	if (m.length > 0 && ctrl) {
		m[0].func();
		e.preventDefault();
		return e;
	}
	var m = mapSimple.filter(e => (e.key == key));
	if (m.length > 0 && !ctrl) {
		m[0].func();
		e.preventDefault();
		return e;
	}
}

function mousePressedOnCanvas() {
	if (mouseY < canvasH) {
		let c = int(numMethods * mouseX / canvasW); 
		let ctrl = keyIsDown(CONTROL);
		if(!ctrl) { 
			selectCanvas(c);
		} else if (canvases.length > 1) {
			canvases[c].selected = !canvases[c].selected; 
		} else {
			canvases[0].selected = true;
		}
		drawWithouStep();
	} else if (Math.abs(mouseY - (canvasH + 40)) < 15) {
		let factor;
		let steps = Math.max(Math.max(...snaps.map((s) => s.pos)), Math.max(...states.map(s => s.meta.step)));
		if (steps < 0.9 * canvasW) {
			factor = 1;
		} else {
			factor = (0.9 * canvasW / steps);
		}
		let clickStep = (mouseX - 50) / factor;
		let snap = snaps.filter(s => (Math.abs(s.pos - clickStep) < 10 / factor));
		if (snap.length > 0) {
			states = JSON.parse(snap[0].state);
			history = [];
		}
		drawWithouStep();
	}
}

function windowResized() {
	canvasW = windowWidth;
	noStep = true;
	resizeCanvas(canvasW, computeHeight(canvasH, showLames, states.length));
	createMethodCanvases(numMethods, canvasW, canvasH, false);
	drawWithouStep();
}

function takeSnapshot() {
	let numSnaps = snaps.length;
	let pos = Math.max(...states.map((s) => s.meta.step));
	if (! snaps.some(s => (pos == s.pos))) {
		snaps.push({pos: pos, text: "s" + numSnaps, state: JSON.stringify(states)});
		drawWithouStep();
	}
}

function copyToClipboard() {
	let text = JSON.stringify(states);
	let md5 = CryptoJS.MD5(text + salt).toString();
	let tocopy = encodeURI(JSON.stringify({states: text, md5: md5}));
	navigator.clipboard.writeText(tocopy).then(function() {
	}, function(err) {
	});
}

function pasteFromClipboard() {
	let text;
	navigator.clipboard.readText().then(function(t) { 
		let ns;
		try {
			ns = JSON.parse(decodeURI(t));
		}
		catch(e) {
			ns = undefined;
		} 
		if (ns) {
			text = ns.states;
	
			let md5 = CryptoJS.MD5(text + salt).toString();
			if (md5 == ns.md5) {
				let sts = JSON.parse(text);
				if(sts.every(s => (s.st != ""))) {
					numMethods = sts.length;
					createMethodCanvases(numMethods, canvasW, canvasH);
					states = sts;
					drawWithouStep();
				}
			}
		}
	}, function(err) {
	});
}

function customButton(name, action, classes, p) {
	bt = createElement('div', name)
	bt.mousePressed(action);
	bt.class('btn btn-lg ' + (classes || 'btn-info'));
	if (p) {
		bt.parent(p);
	}
}

function genChanged() {
	let opt = gen.value();
	let n = int(nSl.value());
	switch(opt) {
		case 'Random':
			aSl.value(10); bSl.value(0); cSl.value(n*10); dSl.value(0);
		break;
		case 'Sorted':
			aSl.value(10); bSl.value(10); cSl.value(0); dSl.value(0);
		break;
		case 'Inversely Sorted':
			aSl.value(n*10); bSl.value(-10); cSl.value(0); dSl.value(0);
		break;
		case 'Nearly Sorted':
			aSl.value(10); bSl.value(10); cSl.value(50); dSl.value(0);
		break;
		case 'Few Values':
			aSl.value(1); bSl.value(0); cSl.value(4); dSl.value(0);
		break;
		case 'Partially Sorted':
			aSl.value(10); bSl.value(10); cSl.value(0); dSl.value(Math.min(int(n/2), 10));
		break;
	}
	generate({params: true});
}

function changeMethod(m) {
	let hadB = states.some(s => s.b);
	generate({m: m});
	let hasB = states.some(s => s.b);
	//if ((hadB && !hasB) || (!hadB && hasB)) {
	if (hadB !== hasB) {
		if (hasB) {
			canvasH = arrayH * 3;
		} else {
			canvasH = (arrayH) + 100;
		}
		windowResized();
	}
}

function generate(changes) {
	noLoop();
	generateV(changes); 
	snaps = [];
	history = [];
	drawWithouStep();
}

function createMethodCanvasesFromParams(params, cW, cH) {
	params = params.slice(0, maxMethods);
	numMethods = params.length;
	createMethodCanvases(numMethods, cW, cH);
	for(let i = 0; i < numMethods; i++) {
		states[i].gen = params[i].gen;
		nSl.value(states[i].gen.n);
		sSl.value(states[i].gen.s);
	}
	var sels = canvases.map(c => c.selected);
	canvases.forEach(c => c.selected = true);
	generate({});
	//restartAll();
	let hasB = states.some(s => s.b);
	if (hasB) {
		canvasH = arrayH * 3;
	} else {
		canvasH = (arrayH) + 100;
	}
	windowResized();
	let step = Math.max(...params.map(e => e.step));
	for(let i = 0; i < step; i++) {
		stepV();
	}
}

function createMethodCanvases(numMethods, canvasW, canvasH, regenerate = true) {
	let selected = undefined;
	for(let i = 0; i < canvases.length; i++) {
		if (canvases[i].selected) {
			 selected = states[i].gen;
		}
	}
	canvases = [];
	for(let i = 0; i < numMethods; i++) {
		let graphic = createGraphics(canvasW, canvasH);
		canvases.push({x: i * (canvasW / numMethods), y: 0, w: canvasW / numMethods, h: canvasH, g: graphic, selected: false, color: colors[i]});
	}
	if (selectedCanvas >= numMethods) {
		selectedCanvas = 0;
	}
	canvases[canvases.length - 1].selected = true;
	
	if (regenerate) {
		if (selected) {
			generateV({copy: selected});
		} else {
			generateV({all: true});
		}
	}
	drawWithouStep();
	noLoop();
}

function stepV() {
	let each = eachStep;
	if (states.length == 1) {
		for(let i = 0; i < each; i++) {
			pushState(states);
			let state = states[0];
			if (state.st != "done") {
				let m = state.meta.name;
				state = oneStep(m, state);
				state.meta.step += 1;
			}
			states[0] = state;
		}
	} else {
		for (let e = 0; e < each; e++) {
			let numDoneBefore = states.filter(s => s.st == "done").length;
			pushState(states);
			for (let j = 0; j < states.length; j++) {
				let state = states[j];
				if (state.st != "done") {
					let newStep = state.meta.step + 1;
					while (state.st != "done" && state.meta.copy + state.meta.cmp < newStep) {
						let m = state.meta.name;
						state = oneStep(m, state);
					}
					state.meta.step = Math.min(state.meta.copy + state.meta.cmp, newStep);
				}
				states[j] = state;
			}
			let numDoneAfter = states.filter(s => s.st == "done").length;
			if (numDoneBefore != numDoneAfter) {
				takeSnapshot();
			}
		}
	}
}

function oneStep(m, state) {
	let mf = {
		"Bubble": stepBubble,
		"Insertion": stepInsertion,
		"Selection": stepSelection,
		"Heap": stepHeap,
		"Merge": stepMerge,
		"MergeNR": stepMergeNR,
		"Shell": stepShell,
		"Quick": stepQuick,
		"Quick3": stepQuick3,
		"Counting": stepCounting,
		"Radix": stepRadix,
	};
	if (mf[m]) {
		return mf[m](state);
	} else {
		return undefined;
	}
}

function oneInit(m, v) {
	let mf = {
		"Bubble": initBubble,
		"Insertion": initInsertion,
		"Selection": initSelection,
		"Heap": initHeap,
		"Merge": initMerge,
		"MergeNR": initMergeNR,
		"Shell": initShell,
		"Quick": initQuick,
		"Quick3": initQuick3,
		"Counting": initCounting,
		"Radix": initRadix,
	};
	if (mf[m]) {
		return mf[m](v);
	} else {
		return undefined;
	}
}

function rollback() {
	if (history.length > 0) {
		states = JSON.parse(history.pop());
	}
	drawWithouStep();
}

function pushState(states) {
	history.push(JSON.stringify(states));
	if (history.length > maxHistory) {
		history.shift();
	}
}

function runUntilStep(step) {
	for (let j = 0; j < states.length; j++) {
		let state = states[j];
		let m = state.meta.name;
		while(state.st != "done" && state.meta.step < step) {
			if (state.st != "done") {
				state = oneStep(m, state);
				state.meta.step += 1;
			}
		}
		states[j] = state;
	}
	drawWithouStep();
}

function generateV(changes) {
	let m;
	let type;
	let a;
	let b;
	let c;
	let d;
	let s;
	while(states.length > numMethods) {
		states.pop();
	}
	if (states.length < numMethods) {
		n = int(nSl.value() || 0);
		n = Math.min(Math.max(2, n), 2028);
		a = int(aSl.value() || 0);
		b = int(bSl.value() || 0);
		c = int(cSl.value() || 2);
		if (c < 2) {
			c = 2;
		}
		d = int(dSl.value() || 0);
		if (d < 0) {
			d = 0;
		}
		if (d > n) {
			d = n;
		}
		s = int(sSl.value() || 1);
		m = method.value();
		type = gen.value();
		if (changes.copy) {
			n = int(changes.copy.n);
			a = int(changes.copy.a);
			b = int(changes.copy.b);
			c = int(changes.copy.c);
			d = int(changes.copy.d);
			s = int(changes.copy.s);
			m = String(changes.copy.name);
			type = String(changes.copy.type);
		}
		for(let i = states.length; i < numMethods; i++) {
			let v = createVec(n, a, b, c, d, s);
			state = oneInit(m, v);
			state.gen = {name: m, type: type, n: n, a: a, b: b, c: c, d: d, s: s};
			
			state.meta.type = type;
			state.meta.step = 0;
			states[i] = state;
		}
	} else {
		for(let i = 0; i < states.length; i++) {
			if(canvases[i].selected) {
				let state = states[i];
				n = state.gen.n;
				if (changes.all) {
					n = int(nSl.value() || 0);
					n = Math.min(Math.max(2, n), 2028);
				} else if (changes.n) {
					if (changes.n == '+') {
						if (n * 2 < 2**12) { 
							n = n *2; 
						} 
					} else if (changes.n == '-') {
						if (n / 2 > 4 ) { 
							n = int(n / 2); 
						} 
					} else if (changes.n == '=') {
						n = nSl.value(n);
					}
					nSl.value(n);
				}
				a = state.gen.a;
				b = state.gen.b;
				c = state.gen.c;
				d = state.gen.d;
				s = state.gen.s;
				type = state.gen.type;
				if (changes.all || changes.params) {
					a = int(aSl.value() || 0);
					b = int(bSl.value() || 0);
					c = int(cSl.value() || 2);
					if (c < 2) {
						c = 2;
					}
					d = int(dSl.value() || 0);
					if (d < 0) {
						d = 0;
					}
					if (d > n) {
						d = n;
					}
					type = gen.value();
				}
				if (changes.values) {
					if (changes.values == "+") {
						c = 1 + int(c);
					} else if (changes.values == "-") {
						c = Math.max(2, int(c) - 1);
					}
					cSl.value(c);
				}
				if (changes.random) {
					if (changes.random == "+") {
						c = Math.max(2, 2 * c)
					} else if (changes.random == "-") {
						c = Math.max(2, int(c / 2));
					}
					cSl.value(c);
				}
				if (changes.extra) {
					if (changes.extra == "+") {
						 d = Math.max(1, 2 * int(d)); 
					} else if (changes.extra == "-") {
						d = Math.max(0, int(d / 2)); 	
					}
					dSl.value(d);
				}
				if (changes.seed) {
					s = sSl.value();
				}
				m = state.gen.name;
				if (changes.all) {
					m = method.value();
				} else if (changes.m) {
					m = changes.m;
				}
				let v = createVec(n, a, b, c, d, s);
				state = oneInit(m, v);
				state.gen = {name: m, type: type, n: n, a: a, b: b, c: c, d: d, s: s};
				state.meta.type = type;
				state.meta.step = 0;
				states[i] = state;
			}
		}
	}
	return states;
}

function draw() {
	if (!noStep) {
		stepV();
	}
	noStep = false;
	drawWithouStep();
	let allComplete = states.every((s) => (s.st == "done"));
	if (allComplete) {
		stepV();
		drawWithouStep();
		noLoop();
	}
}

function state2base64(states) {
	let sts = states.map(s => (s.gen));
	let obj = sts[0];
	let res = [deepClone(obj)];
	for(let i = 1; i < sts.length; i++) {
		let diff = {};
		obj = deepClone(obj);
		for(let k in sts[i]) {
			if (sts[i][k] !== obj[k]) {
				diff[k] = sts[i][k];
			}
			obj[k] = sts[i][k];
		}
		res.push(diff);
	}
	let step = Math.max(...states.map(s => s.meta.step));
	let b = btoa(JSON.stringify({step: step, gen: res}));
	return(b);
}

function deepClone(s) {
	return JSON.parse(JSON.stringify(s));
}

function base642state(base64) {
	let s = JSON.parse(atob(base64));
	let step = s.step;
	let diff = s.gen;
	let obj = diff[0];
	let res = [deepClone(obj)];
	for(let i = 1; i < diff.length; i++) {
		obj = deepClone(obj);
		for(let k in diff[i]) {
			obj[k] = diff[i][k];
		}
		res.push(obj);
	}
	let sts = res.map(r => ({step: step, gen: r}));
	return(sts);
}

function drawWithouStep() {
	fill(235);
	rect(0, 0, canvasW, canvasH + 300);
	for(let i = 0; i < canvases.length; i++) {
		let canvas = canvases[i];
		let state = states[i];
		drawOneCanvas(canvas, state);
		image(canvas.g, canvas.x, canvas.y);
	}
	drawCmp(states);
	let t = state2base64(states);
	let baseUrl = window.location.origin + window.location.pathname;
	let url = baseUrl + "?q=" + t;
	getUrlTxt.attribute('href', url);
	if (window.history.replaceState) {
		window.history.replaceState({}, "T", url);
	}
	getUrlTxt.class('btn btn-lg btn-success');
	getUrlTxt.html("Clone");
	logEl.html(JSON.stringify(states.map((s) => s.meta)));
}

function drawOneCanvas(canvas, state) {
	let g = canvas.g;
	//g.rect(canvas.x, canvas.y + canvas.h * 0.1, 2, canvas.h * 0.8);
	if(state.st == "done") {
		if (canvas.selected) {
			g.background(210, 210, 210 - 30);
		} else {
			g.background(230, 230, 230 - 30);
		}
	} else {
		if (canvas.selected) {
			g.background(210);
		} else {
			g.background(230);
		}
	}
	let v = state.a.v;
	let max = Math.max(...v);
	let w = canvas.w;
	let h = canvas.h;
	if(state.b) {
		v = state.b.v;
		max = Math.max(max, Math.max(...v));
	}
	drawVec(canvas, state.a, max, 15, 50, w - 30, arrayH, {stable: stable.checked(), values: showValues.checked(), index: showIndex.checked()});
	if(state.b) {
  		drawVec(canvas, state.b, max, 15, 40 + arrayH + 50, w - 30, arrayH, {stable: false, values: showValues.checked(), index: showIndex.checked()});
	}
	if(state.meta) {
		drawMeta(canvas, state);
	}
}

function drawLames(values, x, y, title, done, snaps) {
	let betweenLames = 10;
	let tick = 2;
	let max = Math.max(Math.max(...values), Math.max(...snaps.map((s) => s.pos)));
	let factor;
	if (max < 0.9 * canvasW) {
		factor = 1;
	} else {
		factor = (0.9 * canvasW / max);
	}
	ticks = 0;
	
	for(let i = 0; i < values.length; i++) {
		fill(canvases[i].color);
		rect(x - 9, y + i * betweenLames + 8, 6, 6);
		fill(0);
		rect(x, y + i * betweenLames + 10, 1 + factor * values[i], 3);
		fill(55);
		for(let p = 1; p < values[i]; p *= tick) {
			ticks = Math.max(ticks, p);
			rect(x + factor * p, y + i * betweenLames + 8, 2, 7);
		}
		let tip = x + factor * values[i] + 4;
		if (done[i]) {
			fill(canvases[i].color);
			rect(tip, y + i * betweenLames + 8, 6, 6);
			tip += 8;
		}
		push();
			fill(0);
			textSize(12);
			textAlign(LEFT, CENTER);
			text(values[i], tip, y + i * betweenLames + 11);
		pop();
		
	}
	textAlign(CENTER);
	fill(0);
	let cnt = 0;
	while(factor * ticks > 30) {
		text(ticks, x + factor * ticks, y + 3);
		cnt += 1;
		ticks /= tick;
	}
	for(let i = 0; i < snaps.length; i++) {
		let pos = snaps[i].pos;
		let t = snaps[i].text;
		let tw = textWidth(t) + 4;
		let ta = textAscent();
		let td = textDescent();
		fill(0);
		rect(x + factor * pos, y + 10, 2, 20 - ta); 
		fill(235, 215, 235, 200);
		rect(x + factor * pos - tw / 2, y + 30 - ta, tw, ta + td);
		fill(0);
		text(t, x + factor * pos, y + 30);
	}
	fill(0);
	textAlign(RIGHT);
	text(title, x - 15, y + 15);
}

function drawCmp(states) {
	noStroke();
	let cmps = states.map(s => s.meta.cmp);
	let copies = states.map(s => s.meta.copy);
	let mem = states.map(s => s.meta.mem);
	let done = states.map(s => (s.st == "done"));
	let steps = [Math.max(...states.map(s => s.meta.step))];
	let x = 50;
	let y = canvasH + 10;
	if (showLames.steps) {
		drawLames(steps, x, y, 'steps', [done.filter(x => !x).length == 0], snaps);
		y += 50;
	}
	if (showLames.cmps) {
		drawLames(cmps, x, y, 'cmps', done, []);
		y += (1 + states.length) * 10;
	}
	if (showLames.copies) {
		drawLames(copies, x, y, 'copies', done, []);
		y += (1 + states.length) * 10;
	}
	if (showLames.mem) {
		drawLames(mem, x, y, 'mem', done, []);
	}
}
