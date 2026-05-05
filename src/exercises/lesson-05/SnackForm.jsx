import styles from './SnackForm.module.css';
import { useState, useEffect } from 'react';

export default function SnackForm({
  addSnack,
  editingSnack,
  cancelEdit,
  updateSnack,
  className,
}) {
  // 👉 Determines if we are editing an existing snack or adding a new one
  const isEditing = Boolean(editingSnack);

  // 🧠 STATE: stores the current input values (controlled inputs)
  // WHY: React needs to "own" the form data instead of the DOM
  const [name, setName] = useState('');
  const [rating, setRating] = useState('');

  // 🧠 STATE: tracks if user has interacted with fields
  // WHY: prevents showing error messages before user touches the input
  const [touched, setTouched] = useState({
    name: false,
    rating: false,
  });

  // 🔄 EFFECT: runs whenever editingSnack changes
  // WHY: when user clicks "Edit", we need to fill the form with existing data
  useEffect(() => {
    if (editingSnack) {
      // populate form with existing snack values
      setName(editingSnack.name);
      setRating(editingSnack.rating);
    } else {
      // reset form when switching back to "Add"
      setName('');
      setRating('');
    }

    // reset touched so errors don't show immediately
    setTouched({ name: false, rating: false });
  }, [editingSnack]);

  // ✅ VALIDATION: check if name is not empty
  function validateName() {
    return name.trim() !== '';
  }

  // ✅ VALIDATION: check if rating exists
  function validateRating() {
    return rating !== '';
  }

  // ❗ Returns error message ONLY if:
  // - field was touched
  // - AND validation fails
  function getNameError() {
    if (!touched.name) return '';
    if (!validateName()) return 'Snack name is required';
    return '';
  }

  function getRatingError() {
    if (!touched.rating) return '';
    if (!validateRating()) return 'Please select a rating';
    return '';
  }

  // 🚀 HANDLE SUBMIT
  function handleSubmit(e) {
    e.preventDefault(); // stop page refresh

    // mark all fields as touched
    // WHY: if user clicks submit without typing, show errors
    setTouched({ name: true, rating: true });

    // stop submission if invalid
    if (!validateName() || !validateRating()) return;

    if (isEditing) {
      // update existing snack
      updateSnack(editingSnack.id, name, rating);
    } else {
      // add new snack
      addSnack(name, rating);

      // reset form after adding
      setName('');
      setRating('');
      setTouched({ name: false, rating: false });
    }
  }

  return (
    <form
      onSubmit={handleSubmit} // 🔥 controlled submit handler
      className={`${styles.form} ${className || ''}`}
    >
      <h3 className={styles['form-title']}>
        {isEditing ? '✏️ Edit Snack' : '➕ Add Snack'}
      </h3>

      {/* 🧾 NAME FIELD */}
      <div className={styles['field-container']}>
        <label className={styles['field-label']}>Name:</label>

        <input
          type="text"
          // 🔑 CONTROLLED VALUE
          // input value ALWAYS comes from React state
          value={name}
          // 🔄 updates state when user types
          // WHY: keeps UI and state in sync
          onChange={(e) => setName(e.target.value)}
          // 👆 mark field as touched when user clicks into it
          // WHY: allows validation to show AFTER interaction
          onFocus={() => setTouched((prev) => ({ ...prev, name: true }))}
          className={styles['field-input']}
          placeholder="Enter snack name"
        />

        {/* ❗ show error only if needed */}
        {getNameError() && <div className={styles.error}>{getNameError()}</div>}
      </div>

      {/* 🔢 RATING FIELD */}
      <div className={styles['field-container']}>
        <label className={styles['field-label']}>Rating:</label>

        <input
          type="number"
          // controlled value
          value={rating}
          // update state when typing
          onChange={(e) => setRating(e.target.value)}
          // mark as touched
          onFocus={() => setTouched((prev) => ({ ...prev, rating: true }))}
          // HTML still helps enforce range
          min="1"
          max="5"
          className={styles['field-input']}
          placeholder="Rate 1-5"
        />

        {/* error message */}
        {getRatingError() && (
          <div className={styles.error}>{getRatingError()}</div>
        )}
      </div>

      {/* 🔘 BUTTONS */}
      <div className={styles['button-container']}>
        <button
          type="submit"
          className={`${styles.button} ${styles['submit-button']}`}
        >
          {isEditing ? 'Save' : 'Add'}
        </button>

        {/* only show cancel button when editing */}
        {isEditing && (
          <button
            type="button"
            onClick={cancelEdit}
            className={`${styles.button} ${styles['cancel-button']}`}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
