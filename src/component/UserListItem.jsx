export default function UserListItem({ user }) {
  return (
    <li
      style={{
        margin: '10px 0',
        padding: 10,
        border: '1px solid #ccc',
        borderRadius: 5,
        textAlign: 'left'
      }}
    >
      <strong>{user.name}</strong> - {user.username} - {user.email}
    </li>
  );
}