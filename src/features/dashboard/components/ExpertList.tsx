
import { ExpertCard, type Expert } from "./ExpertCard";

type Props = {
  experts: Expert[];
  onSelect: (expert: Expert,action: "profile" | "chat") => void;
};

export function ExpertsList({ experts, onSelect }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
      {experts.map((exp) => (
        <ExpertCard key={exp.id} expert={exp} onSelect={onSelect} />
      ))}
    </div>
  );
}
