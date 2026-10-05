/* eslint-disable react/prop-types */
export default function ProfileSettings({ user, onAccountSubmit, onPasswordSubmit, busy }) {
  return (
    <div className="flow-two-column">
      <section className="flow-card flow-form">
        <h2>Personal information</h2><p className="flow-card-description">Keep the details associated with your account up to date.</p>
        <form onSubmit={onAccountSubmit} className="flow-stack">
          <label className="flow-field" htmlFor="profile-name">Full name<input id="profile-name" name="fullName" defaultValue={user.full_name} required minLength={2} maxLength={150} autoComplete="name" /></label>
          <label className="flow-field" htmlFor="profile-email">Email address (optional)<input id="profile-email" name="email" type="email" defaultValue={user.email || ""} maxLength={254} autoComplete="email" placeholder="you@example.com" /></label>
          <label className="flow-field" htmlFor="profile-phone">Login mobile<input id="profile-phone" value={user.phone || ""} readOnly aria-describedby="profile-phone-help" /></label>
          <p id="profile-phone-help" className="flow-form-hint">Your mobile number is used for sign-in. Changing it is not available here.</p>
          <button type="submit" className="flow-button" disabled={Boolean(busy)}>{busy === "account" ? "Saving changes…" : "Save account details"}</button>
        </form>
      </section>
      <section className="flow-card flow-form">
        <h2>Password & security</h2><p className="flow-card-description">Choose a strong password you do not use on other accounts.</p>
        <form onSubmit={onPasswordSubmit} className="flow-stack">
          <label className="flow-field" htmlFor="profile-old-password">Current password<input id="profile-old-password" name="currentPassword" type="password" autoComplete="current-password" required /></label>
          <label className="flow-field" htmlFor="profile-new-password">New password<input id="profile-new-password" name="newPassword" type="password" autoComplete="new-password" required minLength={8} /></label>
          <label className="flow-field" htmlFor="profile-confirm-password">Confirm new password<input id="profile-confirm-password" name="confirmPassword" type="password" autoComplete="new-password" required minLength={8} /></label>
          <p className="flow-form-hint">Changing your password signs you out. Sign in again with your new password.</p>
          <button type="submit" className="flow-button" disabled={Boolean(busy)}>{busy === "password" ? "Updating password…" : "Update password"}</button>
        </form>
      </section>
    </div>
  );
}
