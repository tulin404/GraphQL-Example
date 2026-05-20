import { ApolloServer } from "@apollo/server";
import { userSchema } from "./graphql/schemas/userSchema.js";
import { userResolver } from "./graphql/resolvers/userResolver.js";
import { startStandaloneServer } from "@apollo/server/standalone";

const server = new ApolloServer({
    typeDefs: userSchema,
    resolvers: userResolver
});


startStandaloneServer(server, {
    listen: { port: 4000 }
}).then(({ url }) => {
    console.log(`🚀 Server ready at: ${url}`);
});