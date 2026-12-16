export const REPO_FULL_NAME = "cloud-itonami/app-itonami-classifieds" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-classifieds-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiclassifieds" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiClassifieds" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Classifieds Ontology" as const;
export const ONTOLOGY_SUMMARY = "Unified regional classifieds surface spanning listings, demand signals, match proposals, introduction threads, escrow decisions, and delivery tokens for consent-bound agent marketplace transactions." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiClassifiedsToRepositoryAnchor",
    "fromObject": "Listing",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiClassifiedsToCanonicalParent",
    "fromObject": "Listing",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-classifieds-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Listing": "entityId",
  "DemandSignal": "entityId",
  "MatchProposal": "entityId",
  "IntroductionThread": "entityId",
  "EscrowDecision": "entityId",
  "DeliveryToken": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-listing": {
    "objectType": "Listing",
    "primaryKey": "entityId"
  },
  "generate-match-proposal": {
    "objectType": "MatchProposal",
    "primaryKey": "entityId"
  },
  "open-introduction-thread": {
    "objectType": "IntroductionThread",
    "primaryKey": "entityId"
  },
  "record-escrow-decision": {
    "objectType": "EscrowDecision",
    "primaryKey": "entityId"
  },
  "issue-delivery-token": {
    "objectType": "DeliveryToken",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
