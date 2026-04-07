export default function SettingsPage() {
  return (
    <section>
      <h2>Settings</h2>
      <div className="grid two">
        <div className="card"><h3>Profile</h3><p>Manage name, degree, skills, and preferred job types.</p></div>
        <div className="card"><h3>Gmail</h3><button>Connect Gmail</button></div>
        <div className="card"><h3>Notifications</h3><p>Configure 7, 14, or 21 day follow-up reminders.</p></div>
        <div className="card"><h3>Security</h3><p>JWT-based sessions, encrypted OAuth tokens, and audit history.</p></div>
      </div>
    </section>
  );
}
