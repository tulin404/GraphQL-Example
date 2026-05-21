import { comments, posts, users } from "../../mocks/mocks.js";

export const userResolver = {
    Post: {
        author: (parent: any) => {
            return users.find(user => user.id === parent.authorId);
        },
        comments: (parent: any) => {
            return comments.filter(comment => comment.postId === parent.id)
        }
    },

    Query: {
        hello: () => "Hello, World!",
        getUsers: () => users,
        getUser: (_: any, args: {id: String}) => {
            return users.find(user => user.id === args.id)
        },
        getPost: (_: any, args: {id: String}) => {
            return posts.find(post => post.id === args.id);
        }
    },

    Mutation: {
        createUser: (_: any, args: { input: {username: string, email: string } }) => {
            const newUser = {
                id: String(users.length + 1),
                username: args.input.username,
                email: args.input.email
            };
            users.push(newUser);
            return newUser;
        }
    },
};