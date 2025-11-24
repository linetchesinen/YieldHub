import { useState } from "react";
import { useMultstepsForm } from "../hooks/useMultstepsForm";
import {
  roleSelectionSchema,
  locationLanguageSchema,
  farmerDetailsSchema,
  expertDetailsSchema,
  type FormData,
} from "../schema/onboardingSchema";

import RoleSelectionForm from "../components/role_selection_form";
import LocationLanguageForm from "../components/location_language_form";
import FarmerDetailsForm from "../components/farmer_details_form";
import ExpertDetailsForm from "../components/expert_detail_form";
import { onBoardUser } from "../services/onboardingApi";
import { useNavigate } from "react-router";

function OnboardingPage() {
  const [data, setData] = useState<FormData>({
    username: "",
    email: "",
    role: "",
    country: "",
    region: "",
    languages: "",
    farmType: "",
    crops: "",
    qualifications: "",
    specialties: "",
    bio: "",
  });

  const navigate = useNavigate();

  function updateFields(fields: Partial<FormData>) {
    setData(prev => ({ ...prev, ...fields }));
  }

  const forms = [
    <RoleSelectionForm data={data} updateFields={updateFields} />,
    <LocationLanguageForm data={data} updateFields={updateFields} />,
    data.role === "farmer" ? (
      <FarmerDetailsForm data={data} updateFields={updateFields} />
    ) : (
      <ExpertDetailsForm data={data} updateFields={updateFields} />
    ),
  ];

  const stepSchemas = [
    roleSelectionSchema,
    locationLanguageSchema,
    data.role === "farmer" ? farmerDetailsSchema : expertDetailsSchema,
  ];

  const { steps, step, next, back, isFirstStep, isLastStep, currentStepIndex } =
    useMultstepsForm(forms);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const currentSchema = stepSchemas[currentStepIndex];
    const result = currentSchema.safeParse(data);

    if (!result.success) return;

    if (!isLastStep) return next();

    // Final submit
    const resp = await onBoardUser(data);
    alert(resp.message);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md space-y-6 flex flex-col justify-center"
      >
        {/* Step indicator */}
        <div className="text-sm text-muted-foreground text-center">
          Step {currentStepIndex + 1} / {steps.length}
        </div>

        {/* Current step form */}
        {step}

        {/* Navigation buttons */}
        <div className="flex justify-between mt-6">
          {!isFirstStep && (
            <button
              type="button"
              onClick={back}
              className="px-4 py-2 rounded-lg border border-border text-foreground hover:bg-muted transition"
            >
              Back
            </button>
          )}

          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary-hover transition"
          >
            {isLastStep ? "Finish" : "Next"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default OnboardingPage;
