import { useMediaQuery } from "@mui/material";
import { List, DataTable, EmailField, SimpleList, UrlField } from "react-admin";
import MyUrlField from "./MyUrlField";

export const UserList = () => {
  const isSmall = useMediaQuery((theme: any) => theme.breakpoints.down("sm"));
  return (
    <List>
      {isSmall ? (
        <SimpleList
          primaryText={(record) => record.name}
          secondaryText={(record) => record.username}
          tertiaryText={(record) => record.email}
        />
      ) : (
        <DataTable>
          <DataTable.Col source="id" />
          <DataTable.Col source="name" />
          {/* <DataTable.Col source="username" /> */}
          <DataTable.Col source="email">
            <EmailField source="email" />
          </DataTable.Col>
          {/* <DataTable.Col source="address.street" /> */}
          <DataTable.Col source="phone" />
          {/* <DataTable.Col source="website" /> */}
          <DataTable.Col source="website" field={UrlField} />
          <DataTable.Col source="website" field={MyUrlField} />
          <DataTable.Col source="company.name" />
        </DataTable>
      )}
    </List>
  );
};
