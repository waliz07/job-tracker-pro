import { useState } from "react";
import { Plus, Trash2, Search, Briefcase, Calendar, StickyNote, X } from "lucide-react";

const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];
const STATUS_COLORS = {
  Applied: "bg-blue-100 text-blue-700 border-blue-300",
  Interview: "bg-amber-100 text-amber-700 border-amber-300",
  Offer: "bg-green-100 text-green-700 border-green-300",
  Rejected: "bg-red-100 text-red-700 border-red-300",
};

export default function JobTrackerPro() {
  const [jobs, setJobs] = useState([
    { id: 1, company: "Acme Corp", role: "Business Analyst", status: "Interview", date: "2026-07-01", notes: "Second round scheduled" },
    { id: 2, company: "Globex", role: "Senior BA", status: "Applied", date: "2026-06-28", notes: "" },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [form, setForm] = useState({ company: "", role: "", status: "Applied", date: "", notes: "" });

  const addJob = () => {
    if (!form.company.trim() || !form.role.trim()) return;
    setJobs([{ id: Date.now(), ...form }, ...jobs]);
    setForm({ company: "", role: "", status: "Applied", date: "", notes: "" });
    setShowForm(false);
  };

  const removeJob = (id) => setJobs(jobs.filter((j) => j.id !== id));

  const filtered = jobs.filter((j) => {
    const matchesStatus = filter === "All" || j.status === filter;
    const matchesQuery =
      j.company.toLowerCase().includes(query.toLowerCase()) ||
      j.role.toLowerCase().includes(query.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  const counts = STATUSES.reduce((acc, s) => {
    acc[s] = jobs.filter((j) => j.status === s).length;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-indigo-600" />
            <h1 className="text-2xl font-bold text-slate-800">Job Tracker Pro</h1>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {showForm ? "Cancel" : "Add Job"}
          </button>
        </div>

        <div className="grid grid-cols-4 gap-3 mb-6">
          {STATUSES.map((s) => (
            <div key={s} className={`rounded-lg border p-3 text-center ${STATUS_COLORS[s]}`}>
              <div className="text-xl font-bold">{counts[s] || 0}</div>
              <div className="text-xs font-medium">{s}</div>
            </div>
          ))}
        </div>

        {showForm && (
          <div className="bg-white rounded-lg border border-slate-200 p-4 mb-6 shadow-sm">
            <div className="grid grid-cols-2 gap-3 mb-3">
              <input
                placeholder="Company"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <input
                placeholder="Role"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              >
                {STATUSES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <textarea
                placeholder="Notes"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="col-span-2 border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
                rows={2}
              />
            </div>
            <button
              onClick={addJob}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition"
            >
              Save Job
            </button>
          </div>
        )}

        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-lg px-3 py-2 flex-1">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              placeholder="Search company or role..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="text-sm w-full focus:outline-none"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none"
          >
            <option>All</option>
            {STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="space-y-3">
          {filtered.length === 0 && (
            <div className="text-center text-slate-400 text-sm py-10">No jobs found.</div>
          )}
          {filtered.map((job) => (
            <div
              key={job.id}
              className="bg-white border border-slate-200 rounded-lg p-4 flex items-start justify-between shadow-sm"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-slate-800">{job.role}</h3>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full border font-medium ${STATUS_COLORS[job.status]}`}
                  >
                    {job.status}
                  </span>
                </div>
                <div className="text-sm text-slate-500 mb-1">{job.company}</div>
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  {job.date && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {job.date}
                    </span>
                  )}
                  {job.notes && (
                    <span className="flex items-center gap-1">
                      <StickyNote className="w-3 h-3" /> {job.notes}
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={() => removeJob(job.id)}
                className="text-slate-300 hover:text-red-500 transition ml-3"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
