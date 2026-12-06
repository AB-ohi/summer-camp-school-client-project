import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, ShieldCheck, UserRound, UserRoundCog, Users, Trash2 } from "lucide-react";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../../Hooks/useAxiosSecure/useAxiosSecure";
import "./ManageUsers.css";

const ManageUsers = () => {
  const [axiosSecure] = useAxiosSecure();
  const [search, setSearch] = useState("");
  const [pendingAction, setPendingAction] = useState("");
  const { data: users = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const response = await axiosSecure.get("/users");
      return response.data;
    },
  });

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return users;
    return users.filter((user) => `${user.name || ""} ${user.email || ""}`.toLowerCase().includes(query));
  }, [users, search]);

  const updateRole = async (user, role) => {
    const actionKey = `${user._id}-${role}`;
    setPendingAction(actionKey);
    try {
      const endpoint = role === "admin" ? `/users/admin/${user._id}` : `/users/instructors/${user._id}`;
      const { data } = await axiosSecure.patch(endpoint);
      if (data.modifiedCount || data.matchedCount) {
        await refetch();
        Swal.fire({ icon: "success", title: "Role updated", text: `${user.name || "This user"} is now ${role === "admin" ? "an administrator" : "an instructor"}.`, timer: 1600, showConfirmButton: false });
      } else {
        throw new Error(data.message || "The user's role was not changed.");
      }
    } catch (error) {
      Swal.fire({ icon: "error", title: "Could not update role", text: error.response?.data?.message || error.message });
    } finally {
      setPendingAction("");
    }
  };

  const deleteUser = async (user) => {
    const confirmation = await Swal.fire({
      icon: "warning",
      title: "Delete this user?",
      text: `This will remove ${user.name || user.email} from the user list.`,
      showCancelButton: true,
      confirmButtonText: "Delete user",
      confirmButtonColor: "#c44752",
      cancelButtonColor: "#8994a5",
    });
    if (!confirmation.isConfirmed) return;

    setPendingAction(`${user._id}-delete`);
    try {
      const { data } = await axiosSecure.delete(`/users/${user._id}`);
      if (data.deletedCount > 0 || data.deleteCount > 0) {
        await refetch();
        Swal.fire({ icon: "success", title: "User deleted", timer: 1400, showConfirmButton: false });
      } else {
        throw new Error(data.message || "The user could not be deleted.");
      }
    } catch (error) {
      Swal.fire({ icon: "error", title: "Could not delete user", text: error.response?.data?.message || error.message });
    } finally {
      setPendingAction("");
    }
  };

  return (
    <section className="manage-users-page">
      <header className="manage-users-heading">
        <div>
          <span className="manage-users-eyebrow">ADMINISTRATION</span>
          <h2>Manage users</h2>
          <p>Review accounts and manage access to the academy.</p>
        </div>
        <div className="manage-users-count"><Users size={17} /><strong>{users.length}</strong><span>members</span></div>
      </header>

      <div className="manage-users-toolbar">
        <div className="manage-users-search"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name or email" aria-label="Search users" /></div>
        <span>Showing {filteredUsers.length} of {users.length}</span>
      </div>

      {isLoading ? (
        <div className="manage-users-state" role="status">Loading users...</div>
      ) : isError ? (
        <div className="manage-users-state manage-users-error"><p>Users could not be loaded.</p><button type="button" onClick={() => refetch()}>Try again</button></div>
      ) : filteredUsers.length === 0 ? (
        <div className="manage-users-state">{search ? "No users match your search." : "There are no users yet."}</div>
      ) : (
        <div className="manage-users-table-wrap">
          <table className="manage-users-table">
            <thead><tr><th>Member</th><th>Account role</th><th>Grant access</th><th><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {filteredUsers.map((user) => {
                const isAdmin = user.role === "admin";
                const isInstructor = user.role === "instructors";
                const isBusy = pendingAction.startsWith(`${user._id}-`);
                return (
                  <tr key={user._id}>
                    <td>
                      <div className="manage-user-member">
                        {user.image ? <img src={user.image} alt="" loading="lazy" /> : <div className="manage-user-avatar-fallback">{user.name?.charAt(0) || user.email?.charAt(0) || "U"}</div>}
                        <div><strong>{user.name || "Unnamed user"}</strong><span>{user.email}</span></div>
                      </div>
                    </td>
                    <td>
                      <span className={`manage-user-role${isAdmin ? " role-admin" : isInstructor ? " role-instructor" : " role-student"}`}>
                        {isAdmin ? <ShieldCheck size={14} /> : isInstructor ? <UserRoundCog size={14} /> : <UserRound size={14} />}
                        {isAdmin ? "Administrator" : isInstructor ? "Instructor" : "Student"}
                      </span>
                    </td>
                    <td>
                      <div className="manage-user-role-actions">
                        {!isAdmin && <button type="button" disabled={isBusy} onClick={() => updateRole(user, "admin")}>{pendingAction === `${user._id}-admin` ? "Updating..." : "Make admin"}</button>}
                        {!isInstructor && <button type="button" disabled={isBusy} onClick={() => updateRole(user, "instructors")}>{pendingAction === `${user._id}-instructors` ? "Updating..." : "Make instructor"}</button>}
                        {isAdmin && isInstructor && <span className="manage-user-all-roles">All access roles assigned</span>}
                      </div>
                    </td>
                    <td><button type="button" className="manage-user-delete" disabled={isBusy} onClick={() => deleteUser(user)} aria-label={`Delete ${user.name || user.email}`} title="Delete user"><Trash2 size={16} /></button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default ManageUsers;
