import { useEffect, useState } from "react";
import { useWebSocketTurn } from "../../../hook/websocket/useWebsocket"
import { attendUserService } from "../../../../services/turnService";

export default function Homepage() {

  const [cuurentTurn, setCurrentTurn] = useState({
    code:''
  })

  const { connect, disconnect, sendMessage } = useWebSocketTurn();

  useEffect(() => {

    connect(null);

    return () => {
      disconnect();
    }

  }, [])

  const attendUser = async () => {
   const response = await attendUserService();
   setCurrentTurn(response);
  }

  return <>
    <div className="flex justify-center items-center justify-items-center h-screen">

       <div>
         <p>{cuurentTurn.code}</p>
       </div>

      <div>
        {/* el funcional llama un turno del usuario en espera */}
        <button
          className="text-white mx-2 bg-blue-500 box-border border focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
          onClick={attendUser}>Atender</button>

        <button onClick={() => sendMessage({ "data": "test" })}>click</button>

      </div>

    </div>
  </>
}