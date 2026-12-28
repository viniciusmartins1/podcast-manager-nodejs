import type { IncomingMessage } from "http";
import { repositoryPodcast } from "../repositories/podcasts-repository";
import type { FilterPodCastModel } from "../models/filter-podcast-model";
import { StatusCode } from "../utils/status-code";

export const serviceFilterEpisodes = async (
  podcastName: string,
): Promise<FilterPodCastModel> => {
  let responseFormat: FilterPodCastModel;

  const queryString = podcastName?.split("?podcastName=")[1] || "";

  const data = await repositoryPodcast(queryString);

  responseFormat = data.length
    ? { statusCode: StatusCode.OK, body: data }
    : { statusCode: StatusCode.NoContent, body: [] };

  return responseFormat;
};
