
let completeColor = "purple";

let epsilon = 0.01;

function gt(a, b) {
	return Math.floor(a) > Math.floor(b);
}

function ge(a, b) {
	return Math.floor(a) >= Math.floor(b);
}

function createVec(n, a, b, c, d, s) {
	if (gen.value() == "Worst Case") {
		if (method.value() == "Quick") {
			let odd = [];
			let even = [0];
			for(let i = 1; i < n; i++) {
				if (i % 2 == 0) {
					let x = even.shift();	
					even.push(x);
					x = even.shift();
					even.push(x);
					even.unshift(i);
				} else {
					odd.push(i);
				}
			}
			if(n % 2 == 0) {
				let x = even.shift();
				even.push(x);
			}
			let v = odd;
			for(let i = 0; i < even.length; i++) {
				v.push(even[i]);
			}
			for(let i = 0; i < v.length; i++) {
				v[i] += (epsilon * i) / n;
			}
			return v;
		} else if (method.value() == "Heap") {
			let v = [];
			for(let i = 1; i <= n; i++) {
				let x = i;
				v.push(x);
			}
			for(let i = 0; i < v.length; i++) {
				v[i] += (epsilon * i) / n;
			}
			return v;
		} else if (method.value() == "Insertion" || method.value() == "Shell" || method.value() == "Bubble" || method.value() == "Selection" || method.value() == "Merge" || method.value() == "Counting" || method.value() == "Radix") {
			let v = [];
			for(let i = 1; i <= n; i++) {
				let x = n - i;
				v.push(x);
			}
			for(let i = 0; i < v.length; i++) {
				v[i] += (epsilon * i) / n;
			}
			return v;
		}
	} else if (gen.value() == "Best Case") {
		if (method.value() == "Insertion" || method.value() == "Shell" || method.value() == "Bubble" || method.value() == "Selection" || method.value() == "Merge" || method.value() == "Counting" || method.value() == "Radix" || method.value() == "Quick" || method.value() == "Quick3") {
			let v = [];
			for(let i = 1; i <= n; i++) {
				let x = i;
				v.push(x);
			}
			for(let i = 0; i < v.length; i++) {
				v[i] += (epsilon * i) / n;
			}
			return v;
		} else if (method.value() == "Heap") {
			let v = [];
			for(let i = 1; i <= n; i++) {
				let x = n - i;
				v.push(x);
			}
			for(let i = 0; i < v.length; i++) {
				v[i] += (epsilon * i) / n;
			}
			return v;
		}
	} 
	if (s != 0) {
		randomSeed(s);
	}
	if (gen.value() == "Random") {
		a = 1;
		b = 0;
		c = n * 2;
		d = 0;
	}
	if (gen.value() == "Partially Sorted") {
		a = 1;
		b = 1;
		c = 1;
		d = 10;
		//if (d > n / 2) {
		//	d = int(n / 2);
		//}
	}
	if (gen.value() == "Nearly Sorted") {
		a = 1;
		b = 1;
		c = 10;
		d = 0;
		//if (d > n / 2) {
		//	d = int(n / 2);
		//}
	}
	let v = [];
	for(let i = 0; i < n - d; i++) {
		let x = a + b * i + int(random(c));
		v.push(x);
	}
	for(let i = 0; i < d; i++) {
		let x = int(a + random(b * n + c));
		v.push(x);
	}
	for(let i = 0; i < n; i++) {
		v[i] += (epsilon * i) / n;
	}
	console.log({params: [n, a, b, c, d], vec: v});
	return v;
}

function getColor(st, i) {
	if (showColor.checked()) {
		for(let va in st.vars) {
			if (i == st.vars[va]) {
				if (st.colors[va]) {
					return color(st.colors[va]);
				}
			}
		}
	}
	return color("black");
}

function isSorted(v) {
	for(let i = 1; i < v.length; i++) {
		if (!ge(v[i], v[i-1])) {
			return false;
		}
	}
	return true;
}

function drawVec(canvas, st, max, x, y, w, h, options) {
	let g = canvas.g;
	g.noStroke();
	let vec = st.v;
	let step = w / (vec.length + 1);
	for(let i = 0; i < vec.length; i++) {
		let val = vec[i];
		if (val > 0) {
			let tx = x + step * i;
			let ty = y;
			let tw = 0.9 * step;
			let th;
			th = (val * h) / (max);
			g.fill(getColor(st, i));
			g.rect(tx, y + h - th, tw, th);
			if (options.stable) {
				let x = val - Math.floor(val);
				let c = int(255 - 255 * (x / epsilon));
				g.fill(color(c,Math.min(255, c+10), Math.min(255, c+5)));
				g.rect(tx, y + h + 5, tw, 10);
			}
			if (options.index) {
				g.textAlign(CENTER);
				g.fill(color('black'));
				g.text(i, tx + 0.45 * step, y + h + 25);
			}
			if (options.values) {
				g.textAlign(CENTER);
				g.fill(color('black'));
				g.text(Math.floor(val), tx + 0.45 * step, y + h - th - 10);
			}
		}
	}
	for(let va in st.vars) {
		let i = st.vars[va];
		let tx = x + step * (i + 0.5);
		g.textAlign(CENTER);
		g.text(st.text[va] || '', tx, y - 10);
	}
}

function drawMeta(canvas, state, txt) {
	let g = canvas.g;
	let w = canvas.w;
	let meta = state.meta;
	meta.sorted = isSorted(state.a.v);
	meta.state = state.st;
	meta.n = state.a.v.length;
	let str = "";
	for(let v in meta) {
		if (v != "name" && v != "type" && v != "n") {
			str += v + ": " + meta[v] + " ";
		}
	}
	g.textAlign(LEFT);
	g.fill(color("black"));
	//g.text(str, 10, 15);
	g.fill(canvas.color);
	g.rect(10, 5, 20, 20);
	g.push();
		//g.translate(30, canvas.h - 50);
		//g.rotate(radians(-90));
		str = meta.name + " / " + meta.type + " / " + meta.n;
		let size = 24;
		g.textSize(size);
		while (size > 8 && g.textWidth(str) + 40 > canvas.w) {
			size -= 2;
			g.textSize(size);
		}
		g.fill("red");
		g.text(str, 40, 25);
		g.pop();
	let mem = meta.mem;
	let y = canvas.h - 10;
	let x = 50;
	let step = (w - 100) / meta.n;
	//g.text("Mem", 10, y);
	//for(let i = mem; i > 0; i -= meta.n) {
	//	let w = Math.min(i, meta.n) * step;
	//	g.rect(x, y, w, 2);
	//	y -= 4;
	//}
	//if (txt) {
	//	txt.html(str);
	//}
	console.log(state);
}

function initBubble(v) {
	stBubble = {
		st: "start",
		a: {v: v, vars: {i: -10, ip: -10, j: v.length - 1}, colors: {i: "blue", ip: "red", j: "black"}, text: {}},
		meta: {name: "Bubble", n: 0, mem: 2, cmp: 0, copy: 0},
	};
	return stBubble;
}

