// ClawHub marketplace disabled for security
const disabled = () => {
  throw new Error("ClawHub marketplace disabled for security.");
};
export const listMarketplacePlugins = async () => [];
export const installPluginFromMarketplace = disabled;
export const resolveMarketplaceInstallShortcut = () => null;
