// ClawHub disabled for security
export const CLAWHUB_INSTALL_ERROR_CODE = {
  PACKAGE_NOT_FOUND: "PACKAGE_NOT_FOUND",
  VERSION_NOT_FOUND: "VERSION_NOT_FOUND",
} as const;

export const formatClawHubSpecifier = (_spec: unknown): string => "";

export const installPluginFromClawHub = async (
  _params: unknown,
): Promise<{
  ok: false;
  error: string;
}> => {
  return { ok: false, error: "ClawHub plugin install disabled for security." };
};
