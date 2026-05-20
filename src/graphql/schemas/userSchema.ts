export const userSchema = `#graphql
type User {
    id: ID!
    username: String!
    email: String!
}

type Query {
    hello: String!
    getUsers: [Users!]!
}
`