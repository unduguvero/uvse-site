import site from "../content/site.json";

export function isPubliclyPublishable(): boolean {
  const publication = site.publication;
  return process.env.SITE_PUBLISHABLE === "true"
    && publication.indexingEnabled === true
    && publication.operatorDetailsApproved === true
    && publication.legalContentApproved === true
    && publication.capabilityStatusesApproved === true
    && publication.redirectsReviewed === true;
}

export function areLeadFormsEnabled(): boolean {
  return isPubliclyPublishable()
    && process.env.MARKETING_FORMS_ENABLED === "true"
    && process.env.MARKETING_PRIVACY_APPROVED === "true"
    && process.env.MARKETING_OPERATOR_APPROVED === "true"
    && Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL && process.env.MARKETING_TO_EMAIL);
}
