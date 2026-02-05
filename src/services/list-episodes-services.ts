import { PodcastTransferModel } from "../models/Podcast-Transfer-Model";
import { repositoryPodcast } from "../repositories/podcasts-repository";
import { StatusCode } from "../utils/status-code";



export const serviceListEpisodes = async (): Promise<PodcastTransferModel> =>{

 
    const data = await repositoryPodcast();

    let responseFormat: PodcastTransferModel = {
        statusCode: data.length !== 0 ? StatusCode.OK : StatusCode.NO_CONTENT,
        body: data,
    }; 

    return responseFormat;

};