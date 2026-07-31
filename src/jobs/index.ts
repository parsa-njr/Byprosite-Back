import { startAdvertisementJob } from "./expireAdvertisements";
// import { startAnotherJob } from "./anotherJob";

export const startCronJobs = () => {
  startAdvertisementJob();
  // startAnotherJob();
};