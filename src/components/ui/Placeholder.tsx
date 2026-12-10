import Icon from "./Icon";

const Placeholder = ({
  label,
  tall = false,
}: {
  label: string;
  tall?: boolean;
}) => (
  <div className={`placeholder ${tall ? "tall" : ""}`}>
    <Icon name="building" size={25} />
    <span>{label}</span>
    <small>IMAGE PLACEHOLDER</small>
  </div>
);

export default Placeholder;
