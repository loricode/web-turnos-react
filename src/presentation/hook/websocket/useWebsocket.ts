import { useRef, useCallback, useEffect } from 'react';

export const useWebSocketTurn = () => {
  const socketRef = useRef<WebSocket | null>(null);
  console.log("hook")
  const connect = useCallback((cb: any) => {
    if (socketRef.current) return; // prevent multiple connections

    const socket = new WebSocket("ws://127.0.0.1:8080/shift");

    socket.onopen = () => {
      console.log("WebSocket connected");
    };

    socket.onmessage = (event) => {
      console.log("Message received:", event.data);

      try {
        const parsed = JSON.parse(event.data);
        console.log(parsed);
        if(typeof cb === 'function'){
          cb(parsed);
        }
      } catch {
        // fallback if not JSON
         console.log("no es json", event.data);
      }

    };

    socket.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    socket.onclose = () => {
      console.log("WebSocket closed");
      socketRef.current = null;
    };

    socketRef.current = socket;
  }, []);

  const sendMessage = useCallback((data: any) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      const payload =
        typeof data === "string" ? data : JSON.stringify(data);
      socketRef.current.send(payload);
    } else {
      console.warn("WebSocket is not open");
    }
  }, []);

  const disconnect = useCallback(() => {
    socketRef.current?.close();
    socketRef.current = null;
  }, []);

  // optional: auto cleanup when component unmounts
  useEffect(() => {
    return () => {
      socketRef.current?.close();
    };
  }, []);

  return {
    connect,
    sendMessage,
    disconnect,
  };
};