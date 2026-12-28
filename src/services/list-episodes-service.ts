import type { FilterPodCastModel } from "../models/filter-podcast-model";
import { repositoryPodcast } from "../repositories/podcasts-repository";
import { StatusCode } from "../utils/status-code";

export const serviceListEpisodes = async () => {
  let responseFormat: FilterPodCastModel;
  const data = await repositoryPodcast();

  responseFormat = data.length
    ? { statusCode: StatusCode.OK, body: data }
    : { statusCode: StatusCode.NoContent, body: [] };

  return responseFormat;
};
