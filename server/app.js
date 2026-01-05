import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { ApolloServer } from "@apollo/server"

const app = express();
const server = new ApolloServer({
    typeDefs: [],
    resolvers: []
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cors());

await server.start();

app.use('/graphql', expressMiddleware(server));

const PORT = process.env.PORT;

app.listen(PORT, () => console.log(`App started at port ${PORT}`));