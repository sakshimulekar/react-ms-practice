import { useState, useEffect, useCallback, useRef } from "react";
import { userService } from "../services/userService";

const LIMIT = 5;

export function useUsers() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const submitLock = useRef(false);
  const deleteLock = useRef(new Set());
  const cache = useRef({});

  const [selectedUser, setSelectedUser] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // GET API with AbortController
  const fetchUsers = useCallback(
    async (currentPage = page) => {
      const controller = new AbortController();

      try {
        setLoading(true);
        setError("");

        const response = await userService.getUsers(
          currentPage,
          LIMIT,
          controller.signal,
        );

        setUsers(response.users);
        setTotal(response.total);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Unable to fetch users");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }

      return controller;
    },
    [page],
  );

  // Fetch whenever page changes
  useEffect(() => {
    const controller = new AbortController();

    const loadUsers = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await userService.getUsers(
          page,
          LIMIT,
          controller.signal,
        );

        setUsers(response.users);
        setTotal(response.total);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadUsers();

    return () => controller.abort();
  }, [page]);

  // CREATE / UPDATE
  const saveUser = async (userData, selectedUser) => {
    if (submitLock.current) return;

    submitLock.current = true;
    setSubmitting(true);
    setError("");

    try {
      if (selectedUser) {
        await userService.updateUser(selectedUser.id, userData);
      } else {
        await userService.createUser(userData);
      }

      // Invalidate cached pages after mutation
      cache.current = {};

      await fetchUsers(page);
    } catch (err) {
      setError(err.message || "Unable to save user");
      throw err;
    } finally {
      submitLock.current = false;
      setSubmitting(false);
    }
  };

  // DELETE
  const deleteUser = async (id) => {
    if (deleteLock.current.has(id)) return;

    deleteLock.current.add(id);
    setDeletingId(id);
    setError("");

    try {
      await userService.deleteUser(id);

      cache.current = {};

      // Move to previous page if current page
      // contains only the deleted record
      if (users.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        await fetchUsers(page);
      }
    } catch (err) {
      setError(err.message || "Unable to delete user");
    } finally {
      deleteLock.current.delete(id);
      setDeletingId(null);
    }
  };

  const handleSave = async (data) => {
    try {
      await saveUser(data, selectedUser);

      setShowForm(false);
      setSelectedUser(null);
    } catch {
      // Keep form open so the user can retry
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    await deleteUser(id);
  };

  return {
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
  };
}
