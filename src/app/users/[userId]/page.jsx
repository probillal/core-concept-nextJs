const UserDetails = async ({ params }) => {
  const { userId } = await params;
  //   console.log(userId);
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`,
  );
  const user = await res.json();
  console.log(user);
  return (
    <div>
      <h2>User details here</h2>
      <h2>{user.name}</h2>
      <h3>{user.email}</h3>
    </div>
  );
};

export default UserDetails;
