const snacks = [
  { name: 'strawberries', rank: 5 },
  { name: 'yogurt', rank: 4 },
  { name: 'Warm Brownies', rank: 3 },
  { name: 'Pretzels', rank: 2 },
  { name: 'Fresh Mango', rank: 1 },
];

const sortedSnacks = snacks.toSorted((a, b) => a.rank - b.rank);

const SnackList = () => {
  return (
    <div>
      <h2>Ranked Favorites:</h2>
      <ol>
        {sortedSnacks.map((snack) => (
          <li key={snack.rank}>
            <strong>{snack.name}</strong> (Rank: {snack.rank})
          </li>
        ))}
      </ol>
    </div>
  );
};

export default SnackList;
