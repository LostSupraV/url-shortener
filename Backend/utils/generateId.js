import { nanoid } from "nanoid";

const generateId = (length) => {
    return nanoid(length);
}

export default generateId;