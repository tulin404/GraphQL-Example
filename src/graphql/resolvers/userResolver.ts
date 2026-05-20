import { Users } from "../../mocks/mocks.js";

export const userResolver = {
    Query: {
        hello: () => "Hello, World!",
        getUsers: () => Users 
    }
};