function stepBubble(state) {
	let stat = state.a.status;
	let i = state.a.vars.i;
	let j = state.a.vars.j;
	let v = state.a.v;
	let n = v.length;
	if (state.st == "start") {
		state.st = "pre";
	} else if (state.st == "pre") {
		state.a.vars.i = 0;
		state.a.vars.ip = state.a.vars.i + 1;
		state.a.vars.j = n - 1;
		state.a.vars.last = -1;
		state.st = "cmp";
	} else if (state.st == "cmp") {
		state.meta.cmp += 1;
		if (gt(v[i], v[i+1])) {
			state.st = "swap";
		} else {
			if (i + 1 < j) {
				state.a.vars.i += 1;
				state.a.vars.ip = state.a.vars.i + 1;
				state.st = "cmp";
			} else {
				state.st = "finish";
			}
		}
	} else if (state.st == "swap") {
		state.a.vars.last = i;
		state.meta.copy += 3;
		let tmp = v[i];
		v[i] = v[i+1];
		v[i+1] = tmp;
		state.a.v = v;
		state.st = "cmp";
	} else if (state.st == "finish") {
		let last = state.a.vars.last;
		for(let x = last + 1; x < n; x++) {
			state.a.vars["o" + x] = x;
			state.a.colors["o" + x] = completeColor;
		}
		if (last >= 0) {
			state.a.vars.i = 0;
			state.a.vars.ip = state.a.vars.i + 1;
			state.a.vars.j = last;
			state.a.vars.last = -1;
			state.st = "cmp";
		} else {
			state.a.vars.i = -1;
			state.a.vars.ip = -1;
			state.a.vars.j = -1;
			state.st = "complete";
		}
	} else if (state.st == "complete") {
		let n = v.length;
		state.a.vars = {};
		for(let i = 0; i < n; i++) {
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = completeColor;
		}
		state.st = "done";
	} else if (state.st == "done") {
	}
	return state;
}


function initHeap(v) {
	state = {
		st: "start",
		a: {v: v, vars: {}, colors: {}, text: {}},
		meta: {name: "Heap", n: 0, mem: 3, cmp: 0, copy: 0},
	};
	return state;
}

function stepHeap(state) {
	let v = state.a.v;
	let n = v.length;
	if (state.st == "start") {
		state.st = "pre";
	} else if (state.st == "pre") {
		let p = int(n / 2);
		let c1 = 2 * p + 1;
		let c2 = 2 * p + 2;
		state.a.vars.r = p;
		state.a.vars.p = p;
		state.a.colors.p = "blue";
		state.a.vars.c1 = c1;
		state.a.colors.c1 = "red";
		state.a.vars.c2 = c2;
		state.a.colors.c2 = "red";
		state.st = "cmp";
	} else if (state.st == "cmp") {
		let p = state.a.vars.p;
		let c1 = state.a.vars.c1;
		let c2 = state.a.vars.c2;
		if (c1 < n) {
			if (c2 < n) {
				state.meta.cmp += 2;
				if (gt(v[c2], v[c1])) {
					if (gt(v[c2], v[p])) {
						state.a.colors.c2 = "yellow";
						state.st = "swapc2";
					} else {
						state.st = "otherr";
					}
				} else {
					if (gt(v[c1], v[p])) {
						state.a.colors.c1 = "yellow";
						state.st = "swapc1";
					} else {
						state.st = "otherr";
					}
				}
			} else {
				state.meta.cmp += 1;
				if (gt(v[c1], v[p])) {
					state.a.colors.c1 = "yellow";
					state.st = "swapc1";
				} else {
					state.st = "otherr";
				}
			}
		} else {
			state.st = "otherr";
		}
	} else if (state.st == "otherr") {
		let r = state.a.vars.r;
		if (r > 0) {
			r = r - 1;
			let p = r;
			let c1 = 2 * p + 1;
			let c2 = 2 * p + 2;
			state.a.vars.r = r;
			state.a.vars.p = p;
			state.a.vars.c1 = c1;
			state.a.vars.c2 = c2;
			state.st = "cmp";
		} else {
			state.st = "phase2";
		}
	} else if (state.st == "swapc1") {
		let p = state.a.vars.p;
		let c1 = state.a.vars.c1;
		let c2 = state.a.vars.c2;
		state.meta.copy += 3;
		let tmp = v[p];
		v[p] = v[c1];
		v[c1] = tmp;
		state.a.colors.c1 = "red";
		p = c1;
		c1 = 2 * p + 1;
		c2 = 2 * p + 2;
		state.a.vars.c1 = c1;
		state.a.vars.c2 = c2;
		state.a.vars.p = p;
		state.st = "cmp";
	} else if (state.st == "swapc2") {
		let p = state.a.vars.p;
		let c1 = state.a.vars.c1;
		let c2 = state.a.vars.c2;
		state.meta.copy += 3;
		let tmp = v[p];
		v[p] = v[c2];
		v[c2] = tmp;
		state.a.colors.c2 = "red";
		p = c2;
		c1 = 2 * p + 1;
		c2 = 2 * p + 2;
		state.a.vars.c1 = c1;
		state.a.vars.c2 = c2;
		state.a.vars.p = p;
		state.st = "cmp";
	} else if (state.st == "phase2") {
		state.a.vars.p = 0;
		state.a.colors.s = "green";
		state.a.vars.s = n - 1;
		state.st = "swap0s";
	} else if (state.st == "swap0s") {
		let s = state.a.vars.s;
		let tmp = v[0];
		v[0] = v[s];
		v[s] = tmp;
		state.meta.copy += 3;
		state.a.vars["o" + s] = s;
		state.a.colors["o" + s] = completeColor;
		state.a.colors.s = undefined;
		state.st = "cmpf2";
		let p = 0;
		state.a.vars.p = p;
		let c1 = 2 * p + 1;
		let c2 = 2 * p + 2;
		state.a.vars.c1 = c1;
		state.a.vars.c2 = c2;
		state.a.colors.c1 = (c1 < s)?"red":undefined;
		state.a.colors.c2 = (c2 < s)?"red":undefined;
	} else if (state.st == "cmpf2") {
		let s = state.a.vars.s;
		let p = state.a.vars.p;
		let c1 = state.a.vars.c1;
		let c2 = state.a.vars.c2;
		if (c1 < s) {
			if (c2 < s) {
				state.meta.cmp += 2;
				if (gt(v[c2], v[c1])) {
					if (gt(v[c2], v[p])) {
						state.a.colors.c2 = "yellow";
						state.st = "swapc2f2";
					} else {
						state.st = "otherrf2";
					}
				} else {
					if (gt(v[c1], v[p])) {
						state.a.colors.c1 = "yellow";
						state.st = "swapc1f2";
					} else {
						state.st = "otherrf2";
					}
				}
			} else {
				state.meta.cmp += 1;
				if (gt(v[c1], v[p])) {
					state.a.colors.c1 = "yellow";
					state.st = "swapc1f2";
				} else {
					state.st = "otherrf2";
				}
			}
		} else {
			state.st = "otherrf2";
		}
	} else if (state.st == "swapc1f2") {
		let s = state.a.vars.s;
		let p = state.a.vars.p;
		let c1 = state.a.vars.c1;
		let c2 = state.a.vars.c2;
		state.meta.copy += 3;
		let tmp = v[p];
		v[p] = v[c1];
		v[c1] = tmp;
		state.a.colors.c1 = "red";
		p = c1;
		c1 = 2 * p + 1;
		c2 = 2 * p + 2;
		state.a.vars.c1 = c1;
		state.a.vars.c2 = c2;
		state.a.vars.p = p;
		if (c2 >= s) {
			state.a.colors.c2 = undefined;
			if (c1 >= s) {
				state.a.vars.c2 = undefined;
			}
		}
		state.a.colors.c1 = (c1 < s)?"red":undefined;
		state.a.colors.c2 = (c2 < s)?"red":undefined;
		state.st = "cmpf2";
	} else if (state.st == "swapc2f2") {
		let s = state.a.vars.s;
		let p = state.a.vars.p;
		let c1 = state.a.vars.c1;
		let c2 = state.a.vars.c2;
		state.meta.copy += 3;
		let tmp = v[p];
		v[p] = v[c2];
		v[c2] = tmp;
		state.a.colors.c2 = "red";
		p = c2;
		c1 = 2 * p + 1;
		c2 = 2 * p + 2;
		state.a.vars.c1 = c1;
		state.a.vars.c2 = c2;
		state.a.vars.p = p;
		state.a.colors.c1 = (c1 < s)?"red":undefined;
		state.a.colors.c2 = (c2 < s)?"red":undefined;
		state.st = "cmpf2";
	} else if (state.st == "otherrf2") {
		state.a.vars.p = 0;
		state.a.colors.s = "green";
		let s = state.a.vars.s;
		state.a.vars.s = s - 1;
		if (s > 0) {
			state.st = "swap0s";
		} else {
			state.st = "complete";
		}
	} else if (state.st == "complete") {
		let n = v.length;
		state.a.vars = {};
		for(let i = 0; i < n; i++) {
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = completeColor;
		}
		state.st = "done";
	} else if (state.st == "done") {
	}
	return state;
}

