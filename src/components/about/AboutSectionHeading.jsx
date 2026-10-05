/* eslint-disable react/prop-types */
export default function AboutSectionHeading({ id, eyebrow, title, description }) {
  return (
    <div className="about-section-heading">
      <p className="about-eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="about-section-description">{description}</p>}
    </div>
  );
}
