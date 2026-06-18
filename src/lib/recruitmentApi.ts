import type { RecruitmentFormValues } from "@/lib/recruitmentSchema";

export async function submitRecruitmentApplication(values: RecruitmentFormValues) {
  const formData = new FormData();

  formData.append("fullName", values.fullName);
  formData.append("phone", values.phone);
  formData.append("email", values.email);
  formData.append("university", values.university);
  formData.append("faculty", values.faculty);
  formData.append("academicYear", values.academicYear);
  formData.append("city", values.city);
  formData.append("dateOfBirth", values.dateOfBirth);
  formData.append("gender", values.gender);
  formData.append("nationalId", values.nationalId);
  formData.append("primaryCommittee", values.primaryCommittee);
  formData.append("secondaryCommittee", values.secondaryCommittee);

  if (values.hasPreviousActivities) {
    formData.append("hasPreviousActivities", values.hasPreviousActivities);
  }
  if (values.previousActivitiesDetails?.trim()) {
    formData.append("previousActivitiesDetails", values.previousActivitiesDetails.trim());
  }
  if (values.motivation?.trim()) {
    formData.append("motivation", values.motivation.trim());
  }

  formData.append("idFront", values.idFront);
  formData.append("idBack", values.idBack);

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 25000);

  try {
    const response = await fetch("/api/recruitment", {
      method: "POST",
      body: formData,
      signal: controller.signal,
    });

    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(payload.error || "Unable to submit your application. Please try again.");
    }

    return payload;
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error(
        "Connection timed out. Make sure the recruitment server is running (npm run server).",
      );
    }
    if (error instanceof TypeError) {
      throw new Error(
        "Unable to reach the server. Please run npm run server in a separate terminal, then try again.",
      );
    }
    throw error;
  } finally {
    window.clearTimeout(timeoutId);
  }
}
