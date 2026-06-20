import { success } from "../../common/response";
import {
  createCollectionsService,
  deleteCollectionsService,
  getCollectionByNameService,
  getCollectionsService,
  updateCollectionsService,
} from "./service";

export const getCollections = (req, res, next) =>
  getCollectionsService()
    .then(success(res, 200))
    .catch((err) => next(err));

export const getCollectionByName = ({ params }, res, next) => {
  getCollectionByNameService(params.collectionName)
    .then(success(res, 200))
    .catch((err) => next(err));
};

export const createCollections = ({ body }, res, next) =>
  createCollectionsService(body)
    .then(success(res, 201))
    .catch((err) => next(err));

export const updateCollections = ({ body, params }, res, next) => {
  updateCollectionsService(params.collectionName, body)
    .then(success(res, 200))
    .catch((err) => next(err));
};

export const deleteCollections = ({ params }, res, next) => {
  deleteCollectionsService(params.collectionName)
    .then(success(res, 200))
    .catch((err) => next(err));
};
