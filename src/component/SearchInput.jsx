export default function SearchInput({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search..."
      aria-label="Search users"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        width: '100%',
        padding: 10,
        marginBottom: 20,
        borderRadius: 5,
        border: '1px solid #ccc'
      }}
    />
  );
}