
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, Star } from "lucide-react";

export type Expert = {
  id: string;
  name: string;
  specialization: string;
  experience: string;
  rating?: number;
  avatar?: string;
};

type Props = {
  expert: Expert;
  onSelect: (expert: Expert, action: "profile" | "chat") => void;
};

export function ExpertCard({ expert, onSelect }: Props) {
  return (
    <Card className="rounded-2xl border p-4 hover:shadow-md transition-shadow cursor-pointer">

      <CardHeader className="flex flex-row items-center gap-3">
        <img
          src={expert.avatar || "/default-avatar.png"}
          alt={expert.name}
          className="h-14 w-14 rounded-full object-cover"
        />
        <div>
          <CardTitle className="text-lg">{expert.name}</CardTitle>
          <p className="text-sm text-muted-foreground">{expert.specialization}</p>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">

        <p className="text-sm">
          <span className="font-medium">Experience:</span> {expert.experience}
        </p>

        {expert.rating && (
          <div className="flex items-center gap-1 text-yellow-500">
            <Star className="h-4 w-4 fill-yellow-500" />
            <span className="text-sm font-medium">{expert.rating.toFixed(1)}</span>
          </div>
        )}

        <div className="flex gap-3 mt-2">
          <Button className="w-[50%]" onClick={() => onSelect(expert, "profile")}>
            View Profile
          </Button>

          <Button className="w-[50%]" onClick={() => onSelect(expert, "chat")}>
            Chat
          </Button>
        </div>

      </CardContent>
    </Card>
  );
}
