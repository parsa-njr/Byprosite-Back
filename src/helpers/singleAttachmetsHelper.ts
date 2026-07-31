// import AdvertisementAttachment, {
//   AttachmentSegmentType,
// } from "../models/AdvertisementAttachment"; // adjust import path

import AdvertisementAttachment, { AttachmentSegmentType } from "../models/advertisement/advertisementAttachment";

interface Ad {
  id: string;
  title: string;
  description: string;
  chat: boolean;
}

interface AdWithMainImageUrl extends Ad {
  mainImageUrl?: string | null;
}

export async function enrichAdsWithMainImageUrl(ads: Ad[]): Promise<AdWithMainImageUrl[]> {
  const adIds = ads.map((ad) => ad.id);

//   console.log('adsssss : ',ads);

  // Fetch all main-image attachments for these ads
  const attachments = await AdvertisementAttachment.findAll({
    where: {
      AdvertisementId: adIds,
      AdvertisementSegment: AttachmentSegmentType.MainImage,
    },
    attributes: ["AdvertisementId", "FilePath"], // only what we need
  });

 const attachmentsJson = JSON.parse(JSON.stringify(attachments ?? [])); // ✅ plain JSON array


  // Merge mainImageUrl into each ad
  return ads.map((ad) => ({
    ...ad,
    mainImageUrl: attachmentsJson.find((item : any) => item?.AdvertisementId == ad?.id)?.FilePath|| null,
  }));
}