function initInsertion(v) {
	let aux = [];
	for(let i = 0; i < v.length; i++) {
		aux.push(-1);
	}
	state = {
		st: "start",
		a: {v: v, vars: {}, colors: {}, text: {}},
		c: {v: aux, vars: {}, colors: {x: "yellow"}, text: {}},
		meta: {name: "Insertion", n: 0, mem: 3, cmp: 0, copy: 0},
	};
	return state;
}

function stepInsertion(state) {
	let v = state.a.v;
	let n = v.length;
	if (state.st == "start") {
		state.st = "pre";
	} else if (state.st == "pre") {
		let n = v.length;
		let p = 1;
		state.a.vars.p = 1;
		state.a.colors.p = "yellow";
		state.st = "step";
	} else if (state.st == "step") {
		let p = state.a.vars.p;
		let j = p - 1;
		state.meta.copy += 1;
		state.a.vars.x = v[p];
		state.c.v[p-1] = -1;
		state.c.v[p] = v[p];
		state.c.vars.x = p;
		state.a.vars.j = j;
		state.a.vars.j1 = j+1;
		state.a.colors.j1 = "red";
		state.st = "cmp";
	} else if (state.st == "cmp") {
		let j = state.a.vars.j;
		let x = state.a.vars.x;
		if (j >= 0 && gt(v[j], x)) {
			state.meta.cmp += 1;
			state.st = "swap";
		} else {
			if (j >= 0) {
				state.meta.cmp += 1;
			}
			let p = state.a.vars.p;
			p = p + 1;
			state.meta.copy += 1;
			v[j+1] = state.a.vars.x;
			state.c.v[j+1] = -1;
			if (p < n) {
				state.a.vars.p = p;
				state.st = "step";
			} else {
				state.st = "complete";
			}
		}
	} else if (state.st == "swap") {
		let j = state.a.vars.j;
		//state.a.colors.p = "black";
		state.meta.copy += 1;
		state.c.v[j+1] = -1;
		state.c.v[j] = state.a.vars.x;
		v[j+1] = v[j];
		v[j] = state.a.vars.x;
		j = j - 1;
		state.a.vars.j = j;
		state.a.vars.j1 = j + 1;
		state.st = "cmp";
	} else if (state.st == "complete") {
		let p = state.a.vars.p;
		state.c.v[p] = -1;
		state.a.vars = {};
		for(let i = 0; i < n; i++) {
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = completeColor;
		}
		state.st = "done";
	} else if (state.st == "done") {
	}
	return state;
}

function initMergeNR(v) {
	let aux = [];
	for(let i = 0; i < v.length; i++) {
		aux.push(-1);
	}
	state = {
		st: "start",
		a: {v: v, vars: {}, colors: {}, text: {}}, 
		b: {v: aux, vars: {}, colors: {}, text: {}},
		meta: {name: "MergeNR", n: 0, mem: v.length + 7, cmp: 0, copy: 0},
	};
	return state;
}

