import { useCallback, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

/**
 * Steps through a figure's frames once, when half of it has scrolled into
 * view.
 *
 *   const box = useRef(null);
 *   const { frame, playing, replay, setFrame, reduced, done } = usePlay(box, { frames: 6 });
 *
 * frames       how many frames the sequence has
 * stepMs       time on each frame (1400 lets a NumberFlow roll finish)
 * startFrame   where the sequence starts (0)
 * reducedFrame the frame shown at once when the reader asks for reduced motion
 *              (the last one unless you say otherwise)
 * amount       share of the element that has to be on screen (0.5)
 * loop         after the last frame, start again from startFrame, forever (no
 *              Replay needed). Reduced motion still shows reducedFrame, still.
 *
 * replay() runs the sequence again from startFrame. setFrame(i) jumps to a
 * frame and stops the sequence (for steppers and scrubbers the reader drives).
 * With reduced motion, replay() shows reducedFrame again and nothing travels.
 */
export default function usePlay(ref, { frames = 1, stepMs = 1400, startFrame = 0, reducedFrame, amount = 0.5, loop = false } = {}) {
  const last = Math.max(0, frames - 1);
  const finalFrame = reducedFrame ?? last;
  const reduced = !!useReducedMotion();
  const inView = useInView(ref, { once: true, amount });
  const [frame, setFrameState] = useState(reduced ? finalFrame : startFrame);
  const [playing, setPlaying] = useState(false);
  const [run, setRun] = useState(0);
  const timer = useRef(null);

  const stop = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };

  useEffect(() => {
    if (reduced) {
      stop();
      setPlaying(false);
      setFrameState(finalFrame);
      return undefined;
    }
    if (!inView) return undefined;
    setFrameState(startFrame);
    if (startFrame >= last) {
      setPlaying(false);
      return undefined;
    }
    setPlaying(true);
    let i = startFrame;
    timer.current = setInterval(() => {
      i = loop && i >= last ? startFrame : i + 1;
      setFrameState(i);
      if (!loop && i >= last) {
        stop();
        setPlaying(false);
      }
    }, stepMs);
    return stop;
  }, [inView, reduced, run, startFrame, last, stepMs, finalFrame, loop]);

  const replay = useCallback(() => setRun((r) => r + 1), []);
  const setFrame = useCallback((i) => {
    stop();
    setPlaying(false);
    setFrameState(i);
  }, []);

  return { frame, playing, replay, setFrame, reduced, inView, run, done: !playing && frame === (reduced ? finalFrame : last) };
}
