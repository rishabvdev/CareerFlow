import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import api from "../services/api.js";

const ProfileSettings = () => {
  const { user, updateLocalUser } = useAuth();
  const { showToast } = useToast();
  const [form, setForm] = useState({
    name: user?.name || "",
    profileImage: user?.profileImage || ""
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (localStorage.getItem("careerflow_token") === "demo-token") {
        updateLocalUser({ ...user, ...form });
      } else {
        const { data } = await api.put("/users/profile", form);
        updateLocalUser(data.user);
      }
      showToast("Profile updated");
    } catch (error) {
      showToast("Could not update profile", "error");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Settings"
        title="Profile settings"
        description="Keep your dashboard profile clean and professional for demo walkthroughs."
      />

      <form onSubmit={handleSubmit} className="panel max-w-2xl p-5">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
          Name
          <input className="input mt-1.5" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
        </label>
        <label className="mt-4 block text-sm font-medium text-slate-700 dark:text-slate-200">
          Profile image URL
          <input className="input mt-1.5" value={form.profileImage} onChange={(event) => setForm({ ...form, profileImage: event.target.value })} />
        </label>
        <div className="mt-5 flex items-center gap-4">
          <div className="grid h-14 w-14 place-items-center rounded-xl bg-brand-50 font-bold text-brand-700 dark:bg-brand-500/15 dark:text-brand-100">
            {form.name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)}
          </div>
          <div>
            <p className="font-bold text-slate-950 dark:text-white">{form.name}</p>
            <p className="text-sm text-slate-500">{user?.email}</p>
          </div>
        </div>
        <button className="btn-primary mt-6">Save profile</button>
      </form>
    </div>
  );
};

export default ProfileSettings;