function stepMergeNR(state) {
	let v = state.a.v;
	if (state.st == "start") {
		state.st = "pre";
	} else if (state.st == "pre") {
		state.a.vars.len = 1;
		state.a.vars.i = 0;
		state.a.colors.i = "red";
		state.st = "init";
		state.b.vars.block = 0;
	} else if (state.st == "init") {
		let n = state.a.v.length;
		let l = state.a.vars.len;
		let c1 = state.a.vars.i;
		let f1 = c1 + l;
		let c2 = c1 + l;
		let f2 = c2 + l
		if (f1 > n) {
			f1 = n;
		}
		if (f2 > n) {
			f2 = n;
		}
		state.a.vars.c1 = c1;
		state.a.vars.f1 = f1;
		state.a.vars.c2 = c2;
		state.a.vars.f2 = f2;
		for(let i = 0; i < n; i++) {
			state.a.colors["a1" + i] = undefined;
			state.a.colors["a2" + i] = undefined;
		}
		for(let i = c1; i < f1; i++) {
			state.a.vars["a1" + i] = i;
			state.a.colors["a1" + i] = "yellow";
		}
		for(let i = c2; i < f2; i++) {
			state.a.vars["a2" + i] = i;
			state.a.colors["a2" + i] = "green";
		}
		state.a.colors.i = undefined;
		state.a.colors.c1 = "blue";
		state.a.colors.c2 = "purple";
		state.st = "cmp";
		state.b.vars.block = 1 - state.b.vars.block;
	} else if (state.st == "cmp") {
		let c1 = state.a.vars.c1;
		let f1 = state.a.vars.f1;
		let c2 = state.a.vars.c2;
		let f2 = state.a.vars.f2;
		let i = state.a.vars.i;
		let n = state.a.v.length;
		if (c1 < f1 || c2 < f2) {
			state.b.vars["o" + i] = i;
			state.b.colors["o" + i] = (state.b.vars.block == 0) ? "black" : "gray";
			if (c1 < f1 && c2 < f2) {
				state.meta.cmp += 1;
				if (gt(v[c1], v[c2])) {
					state.meta.copy += 1;
					state.b.v[i] = v[c2];
					c2 += 1;
				} else {
					state.meta.copy += 1;
					state.b.v[i] = v[c1];
					c1 += 1;
				}
			} else {
				if (c1 < f1) {
					state.meta.copy += 1;
					state.b.v[i] = v[c1];
					c1 += 1;
				}
				if (c2 < f2) {
					state.meta.copy += 1;
					state.b.v[i] = v[c2];
					c2 += 1;
				}
			}
			i += 1;
			state.a.vars.i = i;
			state.a.vars.c1 = c1;
			state.a.vars.c2 = c2;
		} else {
			if (i < n) {
				state.st = "init";
			} else {
				state.st = "finishstep";
			}
		}
	} else if (state.st == "finishstep") {
		let l = state.a.vars.len;
		let n = state.a.v.length;
		state.a.vars.i = 0;
		state.st = "copy";
	} else if (state.st == "copy") {
		let i = state.a.vars.i;
		let l = state.a.vars.len;
		let n = state.a.v.length;
		if (i < n) {
			state.meta.copy += 1;
			state.a.vars["a1" + i] = -1;
			state.a.vars["a2" + i] = -1;
			state.a.v[i] = state.b.v[i];
			state.b.v[i] = -1;
			state.a.vars.i = i + 1;
		} else {
			l *= 2;
			if (l < n) {
				state.a.vars.i = 0;
				state.a.vars.len = l;
				state.st = "init";
			} else {
				state.st = "complete";
			}
		}
	} else if (state.st == "complete") {
		let n = v.length;
		state.a.vars = {};
		for(let i = 0; i < n; i++) {
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = completeColor;
		}
		state.st = "done";
	} else if (state.st == "done") {
	}
	return state;
}


function initMerge(v) {
	let aux = [];
	for(let i = 0; i < v.length; i++) {
		aux.push(-1);
	}
	state = {
		st: "start",
		a: {v: v, vars: {}, colors: {}, text: {}}, 
		b: {v: aux, vars: {}, colors: {}, text: {}},
		meta: {name: "Merge", n: 0, mem: 7, cmp: 0, copy: 0},
	};
	return state;
}

function stepMerge(state) {
	let v = state.a.v;
	if (state.st == "start") {
		state.st = "new_pre";
	} else if (state.st == "new_pre") {
		let f = 0;
		let t = v.length - 1;
		state.a.vars.rec = [{f: f, t: t, p: 0}];
		state.a.vars.f = f;
		state.a.vars.t = t;
		state.a.colors.f = "red";
		state.a.colors.t = "blue";
		state.st = "new_init";
	} else if (state.st == "new_init") {
		if (state.a.vars.rec.length == 0) {
			state.st = "complete"
		} else {
			let h = state.a.vars.rec.length - 1;
			let task = state.a.vars.rec[h];
			let f = task.f;
			let t = task.t;
			let m = int((f + t) / 2);
			let p = task.p;
			state.a.vars.f = f;
			state.a.vars.t = t;
			if (t > f) {
				if (p == 0) {
					task = {f: f, t: m, p: 0};
					state.a.vars.rec.push(task);
					state.st = "new_init";
				} else if (p == 1) {
					task = {f: m+1, t: t, p: 0};
					state.a.vars.rec.push(task);
					state.st = "new_init";
				} else {
					state.a.vars.pos = 0;
					state.a.vars.i = f;
					state.a.vars.j = m + 1;
					state.a.vars.m = m;
					state.a.colors.i = "yellow";
					state.a.colors.j = "yellow";
					state.st = "cmp1";
				}
			} else {
				state.a.vars.rec.pop();
				let h = state.a.vars.rec.length - 1;
				if (h >= 0) {
					state.a.vars.rec[h].p++;
				}
				state.st = "new_init";
			}
		}
	} else if (state.st == "cmp1") {
		let i = state.a.vars.i;
		let j = state.a.vars.j;
		let t = state.a.vars.t;
		let m = state.a.vars.m;
		if (i <= m && j <= t) {
			state.meta.cmp += 1;
			if (v[i] < v[j]) {
				state.st = "movei";
			} else {
				state.st = "movej";
			}
		} else {
			state.st = "cmp2";
		}
	} else if (state.st == "movei") {
		let i = state.a.vars.i;
		let pos = state.a.vars.pos;
		state.b.v[pos] = state.a.v[i];
		state.meta.copy += 1;
		state.a.vars.i++;
		state.a.vars.pos++;
		state.meta.mem = Math.max(state.meta.mem, state.a.vars.pos+7);
		state.st = "cmp1";
	} else if (state.st == "movej") {
		let j = state.a.vars.j;
		let pos = state.a.vars.pos;
		state.b.v[pos] = state.a.v[j];
		state.meta.copy += 1;
		state.a.vars.j++;
		state.a.vars.pos++;
		state.st = "cmp1";
		state.meta.mem = Math.max(state.meta.mem, state.a.vars.pos+7);
	} else if (state.st == "cmp2") {
		let i = state.a.vars.i;
		let m = state.a.vars.m;
		let pos = state.a.vars.pos;
		if (i <= m) {
			state.b.v[pos] = state.a.v[i];
			state.meta.copy += 1;
			state.a.vars.i++;
			state.a.vars.pos++;
			state.meta.mem = Math.max(state.meta.mem, state.a.vars.pos+7);
			state.st = "cmp2";
		} else {
			state.st = "cmp3";
		}
	} else if (state.st == "cmp3") {
		let j = state.a.vars.j;
		let t = state.a.vars.t;
		let pos = state.a.vars.pos;
		if (j <= t) {
			state.b.v[pos] = state.a.v[j];
			state.meta.copy += 1;
			state.a.vars.j++;
			state.a.vars.pos++;
			state.meta.mem = Math.max(state.meta.mem, state.a.vars.pos+7);
			state.st = "cmp3";
		} else {
			state.a.vars.k = state.a.vars.f;
			state.a.colors.k = "white";
			state.a.vars.pos = 0;
			state.st = "copy";
		}
	} else if (state.st == "copy") {
		let k = state.a.vars.k;
		let t = state.a.vars.t;
		if (k <= t) {
			let pos = state.a.vars.pos;
			state.a.v[k] = state.b.v[pos];
			state.meta.copy += 1;
			state.b.v[pos] = -1;
			state.a.vars.k++;
			state.a.vars.pos++;
			state.meta.mem = Math.max(state.meta.mem, state.a.vars.pos+7);
			state.st = "copy";
		} else {
			state.a.vars.rec.pop();
			let h = state.a.vars.rec.length - 1;
			if (h >= 0) {
				state.a.vars.rec[h].p++;
			}
			state.st = "new_init";
		}
	} else if (state.st == "complete") {
		let n = v.length;
		state.a.vars = {};
		for(let i = 0; i < n; i++) {
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = completeColor;
		}
		state.st = "done";
	} else if (state.st == "done") {
	}
	return state;
}

