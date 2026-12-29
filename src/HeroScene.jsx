import { useEffect, useRef } from 'react';

// Interactive 3D point cloud for the hero. It morphs between shapes while a
// detection box, computed from the projected points, tracks the current one.

const COUNT = 1500;
const HOLD = 3400;
const MORPH = 1500;
const LABELS = ['joan vila', 'industrial vision', 'llm systems', '3d / vr'];
const PALETTES = {
    dark: ['#38bdf8', '#60a5fa', '#818cf8', '#a78bfa', '#e879f9', '#f472b6'],
    light: ['#0284c7', '#2563eb', '#4f46e5', '#7c3aed', '#c026d3', '#db2777']
};

const rand = (min, max) => min + Math.random() * (max - min);
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const build = (makePoint) => Array.from({ length: COUNT }, makePoint);

const initialsShape = () => {
    const size = 200;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.font = '800 128px Inter, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('JV', size / 2, size / 2);
    const { data } = ctx.getImageData(0, 0, size, size);
    const filled = [];
    for (let y = 0; y < size; y += 1) {
        for (let x = 0; x < size; x += 1) {
            if (data[(y * size + x) * 4 + 3] > 128) filled.push([x, y]);
        }
    }
    return build(() => {
        const [x, y] = pick(filled);
        return [(x / size - 0.5) * 2.3, (y / size - 0.5) * 2.3, pick([-0.16, 0.16, rand(-0.16, 0.16)])];
    });
};

const gearShape = () => {
    const teeth = 8;
    const outerRadius = (angle) => (Math.cos(angle * teeth) > 0 ? 1 : 0.72);
    return build(() => {
        let angle = rand(0, Math.PI * 2);
        const kind = Math.random();
        const edge = pick([-0.2, 0.2, rand(-0.2, 0.2)]);
        let radius = outerRadius(angle);
        let z = edge;
        if (kind < 0.2) radius = 0.34;
        else if (kind < 0.42) {
            // Sides of the teeth
            angle = ((Math.floor(rand(0, teeth * 2)) + 0.5) * Math.PI) / teeth;
            radius = rand(0.72, 1);
        } else if (kind < 0.58) {
            radius = Math.sqrt(rand(0.34 ** 2, radius ** 2));
            z = pick([-0.2, 0.2]);
        }
        return [Math.cos(angle) * radius, Math.sin(angle) * radius, z];
    });
};

const networkShape = () => {
    const layers = [3, 5, 5, 2].map((size, layer) =>
        Array.from({ length: size }, (_, i) => [
            -0.96 + layer * 0.64,
            (i - (size - 1) / 2) * 0.42,
            Math.sin(i * 2.1 + layer) * 0.28
        ])
    );
    const nodes = layers.flat();
    return build(() => {
        if (Math.random() < 0.5) {
            const [x, y, z] = pick(nodes);
            const theta = rand(0, Math.PI * 2);
            const cos = rand(-1, 1);
            const sin = Math.sqrt(1 - cos * cos);
            return [x + 0.09 * sin * Math.cos(theta), y + 0.09 * sin * Math.sin(theta), z + 0.09 * cos];
        }
        const layer = Math.floor(rand(0, layers.length - 1));
        const from = pick(layers[layer]);
        const to = pick(layers[layer + 1]);
        const step = Math.random();
        return from.map((value, axis) => value + (to[axis] - value) * step);
    });
};

const headsetShape = () => build(() => {
    const kind = Math.random();
    const angle = rand(0, Math.PI * 2);
    if (kind < 0.24) {
        // Lenses
        const radius = pick([0.25, 0.25, 0.16]);
        return [pick([-0.42, 0.42]) + Math.cos(angle) * radius, 0.05 + Math.sin(angle) * radius, 0.42];
    }
    if (kind < 0.42) {
        // Head strap
        const arc = rand(0, Math.PI);
        return [Math.cos(arc) * 0.92, rand(-0.09, 0.09), -0.1 - Math.sin(arc) * 0.95];
    }
    // Rounded visor
    const power = (value) => Math.sign(value) * Math.abs(value) ** 0.45;
    const x = power(Math.cos(angle)) * 0.95;
    const y = power(Math.sin(angle)) * 0.5;
    if (kind < 0.78) return [x, y, rand(-0.1, 0.4)];
    const inset = Math.sqrt(Math.random());
    return [x * inset, y * inset, 0.4];
});

