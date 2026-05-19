import { useRef, useCallback, useEffect } from 'react';

/** 简易环境音：Web Audio，可 stop / 与静音联动 */
export function useAmbientSound(soundEnabled) {
  const ctxRef = useRef(null);
  const masterRef = useRef(null);
  const sourcesRef = useRef([]);

  const disconnectAll = useCallback(() => {
    sourcesRef.current.forEach((n) => {
      try {
        n.stop?.();
        n.disconnect?.();
      } catch {
        /* already stopped */
      }
    });
    sourcesRef.current = [];
  }, []);

  const stop = useCallback(() => {
    disconnectAll();
    const ctx = ctxRef.current;
    if (ctx && ctx.state === 'running') {
      ctx.suspend().catch(() => {});
    }
  }, [disconnectAll]);

  useEffect(() => {
    const g = masterRef.current?.gain;
    if (g) {
      g.value = soundEnabled ? 0.12 : 0;
    }
  }, [soundEnabled]);

  const ensureCtx = useCallback(() => {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!ctxRef.current) {
      ctxRef.current = new Ctx();
      const master = ctxRef.current.createGain();
      master.gain.value = soundEnabled ? 0.12 : 0;
      master.connect(ctxRef.current.destination);
      masterRef.current = master;
    }
    return ctxRef.current;
  }, [soundEnabled]);

  const play = useCallback(
    (name) => {
      disconnectAll();
      const ctx = ensureCtx();
      ctx.resume().catch(() => {});
      const dest = masterRef.current;
      if (!dest) return;

      if (name === '雨声') {
        const bufferSize = 2 * ctx.sampleRate;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 900;
        const gain = ctx.createGain();
        gain.gain.value = 0.85;
        src.connect(filter);
        filter.connect(gain);
        gain.connect(dest);
        src.start();
        sourcesRef.current.push(src, filter, gain);
        return;
      }

      if (name === '森林') {
        const bufferSize = 2 * ctx.sampleRate;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1800;
        bp.Q.value = 0.4;
        const gain = ctx.createGain();
        gain.gain.value = 0.5;
        src.connect(bp);
        bp.connect(gain);
        gain.connect(dest);
        src.start();
        sourcesRef.current.push(src, bp, gain);
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = 196;
        const og = ctx.createGain();
        og.gain.value = 0.03;
        osc.connect(og);
        og.connect(dest);
        osc.start();
        sourcesRef.current.push(osc, og);
        return;
      }

      if (name === '轻音乐') {
        const freqs = [261.63, 329.63, 392.0];
        freqs.forEach((f) => {
          const osc = ctx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.value = f;
          const g = ctx.createGain();
          g.gain.value = 0.04;
          osc.connect(g);
          g.connect(dest);
          osc.start();
          sourcesRef.current.push(osc, g);
        });
        return;
      }
    },
    [disconnectAll, ensureCtx]
  );

  useEffect(() => () => stop(), [stop]);

  return { play, stop };
}