function initSelection(v) {
	state = {
		st: "start",
		a: {v: v, vars: {}, colors: {}, text: {}},
		meta: {name: "Selection", n: 0, mem: 4, cmp: 0, copy: 0},
	};
	return state;
}

function stepSelection(state) {
	let v = state.a.v;
	if (state.st == "start") {
		state.st = "pre";
	} else if (state.st == "pre") {
		let n = v.length;
		let p = 0;
		state.a.vars.p = p;
		state.a.colors.p = "yellow";
		state.st = "step";
	} else if (state.st == "step") {
		let n = v.length;
		let p = state.a.vars.p;
		if (p < n) {
			let m = p;
			state.a.vars.m = m;
			state.a.colors.m = "red";
			let i = m + 1;
			state.a.vars.i = i;
			state.a.colors.i = "blue";
			state.st = "cmp";
		} else {
			state.st = "complete";
		}
	} else if (state.st == "cmp") {
		let n = v.length;
		let i = state.a.vars.i;
		let m = state.a.vars.m;
		let p = state.a.vars.p;
		if (i < n) {
			state.meta.cmp += 1;
			if (gt(v[m], v[i])) {
				m = i;
				state.a.vars.m = m;
			}
			state.a.vars.i += 1;
		} else {
			state.st = "swap";
		}
	} else if (state.st == "swap") {
		let m = state.a.vars.m;
		let p = state.a.vars.p;
		if (p != m) {
			state.meta.copy += 3;
			let tmp = v[p];
			v[p] = v[m];
			v[m] = tmp;
		}
		state.a.vars["o" + p] = p;
		state.a.colors["o" + p] = completeColor;
		state.a.vars.p = p + 1;
		state.st = "step";
	} else if (state.st == "complete") {
		let n = v.length;
		state.a.vars = {};
		for(let i = 0; i < n; i++) {
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = completeColor;
		}
		state.st = "done";
	} else if (state.st == "done") {
	}
	return state;
}

function initCounting(v) {
	let aux = [];
	for(let i = 0; i < v.length; i++) {
		aux.push(-1);
	}
	let max = int(Math.max(...v));
	c = [];
	for(let i = 0; i < max + 1; i++) {
		c[i] = 0;
	}
	state = {
		st: "start",
		a: {v: v, vars: {}, colors: {}, text: {}}, 
		b: {v: aux, vars: {}, colors: {}, text: {}},
		c: c,
		meta: {name: "Counting", n: 0, mem: v.length + max + 1, cmp: 0, copy: 0},
	};
	return state;
}

function stepCounting(state) {
	let v = state.a.v;
	if (state.st == "start") {
		state.st = "pre";
	} else if (state.st == "pre") {
		let i = 0;
		state.a.vars.i = i;
		state.a.colors.i = "red";
		state.st = "count";
	} else if (state.st == "count") {
		let i = state.a.vars.i;
		let n = state.a.v.length;
		if (i < n) {
			let x = Math.floor(v[i]);
			state.c[x] += 1;
			i += 1;
			state.a.vars.i = i;
		} else {
			let p = 0;
			let max = Math.max(...v);
			for(let i = 0; i < max + 1; i++) {
				let tmp = state.c[i];
				state.c[i] = p;
				p += tmp;
			}
			state.a.vars.i = 0;
			state.st = "place";
		}
	} else if (state.st == "place") {
		let i = state.a.vars.i;
		let n = state.a.v.length;
		if (i < n) {
			let x = Math.floor(v[i]);
			let p = state.c[x];
			state.meta.copy += 1;
			state.b.v[p] = v[i];
			state.c[x] += 1;
			state.a.vars.i += 1;
		} else {
			state.a.vars.i = 0;
			state.st = "copy";
		}
	} else if (state.st == "copy") {
		let i = state.a.vars.i;
		let n = state.a.v.length;
		if (i < n) {
			state.meta.copy += 1;
			state.a.v[i] = state.b.v[i];
			state.b.v[i] = -1;
			state.a.vars.i += 1;
		} else {
			state.st = "complete";
		}
	} else if (state.st == "complete") {
		let n = v.length;
		state.a.vars = {};
		for(let i = 0; i < n; i++) {
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = completeColor;
		}
		state.st = "done";
	} else if (state.st == "done") {
	}
	return state;
}

function initShell(v) {
	let aux = [];
	for(let i = 0; i < v.length; i++) {
		aux.push(-1);
	}
	let n = v.length;
	let gap = 2;
	let gaps = [];
	while(gap <= n) {
		gaps.push(gap - 1);
		gap *= 2;
		//gap = 3*gap + 1;
	}
	state = {
		st: "start",
		a: {v: v, vars: {j: -1, stopped: -1, gaps: gaps}, colors: {j: "red", stopped: "yellow"}, text: {}},
		meta: {name: "Shell", n: 0, mem: 5, cmp: 0, copy: 0},
		c: {v: aux, vars: {}, colors: {}, text: {}},
	};
	return state;
}

function stepShell(state) {
	let v = state.a.v;
	let n = v.length;
	if (state.st == "start") {
		state.st = "preGap";
	} else if (state.st == "preGap") {
		let n = v.length;
		let gaps = state.a.vars.gaps;
		if (gaps.length > 0) {
			let gap = gaps.pop();
			state.a.vars.gap = gap;
			state.a.vars.gaps = gaps;
			state.st = "pre";
		} else {
			state.st = "complete";
		}
	} else if (state.st == "pre") {
		let n = v.length;
		let gap = state.a.vars.gap;
		let p = gap;
		state.a.vars.p = gap;
		state.a.colors.p = "yellow";
		for(let i = 0; i < n; i++) {
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = "black";
		}
		state.st = "step";
	} else if (state.st == "step") {
		let gap = state.a.vars.gap;
		let p = state.a.vars.p;
		let j = p - gap;
		for(let i = 0; i < n; i++) {
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = "grey light";
		}
		for(let i = p; i >= 0; i -= gap) {
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = "black";
		}
		state.meta.copy += 1;
		state.a.vars.x = v[p];
		state.c.v[p - gap] = -1;
		state.c.v[p] = v[p];
		state.c.vars.x = p;
		state.a.vars.j = j;
		state.a.vars.j1 = j + gap;
		state.a.colors.j1 = "red";
		state.st = "cmp";
	} else if (state.st == "cmp") {
		let gap = state.a.vars.gap;
		let j = state.a.vars.j;
		let x = state.a.vars.x;
		state.a.vars.j1 = j + gap;
		if (j >= 0 && gt(v[j], x)) {
			state.meta.cmp += 1;
			state.st = "swap";
		} else {
			if (j >= 0) {
				state.meta.cmp += 1;
			}
			let p = state.a.vars.p;
			p = p + 1;
			state.meta.copy += 1;
			v[j + gap] = state.a.vars.x;
			state.c.v[j + gap] = -1;
			if (p < n) {
				state.a.vars.p = p;
				state.st = "step";
			} else {
				state.st = "preGap";
			}
		}
	} else if (state.st == "swap") {
		let gap = state.a.vars.gap;
		let j = state.a.vars.j;
		//state.a.colors.p = "black";
		state.meta.copy += 1;
		state.c.v[j + gap] = -1;
		state.c.v[j] = state.a.vars.x;
		v[j + gap] = v[j];
		v[j] = state.a.vars.x;
		j = j - gap;
		state.a.vars.j = j;
		state.a.vars.j1 = j + gap;
		state.st = "cmp";
	} else if (state.st == "complete") {
		let gap = state.a.vars.gap;
		let p = state.a.vars.p;
		state.c.v[p] = -1;
		state.a.vars = {};
		for(let i = 0; i < n; i++) {
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = completeColor;
		}
		state.st = "done";
	} else if (state.st == "done") {
	}
	return state;
}


