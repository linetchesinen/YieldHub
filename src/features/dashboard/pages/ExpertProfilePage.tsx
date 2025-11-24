import { useLocation, useNavigate } from "react-router";
import ExpertProfileView from "../components/ExpertProfileView";

function ExpertProfilePage() {
  const navigate = useNavigate();
  const loc = useLocation();
  const expert = loc.state;
  if (!expert) return <div>Expert not found</div>;

  return (
    <ExpertProfileView
      data = {expert}
      />
  );
}

export default ExpertProfilePage;
