export const donationAddress = "rJMxqGCr7JapJDA7T9BvpHK61wcX2BA7S3";

export const about = {
  name: "xrpldev",
  summary:
    "An independent community resource for people building on the XRP Ledger. It collects the 10-minute path, client libraries, samples, gotchas, the amendment board, tools, and community links in one site.",
  notAffiliated: "Not affiliated with Ripple or the XRPL Foundation.",
  donation: {
    address: donationAddress,
    tagNote: "This is a plain XRP address. No destination tag is required.",
    reserveNote:
      "The XRPL base reserve (currently 1 XRP) applies to receiving accounts, so a payment that would leave a new, unfunded account below the reserve fails.",
  },
};