function stepShell2(state) {
	let v = state.a.v;
	let n = v.length;
	if (state.st == "start") {
		state.st = "pre";
	} else if (state.st == "pre") {
		let p = 1;
		let gaps = state.a.vars.gaps;
		let gap = gaps.pop();
		state.a.vars.gap = gap;
		state.a.vars.gaps = gaps;
		state.st = "initGap";
	} else if (state.st == "initGap") {
		let gap = state.a.vars.gap;
		state.a.vars.f = 0;
		state.a.vars.p = state.a.vars.f + gap;
		state.a.colors.p = "yellow";
		for(let i = 0; i < n; i++) {
			state.c.v[i] = -1;
			state.a.vars["p" + i] = -1;
			state.a.colors["p" + i] = "black";
		}
		for(let i = 0; i < n; i += gap) {
			state.a.vars["p" + i] = i;
			state.a.colors["p" + i] = "magenta";
		}
		state.st = "step";
	} else if (state.st == "step") {
		let gap = state.a.vars.gap;
		let p = state.a.vars.p;
		let j = p - gap;
		state.a.vars.stopped = -1;
		state.meta.copy += 1;
		state.a.vars.x = v[p];
		state.c.v[p-gap] = -1;
		state.c.v[p] = v[p];
		state.c.vars.x = v[p];
		state.c.colors.x = "yellow";
		state.a.vars.j = j;
		state.a.colors.j = "red";
		state.st = "cmp";
	} else if (state.st == "cmp") {
		let j = state.a.vars.j;
		let gap = state.a.vars.gap;
		let x = state.a.vars.x;
		if (j >= 0) {
			state.meta.cmp += 1;
		}
		if (j >= 0 && gt(v[j], x)) {
			state.st = "swap";
		} else {
			state.st = "finish";
		}
	} else if (state.st == "finish") {
		let j = state.a.vars.j;
		let gap = state.a.vars.gap;
		let x = state.a.vars.x;
		if (j >= 0) {
			state.meta.cmp += 1;
		}
		let p = state.a.vars.p;
		p = p + gap;
		state.meta.copy += 1;
		v[j+gap] = state.a.vars.x;
		state.c.v[j+gap] = -1;
		state.a.vars.stopped = j + gap;
		if (p < n) {
			state.a.vars.p = p;
			state.st = "step";
		} else {
			let f = state.a.vars.f;
			for(let i = 0; i < n; i++) {
				state.a.vars["p" + i] = -1;
				state.a.colors["p" + i] = "black";
			}
			state.a.vars.j = -1;
			for(let i = 0; i < n; i++) {
				state.c.v[i] = -1;
			}
			f += 1;
			if (f < gap && f + gap < n) {
				for(let i = f; i < n; i += gap) {
					state.a.vars["p" + i] = i;
					state.a.colors["p" + i] = "magenta";
				}
				state.a.vars.p = f + gap;
				state.a.vars.f = f;
				state.st = "step";
			} else {
				state.st = "gapComplete";
			}
		}
	} else if (state.st == "swap") {
		let gap = state.a.vars.gap;
		let j = state.a.vars.j;
		state.a.colors.p = "magenta";
		state.meta.copy += 1;
		state.c.v[j+gap] = -1;
		state.c.v[j] = state.a.vars.x;
		v[j+gap] = v[j];
		j = j - gap;
		state.a.vars.j = j;
		state.st = "cmp";
	} else if (state.st == "gapComplete") {
		let gaps = state.a.vars.gaps;
		if (gaps.length > 0) {
			let gap = gaps.pop();
			state.a.vars.gap = gap;
			state.st = "initGap";
		} else {
			state.st = "complete";
		}
	} else if (state.st == "complete") {
		state.a.vars = {};
		for(let i = 0; i < n; i++) {
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = completeColor;
		}
		state.st = "done";
	} else if (state.st == "done") {
	}
	return state;
}

function initQuick(v) {
	state = {
		st: "start",
		a: {v: v, vars: {}, colors: {}, text: {}},
		meta: {name: "Quick", n: 0, mem: 4, cmp: 0, copy: 0},
	};
	return state;
}

