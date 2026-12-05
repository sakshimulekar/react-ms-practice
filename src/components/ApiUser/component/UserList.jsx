function UserList({ users, onEdit, onDelete, deletingId }) {
  if (!users.length) {
    return <p>No users found.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Last Name</th>
          <th>Email</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td>{user.firstName}</td>
            <td>{user.lastName}</td>

            <td>{user.email}</td>

            <td>
              <button onClick={() => onEdit(user)}>Edit</button>

              <button
                disabled={deletingId === user.id}
                onClick={() => onDelete(user.id)}
              >
                {deletingId === user.id ? "Deleting..." : "Delete"}
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default UserList;
