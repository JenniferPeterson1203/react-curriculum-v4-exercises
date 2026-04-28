// TOPIC: Event Bubbling & Stopping Propagation
// TASK: Ensure only the inner button's action triggers an alert when the button is pushed

export default function BugEventPropagation() {
  function handleOuterClick() {
    alert("RED BOX CLICKED ❌ Don't show me!");
  }

  function handleInnerClick(event) {
    // 1. Stop the click from bubbling up to the parent <div>
    event.stopPropagation();
    // 2. Now only this alert will run
    alert('Button Clicked ✅');
  }

  return (
    <>
      <h2>Stopping Event Propagation</h2>
      <div
        style={{ padding: 20, border: '2px solid red' }}
        onClick={handleOuterClick}
      >
        <button onClick={handleInnerClick}>Click inner button</button>
      </div>
    </>
  );
}

/**
 * The bug happens because of event bubbling in React. The click event on the button was propagating to the parent div, triggering both event handlers. I fixed it by using event.stopPropagation() inside the button click handler so only the inner action runs.
 */