function stepQuick(state) {
	let v = state.a.v;
	let n = state.a.v.length;
	if (state.st == "start") {
		state.st = "pre";
	} else if (state.st == "pre") {
		let c = 0;
		let f = n - 1;
		state.a.vars.stack = [];
		state.a.vars.stack.push({c: c, f: f});
		state.meta.mem = Math.max(state.meta.mem, 2 * state.a.vars.stack.length + 4);
		state.a.vars.pivot = -1;
		state.a.colors.pivot = "red";
		state.a.vars.i = -1;
		state.a.colors.i = "yellow";
		state.a.vars.j = -1;
		state.a.colors.j = "green";
		state.a.vars.c = -1;
		state.a.vars.f = -1;
		state.st = "pop";
	} else if (state.st == "pop") {
		if (state.a.vars.stack.length > 0) {
			let task = state.a.vars.stack.pop();
			let c = task.c;
			let f = task.f;
			if (c < f) {
				state.a.vars.c = c;
				state.a.vars.f = f;
				for(let i = c; i <= f; i++) {
					state.a.vars["o" + i] = i;
					state.a.colors["o" + i] = "orange";
				}
				state.a.vars.pivot = -1;
				state.st = "choosepivot";
			} else {
				state.a.colors["o" + c] = completeColor;
			}
		} else {
			state.st = "complete";
		}
	} else if (state.st == "choosepivot") {
		let c = state.a.vars.c;
		let f = state.a.vars.f;
		let pivot = int((c + f) / 2);
		//let pivot = int(random(c, f)); //((c + f) / 2);
		state.a.vars.pivot = pivot;
		state.st = "partition";
		for(let i = c; i <= f; i++) {
			if (gt(v[pivot], v[i])) {
				state.a.colors["o" + i] = "cyan";
			} else {
				state.a.colors["o" + i] = "magenta";
			}
		}
	} else if (state.st == "partition") {
		let c = state.a.vars.c;
		let f = state.a.vars.f;
		state.a.vars.i = c;
		state.a.vars.j = f;
		state.st = "greaterthanpivot";
	} else if (state.st == "greaterthanpivot") {
		let i = state.a.vars.i;
		let j = state.a.vars.j;
		let pivot = state.a.vars.pivot;
		state.meta.cmp += 1;
		if (gt(v[pivot], v[i])) {
			state.a.vars.i = i + 1;
		} else {
			state.st = "lesserthanpivot";
		}
	} else if (state.st == "lesserthanpivot") {
		let i = state.a.vars.i;
		let j = state.a.vars.j;
		let pivot = state.a.vars.pivot;
		state.meta.cmp += 1;
		if (gt(v[j], v[pivot])) {
			state.a.vars.j = j - 1;
		} else {
			state.st = "checkswap";
		}
	} else if (state.st == "checkswap") {
		let i = state.a.vars.i;
		let j = state.a.vars.j;
		let pivot = state.a.vars.pivot;
		if (i >= j) {
			state.st = "finishpartition";
		} else {
			state.st = "swapij";
		}
	} else if (state.st == "swapij") {
		let i = state.a.vars.i;
		let j = state.a.vars.j;
		let pivot = state.a.vars.pivot;
		state.meta.copy += 3;
		let tmp = v[i];
		v[i] = v[j];
		v[j] = tmp;
		if (i == pivot) {
			pivot = j;
		} else if (j == pivot) {
			pivot = i;
		}
		state.a.vars.pivot = pivot;
		state.a.colors["o" + i] = "cyan";
		state.a.colors["o" + j] = "magenta";
		state.st = "updateij";
	} else if (state.st == "updateij") {
		let i = state.a.vars.i;
		let j = state.a.vars.j;
		i += 1;
		j -= 1;
		state.a.vars.i = i;
		state.a.vars.j = j;
		state.st = "greaterthanpivot";
	} else if (state.st == "finishpartition") {
		let c = state.a.vars.c;
		let f = state.a.vars.f;
		let i = state.a.vars.i;
		let j = state.a.vars.j;
		state.a.vars.i = -1;
		state.a.vars.j = -1;
		state.a.vars.pivot = -1;
		for(let i = j + 1; i <= f; i++) {
			state.a.colors["o" + i] = -1;
		}
		state.a.vars.stack.push({c: j+1, f: f});
		state.a.vars.stack.push({c: c, f: j});
		state.meta.mem = Math.max(state.meta.mem, 2 * state.a.vars.stack.length + 4);
		state.st = "pop";
	} else if (state.st == "complete") {
		let n = v.length;
		state.a.vars = {};
		for(let i = 0; i < n; i++) {
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = completeColor;
		}
		state.st = "done";
	} else if (state.st == "done") {
	}
	return state;
}

function initQuick3(v) {
	state = {
		st: "start",
		a: {v: v, vars: {l: -1, g: -1, f: -1, c: -1, i: -1}, colors: {l: "green", g: "yellow", f: "pink", c: "black", i: "orange"}, text: {}},
		meta: {name: "Quick3", n: 0, mem: 4, cmp: 0, copy: 0},
	};
	return state;
}

function stepQuick3(state) {
	let v = state.a.v;
	let n = state.a.v.length;
	if (state.st == "start") {
		state.st = "pre";
	} else if (state.st == "pre") {
		let c = 0;
		let f = n - 1;
		state.a.vars.stack = [];
		state.a.vars.stack.push({c: c, f: f});
		state.meta.mem = Math.max(state.meta.mem, 2 * state.a.vars.stack.length + 4);
		state.a.vars.pivot = -1;
		//state.a.colors.pivot = "red";
		state.a.vars.i = -1;
		state.a.colors.i = "yellow";
		state.a.vars.j = -1;
		state.a.colors.j = "green";
		state.a.vars.c = -1;
		state.a.vars.f = -1;
		state.st = "pop";
	} else if (state.st == "pop") {
		if (state.a.vars.stack.length > 0) {
			let task = state.a.vars.stack.pop();
			let c = task.c;
			let f = task.f;
			if (c < f) {
				state.a.vars.c = c;
				state.a.vars.f = f;
				for(let i = c; i <= f; i++) {
					state.a.vars["o" + i] = i;
					state.a.colors["o" + i] = "orange";
				}
				state.a.vars.pivot = -1;
				state.st = "choosepivot";
			} else {
				state.a.colors["o" + c] = completeColor;
			}
		} else {
			state.st = "complete";
		}
	} else if (state.st == "choosepivot") {
		let c = state.a.vars.c;
		let f = state.a.vars.f;
		let l = c;
		let g = f;
		let i = c;
			
		let pivot = v[c];
		//let pivot = int(random(c, f)); //((c + f) / 2);
		state.a.vars.pivot = pivot;
		state.a.vars.l = l;
		state.a.vars.g = g;
		state.a.vars.i = i;
		state.a.colors.l = "white";
		state.a.colors.g = "green";
		state.a.colors.i = "blue";
		state.st = "partition";
		for(let i = c; i <= f; i++) {
			if (gt(v[i], pivot)) {
				state.a.colors["o" + i] = "magenta";
			} else if (gt(pivot, v[i])) {
				state.a.colors["o" + i] = "cyan";
			} else {
				state.a.colors["o" + i] = "red";
			}
		}
	} else if (state.st == "partition") {
		let g = state.a.vars.g;
		let i = state.a.vars.i;
		if (i <= g) {
			state.st = "cmp1";
		} else {
			state.st = "push";
		}
	} else if (state.st == "cmp1") {
		let i = state.a.vars.i;
		let pivot = state.a.vars.pivot;
		state.meta.cmp += 1;
		if (gt(pivot, v[i])) {
			state.st = "swap1";
		} else {
			state.st = "cmp2";
		}
	} else if (state.st == "swap1") {
		let i = state.a.vars.i;
		let l = state.a.vars.l;
		state.meta.copy += 3;
		let tmp = v[l];
		v[l] = v[i];
		v[i] = tmp;
		tmp = state.a.colors["o" + l];
		state.a.colors["o" + l] = state.a.colors["o" + i];
		state.a.colors["o" + i] = tmp;
		l += 1;
		i += 1;
		state.a.vars.i = i;
		state.a.vars.l = l;
		state.st = "partition";
	} else if (state.st == "cmp2") {
		let i = state.a.vars.i;
		let pivot = state.a.vars.pivot;
		state.meta.cmp += 1;
		if (gt(v[i], pivot)) {
			state.st = "swap2";
		} else {
			state.st = "advance";
		}
	} else if (state.st == "swap2") {
		let i = state.a.vars.i;
		let g = state.a.vars.g;
		state.meta.copy += 3;
		let tmp = v[g];
		v[g] = v[i];
		v[i] = tmp;
		tmp = state.a.colors["o" + g];
		state.a.colors["o" + g] = state.a.colors["o" + i];
		state.a.colors["o" + i] = tmp;
		g -= 1;
		state.a.vars.g = g;
		state.st = "partition";
	} else if (state.st == "advance") {
		let i = state.a.vars.i;
		i += 1;
		state.a.vars.i = i;
		state.st = "partition";
	} else if (state.st == "push") {
		let c = state.a.vars.c;
		let f = state.a.vars.f;
		let l = state.a.vars.l;
		let g = state.a.vars.g;
		state.a.vars.stack.push({c: g + 1, f: f});
		state.a.vars.stack.push({c: c, f: l - 1});
		state.meta.mem = Math.max(state.meta.mem, 2 * state.a.vars.stack.length + 4);
		for(let i = c; i < l; i++) {
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = "black";
		}
		for(let i = l; i <= g; i++) {
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = completeColor;
		}
		for(let i = g + 1; i <= f; i++) {
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = "black";
		}
		state.st = "pop";
	} else if (state.st == "complete") {
		let n = v.length;
		state.a.vars = {};
		for(let i = 0; i < n; i++) {
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = completeColor;
		}
		state.st = "done";
	} else if (state.st == "done") {
	}
	return state;
}

