import cron from "node-cron";
import Advertisement, { Status } from "../models/advertisement/advertisement";
import AdvertisementTiming from "../models/advertisement/advertisementTiming";
import { Op } from "sequelize";

export const startAdvertisementJob = () => {
  cron.schedule("*/10 * * * * *", async () => {
    console.log("🔄 [TEST] Checking expired advertisements...");

    try {
      const expiredAds = await Advertisement.findAll({
        include: [
          {
            model: AdvertisementTiming,
            as: "timing",
            where: {
              endDate: { [Op.lt]: new Date() },
            },
          },
        ],
        where: { status: Status.Draft },
      });

      if (expiredAds.length === 0) {
        console.log("✅ No expired advertisements found.");
      }

      for (const adv of expiredAds) {
        adv.status = 5;
        adv.statusDescription = "این آگهی منقضی شده است";
        await adv.save();
        console.log(`⚡ Advertisement #${adv.id} expired and updated`);
      }
    } catch (err) {
      console.error("❌ Error while checking expired ads:", err);
    }
  });

  console.log("🚀 Advertisement cron job started");
};
