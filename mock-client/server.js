const { buildSchema } = require('graphql');
const graphqlHTTP = require('express-graphql').graphqlHTTP;
const express = require('express');

const schema = buildSchema(`
  type Query {
    product(id: ID!): Product
    products: ProductConnection
  }
  type Product {
    id: ID!
    title: String!
    price: Float
  }
  type ProductConnection {
    nodes: [Product!]!
  }
  type Mutation {
    addToCart(productId: ID!): Cart
  }
  type Cart {
    id: ID
    itemCount: Int
  }
`);

const products = [
  { id: '1', title: 'Product One', price: 99.99 },
  { id: '2', title: 'Product Two', price: 149.5 },
];
let cartItemCount = 0;

const root = {
  product: ({ id }) => products.find((p) => p.id === id) || null,
  products: () => ({ nodes: products }),
  addToCart: ({ productId }) => {
    cartItemCount += 1;
    return { id: 'cart-1', itemCount: cartItemCount };
  },
};

const app = express();
app.use(express.json());

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  })
);

const PORT = process.env.MOCK_PORT || 4000;
app.listen(PORT, () => {
  console.log(`Mock GraphQL server at http://localhost:${PORT}/graphql`);
});
