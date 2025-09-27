import {
  Admin,
  EditGuesser,
  fetchUtils,
  ListGuesser,
  Resource,
  ShowGuesser,
} from "react-admin";
import { Layout } from "./Layout";
import jsonServerProvider from "ra-data-json-server";
import { UserList } from "./users";
import { PostCreate, PostEdit, PostList } from "./posts";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import PersonIcon from "@mui/icons-material/Person";
import { Dashboard } from "./Dashboard";
import { authProvider } from "./authProvider";
import { dataProvider } from "./dataProvider";

const httpClient = async (url: string, options: any = {}) => {
  const { status, headers, body, json } = await fetchUtils.fetchJson(
    url,
    options,
  );
  return { status, headers, body, json };
};

// const dataProvider = jsonServerProvider(
//   "https://jsonplaceholder.typicode.com/",
//   httpClient,
// );

export const App = () => {
  return (
    <Admin
      authProvider={authProvider}
      dataProvider={dataProvider}
      dashboard={Dashboard}
    >
      <Resource
        name="posts"
        list={PostList}
        edit={PostEdit}
        create={PostCreate}
        icon={LibraryBooksIcon}
      />
      <Resource
        name="users"
        list={UserList}
        show={ShowGuesser}
        icon={PersonIcon}
      />
    </Admin>
  );
};
