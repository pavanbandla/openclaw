// ClawHub disabled for security
const disabled = () => {
  throw new Error("ClawHub disabled");
};
export const installSkillFromClawHub = disabled;
export const readTrackedClawHubSkillSlugs = async () => [];
export const searchSkillsFromClawHub = async () => [];
export const updateSkillsFromClawHub = async () => ({ updated: 0 });
