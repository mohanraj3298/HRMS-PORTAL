import { IncludeOptions } from "sequelize";
import { notFoundError } from "../../common/response";
import MetaDataCollections from "../../models/metadata-collections";
import MetaDataCollectionItems from "../../models/collectionItems";
import db from "../../common/mssql";

const includes = [
  {
    model: MetaDataCollectionItems,
    as: "collectionItems",
    attributes: ["key", "value"],
  },
] as IncludeOptions;

const notFoundMessage = "collectionName is not found";

export const getCollectionsService = () => {
  return new Promise((resolve, reject) => {
    return MetaDataCollections.findAll({
      include: includes,
    })
      .then(resolve)
      .catch(reject);
  });
};

export const getCollectionByNameService = (collectionName) => {
  return new Promise((resolve, reject) => {
    MetaDataCollections.findOne({
      where: { name: collectionName },
      include: includes,
    })
      .then((data) => {
        if (!data) {
          notFoundError(reject, "MetaDataCollections not found");
        }
        resolve(data);
      })
      .catch(reject);
  });
};

export const createCollectionsService = (data) => {
  return new Promise((resolve, reject) => {
    MetaDataCollections.findOne({ where: { name: data.name } })
      .then((existingCollection) => {
        if (existingCollection) {
          return reject({
            message: "Collection name already exists",
          });
        }
        MetaDataCollections.create(data, { include: includes })
          .then(resolve)
          .catch(reject);
      })
      .catch(reject);
  });
};

export const updateCollectionsService = (collectionName, data) => {
  return new Promise((resolve, reject) => {
    MetaDataCollections.findOne({
      where: { name: collectionName },
      include: includes,
    })
      .then(async (foundedData: any) => {
        if (!foundedData) {
          return notFoundError(reject, notFoundMessage);
        }
        await db.sequelize.transaction(async (t) => {
          if (data?.collectionItems?.length > 0) {
            await MetaDataCollectionItems.destroy({
              where: { MetaDataCollectionId: foundedData.id },
              transaction: t,
            });
            await MetaDataCollectionItems.bulkCreate(
              data.collectionItems.map((items) => ({
                ...items,
                MetaDataCollectionId: foundedData.id,
              })),
              { transaction: t }
            );
          }
          await foundedData.update(data, { transaction: t });
        });
      })
      .then(() => resolve({ message: "Collection updated successfully" }))
      .catch(reject);
  });
};

export const deleteCollectionsService = (collectionName) => {
  return new Promise((resolve, reject) => {
    MetaDataCollections.findOne({
      where: { name: collectionName },
    })
      .then((collection) => {
        if (!collection) {
          return notFoundError(reject, notFoundMessage);
        }
        collection.destroy();
      })
      .then(() => resolve({ message: "Collection deleted successfully" }))
      .catch(reject);
  });
};
