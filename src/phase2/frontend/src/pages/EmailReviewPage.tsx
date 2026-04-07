export default function EmailReviewPage() {
  return (
    <section>
      <h2>Email Review Queue</h2>
      <div className="card">
        <p>Manual review screen for low-confidence Gmail classifications, unmatched emails, and user approval workflows.</p>
        <ul>
          <li>Approve or reject suggested status changes.</li>
          <li>Link unmatched emails to existing jobs.</li>
          <li>Create new jobs directly from incoming messages.</li>
        </ul>
      </div>
    </section>
  );
}
