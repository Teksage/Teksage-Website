import { API_ENDPOINTS } from "@/lib/constants/api";
import { http } from "@/lib/services/http";
import type { FamilyMember, FamilyMemberInput } from "@/types/family";

export async function fetchFamilyMembers(): Promise<FamilyMember[]> {
  const { data } = await http.get<FamilyMember[]>(API_ENDPOINTS.familyMembers);
  return Array.isArray(data) ? data : [];
}

export async function createFamilyMember(
  body: FamilyMemberInput
): Promise<FamilyMember> {
  const { data } = await http.post<FamilyMember>(API_ENDPOINTS.familyMembers, body);
  return data;
}

export async function updateFamilyMember(
  memberId: number,
  body: FamilyMemberInput
): Promise<FamilyMember> {
  const { data } = await http.patch<FamilyMember>(
    `${API_ENDPOINTS.familyMembers}/${memberId}`,
    body
  );
  return data;
}

export async function deleteFamilyMember(memberId: number): Promise<void> {
  await http.delete(`${API_ENDPOINTS.familyMembers}/${memberId}`);
}
