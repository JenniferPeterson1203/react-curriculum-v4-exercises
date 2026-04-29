//src/exercises/lesson-03/BugEffectLoop.jsx

/* 
  BUG #1 — Effect Issue 

  This component uses useState and useEffect to update a value.
  The effect is running on every render, which causes the
  component to behave incorrectly.
  */

import { useEffect, useState } from 'react';

export default function BugEffectLoop() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount((prev) => prev + 1);
  }, []);

  return <p>Bug 1 Count: {count}</p>;
}

// Explanation:
// This component is using useEffect to update the count when it mounts.
/**
 * The effect should only run once, when the component first renders.
 * An empty dependency array (`[]`) tells React not to rerun the effect on every render.
 * If the dependency array were missing, the effect would run after each render and
 * cause repeated state updates and re-renders.
 */
