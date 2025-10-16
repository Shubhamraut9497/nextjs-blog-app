
import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/route";

export default async function Home() {

  const session = await getServerSession(authOptions);

  console.log(session);

  return (
    <div>
   <h3>Blog App </h3>
   {/* <Home/> */}
   {session.user ? <p>Welcome, {session.user.email}</p> : <p>Please log in.</p>}
    </div>
  );
}
