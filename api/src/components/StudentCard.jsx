import axios from "axios";
function StudentCRUD() {
  function addUser() {
    axios
      .post("http://jsonplaceholder.typicode.com/users", {
        name: "chandru",
        email: "chandru@gmail.com",
      })
      .then((response) => {
        console.log("Added user:", response.data);
      })
      .catch((error) => console.log(error));
  }

  function GetUsers() {
    axios
      .get("http://jsonplaceholder.typicode.com/users")
      .then((response) => {
        console.log("Users:", response.data);
      })
      .catch((error) => console.log(error));
  }

  function UpdateUser() {
    axios
      .put("http://jsonplaceholder.typicode.com/users/1", {
        name: "Updated User",
        email: "updated@gmail.com",
      })
      .then((response) => {
        console.log("Updated user:", response.data);
      })
      .catch((error) => console.log(error));
  }

  function deleteUser() {
    axios
      .delete("http://jsonplaceholder.typicode.com/users/1")
      .then((response) => {
        console.log("Deleted user:", response.data);
      })
      .catch((error) => console.log(error));
  }

  return (
    <div>
      <h1>Student CRUD Operations</h1>
      <button onClick={addUser}>Add User</button>
      <button onClick={GetUsers}>Get Users</button>
      <button onClick={UpdateUser}>Update User</button>
      <button onClick={deleteUser}>Delete User</button>
    </div>
  );
}

export default StudentCRUD;