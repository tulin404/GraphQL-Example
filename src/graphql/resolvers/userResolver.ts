import { users } from "../../mocks/mocks.js";

export const userResolver = {
    Query: {
        hello: () => "Hello, World!",
        getUsers: () => users
    }
};