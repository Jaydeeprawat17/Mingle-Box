import { useContext, useEffect, useRef, useState } from "react";
import { ImAttachment } from "react-icons/im";
import Logo from "./Logo";
import { UserContext } from "./UserContext";
import uniqBy from "lodash/uniqBy";
import axios from "axios";
import Contect from "./Contect";
import { FaUserCircle } from "react-icons/fa";

const Chat = () => {
  const [ws, setWs] = useState(null);
  const [onlinePeople, setOnlinePeople] = useState({});
  const [offlinePeople, setOfflinePeople] = useState({});
  const [selectedUserId, setSelectedUserId] = useState(null);
  const { username, id, setId, setUsername } = useContext(UserContext);
  const [newMessageText, setNewMessageText] = useState("");
  const [messages, setMessages] = useState([]);
  const divUnderMessages = useRef(null);

  const showOnlinePeople = (peopleArray) => {
    const people = {};
    peopleArray.forEach(({ userId, username }) => {
      people[userId] = username;
    });
    setOnlinePeople(people);
  };

  const Logout = () => {
    axios.post("/logout").then(() => {
      setId(null);
      setUsername(null);
      setWs(null);
      setOnlinePeople({});
      setOfflinePeople({});
      setSelectedUserId(null);
      setMessages([]);
    });
  };

  useEffect(() => {
    connectToWs();
  }, []);

  const connectToWs = () => {
    const ws = new WebSocket("ws://localhost:4000");
    setWs(ws);

    ws.addEventListener("message", (ev) => {
      const messageData = JSON.parse(ev.data);
      if ("online" in messageData) {
        showOnlinePeople(messageData.online);
      } else if ("text" in messageData) {
        if (
          messageData.sender === selectedUserId
          //   ||
          //   messageData.recipient === id
          //
        )
          setMessages((prev) => [...prev, { ...messageData }]);
      }
    });

    ws.addEventListener("close", () => {
      setTimeout(() => {
        console.log("Connection lost, reconnecting...");
        connectToWs();
      }, 1000);
    });
  };

  const onlinePeopleExcludeOurUser = { ...onlinePeople };
  delete onlinePeopleExcludeOurUser[id];

  const sendMessage = (ev, file = null) => {
    if (!ev && !file) return;
    if (ev) ev.preventDefault();
    ws.send(
      JSON.stringify({
        recipient: selectedUserId,
        text: newMessageText,
        file,
      })
    );

    if (file) {
      axios.get("/messages/" + selectedUserId).then((response) => {
        setMessages(response.data);
      });
    } else {
      setNewMessageText("");
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          text: newMessageText,
          sender: id,
          recipient: selectedUserId,
          _id: Date.now(),
          file: file?.name,
        },
      ]);
    }
  };

  const sendFile = (ev) => {
    const reader = new FileReader();
    reader.readAsDataURL(ev.target.files[0]);
    reader.onload = () => {
      sendMessage(null, {
        name: ev.target.files[0].name,
        data: reader.result,
      });
    };
  };

  useEffect(() => {
    const div = divUnderMessages.current;
    if (div) {
      div.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages]);

  useEffect(() => {
    axios.get("/people").then((response) => {
      const offlinePeopleArr = response.data
        .filter((p) => p._id !== id)
        .filter((p) => !Object.keys(onlinePeople).includes(p._id));
      const offlinePeople = {};

      offlinePeopleArr.forEach((p) => {
        offlinePeople[p._id] = p;
      });

      setOfflinePeople(offlinePeople);
    });
  }, [onlinePeople]);

  useEffect(() => {
    if (selectedUserId) {
      axios.get("/messages/" + selectedUserId).then((response) => {
        setMessages(response.data);
        const div = divUnderMessages.current;
        if (div) {
          div.scrollIntoView({ behavior: "smooth", block: "end" });
        }
      });
    }
  }, [selectedUserId]);

  const messagesWithoutDuplicates = uniqBy(messages, "_id");

  return (
    <div className="flex h-screen">
      <div className="bg-white w-1/3 flex flex-col ">
        <div className="flex-grow overflow-y-auto">
          {" "}
          <Logo />
          {Object.keys(onlinePeopleExcludeOurUser).map((userId) => (
            <Contect
              id={userId}
              online={true}
              username={onlinePeopleExcludeOurUser[userId]}
              key={userId}
              onClick={() => setSelectedUserId(userId)}
              selected={userId === selectedUserId}
            />
          ))}
          {Object.keys(offlinePeople).map((userId) => (
            <Contect
              id={userId}
              online={false}
              username={offlinePeople[userId].username}
              key={userId}
              onClick={() => setSelectedUserId(userId)}
              selected={userId === selectedUserId}
            />
          ))}
        </div>
        <div
          className="
          p-2 text-center
          flex items-center
        justify-center
        gap-2
          "
        >
          <span
            className="
          flex
          items-center
          mr-2 text-sm text-gray-600
          overflow-hidden
          whitespace-nowrap
          "
          >
            <FaUserCircle className="w-5 h-5 mr-1" />
            {username}
          </span>

          <button
            className="
        text-sm
        text-gray-500
            bg-blue-100 
          py-1 px-2  
          rounded-sm
          border
          hover:bg-blue-200
          transition-all duration-200 ease-in-out
          cursor-pointer
          "
            onClick={Logout}
          >
            logout
          </button>
        </div>
      </div>

      <div className="flex flex-col bg-blue-50 w-2/3 p-2">
        <div className="flex-grow">
          {!selectedUserId && (
            <div className="flex items-center justify-center flex-grow h-full">
              <div className="text-gray-400 text-[20px] md:text-2xl">
                &larr; Select a person from the sidebar
              </div>
            </div>
          )}

          {!!selectedUserId && (
            <div className="relative h-full ">
              <div
                className="
              overflow-y-scroll  

              absolute 
              top-0 
              left-0 
              right-0 
              bottom-2"
              >
                {messagesWithoutDuplicates.map((message, index) => (
                  <div
                    className={`
                      ${message.sender === id ? "text-right" : "text-left"}`}
                    key={index}
                  >
                    <div
                      key={index}
                      className={`
    p-2 my-2 
    rounded-md 
    text-sm 
    inline-block 
    max-w-[75%] 
    break-words 
    overflow-hidden 
    whitespace-pre-wrap 
    ${
      message.sender === id
        ? "bg-blue-500 text-white self-end"
        : "bg-white text-gray-700 self-start"
    }`}
                    >
                      {message.text}
                      {message.file && (
                        <div>
                          <a
                            target="_blank"
                            className="
                          flex items-center gap-1 border-b
                          "
                            href={
                              axios.defaults.baseURL +
                              "/uploads/" +
                              message.file
                            }
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                              stroke="currentColor"
                              className="h-4 w-4"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="m18.375 12.739-7.693 7.693a4.5 4.5 0 0 1-6.364-6.364l10.94-10.94A3 3 0 1 1 19.5 7.372L8.552 18.32m.009-.01-.01.01m5.699-9.941-7.81 7.81a1.5 1.5 0 0 0 2.112 2.13"
                              />
                            </svg>
                            {message.file}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                <div ref={divUnderMessages}></div>
              </div>
            </div>
          )}
        </div>

        {!!selectedUserId && (
          <form className="flex gap-2" onSubmit={sendMessage}>
            <input
              type="text"
              value={newMessageText}
              placeholder="Type your message here!"
              onChange={(ev) => setNewMessageText(ev.target.value)}
              className="bg-white border rounded-sm p-2 flex-grow "
            />

            <label
              className="bg-blue-200
              text-gray-600
              p-2 rounded-sm
              border border-blue-200 
        hover:bg-blue-300 
        hover:text-gray-900
        transition-all duration-200 ease-in-out
        cursor-pointer"
            >
              <input type="file" className="hidden" onChange={sendFile} />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m18.375 12.739-7.693 7.693a4.5 4.5 0 0 1-6.364-6.364l10.94-10.94A3 3 0 1 1 19.5 7.372L8.552 18.32m.009-.01-.01.01m5.699-9.941-7.81 7.81a1.5 1.5 0 0 0 2.112 2.13"
                />
              </svg>
            </label>
            <button
              className="bg-blue-500 p-2 rounded-sm text-white
        hover:bg-blue-600 transition-all duration-200 ease-in-out
        cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
                />
              </svg>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Chat;
