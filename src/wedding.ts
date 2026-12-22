/** Single source of truth for the couple, date and venue. */
export const wedding = {
  groomName: 'Nimash',
  brideName: 'Sachithra',
  groomFullName: 'Nimash Hansika',
  brideFullName: 'Sachithra Darshani',
  groomParents: 'Mr. & Mrs. Bandara',
  brideParents: 'Mr. & Mrs. Pathberiya',
  venueName: 'Lavenro Garden Hotel',
  venueTown: 'Kosgama',
  replyBy: '08 January 2027',
} as const;

export const coupleNames = `${wedding.groomName} & ${wedding.brideName}`;
export const venueFull = `${wedding.venueName}, ${wedding.venueTown}`;

const venueQuery = encodeURIComponent(`${venueFull}, Sri Lanka`);
export const mapEmbedUrl = `https://maps.google.com/maps?q=${venueQuery}&z=15&output=embed`;
export const mapLinkUrl = `https://www.google.com/maps/search/?api=1&query=${venueQuery}`;
