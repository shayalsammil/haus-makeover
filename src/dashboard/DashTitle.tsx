import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";

function DashTitle({
  title,
  copy,
  action,
  onAction,
}: {
  title: string;
  copy: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="dash-title">
      <div>
        <h1>{title}</h1>
        <p>{copy}</p>
      </div>
      {action && (
        <Button onClick={onAction}>
          <Icon name="plus" /> {action}
        </Button>
      )}
    </div>
  );
}

export default DashTitle;
