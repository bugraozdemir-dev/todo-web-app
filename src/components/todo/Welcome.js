import { Link, useParams } from "react-router";
import { getHelloWorld } from "../../services/rest/todoServices";
import { useState } from "react";

export default function Welcome() {
   const { username } = useParams();

   const [message, setMessage] = useState(null);

   const helloWorldButtonClicked = async () => {
      const response = await getHelloWorld();
      console.log(response);
      setMessage(response);
   };

   return (
      <div>
         <div>Welcome {username}</div>
         <div>
            Manage your <Link to={"/todos"}>todos</Link>
         </div>
         <button
            className="btn btn-success m-5"
            onClick={helloWorldButtonClicked}
         >
            Hello World
         </button>
         <div className="text text-info">{message}</div>
      </div>
   );
}
