import {gql, GraphQLClient} from 'graphql-request';

const client = new GraphQLClient('https://api.example.com/graphql');

const GET_USER_QUERY = gql`
  query GetUser($id: ID!) {
    user(id: $id) {
      id
      name
      email
      role
    }
  }
`;

interface GetUserResponse {
  user: {
    id: string;
    name: string;
    email: string | null;
    role: 'ADMIN' | 'USER' | 'GUEST';
  };
}

interface GetUserVariables {
  id: string;
}

async function fetchUser(id: string): Promise<GetUserResponse> {
  return await client.request<GetUserResponse, GetUserVariables>(
    GET_USER_QUERY,
    {id}
  );
}
