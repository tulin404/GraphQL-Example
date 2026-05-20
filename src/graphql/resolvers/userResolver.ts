import { Users } from "../../mocks/mocks.js";

export const userResolver = {
    Query: {
        hello: () => "Hello, World!",
        getUsers: () => Users,
        getUser: (_: any, args: {id: String}) => {
            return Users.find(user => user.id === args.id)
        }
    },

    Mutation: {
        createUser: (_: any, args: { input: {username: string, email: string } }) => {
            const newUser = {
                id: String(Users.length + 1),
                username: args.input.username,
                email: args.input.email
            };
        }
    },
};