export const REPO_FULL_NAME = "cloud-itonami/app-itonami-classifieds" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-classifieds-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiclassifieds" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiClassifieds" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Classifieds Ontology" as const;
export const ONTOLOGY_SUMMARY = "A regional classifieds aggregation surface that normalizes listings across flea-market, job, gig, and real-estate categories, governs consent-bound introductions, and tracks escrowed transaction lifec" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-classifieds-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Listing": "listingId",
  "DemandSignal": "signalId",
  "MatchProposal": "proposalId",
  "IntroductionThread": "threadId",
  "EscrowDecision": "escrowId",
  "DeliveryToken": "tokenId"
} as const;
export const ACTION_BINDINGS = {
  "publish-listing": {
    "objectType": "Listing",
    "primaryKey": "listingId"
  },
  "generate-match-proposal": {
    "objectType": "MatchProposal",
    "primaryKey": "proposalId"
  },
  "open-introduction-thread": {
    "objectType": "IntroductionThread",
    "primaryKey": "threadId"
  },
  "issue-delivery-token": {
    "objectType": "DeliveryToken",
    "primaryKey": "tokenId"
  },
  "record-escrow-decision": {
    "objectType": "EscrowDecision",
    "primaryKey": "escrowId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
