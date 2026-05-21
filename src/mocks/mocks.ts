export const users = [
    {
        id: "1",
        username: "Túlio",
        email: "example@gmail.com"
    },
    {
        id: "2",
        username: "Murilo",
        email: "example2@gmail.com"
    }
];

export const posts = [
    {
        id: "1",
        title: "Post do usuário 1",
        content: "Aula de GraphQL",
        // DB MOCKING
        authorId: "1"
    }
]

export const comments = [
    {
        id: "1",
        content: "Comentário do user 1 no post 1",
        authorId: "1",
        postId: "1"
    }
];