const createShapes = () => [initialsShape(), gearShape(), networkShape(), headsetShape()];
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const clamp01 = (value) => Math.min(1, Math.max(0, value));

const HeroScene = ({ isDark }) => {
    const canvasRef = useRef(null);
    const isDarkRef = useRef(isDark);
    const redrawRef = useRef(null);

    useEffect(() => {
        isDarkRef.current = isDark;
        redrawRef.current?.();
    }, [isDark]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const shapes = createShapes();
        const seeds = Array.from({ length: COUNT }, Math.random);
        const pointer = { x: 0, y: 0, active: false };
        const tilt = { x: 0, y: 0 };
        const xs = new Float32Array(COUNT);
        const ys = new Float32Array(COUNT);
        let size = 0;
        let current = 0;
        let elapsed = 0;
        let previousTime = 0;
        let clock = 0;
        let box = null;
        let frame = 0;
        let visible = true;

        const drawDetection = (locked, color) => {
            const sortedX = Float32Array.from(xs).sort();
            const sortedY = Float32Array.from(ys).sort();
            const low = Math.floor(COUNT * 0.01);
            const high = COUNT - 1 - low;
            const pad = size * 0.035;
            const target = [sortedX[low] - pad, sortedY[low] - pad, sortedX[high] + pad, sortedY[high] + pad];
            box = box && !reduced ? box.map((value, i) => value + (target[i] - value) * 0.14) : target;

            const [left, top, right, bottom] = box;
            const corner = size * 0.055;
            ctx.globalAlpha = 0.35 + locked * 0.65;
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            [[left, top, 1, 1], [right, top, -1, 1], [right, bottom, -1, -1], [left, bottom, 1, -1]].forEach(([x, y, dx, dy]) => {
                ctx.moveTo(x + corner * dx, y);
                ctx.lineTo(x, y);
                ctx.lineTo(x, y + corner * dy);
            });
            ctx.stroke();

            const text = locked > 0.5 ? LABELS[current] : 'detecting...';
            const fontSize = Math.max(10, size * 0.027);
            ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
            const width = ctx.measureText(text).width + fontSize * 1.2;
            const height = fontSize * 1.8;
            ctx.fillStyle = color;
            ctx.fillRect(left - 1, top - height - 5, width, height);
            ctx.globalAlpha = 1;
            ctx.fillStyle = isDarkRef.current ? '#080b14' : '#ffffff';
            ctx.textBaseline = 'middle';
            ctx.fillText(text, left - 1 + fontSize * 0.6, top - height / 2 - 4);

            // Scan line sweeping the detected area
            if (!reduced) {
                const y = top + (bottom - top) * (0.5 + 0.5 * Math.sin(clock * 0.0016));
                const gradient = ctx.createLinearGradient(left, 0, right, 0);
                gradient.addColorStop(0, 'transparent');
                gradient.addColorStop(0.5, color);
                gradient.addColorStop(1, 'transparent');
                ctx.globalAlpha = 0.4;
                ctx.fillStyle = gradient;
                ctx.fillRect(left, y, right - left, 1.5);
            }
            ctx.globalAlpha = 1;
        };

        const draw = () => {
            if (!size) return;
            const palette = PALETTES[isDarkRef.current ? 'dark' : 'light'];
            const progress = reduced ? 1 : clamp01(elapsed / MORPH);
            const from = shapes[(current + shapes.length - 1) % shapes.length];
            const to = shapes[current];
            const yaw = (reduced ? -0.35 : Math.sin(clock * 0.0006) * 0.6) + tilt.x * 0.6;
            const pitch = (reduced ? 0.12 : Math.sin(clock * 0.0004) * 0.14) - tilt.y * 0.4;
            const cosYaw = Math.cos(yaw);
            const sinYaw = Math.sin(yaw);
            const cosPitch = Math.cos(pitch);
            const sinPitch = Math.sin(pitch);
            const scale = size * 0.27;
            const reach = size * 0.13;

            ctx.clearRect(0, 0, size, size);
            for (let i = 0; i < COUNT; i += 1) {
                const t = ease(clamp01(progress * 1.5 - seeds[i] * 0.5));
                const burst = Math.sin(t * Math.PI) * 0.4 * (seeds[i] - 0.3);
                const x = (from[i][0] + (to[i][0] - from[i][0]) * t) * (1 + burst);
                const y = (from[i][1] + (to[i][1] - from[i][1]) * t) * (1 + burst);
                const z = from[i][2] + (to[i][2] - from[i][2]) * t + burst;

                const rotatedX = x * cosYaw + z * sinYaw;
                const depth = z * cosYaw - x * sinYaw;
                const rotatedY = y * cosPitch - depth * sinPitch;
                const rotatedZ = depth * cosPitch + y * sinPitch;
                const perspective = 3.4 / (3.4 - rotatedZ);
                let screenX = size / 2 + rotatedX * scale * perspective;
                let screenY = size / 2 + rotatedY * scale * perspective;
                xs[i] = screenX;
                ys[i] = screenY;

                // Points move away from the cursor
                if (pointer.active) {
                    const dx = screenX - pointer.x;
                    const dy = screenY - pointer.y;
                    const distance = Math.hypot(dx, dy) || 1;
                    if (distance < reach) {
                        const push = (1 - distance / reach) * reach * 0.45;
                        screenX += (dx / distance) * push;
                        screenY += (dy / distance) * push;
                    }
                }

                const near = clamp01((rotatedZ + 1) / 2);
                const dot = size * 0.0036 * (0.65 + near * 0.9) * perspective;
                ctx.globalAlpha = 0.3 + near * 0.7;
                ctx.fillStyle = palette[Math.floor(clamp01((x + 1.1) / 2.2) * (palette.length - 0.01))];
                ctx.fillRect(screenX - dot, screenY - dot, dot * 2, dot * 2);
            }
            drawDetection(clamp01((progress - 0.75) * 4), isDarkRef.current ? '#34d399' : '#059669');
        };

        const tick = (time) => {
            const delta = Math.min(50, time - (previousTime || time));
            previousTime = time;
            clock += delta;
            elapsed += delta;
            if (elapsed > MORPH + HOLD) {
                elapsed = 0;
                current = (current + 1) % shapes.length;
            }
            const targetX = pointer.active ? pointer.x / size - 0.5 : 0;
            const targetY = pointer.active ? pointer.y / size - 0.5 : 0;
            tilt.x += (targetX - tilt.x) * 0.06;
            tilt.y += (targetY - tilt.y) * 0.06;
            draw();
            frame = requestAnimationFrame(tick);
        };

        const updateLoop = () => {
            cancelAnimationFrame(frame);
            previousTime = 0;
            if (visible && !reduced) frame = requestAnimationFrame(tick);
        };

        const resize = () => {
            const ratio = Math.min(2, window.devicePixelRatio || 1);
            size = canvas.clientWidth;
            canvas.width = canvas.height = Math.round(size * ratio);
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            box = null;
            draw();
        };

        const onMove = (event) => {
            if (event.pointerType === 'touch') return;
            const rect = canvas.getBoundingClientRect();
            pointer.x = event.clientX - rect.left;
            pointer.y = event.clientY - rect.top;
            pointer.active = true;
        };
        const onLeave = () => { pointer.active = false; };
        const onClick = () => {
            current = (current + 1) % shapes.length;
            elapsed = 0;
            if (reduced) draw();
        };

        const resizeObserver = new ResizeObserver(resize);
        const viewObserver = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            updateLoop();
        });
        redrawRef.current = draw;
        elapsed = MORPH;
        resizeObserver.observe(canvas);
        viewObserver.observe(canvas);
        canvas.addEventListener('pointermove', onMove);
        canvas.addEventListener('pointerleave', onLeave);
        canvas.addEventListener('click', onClick);

        return () => {
            cancelAnimationFrame(frame);
            redrawRef.current = null;
            resizeObserver.disconnect();
            viewObserver.disconnect();
            canvas.removeEventListener('pointermove', onMove);
            canvas.removeEventListener('pointerleave', onLeave);
            canvas.removeEventListener('click', onClick);
        };
    }, []);

    return <canvas ref={canvasRef} className="hero-scene" />;
};

export default HeroScene;
