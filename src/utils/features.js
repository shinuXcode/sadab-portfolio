export function isFeatureOn(content, group, key) {
  return content?.settings?.features?.[group]?.[key] !== false;
}
export function isPageOn(content, key) {
  return content?.settings?.features?.pages?.[key] !== false;
}
