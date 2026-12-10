import Label from "./Label";

const SectionTitle = ({
  eyebrow,
  title,
  copy,
  center = false,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  center?: boolean;
}) => (
  <div className={`section-title ${center ? "center" : ""}`}>
    <Label>{eyebrow}</Label>
    <h2>{title}</h2>
    {copy && <p>{copy}</p>}
  </div>
);

export default SectionTitle;