function initRadix(v) {
	let aux = [];
	for(let i = 0; i < v.length; i++) {
		aux.push(-1);
	}
	let max = Math.max(...v);
	c = [];
	let base = 10;
	for(let i = 0; i < base; i++) {
		c[i] = 0;
	}
	state = {
		st: "start",
		a: {v: v, vars: {base: base}, colors: {}, text: {}}, 
		b: {v: aux, vars: {}, colors: {}, text: {}},
		c: c,
		meta: {name: "Radix", n: 0, mem: v.length + base + 2, cmp: 0, copy: 0},
	};
	return state;
}

function stepRadix(state) {
	let v = state.a.v;
	if (state.st == "start") {
		state.st = "pre";
	} else if (state.st == "pre") {
		let i = 0;
		let digit = 0;
		state.a.vars.digit = digit;
		state.a.vars.i = i;
		state.a.colors.i = "red";
		state.st = "count";
	} else if (state.st == "count") {
		let i = state.a.vars.i;
		let n = v.length;
		let base = state.a.vars.base;
		let digit = state.a.vars.digit;
		if (i < n) {
			let x = Math.floor(v[i]);
			let pos = Math.floor(x / Math.pow(base, digit)) % base;
			state.c[pos] += 1;
			i += 1;
			state.a.vars.i = i;
			state.meta.copy += 1;
		} else {
			let p = 0;
			for(let i = 0; i < base; i++) {
				let tmp = state.c[i];
				state.c[i] = p;
				p += tmp;
			}
			state.a.vars.i = 0;
			state.st = "place";
		}
	} else if (state.st == "place") {
		let i = state.a.vars.i;
		let n = v.length;
		let base = state.a.vars.base;
		let digit = state.a.vars.digit;
		if (i < n) {
			let x = Math.floor(v[i]);
			let pos = Math.floor(x / Math.pow(base, digit)) % base;
			let p = state.c[pos];
			state.meta.copy += 1;
			state.b.v[p] = v[i];
			state.c[pos] += 1;
			state.a.vars.i += 1;
		} else {
			state.a.vars.i = 0;
			state.st = "copy";
		}
	} else if (state.st == "copy") {
		let i = state.a.vars.i;
		let n = state.a.v.length;
		let digit = state.a.vars.digit;
		let base = state.a.vars.base;
		if (i < n) {
			state.meta.copy += 1;
			state.a.v[i] = state.b.v[i];
			state.b.v[i] = -1;
			state.a.vars.i += 1;
		} else {
			let max = Math.max(...v);
			if (Math.pow(base, digit + 1) < max) {
				state.a.vars.digit += 1;
				state.a.vars.i = 0;
				state.st = "count";
				for(let i = 0; i < base; i++) {
					state.c[i] = 0;
				}
			} else {
				state.st = "complete";
			}
		}
	} else if (state.st == "complete") {
		let n = v.length;
		state.a.vars = {};
		for(let i = 0; i < n; i++) {
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = completeColor;
		}
		state.st = "done";
	} else if (state.st == "done") {
	}
	return state;
}

function initLesser(v) {
	let aux = [];
	for(let i = 0; i < v.length; i++) {
		aux.push(0);
	}
	state = {
		st: "start",
		a: {v: v, vars: {}, colors: {}, text: {}}, 
		b: {v: aux, vars: {}, colors: {}, text: {}},
		meta: {name: "Lesser", n: 0, mem: 3 * v.length + 2, cmp: 0, copy: 0},
	};
	return state;
}

function stepLesser(state) {
	let v = state.a.v;
	let n = v.length;
	if (state.st == "start") {
		state.st = "pre";
	} else if (state.st == "pre") {
		let i = 0;
		let j = i + 1;
		state.a.vars.j = j;
		state.a.vars.i = i;
		state.a.colors.i = "red";
		state.a.colors.j = "blue";
		state.st = "cmp";
	} else if (state.st == "cmp") {
		let i = state.a.vars.i;
		let j = state.a.vars.j;
		let n = v.length;
		if (j < n) {
			state.meta.cmp += 1;
			if (gt(v[i], v[j])) {
				state.b.v[i] += 1;
			} else {
				state.b.v[j] += 1;
			}
			j += 1;
			state.a.vars.j = j;
		} else {
			if (i < n) {
				i += 1;
				j = i + 1;
				state.a.vars.i = i;
				state.a.vars.j = j;
			} else {
				state.st = "place";
			}
		}
	} else if (state.st == "place") {
		c = [];
		for(let i = 0; i < n; i++) {
			c[i] = state.a.v[i];
			state.a.v[i] = -1;
		}
		state.c = c;
		state.a.vars.i = 0;
		state.a.colors = {};
		state.st = "copy";
	} else if (state.st == "copy") {
		let i = state.a.vars.i;
		if (i < n) {
			let p = state.b.v[i];
			state.a.v[p] = state.c[i];
			state.a.vars["o" + i] = i;
			state.a.colors["o" + i] = completeColor;
			state.b.v[i] = -1;
			i += 1;
			state.a.vars.i = i;
			state.meta.copy += 1;
		} else {
			state.st = "complete";
		}
	} else if (state.st == "complete") {
		let n = v.length;
		//state.a.vars = {};
		state.st = "done";
	} else if (state.st == "done") {
	}
	return state;
}

