import { useState, useEffect } from "react";
import { useWebSocketTurn } from "../../hook/websocket/useWebsocket"
import { getListTurnService } from "../../../services/turnService";

type TurnTyoe = {
  code:string;
  id:number;
  attended:boolean;
}

export default function Home() {

   //listado de turno en espera o cliente haciendo cola
   const [ listTurn, setListTurn ] = useState<TurnTyoe[]>([]);

   const [input, setInput] = useState("");

   const { connect, disconnect } = useWebSocketTurn();

   useEffect(() => {

    const callback = (result:any) => {
      console.log(result);
    
      getListTurn();

    }

    connect(callback);

    return () => {
      disconnect();
    }

   }, []);


   const getListTurn = async () => {

     const response = await getListTurnService();
     console.log(response);
      
     setListTurn(response);
   }

    return (<>
        <div className="screen">
           <div className="flex h-screen">

             <div className="w-64">

                {
                  listTurn.map(item => (
                    <div className="shadow-md" key={item.id}>
                       <p className='bold'>{item.code}</p>
                    </div>
                  ))
                }


             </div>

             <div className="flex-1">


             </div>

           </div>
        </div>
       <input type="text" placeholder="texto" value={input} onChange={(e) => setInput(e.target.value)} />
    </>)
}