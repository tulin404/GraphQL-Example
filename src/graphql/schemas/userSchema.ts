export const userSchema = `#graphql
type User {
    id: ID!
    username: String!
    email: String!
}

input CreateUserInput {
    username: String!
    email: String!
}

type Query {
    hello: String!
    getUsers: [User!]!
    getUser(id: ID!): User
}

type Mutation {
    createUser(input: CreateUserInput!): User!
}
`