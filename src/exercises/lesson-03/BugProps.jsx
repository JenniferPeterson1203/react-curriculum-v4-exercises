// src/exercises/lesson-03/BugProps.jsx

/*
  BUG #3 — Props Not Updating

  This component displays a message based on a prop and includes
  a button that should change that message.

  Right now, the message is being stored in a way that React does not track,
  so the UI does not update when the value changes.

  Use the commented "Explanation" section at the bottom of this lesson's components.
*/
//import the useState
import React, { useState } from 'react';

export default function BugProps({ name = 'friend' }) {
  const [message, setMessage] = useState('Hello, ' + name);

  function handleChange() {
    setMessage((prev) =>
      prev === 'Hello, ' + name ? 'Hi, ' + name + '!' : 'Hello, ' + name
    );
  }

  return (
    <div>
      <p>{message}</p>
      <button onClick={handleChange}>Change Greeting</button>
    </div>
  );
}

// Explanation:
// (Write your explanation here)
/**
 * The message is stored in a regular variable, so the changes are not being tracked and so there are no updates when it’s modified. To fix this, we need to use useState and update the message with setMessage so that React re-renders.
 */
