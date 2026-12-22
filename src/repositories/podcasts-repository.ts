import fs from "fs";
import path from "path";
import type { PodcastModel } from "../models/podcast-model";

const pathData = path.join(__dirname, "../repositories/podcasts.json");

export const repositoryPodcast = async (
  podcastName?: string,
): Promise<PodcastModel[]> => {
  const rawData = fs.readFileSync(pathData, "utf-8");
  let jsonFile = JSON.parse(rawData) as PodcastModel[];

  if (podcastName) {
    jsonFile = jsonFile.filter(
      (podcast) => podcast.podcastName === podcastName,
    );
  }
  return jsonFile;
};
