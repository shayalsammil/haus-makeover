import Label from "./Label";

function PageHero({
  label,
  title,
  copy,
}: {
  label: string;
  title: string;
  copy: string;
}) {
  return (
    <section className="page-hero">
      <div className="shell">
        <Label>{label}</Label>
        <h1>{title}</h1>
        <p>{copy}</p>
      </div>
    </section>
  );
}

export default PageHero;
