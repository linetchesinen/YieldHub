import React from "react";

type ExpertProfileViewProps = {
  expert: {
    id: string;
    name: string;
    specialization: string;
    experience: string;
    rating: number;
    bio?: string;
    avatarUrl?: string;
  };
};

export default function ExpertProfileView({ expert }: ExpertProfileViewProps) {
  if (!expert) return null;

  return (
    <div className="w-full  mx-auto bg-white shadow-md rounded-lg overflow-hidden">
      {/* Banner */}
      <div className="relative h-[200px] bg-gradient-to-r from-blue-500 to-purple-600">
        {/* Avatar */}
        <div className="absolute -bottom-12 left-6 w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg">
          <img
            src={expert.avatarUrl || "/default-avatar.png"}
            alt={expert.name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Information */}
      <div className="mt-16 px-6 pb-6 flex flex-col gap-3">
        <h2 className="text-2xl font-bold">{expert.name}</h2>
        <p className="text-gray-600 font-medium">{expert.specialization}</p>
        <p className="text-gray-500">Experience: {expert.experience}</p>
        <p className="text-yellow-500">Rating: {expert.rating} ⭐</p>
        {expert.bio && <p className="text-gray-700 mt-2">{expert.bio}</p>}
      </div>
    </div>
  );
}
