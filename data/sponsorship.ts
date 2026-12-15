export const sponsorshipFields = [
  {
    name: "Sponsee or CounterpartySponsor",
    detail:
      "Exactly one is set. Sponsee means the sponsor is creating or updating. CounterpartySponsor is only valid together with tfDeleteObject, because only the sponsor may create or update.",
  },
  {
    name: "FeeAmountDelta",
    detail:
      "A drops amount. Positive moves XRP from the sponsor into the sponsorship fee budget. Negative refunds it, and the budget cannot go below zero. Must be positive when the object is created.",
  },
  {
    name: "MaxFee",
    detail: "An absolute cap on the fee that can be sponsored, not a delta.",
  },
  {
    name: "RemainingOwnerCountDelta",
    detail:
      "A signed change to how many owner-reserve objects the sponsor will cover. Must be positive when the object is created.",
  },
  {
    name: "Flags",
    detail:
      "tfSponsorshipSetRequireSignForFee (0x00010000) and tfSponsorshipSetRequireSignForReserve (0x00040000), the matching clear flags, and tfDeleteObject (0x00100000). Set and clear of the same flag cannot be combined. Delete cannot be combined with the set or clear flags.",
  },
];
