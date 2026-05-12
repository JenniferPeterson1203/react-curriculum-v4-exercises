// TOPIC: StrictMode Effects and Cleanup
// TASK: Notice how the count increments incorrectly based on the `setInterval` logic. Fix the useEffect so that the counter increments correctly.

import { useEffect, useState } from 'react';

export default function BugStrictMode() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // 1. Create the interval and store its ID
    // This lets us reference it later so we can stop it
    const intervalId = setInterval(() => {
      //2. Use functional update form so we always get the latest value
      setCount((count) => count + 1);
    }, 1000);

    // 3. Cleanup function
    //This runs when the component unmounts OR before re-running effect
    return () => {
      clearInterval(intervalId); //stops the interval from running
    };
  }, []); // empty dependency array = run once when component mounts

  return (
    <div>
      <h2>StrictMode Timer Bug</h2>
      <p>Count: {count}</p>
    </div>
  );
}

// Write your explanation of how StrictMode helps us catch this bug
