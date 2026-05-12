from bson import ObjectId


def serialize_mongo(document: dict | None):
    if not document:
        return document
    serialized = {}
    for key, value in document.items():
        if isinstance(value, ObjectId):
            serialized["id" if key == "_id" else key] = str(value)
        else:
            serialized[key] = value
    return serialized
