import { useState } from "react";
import { useUsers } from "../hook/useUsers";
import UserForm from "./UserForm";
import UserList from "./UserList";
import Pagination from "./Pagination";

function User() {
  const {
    users,
    page,
    setPage,
    total,
    loading,
    error,
    submitting,
    deletingId,
    saveUser,
    deleteUser,
    fetchUsers,
    selectedUser,
    setSelectedUser,
    showForm,
    setShowForm,
    handleSave,
    handleDelete,
  } = useUsers();

  return (
    <div>
      <h2>User Management</h2>

      <button
        onClick={() => {
          setSelectedUser(null);
          setShowForm(true);
        }}
      >
        Add User
      </button>

      {error && (
        <div>
          <p>{error}</p>
          <button onClick={() => fetchUsers(page)}>Retry</button>
        </div>
      )}

      {showForm && (
        <UserForm
          selectedUser={selectedUser}
          onSubmit={handleSave}
          onCancel={() => setShowForm(false)}
          submitting={submitting}
        />
      )}

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <>
          <UserList
            users={users}
            onEdit={(user) => {
              setSelectedUser(user);
              setShowForm(true);
            }}
            onDelete={handleDelete}
            deletingId={deletingId}
          />

          <Pagination
            page={page}
            total={total}
            limit={5}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}

export default User;
