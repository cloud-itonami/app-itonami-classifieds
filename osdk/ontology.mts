import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objListing = defineObject({
  apiName: "Listing",
  displayName: "Listing",
  pluralDisplayName: "Listings",
  description: "A classifieds listing projected from fleamarket, shigotoba, hc, or real-estate sources into the unified classifieds/listing display contract.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceDomain: str(),
    category: str(),
    title: str(),
    body: str(),
    regionCode: str(),
    postedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDemandSignal = defineObject({
  apiName: "DemandSignal",
  displayName: "Demand Signal",
  pluralDisplayName: "Demand Signals",
  description: "A normalized Need or Seed signal expressing what a participant is seeking or can provide, with provenance tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalType: str(),
    originDomain: str(),
    category: str(),
    summary: str(),
    regionCode: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMatchProposal = defineObject({
  apiName: "MatchProposal",
  displayName: "Match Proposal",
  pluralDisplayName: "Match Proposals",
  description: "A candidate match proposal generated by ossekkai with reason and score, not yet contacting either party.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    score: dbl(),
    reason: str(),
    proposedAt: ts(),
    isAccepted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntroductionThread = defineObject({
  apiName: "IntroductionThread",
  displayName: "Introduction Thread",
  pluralDisplayName: "Introduction Threads",
  description: "A bilateral-consent introduction thread opened by nakoudo after both parties agree, using X3DH + Double Ratchet encrypted messaging.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    participantAdid: str(),
    openedAt: ts(),
    isEncrypted: bool(),
    threadState: str(),
    piiWithheld: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEscrowDecision = defineObject({
  apiName: "EscrowDecision",
  displayName: "Escrow Decision",
  pluralDisplayName: "Escrow Decisions",
  description: "An escrow decision requiring provider capture, delivery completion, no dispute, and named human approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    providerCaptured: bool(),
    deliveryCompleted: bool(),
    disputeResolved: bool(),
    approverName: str(),
    decidedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryToken = defineObject({
  apiName: "DeliveryToken",
  displayName: "Delivery Token",
  pluralDisplayName: "Delivery Tokens",
  description: "A capability token for address-free delivery, disclosed only to the shipping carrier.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    carrierId: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isActive: bool(),
    addressWithheld: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkListingDemandSignals = defineLink({
  apiName: "listingDemandSignals",
  one: {
    object: objListing,
    metadata: {
      apiName: "demandSignals",
      displayName: "demandSignals",
      pluralDisplayName: "demandSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDemandSignal,
    metadata: {
      apiName: "listing",
      displayName: "listing",
      pluralDisplayName: "listing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDemandMatchProposals = defineLink({
  apiName: "demandMatchProposals",
  one: {
    object: objDemandSignal,
    metadata: {
      apiName: "matchProposals",
      displayName: "matchProposals",
      pluralDisplayName: "matchProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatchProposal,
    metadata: {
      apiName: "demandSignal",
      displayName: "demandSignal",
      pluralDisplayName: "demandSignal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatchIntroductionThreads = defineLink({
  apiName: "matchIntroductionThreads",
  one: {
    object: objMatchProposal,
    metadata: {
      apiName: "introductionThreads",
      displayName: "introductionThreads",
      pluralDisplayName: "introductionThreads",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntroductionThread,
    metadata: {
      apiName: "matchProposal",
      displayName: "matchProposal",
      pluralDisplayName: "matchProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntroductionEscrowDecisions = defineLink({
  apiName: "introductionEscrowDecisions",
  one: {
    object: objIntroductionThread,
    metadata: {
      apiName: "escrowDecisions",
      displayName: "escrowDecisions",
      pluralDisplayName: "escrowDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEscrowDecision,
    metadata: {
      apiName: "introductionThread",
      displayName: "introductionThread",
      pluralDisplayName: "introductionThread",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEscrowDeliveryTokens = defineLink({
  apiName: "escrowDeliveryTokens",
  one: {
    object: objEscrowDecision,
    metadata: {
      apiName: "deliveryTokens",
      displayName: "deliveryTokens",
      pluralDisplayName: "deliveryTokens",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryToken,
    metadata: {
      apiName: "escrowDecision",
      displayName: "escrowDecision",
      pluralDisplayName: "escrowDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiClassifiedsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiClassifiedsGovernedRecords",
      displayName: "itonamiClassifiedsGovernedRecords",
      pluralDisplayName: "itonamiClassifiedsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objListing,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiClassifiedsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiClassifiedsDomainItems",
      displayName: "itonamiClassifiedsDomainItems",
      pluralDisplayName: "itonamiClassifiedsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objListing,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishListing = defineCreateObjectAction({
  objectType: objListing,
  apiName: "publish-listing",
  displayName: "Publish Listing",
  description: "Publishes a new listing from a source domain into the unified classifieds surface, computing the SHA-256 validation digest and setting execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceDomain: reqStr(),
    category: reqStr(),
    title: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateMatchProposal = defineCreateObjectAction({
  objectType: objMatchProposal,
  apiName: "generate-match-proposal",
  displayName: "Generate Match Proposal",
  description: "Invokes ossekkai to produce a scored, reasoned match proposal between demand signals without contacting either party.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    score: reqDbl(),
    reason: reqStr(),
    proposedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenIntroductionThread = defineCreateObjectAction({
  objectType: objIntroductionThread,
  apiName: "open-introduction-thread",
  displayName: "Open Introduction Thread",
  description: "Opens a nakoudo-mediated introduction thread after bilateral consent, initializing X3DH + Double Ratchet encrypted messaging.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    participantAdid: reqStr(),
    openedAt: reqTs(),
    isEncrypted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordEscrowDecision = defineCreateObjectAction({
  objectType: objEscrowDecision,
  apiName: "record-escrow-decision",
  displayName: "Record Escrow Decision",
  description: "Records an escrow decision requiring provider capture, delivery completion, no dispute, and named human approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    providerCaptured: reqBool(),
    deliveryCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueDeliveryToken = defineCreateObjectAction({
  objectType: objDeliveryToken,
  apiName: "issue-delivery-token",
  displayName: "Issue Delivery Token",
  description: "Issues a capability token for address-free delivery, restricting disclosure to the designated shipping carrier only.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    carrierId: reqStr(),
    issuedAt: reqTs(),
    expiresAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
