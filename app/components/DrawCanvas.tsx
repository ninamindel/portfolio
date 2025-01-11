import React, { useEffect, useRef, useState } from "react";

/** A simple interface for storing a point's x,y. */
interface Point {
  x: number;
  y: number;
}

const DrawCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ctx, setCtx] = useState<CanvasRenderingContext2D | null>(null);

  // We'll store multiple "lines" (each line is an array of points).
  const [lines, setLines] = useState<Point[][]>([]);
  // Temporary line being drawn (mouse is currently down).
  const [currentLine, setCurrentLine] = useState<Point[]>([]);

  // Whether user is actively drawing at this moment.
  const [isDrawing, setIsDrawing] = useState(false);

  // Fade logic
  const [fadeTimeoutId, setFadeTimeoutId] = useState<number | null>(null);
  const [finishFadeTimeoutId, setFinishFadeTimeoutId] = useState<number | null>(
    null
  );
  const [canvasOpacity, setCanvasOpacity] = useState(1);

  //
  // 1) SET UP CANVAS SIZE AND CONTEXT
  //
  useEffect(() => {
    if (typeof window === "undefined") return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    // Make canvas cover the entire scrollable area
    const docWidth = document.documentElement.scrollWidth;
    const docHeight = document.documentElement.scrollHeight;
    canvas.width = docWidth;
    canvas.height = docHeight;

    const context = canvas.getContext("2d");
    if (context) {
      // Style: Thicker stroke + desired color
      context.lineCap = "round";
      context.lineJoin = "round";
      context.lineWidth = 14; // Thicker stroke
      context.strokeStyle = "#90A2EB"; // Desired color
      setCtx(context);
    }
  }, []);

  //
  // 2) LISTEN FOR DOCUMENT-LEVEL MOUSE EVENTS
  //
  useEffect(() => {
    if (!ctx) return; // only attach once we have a context

    const handleMouseDown = (e: MouseEvent) => {
      // If you want to skip drawing on clickable elements:
      // const el = document.elementFromPoint(e.clientX, e.clientY);
      // if (el && (el.tagName === "A" || el.tagName === "BUTTON")) {
      //   return;
      // }

      resetFade();
      setIsDrawing(true);

      // Start a new line
      const newPoint = { x: e.pageX, y: e.pageY };
      setCurrentLine([newPoint]);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDrawing) return;

      // Add a new point
      const newPoint = { x: e.pageX, y: e.pageY };
      setCurrentLine((prev) => [...prev, newPoint]);

      // Redraw everything (including this updated currentLine)
      redrawAllLines([...lines, [...currentLine, newPoint]]);
    };

    const handleMouseUp = () => {
      if (!isDrawing) return;
      setIsDrawing(false);

      // Finalize the currentLine into lines array
      setLines((prev) => [...prev, currentLine]);
      setCurrentLine([]);

      // Redraw final stroke
      redrawAllLines([...lines, currentLine]);

      // Schedule fade after inactivity
      scheduleFade();
    };

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctx, isDrawing, lines, currentLine]);

  //
  // 3) DRAWING & SMOOTH CURVES
  //
  /** Clears the entire canvas visually. */
  const clearCanvas = () => {
    if (!ctx || !canvasRef.current) return;
    const canvas = canvasRef.current;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  /** Redraw an array of lines. Each line is an array of Points. */
  const redrawAllLines = (allLines: Point[][]) => {
    if (!ctx) return;
    clearCanvas();

    for (const line of allLines) {
      drawSmoothLine(line);
    }
  };

  /**
   * Draws a single line array with a smoothing algorithm:
   * We iterate through points and use quadraticCurveTo with midpoints.
   */
  const drawSmoothLine = (points: Point[]) => {
    if (!ctx || points.length < 2) return;

    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);

    // Smooth approach:
    // For i in 1..length-2 -> midpoint between (i) & (i+1)
    for (let i = 1; i < points.length - 2; i++) {
      const curr = points[i];
      const next = points[i + 1];
      const midX = (curr.x + next.x) / 2;
      const midY = (curr.y + next.y) / 2;
      ctx.quadraticCurveTo(curr.x, curr.y, midX, midY);
    }

    // Handle final segment
    const secondLast = points[points.length - 2];
    const last = points[points.length - 1];
    ctx.quadraticCurveTo(secondLast.x, secondLast.y, last.x, last.y);

    ctx.stroke();
    ctx.closePath();
  };

  //
  // 4) FADE LOGIC
  //
  const scheduleFade = () => {
    // Cancel any existing fade schedule
    if (fadeTimeoutId) {
      clearTimeout(fadeTimeoutId);
      setFadeTimeoutId(null);
    }
    // Cancel any fade in progress
    if (finishFadeTimeoutId) {
      clearTimeout(finishFadeTimeoutId);
      setFinishFadeTimeoutId(null);
    }

    // Start a 2s idle timer
    const idleTimer = window.setTimeout(() => {
      // 2s passed -> fade out over 1s
      setCanvasOpacity(0);

      // After 1s fade, clear
      const fadeDoneId = window.setTimeout(() => {
        clearCanvas();
        setLines([]);
        setCurrentLine([]);
        setCanvasOpacity(1);
        setFinishFadeTimeoutId(null);
      }, 500);

      setFinishFadeTimeoutId(fadeDoneId);
    }, 1000);

    setFadeTimeoutId(idleTimer);
  };

  const resetFade = () => {
    if (fadeTimeoutId) {
      clearTimeout(fadeTimeoutId);
      setFadeTimeoutId(null);
    }
    if (finishFadeTimeoutId) {
      clearTimeout(finishFadeTimeoutId);
      setFinishFadeTimeoutId(null);
    }
    setCanvasOpacity(1);
  };

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        zIndex: 9999,

        // Crucial: This means the canvas does NOT intercept mouse events,
        // so hover on buttons beneath the canvas still works.
        pointerEvents: "none",

        // For the 1s fade animation
        transition: "opacity 1s ease",
        opacity: canvasOpacity,
      }}
    />
  );
};

export default DrawCanvas;
