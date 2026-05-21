export const userSchema = `#graphql
type User {
    id: ID!
    username: String!
    email: String!
}

type Post {
    id: ID!
    title: String!
    content: String!
    author: User!
    comments: [Comment]!
}

type Comment {
    id: ID!
    content: String!
    author: User!
    post: Post!
}

input CreateUserInput {
    username: String!
    email: String!
}

type Query {
    hello: String!
    getUsers: [User!]!
    getUser(id: ID!): User
    getPost(id: ID!): Post
}

type Mutation {
    createUser(input: CreateUserInput!): User!
}
`