import MetaDataCollectionItems from "../../models/collectionItems";
import MetaDataCollections from "../../models/metadata-collections";
import {
  createCollectionsService,
  deleteCollectionsService,
  getCollectionByNameService,
  getCollectionsService,
  updateCollectionsService,
} from "./service";

jest.mock("../../models/metadata-collections", () => ({
  __esModule: true,
  default: {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
  },
}));

const mockMetaDataCollection = [
  {
    id: 1,
    name: "Gender",
    collectionItems: [{ key: "Male", value: "Male" }],
  },
];

const mockCreateMetaDataCollection = {
  id: 2,
  name: "BloodGroup",
  collectionItems: [{ key: "A+", value: "A+" }],
};

const mockUpdateMetaDataCollection = {
  name: "BloodGroups",
  collectionItems: [
    { key: "A+", value: "A+" },
    { key: "B+", value: "B+" },
  ],
};

describe("MetaDataCollections", () => {
  let findOneMetaData: jest.Mock,
    findAllMetaData: jest.Mock,
    createMetaData: jest.Mock;

  beforeEach(() => {
    findAllMetaData = MetaDataCollections.findAll = jest.fn();
    findOneMetaData = MetaDataCollections.findOne = jest.fn();
    createMetaData = MetaDataCollections.create = jest.fn();
  });

  it("GET - retrieve all metadata collections", async () => {
    findAllMetaData?.mockResolvedValue(mockMetaDataCollection);
    await expect(getCollectionsService()).resolves.toBe(mockMetaDataCollection);
    expect(MetaDataCollections.findAll).toHaveBeenCalled();
  });

  it("GET - retrieve metadata collection by name", async () => {
    const metaDataCollection = mockMetaDataCollection[0];
    findOneMetaData?.mockResolvedValue(metaDataCollection);
    await expect(
      getCollectionByNameService(metaDataCollection.name)
    ).resolves.toBe(metaDataCollection);
    expect(MetaDataCollections.findOne).toHaveBeenCalled();
  });

  it("GET - check error when metadata collection not found", async () => {
    const metaDataCollectionName = "Genders";
    findOneMetaData?.mockResolvedValue(null);
    await expect(
      getCollectionByNameService(metaDataCollectionName)
    ).rejects.toEqual(
      expect.objectContaining({
        message: "MetaDataCollections not found",
        status: 404,
      })
    );
  });

  it("POST - create metadata collections with items", async () => {
    findOneMetaData?.mockResolvedValue(null);
    createMetaData?.mockResolvedValue(mockCreateMetaDataCollection);
    await expect(
      createCollectionsService(mockCreateMetaDataCollection)
    ).resolves.toBe(mockCreateMetaDataCollection);
    expect(MetaDataCollections.findOne).toHaveBeenCalled();
    expect(MetaDataCollections.create).toHaveBeenCalled();
  });

  it("POST - check error when creating existing metadata collection", async () => {
    findOneMetaData?.mockResolvedValue(mockCreateMetaDataCollection);
    await expect(
      createCollectionsService(mockCreateMetaDataCollection)
    ).rejects.toEqual(
      expect.objectContaining({ message: "Collection name already exists" })
    );
    expect(MetaDataCollections.findOne).toHaveBeenCalled();
  });

  it("PUT - update metadata collection by name", async () => {
    const mockInstance = { update: jest.fn() };
    const metaDataCollection = {
      ...mockCreateMetaDataCollection,
      ...mockInstance,
    };
    const metaDataCollectionName = "BloodGroup";
    findOneMetaData?.mockResolvedValue(metaDataCollection);
    MetaDataCollectionItems.destroy = jest.fn();
    MetaDataCollectionItems.bulkCreate = jest.fn();
    await expect(
      updateCollectionsService(
        metaDataCollectionName,
        mockUpdateMetaDataCollection
      )
    ).resolves.toEqual(
      expect.objectContaining({
        message: "Collection updated successfully",
      })
    );
    expect(MetaDataCollections.findOne).toHaveBeenCalled();
    expect(MetaDataCollectionItems.destroy).toHaveBeenCalled();
    expect(MetaDataCollectionItems.bulkCreate).toHaveBeenCalled();
    expect(metaDataCollection.update).toHaveBeenCalled();
  });

  it("PUT - check error when updating non-existent metadata collection", async () => {
    const metaDataCollectionName = "BloodGroups";
    findOneMetaData?.mockResolvedValue(null);
    await expect(
      updateCollectionsService(
        metaDataCollectionName,
        mockUpdateMetaDataCollection
      )
    ).rejects.toEqual(
      expect.objectContaining({
        message: "collectionName is not found",
        status: 404,
      })
    );
    expect(MetaDataCollections.findOne).toHaveBeenCalled();
  });

  it("DELETE - delete metadata collection by name", async () => {
    const mockInstance = { destroy: jest.fn() };
    const mockDeleteMetaDataCollection = {
      ...mockMetaDataCollection[0],
      ...mockInstance,
    };
    findOneMetaData?.mockResolvedValue(mockDeleteMetaDataCollection);
    await expect(
      deleteCollectionsService(mockDeleteMetaDataCollection.name)
    ).resolves.toEqual(
      expect.objectContaining({
        message: "Collection deleted successfully",
      })
    );
    expect(MetaDataCollections.findOne).toHaveBeenCalled();
    expect(mockDeleteMetaDataCollection.destroy).toHaveBeenCalled();
  });

  it("DELETE - check error when deleting non-existent metadata collection", async () => {
    const metaDataCollectionName = "Gender";
    findOneMetaData?.mockResolvedValue(null);
    await expect(
      deleteCollectionsService(metaDataCollectionName)
    ).rejects.toEqual(
      expect.objectContaining({
        message: "collectionName is not found",
        status: 404,
      })
    );
    expect(MetaDataCollections.findOne).toHaveBeenCalled();
  });
});
