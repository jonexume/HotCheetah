import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function calculateBuildProgress(build: any): number {
  const fields = ["chassis_id","animal_id","speech","build_type","body_movement","exterior_finish","personality","sound_profile","intelligence","autonomy","safety_mode"];
  const filled = fields.filter((f) => build[f]).length;
  return Math.round((filled / fields.length) * 100);
}
