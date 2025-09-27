import {
  Create,
  DataTable,
  Edit,
  EditButton,
  List,
  ReferenceField,
  ReferenceInput,
  SimpleForm,
  TextInput,
} from "react-admin";

const postFilters = [
  <TextInput source="q" label="Search" alwaysOn />,
  <ReferenceInput source="userId" label="User" reference="users" />,
];

export const PostList = () => {
  return (
    <List filters={postFilters}>
      <DataTable rowClick={false}>
        <DataTable.Col source="userId">
          <ReferenceField source="userId" reference="users" link="show" />
        </DataTable.Col>
        <DataTable.Col source="id" />
        <DataTable.Col source="title" />
        <DataTable.Col>
          <EditButton />
        </DataTable.Col>
      </DataTable>
    </List>
  );
};

export const PostEdit = () => {
  return (
    <Edit>
      <SimpleForm>
        <TextInput
          source="id"
          slotProps={{
            input: { disabled: true },
          }}
        />
        <ReferenceInput source="userId" reference="users" />
        <TextInput source="title" />
        <TextInput source="body" multiline rows={5} />
      </SimpleForm>
    </Edit>
  );
};

export const PostCreate = () => {
  return (
    <Create>
      <SimpleForm>
        <ReferenceInput source="userId" reference="users" />
        <TextInput source="title" />
        <TextInput source="body" multiline rows={5} />
      </SimpleForm>
    </Create>
  );
};
