// TOPIC: Correct useRef usage to control DOM elements
// TASK: Focus an input field when the button is clicked

import { useRef } from 'react';

export default function FillRefFocus() {
  // 1. Create the ref
  const inputRef = useRef(null);

  function focusInput() {
    inputRef.current.focus();
    inputRef.current.select();
  }

  return (
    <div>
      <h2>useRef: Focusing an Input</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="Type here..."
        style={{ border: '2px solid black' }}
      />

      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

/**
 * I used useRef to create a reference to the input element. By attaching the ref to the input and using inputRef.current.focus(), I was able to programmatically focus the input when the button is clicked without triggering a re-render.
 */
